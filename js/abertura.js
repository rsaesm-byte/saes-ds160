var Abertura=(()=>{var Ql=Object.defineProperty;var g0=Object.getOwnPropertyDescriptor;var x0=Object.getOwnPropertyNames;var y0=Object.prototype.hasOwnProperty;var ku=(r,t)=>{for(var n in t)Ql(r,n,{get:t[n],enumerable:!0})},v0=(r,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of x0(t))!y0.call(r,s)&&s!==n&&Ql(r,s,{get:()=>t[s],enumerable:!(i=g0(t,s))||i.enumerable});return r};var _0=r=>v0(Ql({},"__esModule",{value:!0}),r);var Bg={};ku(Bg,{start:()=>Fg});var Sf=0,Gh=1,bf=2;var kh=1,Nc=2,qi=3,cr=0,hn=1,St=2,dr=0,Qr=1,pr=2,Vh=3,Hh=4,wf=5,Dr=100,Tf=101,Ef=102,Af=103,Cf=104,Rf=200,If=201,Pf=202,Df=203,nc=204,ic=205,Lf=206,Uf=207,Nf=208,Ff=209,Bf=210,Of=211,zf=212,Gf=213,kf=214,Fc=0,Bc=1,Oc=2,es=3,zc=4,Gc=5,kc=6,Vc=7,Wh=0,Vf=1,Hf=2,mr=0,Wf=1,Xf=2,qf=3,Hc=4,Yf=5,Zf=6,$f=7;var Xh=300,ss=301,os=302,Wc=303,Xc=304,ia=306,Lr=1e3,Pr=1001,rc=1002,In=1003,Jf=1004;var ra=1005;var Pi=1006,qc=1007;var Gr=1008;var Ui=1009,qh=1010,Yh=1011,js=1012,Yc=1013,kr=1014,Ni=1015,Qs=1016,Zc=1017,$c=1018,eo=1020,Zh=35902,$h=35899,Jh=1021,Kh=1022,vi=1023,ks=1026,to=1027,Jc=1028,Kc=1029,jh=1030,jc=1031;var Qc=1033,sa=33776,oa=33777,aa=33778,ca=33779,el=35840,tl=35841,nl=35842,il=35843,rl=36196,sl=37492,ol=37496,cl=37808,ll=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,yl=37818,vl=37819,_l=37820,Ml=37821,Sl=36492,bl=36494,wl=36495,Tl=36283,El=36284,Al=36285,Cl=36286;var Co=2300,sc=2301,ec=2302,Rh=2400,Ih=2401,Ph=2402;var Kf=3200,jf=3201;var Qh=0,Qf=1,_i="",Mn="srgb",ts="srgb-linear",Ro="linear",Lt="srgb";var jr=7680;var Dh=519,ed=512,td=513,nd=514,eu=515,id=516,rd=517,sd=518,od=519,oc=35044,tu=35048;var nu="300 es",Ii=2e3,Io=2001;var lr=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(n);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,ac=180/Math.PI;function or(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[n&63|128]+An[n>>8&255]+"-"+An[n>>16&255]+An[n>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function _t(r,t,n){return Math.max(t,Math.min(n,r))}function M0(r,t){return(r%t+t)%t}function th(r,t,n){return(1-n)*r+n*t}function ki(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Nt(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ye=class r{constructor(t=0,n=0){r.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=_t(this.x,t.x,n.x),this.y=_t(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=_t(this.x,t,n),this.y=_t(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(_t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,o,a,c){let l=i[s+0],h=i[s+1],f=i[s+2],u=i[s+3],d=o[a+0],p=o[a+1],x=o[a+2],y=o[a+3];if(c===0){t[n+0]=l,t[n+1]=h,t[n+2]=f,t[n+3]=u;return}if(c===1){t[n+0]=d,t[n+1]=p,t[n+2]=x,t[n+3]=y;return}if(u!==y||l!==d||h!==p||f!==x){let g=1-c,m=l*d+h*p+f*x+u*y,v=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let E=Math.sqrt(S),R=Math.atan2(E,m*v);g=Math.sin(g*R)/E,c=Math.sin(c*R)/E}let M=c*v;if(l=l*g+d*M,h=h*g+p*M,f=f*g+x*M,u=u*g+y*M,g===1-c){let E=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=E,h*=E,f*=E,u*=E}}t[n]=l,t[n+1]=h,t[n+2]=f,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,o,a){let c=i[s],l=i[s+1],h=i[s+2],f=i[s+3],u=o[a],d=o[a+1],p=o[a+2],x=o[a+3];return t[n]=c*x+f*u+l*p-h*d,t[n+1]=l*x+f*d+h*u-c*p,t[n+2]=h*x+f*p+c*d-l*u,t[n+3]=f*x-c*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,o=t._z,a=t._order,c=Math.cos,l=Math.sin,h=c(i/2),f=c(s/2),u=c(o/2),d=l(i/2),p=l(s/2),x=l(o/2);switch(a){case"XYZ":this._x=d*f*u+h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u-d*p*x;break;case"YXZ":this._x=d*f*u+h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u+d*p*x;break;case"ZXY":this._x=d*f*u-h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u-d*p*x;break;case"ZYX":this._x=d*f*u-h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u+d*p*x;break;case"YZX":this._x=d*f*u+h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u-d*p*x;break;case"XZY":this._x=d*f*u-h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],o=n[8],a=n[1],c=n[5],l=n[9],h=n[2],f=n[6],u=n[10],d=i+c+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(o-h)*p,this._z=(a-s)*p}else if(i>c&&i>u){let p=2*Math.sqrt(1+i-c-u);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(o+h)/p}else if(c>u){let p=2*Math.sqrt(1+c-i-u);this._w=(o-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-i-c);this._w=(a-s)/p,this._x=(o+h)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_t(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,o=t._z,a=t._w,c=n._x,l=n._y,h=n._z,f=n._w;return this._x=i*f+a*c+s*h-o*l,this._y=s*f+a*l+o*c-i*h,this._z=o*f+a*h+i*l-s*c,this._w=a*f-i*c-s*l-o*h,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,o=this._z,a=this._w,c=a*t._w+i*t._x+s*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;let l=1-c*c;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*o+n*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,c),u=Math.sin((1-n)*f)/h,d=Math.sin(n*f)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class r{constructor(t=0,n=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Vu.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Vu.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*s,this.y=o[1]*n+o[4]*i+o[7]*s,this.z=o[2]*n+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,o=t.x,a=t.y,c=t.z,l=t.w,h=2*(a*s-c*i),f=2*(c*n-o*s),u=2*(o*i-a*n);return this.x=n+l*h+a*u-c*f,this.y=i+l*f+c*h-o*u,this.z=s+l*u+o*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s,this.y=o[1]*n+o[5]*i+o[9]*s,this.z=o[2]*n+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=_t(this.x,t.x,n.x),this.y=_t(this.y,t.y,n.y),this.z=_t(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=_t(this.x,t,n),this.y=_t(this.y,t,n),this.z=_t(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,o=t.z,a=n.x,c=n.y,l=n.z;return this.x=s*l-o*c,this.y=o*a-i*l,this.z=i*c-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(_t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new W,Vu=new Jt,yt=class r{constructor(t,n,i,s,o,a,c,l,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,o,a,c,l,h)}set(t,n,i,s,o,a,c,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=c,f[3]=n,f[4]=o,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,a=i[0],c=i[3],l=i[6],h=i[1],f=i[4],u=i[7],d=i[2],p=i[5],x=i[8],y=s[0],g=s[3],m=s[6],v=s[1],S=s[4],M=s[7],E=s[2],R=s[5],I=s[8];return o[0]=a*y+c*v+l*E,o[3]=a*g+c*S+l*R,o[6]=a*m+c*M+l*I,o[1]=h*y+f*v+u*E,o[4]=h*g+f*S+u*R,o[7]=h*m+f*M+u*I,o[2]=d*y+p*v+x*E,o[5]=d*g+p*S+x*R,o[8]=d*m+p*M+x*I,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8];return n*a*f-n*c*h-i*o*f+i*c*l+s*o*h-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8],u=f*a-c*h,d=c*l-f*o,p=h*o-a*l,x=n*u+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*h-f*i)*y,t[2]=(c*i-s*a)*y,t[3]=d*y,t[4]=(f*n-s*l)*y,t[5]=(s*o-c*n)*y,t[6]=p*y,t[7]=(i*l-h*n)*y,t[8]=(a*n-i*o)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,o,a,c){let l=Math.cos(o),h=Math.sin(o);return this.set(i*l,i*h,-i*(l*a+h*c)+a+t,-s*h,s*l,-s*(-h*a+l*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(ih.makeScale(t,n)),this}rotate(t){return this.premultiply(ih.makeRotation(-t)),this}translate(t,n){return this.premultiply(ih.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ih=new yt;function iu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Vs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ad(){let r=Vs("canvas");return r.style.display="block",r}var Hu={};function Hs(r){r in Hu||(Hu[r]=!0,console.warn(r))}function cd(r,t,n){return new Promise(function(i,s){function o(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}var Wu=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){let r={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Lt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[ts]:{primaries:t,whitePoint:i,transfer:Ro,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:Lt,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),r}var Ct=S0();function ar(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ss,cc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=Vs("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Vs("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=ar(o[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ar(n[i]/255)*255):n[i]=ar(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b0=0,Ws=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?o.push(rh(s[a].image)):o.push(rh(s[a]))}else o=rh(s);i.url=o}return n||(t.images[this.uuid]=i),i}};function rh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?cc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,sh=new W,Sn=class r extends lr{constructor(t=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=Pr,s=Pr,o=Pi,a=Gr,c=vi,l=Ui,h=r.DEFAULT_ANISOTROPY,f=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=or(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case Pr:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case Pr:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Xh;Sn.DEFAULT_ANISOTROPY=1;var zt=class r{constructor(t=0,n=0,i=0,s=1){r.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,o,l=t.elements,h=l[0],f=l[4],u=l[8],d=l[1],p=l[5],x=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(h+1)/2,M=(p+1)/2,E=(m+1)/2,R=(f+d)/4,I=(u+y)/4,A=(x+g)/4;return S>M&&S>E?S<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(S),s=R/i,o=I/i):M>E?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=R/s,o=A/s):E<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),i=I/o,s=A/o),this.set(i,s,o,n),this}let v=Math.sqrt((g-x)*(g-x)+(u-y)*(u-y)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(u-y)/v,this.z=(d-f)/v,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=_t(this.x,t.x,n.x),this.y=_t(this.y,t.y,n.y),this.z=_t(this.z,t.z,n.z),this.w=_t(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=_t(this.x,t,n),this.y=_t(this.y,t,n),this.z=_t(this.z,t,n),this.w=_t(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends lr{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new zt(0,0,t,n),this.scissorTest=!1,this.viewport=new zt(0,0,t,n);let s={width:t,height:n,depth:i.depth},o=new Sn(s);this.textures=[];let a=i.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Ws(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends lc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Po=class extends Sn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends Sn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(t=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Ai.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Ai.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Ai.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(o,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Ea.subVectors(this.max,mo),bs.subVectors(t.a,mo),ws.subVectors(t.b,mo),Ts.subVectors(t.c,mo),Tr.subVectors(ws,bs),Er.subVectors(Ts,ws),Zr.subVectors(bs,Ts);let n=[0,-Tr.z,Tr.y,0,-Er.z,Er.y,0,-Zr.z,Zr.y,Tr.z,0,-Tr.x,Er.z,0,-Er.x,Zr.z,0,-Zr.x,-Tr.y,Tr.x,0,-Er.y,Er.x,0,-Zr.y,Zr.x,0];return!oh(n,bs,ws,Ts,Ea)||(n=[1,0,0,0,1,0,0,0,1],!oh(n,bs,ws,Ts,Ea))?!1:(Aa.crossVectors(Tr,Er),n=[Aa.x,Aa.y,Aa.z],oh(n,bs,ws,Ts,Ea))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(er),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},er=[new W,new W,new W,new W,new W,new W,new W,new W],Ai=new W,Ta=new yi,bs=new W,ws=new W,Ts=new W,Tr=new W,Er=new W,Zr=new W,mo=new W,Ea=new W,Aa=new W,$r=new W;function oh(r,t,n,i,s){for(let o=0,a=r.length-3;o<=a;o+=3){$r.fromArray(r,o);let c=s.x*Math.abs($r.x)+s.y*Math.abs($r.y)+s.z*Math.abs($r.z),l=t.dot($r),h=n.dot($r),f=i.dot($r);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>c)return!1}return!0}var T0=new yi,go=new W,ah=new W,Hi=class{constructor(t=new W,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):T0.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let n=go.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(ah)),this.expandByPoint(go.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tr=new W,ch=new W,Ca=new W,Ar=new W,lh=new W,Ra=new W,hh=new W,Xs=class{constructor(t=new W,n=new W(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=tr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(tr.copy(this.origin).addScaledVector(this.direction,n),tr.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){ch.copy(t).add(n).multiplyScalar(.5),Ca.copy(n).sub(t).normalize(),Ar.copy(this.origin).sub(ch);let o=t.distanceTo(n)*.5,a=-this.direction.dot(Ca),c=Ar.dot(this.direction),l=-Ar.dot(Ca),h=Ar.lengthSq(),f=Math.abs(1-a*a),u,d,p,x;if(f>0)if(u=a*l-c,d=a*c-l,x=o*f,u>=0)if(d>=-x)if(d<=x){let y=1/f;u*=y,d*=y,p=u*(u+a*d+2*c)+d*(a*u+d+2*l)+h}else d=o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;else d=-o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;else d<=-x?(u=Math.max(0,-(-a*o+c)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+h):d<=x?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+h):(u=Math.max(0,-(a*o+c)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ch).addScaledVector(Ca,d),p}intersectSphere(t,n){tr.subVectors(t.center,this.origin);let i=tr.dot(this.direction),s=tr.dot(tr)-i*i,o=t.radius*t.radius;if(s>o)return null;let a=Math.sqrt(o-s),c=i-a,l=i+a;return l<0?null:c<0?this.at(l,n):this.at(c,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,o,a,c,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),f>=0?(o=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(o=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),u>=0?(c=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(c=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,tr)!==null}intersectTriangle(t,n,i,s,o){lh.subVectors(n,t),Ra.subVectors(i,t),hh.crossVectors(lh,Ra);let a=this.direction.dot(hh),c;if(a>0){if(s)return null;c=1}else if(a<0)c=-1,a=-a;else return null;Ar.subVectors(this.origin,t);let l=c*this.direction.dot(Ra.crossVectors(Ar,Ra));if(l<0)return null;let h=c*this.direction.dot(lh.cross(Ar));if(h<0||l+h>a)return null;let f=-c*Ar.dot(hh);return f<0?null:this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class r{constructor(t,n,i,s,o,a,c,l,h,f,u,d,p,x,y,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,o,a,c,l,h,f,u,d,p,x,y,g)}set(t,n,i,s,o,a,c,l,h,f,u,d,p,x,y,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=s,m[1]=o,m[5]=a,m[9]=c,m[13]=l,m[2]=h,m[6]=f,m[10]=u,m[14]=d,m[3]=p,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),o=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,o=t.z,a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){let d=a*f,p=a*u,x=c*f,y=c*u;n[0]=l*f,n[4]=-l*u,n[8]=h,n[1]=p+x*h,n[5]=d-y*h,n[9]=-c*l,n[2]=y-d*h,n[6]=x+p*h,n[10]=a*l}else if(t.order==="YXZ"){let d=l*f,p=l*u,x=h*f,y=h*u;n[0]=d+y*c,n[4]=x*c-p,n[8]=a*h,n[1]=a*u,n[5]=a*f,n[9]=-c,n[2]=p*c-x,n[6]=y+d*c,n[10]=a*l}else if(t.order==="ZXY"){let d=l*f,p=l*u,x=h*f,y=h*u;n[0]=d-y*c,n[4]=-a*u,n[8]=x+p*c,n[1]=p+x*c,n[5]=a*f,n[9]=y-d*c,n[2]=-a*h,n[6]=c,n[10]=a*l}else if(t.order==="ZYX"){let d=a*f,p=a*u,x=c*f,y=c*u;n[0]=l*f,n[4]=x*h-p,n[8]=d*h+y,n[1]=l*u,n[5]=y*h+d,n[9]=p*h-x,n[2]=-h,n[6]=c*l,n[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,x=c*l,y=c*h;n[0]=l*f,n[4]=y-d*u,n[8]=x*u+p,n[1]=u,n[5]=a*f,n[9]=-c*f,n[2]=-h*f,n[6]=p*u+x,n[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,p=a*h,x=c*l,y=c*h;n[0]=l*f,n[4]=-u,n[8]=h*f,n[1]=d*u+y,n[5]=a*f,n[9]=p*u-x,n[2]=x*u-p,n[6]=c*f,n[10]=y*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E0,t,A0)}lookAt(t,n,i){let s=this.elements;return Qn.subVectors(t,n),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Cr.crossVectors(i,Qn),Cr.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Cr.crossVectors(i,Qn)),Cr.normalize(),Ia.crossVectors(Qn,Cr),s[0]=Cr.x,s[4]=Ia.x,s[8]=Qn.x,s[1]=Cr.y,s[5]=Ia.y,s[9]=Qn.y,s[2]=Cr.z,s[6]=Ia.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,a=i[0],c=i[4],l=i[8],h=i[12],f=i[1],u=i[5],d=i[9],p=i[13],x=i[2],y=i[6],g=i[10],m=i[14],v=i[3],S=i[7],M=i[11],E=i[15],R=s[0],I=s[4],A=s[8],b=s[12],_=s[1],C=s[5],B=s[9],z=s[13],G=s[2],V=s[6],ee=s[10],ce=s[14],ie=s[3],_e=s[7],j=s[11],te=s[15];return o[0]=a*R+c*_+l*G+h*ie,o[4]=a*I+c*C+l*V+h*_e,o[8]=a*A+c*B+l*ee+h*j,o[12]=a*b+c*z+l*ce+h*te,o[1]=f*R+u*_+d*G+p*ie,o[5]=f*I+u*C+d*V+p*_e,o[9]=f*A+u*B+d*ee+p*j,o[13]=f*b+u*z+d*ce+p*te,o[2]=x*R+y*_+g*G+m*ie,o[6]=x*I+y*C+g*V+m*_e,o[10]=x*A+y*B+g*ee+m*j,o[14]=x*b+y*z+g*ce+m*te,o[3]=v*R+S*_+M*G+E*ie,o[7]=v*I+S*C+M*V+E*_e,o[11]=v*A+S*B+M*ee+E*j,o[15]=v*b+S*z+M*ce+E*te,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],o=t[12],a=t[1],c=t[5],l=t[9],h=t[13],f=t[2],u=t[6],d=t[10],p=t[14],x=t[3],y=t[7],g=t[11],m=t[15];return x*(+o*l*u-s*h*u-o*c*d+i*h*d+s*c*p-i*l*p)+y*(+n*l*p-n*h*d+o*a*d-s*a*p+s*h*f-o*l*f)+g*(+n*h*u-n*c*p-o*a*u+i*a*p+o*c*f-i*h*f)+m*(-s*c*f-n*l*u+n*c*d+s*a*u-i*a*d+i*l*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8],u=t[9],d=t[10],p=t[11],x=t[12],y=t[13],g=t[14],m=t[15],v=u*g*h-y*d*h+y*l*p-c*g*p-u*l*m+c*d*m,S=x*d*h-f*g*h-x*l*p+a*g*p+f*l*m-a*d*m,M=f*y*h-x*u*h+x*c*p-a*y*p-f*c*m+a*u*m,E=x*u*l-f*y*l-x*c*d+a*y*d+f*c*g-a*u*g,R=n*v+i*S+s*M+o*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=v*I,t[1]=(y*d*o-u*g*o-y*s*p+i*g*p+u*s*m-i*d*m)*I,t[2]=(c*g*o-y*l*o+y*s*h-i*g*h-c*s*m+i*l*m)*I,t[3]=(u*l*o-c*d*o-u*s*h+i*d*h+c*s*p-i*l*p)*I,t[4]=S*I,t[5]=(f*g*o-x*d*o+x*s*p-n*g*p-f*s*m+n*d*m)*I,t[6]=(x*l*o-a*g*o-x*s*h+n*g*h+a*s*m-n*l*m)*I,t[7]=(a*d*o-f*l*o+f*s*h-n*d*h-a*s*p+n*l*p)*I,t[8]=M*I,t[9]=(x*u*o-f*y*o-x*i*p+n*y*p+f*i*m-n*u*m)*I,t[10]=(a*y*o-x*c*o+x*i*h-n*y*h-a*i*m+n*c*m)*I,t[11]=(f*c*o-a*u*o-f*i*h+n*u*h+a*i*p-n*c*p)*I,t[12]=E*I,t[13]=(f*y*s-x*u*s+x*i*d-n*y*d-f*i*g+n*u*g)*I,t[14]=(x*c*s-a*y*s-x*i*l+n*y*l+a*i*g-n*c*g)*I,t[15]=(a*u*s-f*c*s+f*i*l-n*u*l-a*i*d+n*c*d)*I,this}scale(t){let n=this.elements,i=t.x,s=t.y,o=t.z;return n[0]*=i,n[4]*=s,n[8]*=o,n[1]*=i,n[5]*=s,n[9]*=o,n[2]*=i,n[6]*=s,n[10]*=o,n[3]*=i,n[7]*=s,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),o=1-i,a=t.x,c=t.y,l=t.z,h=o*a,f=o*c;return this.set(h*a+i,h*c-s*l,h*l+s*c,0,h*c+s*l,f*c+i,f*l-s*a,0,h*l-s*c,f*l+s*a,o*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,o=n._x,a=n._y,c=n._z,l=n._w,h=o+o,f=a+a,u=c+c,d=o*h,p=o*f,x=o*u,y=a*f,g=a*u,m=c*u,v=l*h,S=l*f,M=l*u,E=i.x,R=i.y,I=i.z;return s[0]=(1-(y+m))*E,s[1]=(p+M)*E,s[2]=(x-S)*E,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(d+m))*R,s[6]=(g+v)*R,s[7]=0,s[8]=(x+S)*I,s[9]=(g-v)*I,s[10]=(1-(d+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,o=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ci.copy(this);let h=1/o,f=1/a,u=1/c;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=f,Ci.elements[5]*=f,Ci.elements[6]*=f,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,n.setFromRotationMatrix(Ci),i.x=o,i.y=a,i.z=c,this}makePerspective(t,n,i,s,o,a,c=Ii,l=!1){let h=this.elements,f=2*o/(n-t),u=2*o/(i-s),d=(n+t)/(n-t),p=(i+s)/(i-s),x,y;if(l)x=o/(a-o),y=a*o/(a-o);else if(c===Ii)x=-(a+o)/(a-o),y=-2*a*o/(a-o);else if(c===Io)x=-a/(a-o),y=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,i,s,o,a,c=Ii,l=!1){let h=this.elements,f=2/(n-t),u=2/(i-s),d=-(n+t)/(n-t),p=-(i+s)/(i-s),x,y;if(l)x=1/(a-o),y=a/(a-o);else if(c===Ii)x=-2/(a-o),y=-(a+o)/(a-o);else if(c===Io)x=-1/(a-o),y=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=x,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Es=new W,Ci=new ut,E0=new W(0,0,0),A0=new W(1,1,1),Cr=new W,Ia=new W,Qn=new W,qu=new ut,Yu=new Jt,Fn=class r{constructor(t=0,n=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,o=s[0],a=s[4],c=s[8],l=s[1],h=s[5],f=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C0=0,Zu=new W,As=new Jt,nr=new ut,Pa=new W,xo=new W,R0=new W,I0=new Jt,$u=new W(1,0,0),Ju=new W(0,1,0),Ku=new W(0,0,1),ju={type:"added"},P0={type:"removed"},Cs={type:"childadded",child:null},uh={type:"childremoved",child:null},Bt=class r extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new W,n=new Fn,i=new Jt,s=new W(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new yt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return As.setFromAxisAngle(t,n),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,n){return As.setFromAxisAngle(t,n),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis($u,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,n){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis($u,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Pa.copy(t):Pa.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(xo,Pa,this.up):nr.lookAt(Pa,xo,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),As.setFromRotationMatrix(nr),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ju),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(P0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nr.multiply(t.parent.matrixWorld)),t.applyMatrix4(nr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ju),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,I0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(o(t.materials,this.material[l]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(o(t.animations,l))}}if(n){let c=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(c){let l=[];for(let h in c){let f=c[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new W(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new W,ir=new W,fh=new W,rr=new W,Rs=new W,Is=new W,Qu=new W,dh=new W,ph=new W,mh=new W,gh=new zt,xh=new zt,yh=new zt,sr=class r{constructor(t=new W,n=new W,i=new W){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Ri.subVectors(t,n),s.cross(Ri);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,n,i,s,o){Ri.subVectors(s,n),ir.subVectors(i,n),fh.subVectors(t,n);let a=Ri.dot(Ri),c=Ri.dot(ir),l=Ri.dot(fh),h=ir.dot(ir),f=ir.dot(fh),u=a*h-c*c;if(u===0)return o.set(0,0,0),null;let d=1/u,p=(h*l-c*f)*d,x=(a*f-c*l)*d;return o.set(1-p-x,x,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(t,n,i,s,o,a,c,l){return this.getBarycoord(t,n,i,s,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,rr.x),l.addScaledVector(a,rr.y),l.addScaledVector(c,rr.z),l)}static getInterpolatedAttribute(t,n,i,s,o,a){return gh.setScalar(0),xh.setScalar(0),yh.setScalar(0),gh.fromBufferAttribute(t,n),xh.fromBufferAttribute(t,i),yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gh,o.x),a.addScaledVector(xh,o.y),a.addScaledVector(yh,o.z),a}static isFrontFacing(t,n,i,s){return Ri.subVectors(i,n),ir.subVectors(t,n),Ri.cross(ir).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ri.cross(ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return r.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,o){return r.getInterpolation(t,this.a,this.b,this.c,n,i,s,o)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,o=this.c,a,c;Rs.subVectors(s,i),Is.subVectors(o,i),dh.subVectors(t,i);let l=Rs.dot(dh),h=Is.dot(dh);if(l<=0&&h<=0)return n.copy(i);ph.subVectors(t,s);let f=Rs.dot(ph),u=Is.dot(ph);if(f>=0&&u<=f)return n.copy(s);let d=l*u-f*h;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(Rs,a);mh.subVectors(t,o);let p=Rs.dot(mh),x=Is.dot(mh);if(x>=0&&p<=x)return n.copy(o);let y=p*h-l*x;if(y<=0&&h>=0&&x<=0)return c=h/(h-x),n.copy(i).addScaledVector(Is,c);let g=f*x-p*u;if(g<=0&&u-f>=0&&p-x>=0)return Qu.subVectors(o,s),c=(u-f)/(u-f+(p-x)),n.copy(s).addScaledVector(Qu,c);let m=1/(g+y+d);return a=y*m,c=d*m,n.copy(i).addScaledVector(Rs,a).addScaledVector(Is,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Da={h:0,s:0,l:0};function vh(r,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(t-r)*6*n:n<1/2?t:n<2/3?r+(t-r)*6*(2/3-n):r}var Be=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ct.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=Ct.workingColorSpace){return this.r=t,this.g=n,this.b=i,Ct.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=Ct.workingColorSpace){if(t=M0(t,1),n=_t(n,0,1),i=_t(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=vh(a,o,t+1/3),this.g=vh(a,o,t),this.b=vh(a,o,t-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(t,n=Mn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Mn){let i=ld[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Ct.workingToColorSpace(Cn.copy(this),t),Math.round(_t(Cn.r*255,0,255))*65536+Math.round(_t(Cn.g*255,0,255))*256+Math.round(_t(Cn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ct.workingColorSpace){Ct.workingToColorSpace(Cn.copy(this),n);let i=Cn.r,s=Cn.g,o=Cn.b,a=Math.max(i,s,o),c=Math.min(i,s,o),l,h,f=(c+a)/2;if(c===a)l=0,h=0;else{let u=a-c;switch(h=f<=.5?u/(a+c):u/(2-a-c),a){case i:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-i)/u+2;break;case o:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,n=Ct.workingColorSpace){return Ct.workingToColorSpace(Cn.copy(this),n),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Mn){Ct.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,i=Cn.g,s=Cn.b;return t!==Mn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Rr),this.setHSL(Rr.h+t,Rr.s+n,Rr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Rr),t.getHSL(Da);let i=th(Rr.h,Da.h,n),s=th(Rr.s,Da.s,n),o=th(Rr.l,Da.l,n);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*s,this.g=o[1]*n+o[4]*i+o[7]*s,this.b=o[2]*n+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Be;Be.NAMES=ld;var D0=0,Di=class extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Qr,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(i.blending=this.blending),this.side!==cr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==ic&&(i.blendDst=this.blendDst),this.blendEquation!==Dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}if(n){let o=s(t.textures),a=s(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new W,La=new ye,L0=0,Ft=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L0++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=oc,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)La.fromBufferAttribute(this,n),La.applyMatrix3(t),this.setXY(n,La.x,La.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix3(t),this.setXYZ(n,on.x,on.y,on.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix4(t),this.setXYZ(n,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyNormalMatrix(t),this.setXYZ(n,on.x,on.y,on.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.transformDirection(t),this.setXYZ(n,on.x,on.y,on.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=ki(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Nt(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=ki(n,this.array)),n}setX(t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=ki(n,this.array)),n}setY(t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=ki(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=ki(n,this.array)),n}setW(t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Nt(n,this.array),i=Nt(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,o){return t*=this.itemSize,this.normalized&&(n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array),o=Nt(o,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}};var Lo=class extends Ft{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Uo=class extends Ft{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var qe=class extends Ft{constructor(t,n,i){super(new Float32Array(t),n,i)}},U0=0,gi=new ut,_h=new Bt,Ps=new W,ei=new yi,yo=new yi,pn=new W,dt=class r extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?Uo:Lo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new yt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,n,i){return gi.makeTranslation(t,n,i),this.applyMatrix4(gi),this}scale(t,n,i){return gi.makeScale(t,n,i),this.applyMatrix4(gi),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let o=t[s];n.setXYZ(s,o.x,o.y,o.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let o=n[i];ei.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){let c=n[o];yo.setFromBufferAttribute(c),this.morphTargetsRelative?(pn.addVectors(ei.min,yo.min),ei.expandByPoint(pn),pn.addVectors(ei.max,yo.max),ei.expandByPoint(pn)):(ei.expandByPoint(yo.min),ei.expandByPoint(yo.max))}ei.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)pn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(pn));if(n)for(let o=0,a=n.length;o<a;o++){let c=n[o],l=this.morphTargetsRelative;for(let h=0,f=c.count;h<f;h++)pn.fromBufferAttribute(c,h),l&&(Ps.fromBufferAttribute(t,h),pn.add(Ps)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),c=[],l=[];for(let A=0;A<i.count;A++)c[A]=new W,l[A]=new W;let h=new W,f=new W,u=new W,d=new ye,p=new ye,x=new ye,y=new W,g=new W;function m(A,b,_){h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(o,A),p.fromBufferAttribute(o,b),x.fromBufferAttribute(o,_),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(y.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(C),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(C),c[A].add(y),c[b].add(y),c[_].add(y),l[A].add(g),l[b].add(g),l[_].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,b=v.length;A<b;++A){let _=v[A],C=_.start,B=_.count;for(let z=C,G=C+B;z<G;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new W,M=new W,E=new W,R=new W;function I(A){E.fromBufferAttribute(s,A),R.copy(E);let b=c[A];S.copy(b),S.sub(E.multiplyScalar(E.dot(b))).normalize(),M.crossVectors(R,b);let C=M.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,C)}for(let A=0,b=v.length;A<b;++A){let _=v[A],C=_.start,B=_.count;for(let z=C,G=C+B;z<G;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new W,o=new W,a=new W,c=new W,l=new W,h=new W,f=new W,u=new W;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,g),c.add(f),l.add(f),h.add(f),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)pn.fromBufferAttribute(t,n),pn.normalize(),t.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function t(c,l){let h=c.array,f=c.itemSize,u=c.normalized,d=new h.constructor(l.length*f),p=0,x=0;for(let y=0,g=l.length;y<g;y++){c.isInterleavedBufferAttribute?p=l[y]*c.data.stride+c.offset:p=l[y]*f;for(let m=0;m<f;m++)d[x++]=h[p++]}return new Ft(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new r,i=this.index.array,s=this.attributes;for(let c in s){let l=s[c],h=t(l,i);n.setAttribute(c,h)}let o=this.morphAttributes;for(let c in o){let l=[],h=o[c];for(let f=0,u=h.length;f<u;f++){let d=h[f],p=t(d,i);l.push(p)}n.morphAttributes[c]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let h=a[c];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},o=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(n))}let o=t.morphAttributes;for(let h in o){let f=[],u=o[h];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(n));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new ut,Jr=new Xs,Ua=new Hi,tf=new W,Na=new W,Fa=new W,Ba=new W,Mh=new W,Oa=new W,nf=new W,za=new W,Pe=class extends Bt{constructor(t=new dt,n=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Oa.set(0,0,0);for(let l=0,h=o.length;l<h;l++){let f=c[l],u=o[l];f!==0&&(Mh.fromBufferAttribute(u,t),a?Oa.addScaledVector(Mh,f):Oa.addScaledVector(Mh.sub(n),f))}n.add(Oa)}return n}raycast(t,n){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(o),Jr.copy(t.ray).recast(t.near),!(Ua.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Ua,tf)===null||Jr.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(ef.copy(o).invert(),Jr.copy(t.ray).applyMatrix4(ef),!(i.boundingBox!==null&&Jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Jr)))}_computeIntersections(t,n,i){let s,o=this.geometry,a=this.material,c=o.index,l=o.attributes.position,h=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let g=d[x],m=a[g.materialIndex],v=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,E=S;M<E;M+=3){let R=c.getX(M),I=c.getX(M+1),A=c.getX(M+2);s=Ga(this,m,t,i,h,f,u,R,I,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let v=c.getX(g),S=c.getX(g+1),M=c.getX(g+2);s=Ga(this,a,t,i,h,f,u,v,S,M),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let g=d[x],m=a[g.materialIndex],v=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,E=S;M<E;M+=3){let R=M,I=M+1,A=M+2;s=Ga(this,m,t,i,h,f,u,R,I,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let v=g,S=g+1,M=g+2;s=Ga(this,a,t,i,h,f,u,v,S,M),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function N0(r,t,n,i,s,o,a,c){let l;if(t.side===hn?l=i.intersectTriangle(a,o,s,!0,c):l=i.intersectTriangle(s,o,a,t.side===cr,c),l===null)return null;za.copy(c),za.applyMatrix4(r.matrixWorld);let h=n.ray.origin.distanceTo(za);return h<n.near||h>n.far?null:{distance:h,point:za.clone(),object:r}}function Ga(r,t,n,i,s,o,a,c,l,h){r.getVertexPosition(c,Na),r.getVertexPosition(l,Fa),r.getVertexPosition(h,Ba);let f=N0(r,t,n,i,Na,Fa,Ba,nf);if(f){let u=new W;sr.getBarycoord(nf,Na,Fa,Ba,u),s&&(f.uv=sr.getInterpolatedAttribute(s,c,l,h,u,new ye)),o&&(f.uv1=sr.getInterpolatedAttribute(o,c,l,h,u,new ye)),a&&(f.normal=sr.getInterpolatedAttribute(a,c,l,h,u,new W),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:c,b:l,c:h,normal:new W,materialIndex:0};sr.getNormal(Na,Fa,Ba,d.normal),f.face=d,f.barycoord=u}return f}var ve=class r extends dt{constructor(t=1,n=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};let c=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);let l=[],h=[],f=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,n,t,a,o,0),x("z","y","x",1,-1,i,n,-t,a,o,1),x("x","z","y",1,1,t,i,n,s,a,2),x("x","z","y",1,-1,t,i,-n,s,a,3),x("x","y","z",1,-1,t,n,i,s,o,4),x("x","y","z",-1,-1,t,n,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(u,2));function x(y,g,m,v,S,M,E,R,I,A,b){let _=M/I,C=E/A,B=M/2,z=E/2,G=R/2,V=I+1,ee=A+1,ce=0,ie=0,_e=new W;for(let j=0;j<ee;j++){let te=j*C-z;for(let q=0;q<V;q++){let le=q*_-B;_e[y]=le*v,_e[g]=te*S,_e[m]=G,h.push(_e.x,_e.y,_e.z),_e[y]=0,_e[g]=0,_e[m]=R>0?1:-1,f.push(_e.x,_e.y,_e.z),u.push(q/I),u.push(1-j/A),ce+=1}}for(let j=0;j<A;j++)for(let te=0;te<I;te++){let q=d+te+V*j,le=d+te+V*(j+1),xe=d+(te+1)+V*(j+1),F=d+(te+1)+V*j;l.push(q,le,F),l.push(le,xe,F),ie+=6}c.addGroup(p,ie,b),p+=ie,d+=ce}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function as(r){let t={};for(let n in r){t[n]={};for(let i in r[n]){let s=r[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function Pn(r){let t={};for(let n=0;n<r.length;n++){let i=as(r[n]);for(let s in i)t[s]=i[s]}return t}function F0(r){let t=[];for(let n=0;n<r.length;n++)t.push(r[n].clone());return t}function ru(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ct.workingColorSpace}var hd={clone:as,merge:Pn},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=F0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},No=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new W,rf=new ye,sf=new ye,Rn=class extends No{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ac*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ac*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-t/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ir.x,Ir.y).multiplyScalar(-t/Ir.z)}getViewSize(t,n){return this.getViewBounds(t,rf,sf),n.subVectors(sf,rf)}setViewOffset(t,n,i,s,o,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(eh*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,o=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*s/l,n-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ds=-90,Ls=1,uc=class extends Bt{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ds,Ls,t,n);s.layers=this.layers,this.add(s);let o=new Rn(Ds,Ls,t,n);o.layers=this.layers,this.add(o);let a=new Rn(Ds,Ls,t,n);a.layers=this.layers,this.add(a);let c=new Rn(Ds,Ls,t,n);c.layers=this.layers,this.add(c);let l=new Rn(Ds,Ls,t,n);l.layers=this.layers,this.add(l);let h=new Rn(Ds,Ls,t,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,o,a,c,l]=n;for(let h of n)this.remove(h);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of n)this.add(h),h.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,c,l,h,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,o),t.setRenderTarget(i,1,s),t.render(n,a),t.setRenderTarget(i,2,s),t.render(n,c),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,h),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(n,f),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Fo=class extends Sn{constructor(t=[],n=ss,i,s,o,a,c,l,h,f){super(t,n,i,s,o,a,c,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fc=class extends xi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),o=new Kt({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:dr});o.uniforms.tEquirect.value=n;let a=new Pe(s,o),c=n.minFilter;return n.minFilter===Gr&&(n.minFilter=Pi),new uc(1,10,this).update(t,a),n.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(o)}},gt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},z0={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,o=null,a=null,c=this._targetRay,l=this._grip,h=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let y of t.hand.values()){let g=n.getJointPose(y,i),m=this._getHandJoint(h,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,x=.005;h.inputState.pinching&&d>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=n.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Li=class r{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(t),this.near=n,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nn=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Bo=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=or()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=or()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new W,Ys=class r{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix4(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Nn.fromBufferAttribute(this,n),Nn.applyNormalMatrix(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Nn.fromBufferAttribute(this,n),Nn.transformDirection(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=ki(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Nt(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=ki(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=ki(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=ki(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=ki(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Nt(n,this.array),i=Nt(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array),o=Nt(o,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[s+o])}return new Ft(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cn=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,vo=new W,Ns=new W,Fs=new W,Bs=new ye,_o=new ye,ud=new ut,ka=new W,Mo=new W,Va=new W,of=new ye,Sh=new ye,af=new ye,an=class extends Bt{constructor(t=new cn){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new dt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bo(n,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Ys(i,3,0,!1)),Us.setAttribute("uv",new Ys(i,2,3,!1))}this.geometry=Us,this.material=t,this.center=new ye(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Fs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let a=this.center;Ha(ka.set(-.5,-.5,0),Fs,a,Ns,s,o),Ha(Mo.set(.5,-.5,0),Fs,a,Ns,s,o),Ha(Va.set(.5,.5,0),Fs,a,Ns,s,o),of.set(0,0),Sh.set(1,0),af.set(1,1);let c=t.ray.intersectTriangle(ka,Mo,Va,!1,vo);if(c===null&&(Ha(Mo.set(-.5,.5,0),Fs,a,Ns,s,o),Sh.set(0,1),c=t.ray.intersectTriangle(ka,Va,Mo,!1,vo),c===null))return;let l=t.ray.origin.distanceTo(vo);l<t.near||l>t.far||n.push({distance:l,point:vo.clone(),uv:sr.getInterpolation(vo,ka,Mo,Va,of,Sh,af,new ye),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ha(r,t,n,i,s,o){Bs.subVectors(r,n).addScalar(.5).multiply(i),s!==void 0?(_o.x=o*Bs.x-s*Bs.y,_o.y=s*Bs.x+o*Bs.y):_o.copy(Bs),r.copy(t),r.x+=_o.x,r.y+=_o.y,r.applyMatrix4(ud)}var dc=class extends Sn{constructor(t=null,n=1,i=1,s,o,a,c,l,h=In,f=In,u,d){super(null,a,c,l,h,f,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends Ft{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new ut,cf=new ut,Wa=[],lf=new yi,G0=new ut,So=new Pe,bo=new Hi,mn=class extends Pe{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,G0)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Os),lf.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(lf)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Os),bo.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(bo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),t.ray.intersectsSphere(bo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Os),cf.multiplyMatrices(i,Os),So.matrixWorld=cf,So.raycast(t,Wa);for(let a=0,c=Wa.length;a<c;a++){let l=Wa[a];l.instanceId=o,l.object=this,n.push(l)}Wa.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(s*this.count),s,this.count,Jc,Ni));let o=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let c=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=c,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bh=new W,k0=new W,V0=new yt,Gi=class{constructor(t=new W(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=bh.subVectors(i,n).cross(k0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(bh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||V0.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kr=new Hi,H0=new ye(.5,.5),Xa=new W,Nr=class{constructor(t=new Gi,n=new Gi,i=new Gi,s=new Gi,o=new Gi,a=new Gi){this.planes=[t,n,i,s,o,a]}set(t,n,i,s,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(s),c[4].copy(o),c[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ii,i=!1){let s=this.planes,o=t.elements,a=o[0],c=o[1],l=o[2],h=o[3],f=o[4],u=o[5],d=o[6],p=o[7],x=o[8],y=o[9],g=o[10],m=o[11],v=o[12],S=o[13],M=o[14],E=o[15];if(s[0].setComponents(h-a,p-f,m-x,E-v).normalize(),s[1].setComponents(h+a,p+f,m+x,E+v).normalize(),s[2].setComponents(h+c,p+u,m+y,E+S).normalize(),s[3].setComponents(h-c,p-u,m-y,E-S).normalize(),i)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(h-l,p-d,m-g,E-M).normalize();else if(s[4].setComponents(h-l,p-d,m-g,E-M).normalize(),n===Ii)s[5].setComponents(h+l,p+d,m+g,E+M).normalize();else if(n===Io)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(t){Kr.center.set(0,0,0);let n=H0.distanceTo(t.center);return Kr.radius=.7071067811865476+n,Kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pc=new W,mc=new W,hf=new ut,wo=new Xs,qa=new Hi,wh=new W,uf=new W,gc=class extends Bt{constructor(t=new dt,n=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,o=n.count;s<o;s++)pc.fromBufferAttribute(n,s-1),mc.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=pc.distanceTo(mc);t.setAttribute("lineDistance",new qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=o,t.ray.intersectsSphere(qa)===!1)return;hf.copy(s).invert(),wo.copy(t.ray).applyMatrix4(hf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let y=p,g=x-1;y<g;y+=h){let m=f.getX(y),v=f.getX(y+1),S=Ya(this,t,wo,l,m,v,y);S&&n.push(S)}if(this.isLineLoop){let y=f.getX(x-1),g=f.getX(p),m=Ya(this,t,wo,l,y,g,x-1);m&&n.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let y=p,g=x-1;y<g;y+=h){let m=Ya(this,t,wo,l,y,y+1,y);m&&n.push(m)}if(this.isLineLoop){let y=Ya(this,t,wo,l,x-1,p,x-1);y&&n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function Ya(r,t,n,i,s,o,a){let c=r.geometry.attributes.position;if(pc.fromBufferAttribute(c,s),mc.fromBufferAttribute(c,o),n.distanceSqToSegment(pc,mc,wh,uf)>i)return;wh.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(wh);if(!(h<t.near||h>t.far))return{distance:h,point:uf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var ff=new W,df=new W,Oo=class extends gc{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let s=0,o=n.count;s<o;s+=2)ff.fromBufferAttribute(n,s),df.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ff.distanceTo(df);t.setAttribute("lineDistance",new qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hr=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pf=new ut,Lh=new Xs,Za=new Hi,$a=new W,Fr=class extends Bt{constructor(t=new dt,n=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(s),Za.radius+=o,t.ray.intersectsSphere(Za)===!1)return;pf.copy(s).invert(),Lh.copy(t.ray).applyMatrix4(pf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,y=p;x<y;x++){let g=h.getX(x);$a.fromBufferAttribute(u,g),mf($a,g,l,s,t,n,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,y=p;x<y;x++)$a.fromBufferAttribute(u,x),mf($a,x,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function mf(r,t,n,i,s,o,a){let c=Lh.distanceSqToPoint(r);if(c<n){let l=new W;Lh.closestPointToPoint(r,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(c),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var zo=class extends Sn{constructor(t,n){super({width:t,height:n}),this.isFramebufferTexture=!0,this.magFilter=In,this.minFilter=In,this.generateMipmaps=!1,this.needsUpdate=!0}};var Go=class extends Sn{constructor(t,n,i,s,o,a,c,l,h){super(t,n,i,s,o,a,c,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ko=class extends Sn{constructor(t,n,i=kr,s,o,a,c=In,l=In,h,f=ks,u=1){if(f!==ks&&f!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,s,o,a,c,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Vo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class r extends dt{constructor(t=1,n=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:o},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));let a=[],c=[],l=[],h=[],f=n/2,u=Math.PI/2*t,d=n,p=2*u+d,x=i*2+o,y=s+1,g=new W,m=new W;for(let v=0;v<=x;v++){let S=0,M=0,E=0,R=0;if(v<=i){let b=v/i,_=b*Math.PI/2;M=-f-t*Math.cos(_),E=t*Math.sin(_),R=-t*Math.cos(_),S=b*u}else if(v<=i+o){let b=(v-i)/o;M=-f+b*n,E=t,R=0,S=u+b*d}else{let b=(v-i-o)/i,_=b*Math.PI/2;M=f+t*Math.sin(_),E=t*Math.cos(_),R=t*Math.sin(_),S=u+d+b*u}let I=Math.max(0,Math.min(1,S/p)),A=0;v===0?A=.5/s:v===x&&(A=-.5/s);for(let b=0;b<=s;b++){let _=b/s,C=_*Math.PI*2,B=Math.sin(C),z=Math.cos(C);m.x=-E*z,m.y=M,m.z=E*B,c.push(m.x,m.y,m.z),g.set(-E*z,R,E*B),g.normalize(),l.push(g.x,g.y,g.z),h.push(_+A,I)}if(v>0){let b=(v-1)*y;for(let _=0;_<s;_++){let C=b+_,B=b+_+1,z=v*y+_,G=v*y+_+1;a.push(C,B,z),a.push(B,G,z)}}}this.setIndex(a),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Wi=class r extends dt{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let o=[],a=[],c=[],l=[],h=new W,f=new ye;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let p=i+u/n*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),c.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let u=1;u<=n;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class r extends dt{constructor(t=1,n=1,i=1,s=32,o=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:l};let h=this;s=Math.floor(s),o=Math.floor(o);let f=[],u=[],d=[],p=[],x=0,y=[],g=i/2,m=0;v(),a===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2));function v(){let M=new W,E=new W,R=0,I=(n-t)/i;for(let A=0;A<=o;A++){let b=[],_=A/o,C=_*(n-t)+t;for(let B=0;B<=s;B++){let z=B/s,G=z*l+c,V=Math.sin(G),ee=Math.cos(G);E.x=C*V,E.y=-_*i+g,E.z=C*ee,u.push(E.x,E.y,E.z),M.set(V,I,ee).normalize(),d.push(M.x,M.y,M.z),p.push(z,1-_),b.push(x++)}y.push(b)}for(let A=0;A<s;A++)for(let b=0;b<o;b++){let _=y[b][A],C=y[b+1][A],B=y[b+1][A+1],z=y[b][A+1];(t>0||b!==0)&&(f.push(_,C,z),R+=3),(n>0||b!==o-1)&&(f.push(C,B,z),R+=3)}h.addGroup(m,R,0),m+=R}function S(M){let E=x,R=new ye,I=new W,A=0,b=M===!0?t:n,_=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*_,0),d.push(0,_,0),p.push(.5,.5),x++;let C=x;for(let B=0;B<=s;B++){let G=B/s*l+c,V=Math.cos(G),ee=Math.sin(G);I.x=b*ee,I.y=g*_,I.z=b*V,u.push(I.x,I.y,I.z),d.push(0,_,0),R.x=V*.5+.5,R.y=ee*.5*_+.5,p.push(R.x,R.y),x++}for(let B=0;B<s;B++){let z=E+B,G=C+B;M===!0?f.push(G,G+1,z):f.push(G+1,G,z),A+=3}h.addGroup(m,A,M===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rn=class r extends Le{constructor(t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(0,t,n,i,s,o,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xc=class r extends dt{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let o=[],a=[];c(s),h(i),f(),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(o.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(v){let S=new W,M=new W,E=new W;for(let R=0;R<n.length;R+=3)p(n[R+0],S),p(n[R+1],M),p(n[R+2],E),l(S,M,E,v)}function l(v,S,M,E){let R=E+1,I=[];for(let A=0;A<=R;A++){I[A]=[];let b=v.clone().lerp(M,A/R),_=S.clone().lerp(M,A/R),C=R-A;for(let B=0;B<=C;B++)B===0&&A===R?I[A][B]=b:I[A][B]=b.clone().lerp(_,B/C)}for(let A=0;A<R;A++)for(let b=0;b<2*(R-A)-1;b++){let _=Math.floor(b/2);b%2===0?(d(I[A][_+1]),d(I[A+1][_]),d(I[A][_])):(d(I[A][_+1]),d(I[A+1][_+1]),d(I[A+1][_]))}}function h(v){let S=new W;for(let M=0;M<o.length;M+=3)S.x=o[M+0],S.y=o[M+1],S.z=o[M+2],S.normalize().multiplyScalar(v),o[M+0]=S.x,o[M+1]=S.y,o[M+2]=S.z}function f(){let v=new W;for(let S=0;S<o.length;S+=3){v.x=o[S+0],v.y=o[S+1],v.z=o[S+2];let M=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(M,1-E)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],E=a[v+4],R=Math.max(S,M,E),I=Math.min(S,M,E);R>.9&&I<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){o.push(v.x,v.y,v.z)}function p(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function x(){let v=new W,S=new W,M=new W,E=new W,R=new ye,I=new ye,A=new ye;for(let b=0,_=0;b<o.length;b+=9,_+=6){v.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),M.set(o[b+6],o[b+7],o[b+8]),R.set(a[_+0],a[_+1]),I.set(a[_+2],a[_+3]),A.set(a[_+4],a[_+5]),E.copy(v).add(S).add(M).divideScalar(3);let C=g(E);y(R,_+0,v,C),y(I,_+2,S,C),y(A,_+4,M,C)}}function y(v,S,M,E){E<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),o=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),n.push(o),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,o=i.length,a;n?a=n:a=t*i[o-1];let c=0,l=o-1,h;for(;c<=l;)if(s=Math.floor(c+(l-c)/2),h=i[s]-a,h<0)c=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(o-1);let f=i[s],d=i[s+1]-f,p=(a-f)/d;return(s+p)/(o-1)}getTangent(t,n){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);let a=this.getPoint(s),c=this.getPoint(o),l=n||(a.isVector2?new ye:new W);return l.copy(c).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new W,s=[],o=[],a=[],c=new W,l=new ut;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new W)}o[0]=new W,a[0]=new W;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=h&&(h=f,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),c.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],c),a[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),c.crossVectors(s[p-1],s[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(_t(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(c,x))}a[p].crossVectors(s[p],o[p])}if(n===!0){let p=Math.acos(_t(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(c.crossVectors(o[0],o[t]))>0&&(p=-p);for(let x=1;x<=t;x++)o[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},$s=class extends Bn{constructor(t=0,n=0,i=1,s=1,o=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(t,n=new ye){let i=n,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);let c=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*f-p*u+this.aX,h=d*u+p*f+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yc=class extends $s{constructor(t,n,i,s,o,a){super(t,n,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let r=0,t=0,n=0,i=0;function s(o,a,c,l){r=o,t=c,n=-3*o+3*a-2*c-l,i=2*o-2*a+c+l}return{initCatmullRom:function(o,a,c,l,h){s(a,c,h*(c-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,c,l,h,f,u){let d=(a-o)/h-(c-o)/(h+f)+(c-a)/f,p=(c-a)/f-(l-a)/(f+u)+(l-c)/u;d*=f,p*=f,s(a,c,d,p)},calc:function(o){let a=o*o,c=a*o;return r+t*o+n*a+i*c}}}var Ja=new W,Th=new ou,Eh=new ou,Ah=new ou,Wn=class extends Bn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new W){let i=n,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:l===0&&c===o-1&&(c=o-2,l=1);let h,f;this.closed||c>0?h=s[(c-1)%o]:(Ja.subVectors(s[0],s[1]).add(s[0]),h=Ja);let u=s[c%o],d=s[(c+1)%o];if(this.closed||c+2<o?f=s[(c+2)%o]:(Ja.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),Th.initNonuniformCatmullRom(h.x,u.x,d.x,f.x,x,y,g),Eh.initNonuniformCatmullRom(h.y,u.y,d.y,f.y,x,y,g),Ah.initNonuniformCatmullRom(h.z,u.z,d.z,f.z,x,y,g)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(h.x,u.x,d.x,f.x,this.tension),Eh.initCatmullRom(h.y,u.y,d.y,f.y,this.tension),Ah.initCatmullRom(h.z,u.z,d.z,f.z,this.tension));return i.set(Th.calc(l),Eh.calc(l),Ah.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(r,t,n,i,s){let o=(i-t)*.5,a=(s-n)*.5,c=r*r,l=r*c;return(2*n-2*i+o+a)*l+(-3*n+3*i-2*o-a)*c+o*r+n}function W0(r,t){let n=1-r;return n*n*t}function X0(r,t){return 2*(1-r)*r*t}function q0(r,t){return r*r*t}function Eo(r,t,n,i){return W0(r,t)+X0(r,n)+q0(r,i)}function Y0(r,t){let n=1-r;return n*n*n*t}function Z0(r,t){let n=1-r;return 3*n*n*r*t}function $0(r,t){return 3*(1-r)*r*r*t}function J0(r,t){return r*r*r*t}function Ao(r,t,n,i,s){return Y0(r,t)+Z0(r,n)+$0(r,i)+J0(r,s)}var Ho=class extends Bn{constructor(t=new ye,n=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new ye){let i=n,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(Ao(t,s.x,o.x,a.x,c.x),Ao(t,s.y,o.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends Bn{constructor(t=new W,n=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new W){let i=n,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(Ao(t,s.x,o.x,a.x,c.x),Ao(t,s.y,o.y,a.y,c.y),Ao(t,s.z,o.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Bn{constructor(t=new ye,n=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ye){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ye){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends Bn{constructor(t=new W,n=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new W){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new W){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Bn{constructor(t=new ye,n=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new ye){let i=n,s=this.v0,o=this.v1,a=this.v2;return i.set(Eo(t,s.x,o.x,a.x),Eo(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Bn{constructor(t=new W,n=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new W){let i=n,s=this.v0,o=this.v1,a=this.v2;return i.set(Eo(t,s.x,o.x,a.x),Eo(t,s.y,o.y,a.y),Eo(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ye){let i=n,s=this.points,o=(s.length-1)*t,a=Math.floor(o),c=o-a,l=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(gf(c,l.x,h.x,f.x,u.x),gf(c,l.y,h.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new ye().fromArray(s))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:Wn,CubicBezierCurve:Ho,CubicBezierCurve3:vc,EllipseCurve:$s,LineCurve:Wo,LineCurve3:_c,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:qo,SplineCurve:ur}),Sc=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let a=s[o]-i,c=this.curves[o],l=c.getLength(),h=l===0?0:1-a/l;return c.getPointAt(h,n)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,o=this.curves;s<o.length;s++){let a=o[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(c);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new Mc[s.type]().fromJSON(s))}return this}},fr=class extends Sc{constructor(t){super(),this.type="Path",this.currentPoint=new ye,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Wo(this.currentPoint.clone(),new ye(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let o=new Xo(this.currentPoint.clone(),new ye(t,n),new ye(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,o,a){let c=new Ho(this.currentPoint.clone(),new ye(t,n),new ye(i,s),new ye(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new ur(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,o,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,n+l,i,s,o,a),this}absarc(t,n,i,s,o,a){return this.absellipse(t,n,i,i,s,o,a),this}ellipse(t,n,i,s,o,a,c,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,n+f,i,s,o,a,c,l),this}absellipse(t,n,i,s,o,a,c,l){let h=new $s(t,n,i,s,o,a,c,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jt=class extends fr{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new fr().fromJSON(s))}return this}};function K0(r,t,n=2){let i=t&&t.length,s=i?t[0]*n:r.length,o=fd(r,0,s,n,!0),a=[];if(!o||o.next===o.prev)return a;let c,l,h;if(i&&(o=np(r,t,o,n)),r.length>80*n){c=1/0,l=1/0;let f=-1/0,u=-1/0;for(let d=n;d<s;d+=n){let p=r[d],x=r[d+1];p<c&&(c=p),x<l&&(l=x),p>f&&(f=p),x>u&&(u=x)}h=Math.max(f-c,u-l),h=h!==0?32767/h:0}return Yo(o,a,n,c,l,h,0),a}function fd(r,t,n,i,s){let o;if(s===dp(r,t,n,i)>0)for(let a=t;a<n;a+=i)o=xf(a/i|0,r[a],r[a+1],o);else for(let a=n-i;a>=t;a-=i)o=xf(a/i|0,r[a],r[a+1],o);return o&&Js(o,o.next)&&($o(o),o=o.next),o}function ns(r,t){if(!r)return r;t||(t=r);let n=r,i;do if(i=!1,!n.steiner&&(Js(n,n.next)||$t(n.prev,n,n.next)===0)){if($o(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Yo(r,t,n,i,s,o,a){if(!r)return;!a&&o&&ap(r,i,s,o);let c=r;for(;r.prev!==r.next;){let l=r.prev,h=r.next;if(o?Q0(r,i,s,o):j0(r)){t.push(l.i,r.i,h.i),$o(r),r=h.next,c=h.next;continue}if(r=h,r===c){a?a===1?(r=ep(ns(r),t),Yo(r,t,n,i,s,o,2)):a===2&&tp(r,t,n,i,s,o):Yo(ns(r),t,n,i,s,o,1);break}}}function j0(r){let t=r.prev,n=r,i=r.next;if($t(t,n,i)>=0)return!1;let s=t.x,o=n.x,a=i.x,c=t.y,l=n.y,h=i.y,f=Math.min(s,o,a),u=Math.min(c,l,h),d=Math.max(s,o,a),p=Math.max(c,l,h),x=i.next;for(;x!==t;){if(x.x>=f&&x.x<=d&&x.y>=u&&x.y<=p&&To(s,c,o,l,a,h,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Q0(r,t,n,i){let s=r.prev,o=r,a=r.next;if($t(s,o,a)>=0)return!1;let c=s.x,l=o.x,h=a.x,f=s.y,u=o.y,d=a.y,p=Math.min(c,l,h),x=Math.min(f,u,d),y=Math.max(c,l,h),g=Math.max(f,u,d),m=Uh(p,x,t,n,i),v=Uh(y,g,t,n,i),S=r.prevZ,M=r.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=p&&S.x<=y&&S.y>=x&&S.y<=g&&S!==s&&S!==a&&To(c,f,l,u,h,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=y&&M.y>=x&&M.y<=g&&M!==s&&M!==a&&To(c,f,l,u,h,d,M.x,M.y)&&$t(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=y&&S.y>=x&&S.y<=g&&S!==s&&S!==a&&To(c,f,l,u,h,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=x&&M.y<=g&&M!==s&&M!==a&&To(c,f,l,u,h,d,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ep(r,t){let n=r;do{let i=n.prev,s=n.next.next;!Js(i,s)&&pd(i,n,n.next,s)&&Zo(i,s)&&Zo(s,i)&&(t.push(i.i,n.i,s.i),$o(n),$o(n.next),n=r=s),n=n.next}while(n!==r);return ns(n)}function tp(r,t,n,i,s,o){let a=r;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&hp(a,c)){let l=md(a,c);a=ns(a,a.next),l=ns(l,l.next),Yo(a,t,n,i,s,o,0),Yo(l,t,n,i,s,o,0);return}c=c.next}a=a.next}while(a!==r)}function np(r,t,n,i){let s=[];for(let o=0,a=t.length;o<a;o++){let c=t[o]*i,l=o<a-1?t[o+1]*i:r.length,h=fd(r,c,l,i,!1);h===h.next&&(h.steiner=!0),s.push(lp(h))}s.sort(ip);for(let o=0;o<s.length;o++)n=rp(s[o],n);return n}function ip(r,t){let n=r.x-t.x;if(n===0&&(n=r.y-t.y,n===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function rp(r,t){let n=sp(r,t);if(!n)return t;let i=md(n,r);return ns(i,i.next),ns(n,n.next)}function sp(r,t){let n=t,i=r.x,s=r.y,o=-1/0,a;if(Js(r,n))return n;do{if(Js(r,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>o&&(o=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==t);if(!a)return null;let c=a,l=a.x,h=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&dd(s<h?i:o,s,l,h,s<h?o:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);Zo(n,r)&&(u<f||u===f&&(n.x>a.x||n.x===a.x&&op(a,n)))&&(a=n,f=u)}n=n.next}while(n!==c);return a}function op(r,t){return $t(r.prev,r,t.prev)<0&&$t(t.next,r,r.next)<0}function ap(r,t,n,i){let s=r;do s.z===0&&(s.z=Uh(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,cp(s)}function cp(r){let t,n=1;do{let i=r,s;r=null;let o=null;for(t=0;i;){t++;let a=i,c=0;for(let h=0;h<n&&(c++,a=a.nextZ,!!a);h++);let l=n;for(;c>0||l>0&&a;)c!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,c--):(s=a,a=a.nextZ,l--),o?o.nextZ=s:r=s,s.prevZ=o,o=s;i=a}o.nextZ=null,n*=2}while(t>1);return r}function Uh(r,t,n,i,s){return r=(r-n)*s|0,t=(t-i)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function lp(r){let t=r,n=r;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==r);return n}function dd(r,t,n,i,s,o,a,c){return(s-a)*(t-c)>=(r-a)*(o-c)&&(r-a)*(i-c)>=(n-a)*(t-c)&&(n-a)*(o-c)>=(s-a)*(i-c)}function To(r,t,n,i,s,o,a,c){return!(r===a&&t===c)&&dd(r,t,n,i,s,o,a,c)}function hp(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!up(r,t)&&(Zo(r,t)&&Zo(t,r)&&fp(r,t)&&($t(r.prev,r,t.prev)||$t(r,t.prev,t))||Js(r,t)&&$t(r.prev,r,r.next)>0&&$t(t.prev,t,t.next)>0)}function $t(r,t,n){return(t.y-r.y)*(n.x-t.x)-(t.x-r.x)*(n.y-t.y)}function Js(r,t){return r.x===t.x&&r.y===t.y}function pd(r,t,n,i){let s=ja($t(r,t,n)),o=ja($t(r,t,i)),a=ja($t(n,i,r)),c=ja($t(n,i,t));return!!(s!==o&&a!==c||s===0&&Ka(r,n,t)||o===0&&Ka(r,i,t)||a===0&&Ka(n,r,i)||c===0&&Ka(n,t,i))}function Ka(r,t,n){return t.x<=Math.max(r.x,n.x)&&t.x>=Math.min(r.x,n.x)&&t.y<=Math.max(r.y,n.y)&&t.y>=Math.min(r.y,n.y)}function ja(r){return r>0?1:r<0?-1:0}function up(r,t){let n=r;do{if(n.i!==r.i&&n.next.i!==r.i&&n.i!==t.i&&n.next.i!==t.i&&pd(n,n.next,r,t))return!0;n=n.next}while(n!==r);return!1}function Zo(r,t){return $t(r.prev,r,r.next)<0?$t(r,t,r.next)>=0&&$t(r,r.prev,t)>=0:$t(r,t,r.prev)<0||$t(r,r.next,t)<0}function fp(r,t){let n=r,i=!1,s=(r.x+t.x)/2,o=(r.y+t.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&s<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==r);return i}function md(r,t){let n=Nh(r.i,r.x,r.y),i=Nh(t.i,t.x,t.y),s=r.next,o=t.prev;return r.next=t,t.prev=r,n.next=s,s.prev=n,i.next=n,n.prev=i,o.next=i,i.prev=o,i}function xf(r,t,n,i){let s=Nh(r,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $o(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Nh(r,t,n){return{i:r,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dp(r,t,n,i){let s=0;for(let o=t,a=n-i;o<n;o+=i)s+=(r[a]-r[o])*(r[o+1]+r[a+1]),a=o;return s}var Fh=class{static triangulate(t,n,i=2){return K0(t,n,i)}},Vi=class r{static area(t){let n=t.length,i=0;for(let s=n-1,o=0;o<n;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,n){let i=[],s=[],o=[];yf(t),vf(i,t);let a=t.length;n.forEach(yf);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,vf(i,n[l]);let c=Fh.triangulate(i,s);for(let l=0;l<c.length;l+=3)o.push(c.slice(l,l+3));return o}};function yf(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function vf(r,t){for(let n=0;n<t.length;n++)r.push(t[n].x),r.push(t[n].y)}var gn=class r extends dt{constructor(t=new jt([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],o=[];for(let c=0,l=t.length;c<l;c++){let h=t[c];a(h)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(o,2)),this.computeVertexNormals();function a(c){let l=[],h=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,x=n.bevelSize!==void 0?n.bevelSize:p-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:pp,S,M=!1,E,R,I,A;m&&(S=m.getSpacedPoints(f),M=!0,d=!1,E=m.computeFrenetFrames(f,!1),R=new W,I=new W,A=new W),d||(g=0,p=0,x=0,y=0);let b=c.extractPoints(h),_=b.shape,C=b.holes;if(!Vi.isClockWise(_)){_=_.reverse();for(let Y=0,Q=C.length;Y<Q;Y++){let O=C[Y];Vi.isClockWise(O)&&(C[Y]=O.reverse())}}function z(Y){let O=10000000000000001e-36,H=Y[0];for(let he=1;he<=Y.length;he++){let oe=he%Y.length,be=Y[oe],Ge=be.x-H.x,We=be.y-H.y,U=Ge*Ge+We*We,T=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(H.x),Math.abs(H.y)),$=O*T*T;if(U<=$){Y.splice(oe,1),he--;continue}H=be}}z(_),C.forEach(z);let G=C.length,V=_;for(let Y=0;Y<G;Y++){let Q=C[Y];_=_.concat(Q)}function ee(Y,Q,O){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(Q,O)}let ce=_.length;function ie(Y,Q,O){let H,he,oe,be=Y.x-Q.x,Ge=Y.y-Q.y,We=O.x-Y.x,U=O.y-Y.y,T=be*be+Ge*Ge,$=be*U-Ge*We;if(Math.abs($)>Number.EPSILON){let se=Math.sqrt(T),ge=Math.sqrt(We*We+U*U),fe=Q.x-Ge/se,Ye=Q.y+be/se,Ce=O.x-U/ge,ke=O.y+We/ge,Ze=((Ce-fe)*U-(ke-Ye)*We)/(be*U-Ge*We);H=fe+be*Ze-Y.x,he=Ye+Ge*Ze-Y.y;let Ae=H*H+he*he;if(Ae<=2)return new ye(H,he);oe=Math.sqrt(Ae/2)}else{let se=!1;be>Number.EPSILON?We>Number.EPSILON&&(se=!0):be<-Number.EPSILON?We<-Number.EPSILON&&(se=!0):Math.sign(Ge)===Math.sign(U)&&(se=!0),se?(H=-Ge,he=be,oe=Math.sqrt(T)):(H=be,he=Ge,oe=Math.sqrt(T/2))}return new ye(H/oe,he/oe)}let _e=[];for(let Y=0,Q=V.length,O=Q-1,H=Y+1;Y<Q;Y++,O++,H++)O===Q&&(O=0),H===Q&&(H=0),_e[Y]=ie(V[Y],V[O],V[H]);let j=[],te,q=_e.concat();for(let Y=0,Q=G;Y<Q;Y++){let O=C[Y];te=[];for(let H=0,he=O.length,oe=he-1,be=H+1;H<he;H++,oe++,be++)oe===he&&(oe=0),be===he&&(be=0),te[H]=ie(O[H],O[oe],O[be]);j.push(te),q=q.concat(te)}let le;if(g===0)le=Vi.triangulateShape(V,C);else{let Y=[],Q=[];for(let O=0;O<g;O++){let H=O/g,he=p*Math.cos(H*Math.PI/2),oe=x*Math.sin(H*Math.PI/2)+y;for(let be=0,Ge=V.length;be<Ge;be++){let We=ee(V[be],_e[be],oe);Te(We.x,We.y,-he),H===0&&Y.push(We)}for(let be=0,Ge=G;be<Ge;be++){let We=C[be];te=j[be];let U=[];for(let T=0,$=We.length;T<$;T++){let se=ee(We[T],te[T],oe);Te(se.x,se.y,-he),H===0&&U.push(se)}H===0&&Q.push(U)}}le=Vi.triangulateShape(Y,Q)}let xe=le.length,F=x+y;for(let Y=0;Y<ce;Y++){let Q=d?ee(_[Y],q[Y],F):_[Y];M?(I.copy(E.normals[0]).multiplyScalar(Q.x),R.copy(E.binormals[0]).multiplyScalar(Q.y),A.copy(S[0]).add(I).add(R),Te(A.x,A.y,A.z)):Te(Q.x,Q.y,0)}for(let Y=1;Y<=f;Y++)for(let Q=0;Q<ce;Q++){let O=d?ee(_[Q],q[Q],F):_[Q];M?(I.copy(E.normals[Y]).multiplyScalar(O.x),R.copy(E.binormals[Y]).multiplyScalar(O.y),A.copy(S[Y]).add(I).add(R),Te(A.x,A.y,A.z)):Te(O.x,O.y,u/f*Y)}for(let Y=g-1;Y>=0;Y--){let Q=Y/g,O=p*Math.cos(Q*Math.PI/2),H=x*Math.sin(Q*Math.PI/2)+y;for(let he=0,oe=V.length;he<oe;he++){let be=ee(V[he],_e[he],H);Te(be.x,be.y,u+O)}for(let he=0,oe=C.length;he<oe;he++){let be=C[he];te=j[he];for(let Ge=0,We=be.length;Ge<We;Ge++){let U=ee(be[Ge],te[Ge],H);M?Te(U.x,U.y+S[f-1].y,S[f-1].x+O):Te(U.x,U.y,u+O)}}}N(),K();function N(){let Y=s.length/3;if(d){let Q=0,O=ce*Q;for(let H=0;H<xe;H++){let he=le[H];Z(he[2]+O,he[1]+O,he[0]+O)}Q=f+g*2,O=ce*Q;for(let H=0;H<xe;H++){let he=le[H];Z(he[0]+O,he[1]+O,he[2]+O)}}else{for(let Q=0;Q<xe;Q++){let O=le[Q];Z(O[2],O[1],O[0])}for(let Q=0;Q<xe;Q++){let O=le[Q];Z(O[0]+ce*f,O[1]+ce*f,O[2]+ce*f)}}i.addGroup(Y,s.length/3-Y,0)}function K(){let Y=s.length/3,Q=0;ae(V,Q),Q+=V.length;for(let O=0,H=C.length;O<H;O++){let he=C[O];ae(he,Q),Q+=he.length}i.addGroup(Y,s.length/3-Y,1)}function ae(Y,Q){let O=Y.length;for(;--O>=0;){let H=O,he=O-1;he<0&&(he=Y.length-1);for(let oe=0,be=f+g*2;oe<be;oe++){let Ge=ce*oe,We=ce*(oe+1),U=Q+H+Ge,T=Q+he+Ge,$=Q+he+We,se=Q+H+We;me(U,T,$,se)}}}function Te(Y,Q,O){l.push(Y),l.push(Q),l.push(O)}function Z(Y,Q,O){ue(Y),ue(Q),ue(O);let H=s.length/3,he=v.generateTopUV(i,s,H-3,H-2,H-1);P(he[0]),P(he[1]),P(he[2])}function me(Y,Q,O,H){ue(Y),ue(Q),ue(H),ue(Q),ue(O),ue(H);let he=s.length/3,oe=v.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);P(oe[0]),P(oe[1]),P(oe[3]),P(oe[1]),P(oe[2]),P(oe[3])}function ue(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function P(Y){o.push(Y.x),o.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return mp(n,i,t)}static fromJSON(t,n){let i=[];for(let o=0,a=t.shapes.length;o<a;o++){let c=n[t.shapes[o]];i.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mc[s.type]().fromJSON(s)),new r(i,t.options)}},pp={generateTopUV:function(r,t,n,i,s){let o=t[n*3],a=t[n*3+1],c=t[i*3],l=t[i*3+1],h=t[s*3],f=t[s*3+1];return[new ye(o,a),new ye(c,l),new ye(h,f)]},generateSideWallUV:function(r,t,n,i,s,o){let a=t[n*3],c=t[n*3+1],l=t[n*3+2],h=t[i*3],f=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],x=t[s*3+2],y=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(c-f)<Math.abs(a-h)?[new ye(a,1-l),new ye(h,1-u),new ye(d,1-x),new ye(y,1-m)]:[new ye(c,1-l),new ye(f,1-u),new ye(p,1-x),new ye(g,1-m)]}};function mp(r,t,n){if(n.shapes=[],Array.isArray(r))for(let i=0,s=r.length;i<s;i++){let o=r[i];n.shapes.push(o.uuid)}else n.shapes.push(r.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Br=class r extends xc{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new r(t.radius,t.detail)}},bn=class r extends dt{constructor(t=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=_t(s,0,Math.PI*2);let o=[],a=[],c=[],l=[],h=[],f=1/n,u=new W,d=new ye,p=new W,x=new W,y=new W,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let v=0;v<=n;v++){let S=i+v*f*s,M=Math.sin(S),E=Math.cos(S);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*M,u.y=t[R].y,u.z=t[R].x*E,a.push(u.x,u.y,u.z),d.x=v/n,d.y=R/(t.length-1),c.push(d.x,d.y);let I=l[3*R+0]*M,A=l[3*R+1],b=l[3*R+0]*E;h.push(I,A,b)}}for(let v=0;v<n;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,E=M,R=M+t.length,I=M+t.length+1,A=M+1;o.push(E,R,A),o.push(I,A,R)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(c,2)),this.setAttribute("normal",new qe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Rt=class r extends dt{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let o=t/2,a=n/2,c=Math.floor(i),l=Math.floor(s),h=c+1,f=l+1,u=t/c,d=n/l,p=[],x=[],y=[],g=[];for(let m=0;m<f;m++){let v=m*d-a;for(let S=0;S<h;S++){let M=S*u-o;x.push(M,-v,0),y.push(0,0,1),g.push(S/c),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<c;v++){let S=v+h*m,M=v+h*(m+1),E=v+1+h*(m+1),R=v+1+h*m;p.push(S,M,R),p.push(M,E,R)}this.setIndex(p),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Jo=class r extends dt{constructor(t=.5,n=1,i=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let c=[],l=[],h=[],f=[],u=t,d=(n-t)/s,p=new W,x=new ye;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let m=o+g/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),x.x=(p.x/n+1)/2,x.y=(p.y/n+1)/2,f.push(x.x,x.y)}u+=d}for(let y=0;y<s;y++){let g=y*(i+1);for(let m=0;m<i;m++){let v=m+g,S=v,M=v+i+1,E=v+i+2,R=v+1;c.push(S,M,R),c.push(M,E,R)}}this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},is=class r extends dt{constructor(t=new jt([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],o=[],a=[],c=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(c,l,f),c+=l,l=0;this.setIndex(i),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(a,2));function h(f){let u=s.length/3,d=f.extractPoints(n),p=d.shape,x=d.holes;Vi.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=x.length;g<m;g++){let v=x[g];Vi.isClockWise(v)===!0&&(x[g]=v.reverse())}let y=Vi.triangulateShape(p,x);for(let g=0,m=x.length;g<m;g++){let v=x[g];p=p.concat(v)}for(let g=0,m=p.length;g<m;g++){let v=p[g];s.push(v.x,v.y,0),o.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=y.length;g<m;g++){let v=y[g],S=v[0]+u,M=v[1]+u,E=v[2]+u;i.push(S,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return gp(n,t)}static fromJSON(t,n){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=n[t.shapes[s]];i.push(a)}return new r(i,t.curveSegments)}};function gp(r,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t}var lt=class r extends dt{constructor(t=1,n=32,i=16,s=0,o=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+c,Math.PI),h=0,f=[],u=new W,d=new W,p=[],x=[],y=[],g=[];for(let m=0;m<=i;m++){let v=[],S=m/i,M=0;m===0&&a===0?M=.5/n:m===i&&l===Math.PI&&(M=-.5/n);for(let E=0;E<=n;E++){let R=E/n;u.x=-t*Math.cos(s+R*o)*Math.sin(a+S*c),u.y=t*Math.cos(a+S*c),u.z=t*Math.sin(s+R*o)*Math.sin(a+S*c),x.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(R+M,1-S),v.push(h++)}f.push(v)}for(let m=0;m<i;m++)for(let v=0;v<n;v++){let S=f[m][v+1],M=f[m][v],E=f[m+1][v],R=f[m+1][v+1];(m!==0||a>0)&&p.push(S,M,R),(m!==i-1||l<Math.PI)&&p.push(M,E,R)}this.setIndex(p),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class r extends dt{constructor(t=1,n=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let a=[],c=[],l=[],h=[],f=new W,u=new W,d=new W;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let y=x/s*o,g=p/i*Math.PI*2;u.x=(t+n*Math.cos(g))*Math.cos(y),u.y=(t+n*Math.cos(g))*Math.sin(y),u.z=n*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),h.push(x/s),h.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let y=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,v=(s+1)*p+x;a.push(y,g,v),a.push(g,m,v)}this.setIndex(a),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var On=class r extends dt{constructor(t=new qo(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),n=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:o};let a=t.computeFrenetFrames(n,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new W,l=new W,h=new ye,f=new W,u=[],d=[],p=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2));function y(){for(let S=0;S<n;S++)g(S);g(o===!1?n:0),v(),m()}function g(S){f=t.getPointAt(S/n,f);let M=a.normals[S],E=a.binormals[S];for(let R=0;R<=s;R++){let I=R/s*Math.PI*2,A=Math.sin(I),b=-Math.cos(I);l.x=b*M.x+A*E.x,l.y=b*M.y+A*E.y,l.z=b*M.z+A*E.z,l.normalize(),d.push(l.x,l.y,l.z),c.x=f.x+i*l.x,c.y=f.y+i*l.y,c.z=f.z+i*l.z,u.push(c.x,c.y,c.z)}}function m(){for(let S=1;S<=n;S++)for(let M=1;M<=s;M++){let E=(s+1)*(S-1)+(M-1),R=(s+1)*S+(M-1),I=(s+1)*S+M,A=(s+1)*(S-1)+M;x.push(E,R,A),x.push(R,I,A)}}function v(){for(let S=0;S<=n;S++)for(let M=0;M<=s;M++)h.x=S/n,h.y=M/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Mc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var pt=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ko=class extends pt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bc=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qa(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function xp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var rs=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],o=n[i-1];n:{e:{let a;t:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=s,s=n[++i],t<s)break e}a=n.length;break t}if(!(t>=o)){let c=n[1];t<c&&(i=2,o=c);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=n[--i-1],t>=o)break e}a=i,i=0;break t}break n}for(;i<a;){let c=i+a>>>1;t<n[c]?a=c:i=c+1}if(s=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let a=0;a!==s;++a)n[a]=i[o+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends rs{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,n,i){let s=this.parameterPositions,o=t-2,a=t+1,c=s[o],l=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Ih:o=t,c=2*n-i;break;case Ph:o=s.length-2,c=n+s[o]-s[o+1];break;default:o=t,c=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,l=2*i-n;break;case Ph:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let h=(i-n)*.5,f=this.valueSize;this._weightPrev=h/(n-c),this._weightNext=h/(l-i),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-n)/(s-n),y=x*x,g=y*x,m=-d*g+2*d*y-d*x,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*x+1,S=(-1-p)*g+(1.5+p)*y+.5*x,M=p*g-p*y;for(let E=0;E!==c;++E)o[E]=m*a[f+E]+v*a[h+E]+S*a[l+E]+M*a[u+E];return o}},Ec=class extends rs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,f=(i-n)/(s-n),u=1-f;for(let d=0;d!==c;++d)o[d]=a[h+d]*u+a[l+d]*f;return o}},Ac=class extends rs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ni=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qa(n,this.TimeBufferType),this.values=Qa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Qa(t.times,Array),values:Qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Co:n=this.InterpolantFactoryMethodDiscrete;break;case sc:n=this.InterpolantFactoryMethodLinear;break;case ec:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,o=0,a=s-1;for(;o!==s&&i[o]<t;)++o;for(;a!==-1&&i[a]>n;)--a;if(++a,o!==0||a!==s){o>=a&&(a=Math.max(a,1),o=a-1);let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==o;c++){let l=i[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,a),t=!1;break}a=l}if(s!==void 0&&xp(s))for(let c=0,l=s.length;c!==l;++c){let h=s[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ec,o=t.length-1,a=1;for(let c=1;c<o;++c){let l=!1,h=t[c],f=t[c+1];if(h!==f&&(c!==1||h!==t[0]))if(s)l=!0;else{let u=c*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let y=n[u+x];if(y!==n[d+x]||y!==n[p+x]){l=!0;break}}}if(l){if(c!==a){t[a]=t[c];let u=c*i,d=a*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[c+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=sc;var Or=class extends ni{constructor(t,n,i){super(t,n,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Co;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends ni{constructor(t,n,i,s){super(t,n,i,s)}};Cc.prototype.ValueTypeName="color";var Rc=class extends ni{constructor(t,n,i,s){super(t,n,i,s)}};Rc.prototype.ValueTypeName="number";var Ic=class extends rs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(i-n)/(s-n),h=t*c;for(let f=h+c;h!==f;h+=4)Jt.slerpFlat(o,0,a,h-c,a,h,l);return o}},jo=class extends ni{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends ni{constructor(t,n,i){super(t,n,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Co;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ni{constructor(t,n,i,s){super(t,n,i,s)}};Pc.prototype.ValueTypeName="vector";var tc={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Dc=class{constructor(t,n,i){let s=this,o=!1,a=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){c++,o===!1&&s.onStart!==void 0&&s.onStart(f,a,c),o=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,c),a===c&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],x=h[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gd=new Dc,Ks=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,o){i.load(t,s,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,Lc=class extends Ks{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=tc.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){n&&n(a),o.manager.itemEnd(t)},0);else{let u=zs.get(a);u===void 0&&(u=[],zs.set(a,u)),u.push({onLoad:n,onError:s})}return a}let c=Vs("img");function l(){f(),n&&n(this);let u=zs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}zs.delete(this),o.manager.itemEnd(t)}function h(u){f(),s&&s(u),tc.remove(`image:${t}`);let d=zs.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(u)}zs.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function f(){c.removeEventListener("load",l,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),tc.add(`image:${t}`,c),o.manager.itemStart(t),c.src=t,c}};var Qo=class extends Ks{constructor(t){super(t)}load(t,n,i,s){let o=new Sn,a=new Lc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){o.image=c,o.needsUpdate=!0,n!==void 0&&n(o)},i,s),o}},ea=class extends Bt{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},ii=class extends ea{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},Ch=new ut,_f=new W,Mf=new W,Bh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;_f.setFromMatrixPosition(t.matrixWorld),n.position.copy(_f),Mf.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Mf),n.updateMatrixWorld(),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ta=class extends No{constructor(t=-1,n=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,a=i+t,c=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,c-=f*this.view.offsetY,l=c-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Oh=class extends Bh{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends ea{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var na=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Uc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var au="\\[\\]\\.:\\/",yp=new RegExp("["+au+"]","g"),cu="[^"+au+"]",vp="[^"+au.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",cu),Mp=/(WCOD+)?/.source.replace("WCOD",vp),Sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),wp=new RegExp("^"+_p+Mp+Sp+bp+"$"),Tp=["material","materials","bones","map"],zh=class{constructor(t,n,i){let s=i||Ht.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ht=class r{constructor(t,n,i){this.path=n,this.parsedPath=i||r.parseTrackName(n),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,n,i):new r(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yp,"")}static parseTrackName(t){let n=wp.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Tp.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===n||c.uuid===n)return c;let l=i(c.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,o=n.propertyIndex;if(t||(t=r.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=zh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zg=new Float32Array(1);function lu(r,t,n,i){let s=Ep(i);switch(n){case Jh:return r*t;case Jc:return r*t/s.components*s.byteLength;case Kc:return r*t/s.components*s.byteLength;case jh:return r*t*2/s.components*s.byteLength;case jc:return r*t*2/s.components*s.byteLength;case Kh:return r*t*3/s.components*s.byteLength;case vi:return r*t*4/s.components*s.byteLength;case Qc:return r*t*4/s.components*s.byteLength;case sa:case oa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case aa:case ca:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case tl:case il:return Math.max(r,16)*Math.max(t,8)/4;case el:case nl:return Math.max(r,8)*Math.max(t,8)/2;case rl:case sl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case wl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Tl:case El:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Al:case Cl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Ep(r){switch(r){case Ui:case qh:return{byteLength:1,components:1};case js:case Yh:case Qs:return{byteLength:2,components:1};case Zc:case $c:return{byteLength:2,components:4};case kr:case Yc:case Ni:return{byteLength:4,components:1};case Zh:case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gd(){let r=null,t=!1,n=null,i=null;function s(o,a){n(o,a),i=r.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=r.requestAnimationFrame(s),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){r=o}}}function Pp(r){let t=new WeakMap;function n(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(r.bindBuffer(h,c),u.length===0)r.bufferSubData(h,0,f);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],y=u[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let y=u[p];r.bufferSubData(h,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(r.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,n(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:s,remove:o,update:a}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t1=`#define PI 3.141592653589793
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
} // validated`,n1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i1=`vec3 transformedNormal = objectNormal;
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
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v1=`#ifdef USE_GRADIENTMAP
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
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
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
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,T1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
#endif`,I1=`struct PhysicalMaterial {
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
}`,P1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k1=`#if defined( USE_POINTS_UV )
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
#endif`,V1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,e2=`#define PHONG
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
}`,t2=`#define STANDARD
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
}`,n2=`#define STANDARD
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
}`,i2=`#define TOON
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
}`,r2=`#define TOON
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
}`,s2=`uniform float size;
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
}`,o2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,c2=`uniform vec3 color;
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
}`,l2=`uniform float rotation;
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
}`,h2=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Dp,alphahash_pars_fragment:Lp,alphamap_fragment:Up,alphamap_pars_fragment:Np,alphatest_fragment:Fp,alphatest_pars_fragment:Bp,aomap_fragment:Op,aomap_pars_fragment:zp,batching_pars_vertex:Gp,batching_vertex:kp,begin_vertex:Vp,beginnormal_vertex:Hp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Jp,color_fragment:Kp,color_pars_fragment:jp,color_pars_vertex:Qp,color_vertex:e1,common:t1,cube_uv_reflection_fragment:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:r1,displacementmap_vertex:s1,emissivemap_fragment:o1,emissivemap_pars_fragment:a1,colorspace_fragment:c1,colorspace_pars_fragment:l1,envmap_fragment:h1,envmap_common_pars_fragment:u1,envmap_pars_fragment:f1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:w1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:x1,fog_pars_fragment:y1,gradientmap_pars_fragment:v1,lightmap_pars_fragment:_1,lights_lambert_fragment:M1,lights_lambert_pars_fragment:S1,lights_pars_begin:b1,lights_toon_fragment:T1,lights_toon_pars_fragment:E1,lights_phong_fragment:A1,lights_phong_pars_fragment:C1,lights_physical_fragment:R1,lights_physical_pars_fragment:I1,lights_fragment_begin:P1,lights_fragment_maps:D1,lights_fragment_end:L1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:B1,map_fragment:O1,map_pars_fragment:z1,map_particle_fragment:G1,map_particle_pars_fragment:k1,metalnessmap_fragment:V1,metalnessmap_pars_fragment:H1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:q1,morphtarget_pars_vertex:Y1,morphtarget_vertex:Z1,normal_fragment_begin:$1,normal_fragment_maps:J1,normal_pars_fragment:K1,normal_pars_vertex:j1,normal_vertex:Q1,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:rm,opaque_fragment:sm,packing:om,premultiplied_alpha_fragment:am,project_vertex:cm,dithering_fragment:lm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:xm,skinning_pars_vertex:ym,skinning_vertex:vm,skinnormal_vertex:_m,specularmap_fragment:Mm,specularmap_pars_fragment:Sm,tonemapping_fragment:bm,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Em,uv_pars_fragment:Am,uv_pars_vertex:Cm,uv_vertex:Rm,worldpos_vertex:Im,background_vert:Pm,background_frag:Dm,backgroundCube_vert:Lm,backgroundCube_frag:Um,cube_vert:Nm,cube_frag:Fm,depth_vert:Bm,depth_frag:Om,distanceRGBA_vert:zm,distanceRGBA_frag:Gm,equirect_vert:km,equirect_frag:Vm,linedashed_vert:Hm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:Ym,meshlambert_frag:Zm,meshmatcap_vert:$m,meshmatcap_frag:Jm,meshnormal_vert:Km,meshnormal_frag:jm,meshphong_vert:Qm,meshphong_frag:e2,meshphysical_vert:t2,meshphysical_frag:n2,meshtoon_vert:i2,meshtoon_frag:r2,points_vert:s2,points_frag:o2,shadow_vert:a2,shadow_frag:c2,sprite_vert:l2,sprite_frag:h2},$e={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Yi={basic:{uniforms:Pn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Pn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Be(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Pn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Pn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Pn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Be(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Pn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Pn([$e.points,$e.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Pn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Pn([$e.common,$e.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Pn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Pn([$e.sprite,$e.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Pn([$e.common,$e.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Pn([$e.lights,$e.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Yi.physical={uniforms:Pn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Rl={r:0,b:0,g:0},cs=new Fn,u2=new ut;function f2(r,t,n,i,s,o,a){let c=new Be(0),l=o===!0?0:1,h,f,u=null,d=0,p=null;function x(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?n:t).get(M)),M}function y(S){let M=!1,E=x(S);E===null?m(c,l):E&&E.isColor&&(m(E,1),M=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(S,M){let E=x(M);E&&(E.isCubeTexture||E.mapping===ia)?(f===void 0&&(f=new Pe(new ve(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:as(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),cs.copy(M.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(u2.makeRotationFromEuler(cs)),f.material.toneMapped=Ct.getTransfer(E.colorSpace)!==Lt,(u!==E||d!==E.version||p!==r.toneMapping)&&(f.material.needsUpdate=!0,u=E,d=E.version,p=r.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new Pe(new Rt(2,2),new Kt({name:"BackgroundMaterial",uniforms:as(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Ct.getTransfer(E.colorSpace)!==Lt,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,M){S.getRGB(Rl,ru(r)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,M,a)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(S,M=1){c.set(S),l=M,m(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(c,l)},render:y,addToRenderList:g,dispose:v}}function d2(r,t){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=d(null),o=s,a=!1;function c(_,C,B,z,G){let V=!1,ee=u(z,B,C);o!==ee&&(o=ee,h(o.object)),V=p(_,z,B,G),V&&x(_,z,B,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(_,C,B,z),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return r.createVertexArray()}function h(_){return r.bindVertexArray(_)}function f(_){return r.deleteVertexArray(_)}function u(_,C,B){let z=B.wireframe===!0,G=i[_.id];G===void 0&&(G={},i[_.id]=G);let V=G[C.id];V===void 0&&(V={},G[C.id]=V);let ee=V[z];return ee===void 0&&(ee=d(l()),V[z]=ee),ee}function d(_){let C=[],B=[],z=[];for(let G=0;G<n;G++)C[G]=0,B[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:z,object:_,attributes:{},index:null}}function p(_,C,B,z){let G=o.attributes,V=C.attributes,ee=0,ce=B.getAttributes();for(let ie in ce)if(ce[ie].location>=0){let j=G[ie],te=V[ie];if(te===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),j===void 0||j.attribute!==te||te&&j.data!==te.data)return!0;ee++}return o.attributesNum!==ee||o.index!==z}function x(_,C,B,z){let G={},V=C.attributes,ee=0,ce=B.getAttributes();for(let ie in ce)if(ce[ie].location>=0){let j=V[ie];j===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&(j=_.instanceColor));let te={};te.attribute=j,j&&j.data&&(te.data=j.data),G[ie]=te,ee++}o.attributes=G,o.attributesNum=ee,o.index=z}function y(){let _=o.newAttributes;for(let C=0,B=_.length;C<B;C++)_[C]=0}function g(_){m(_,0)}function m(_,C){let B=o.newAttributes,z=o.enabledAttributes,G=o.attributeDivisors;B[_]=1,z[_]===0&&(r.enableVertexAttribArray(_),z[_]=1),G[_]!==C&&(r.vertexAttribDivisor(_,C),G[_]=C)}function v(){let _=o.newAttributes,C=o.enabledAttributes;for(let B=0,z=C.length;B<z;B++)C[B]!==_[B]&&(r.disableVertexAttribArray(B),C[B]=0)}function S(_,C,B,z,G,V,ee){ee===!0?r.vertexAttribIPointer(_,C,B,G,V):r.vertexAttribPointer(_,C,B,z,G,V)}function M(_,C,B,z){y();let G=z.attributes,V=B.getAttributes(),ee=C.defaultAttributeValues;for(let ce in V){let ie=V[ce];if(ie.location>=0){let _e=G[ce];if(_e===void 0&&(ce==="instanceMatrix"&&_.instanceMatrix&&(_e=_.instanceMatrix),ce==="instanceColor"&&_.instanceColor&&(_e=_.instanceColor)),_e!==void 0){let j=_e.normalized,te=_e.itemSize,q=t.get(_e);if(q===void 0)continue;let le=q.buffer,xe=q.type,F=q.bytesPerElement,N=xe===r.INT||xe===r.UNSIGNED_INT||_e.gpuType===Yc;if(_e.isInterleavedBufferAttribute){let K=_e.data,ae=K.stride,Te=_e.offset;if(K.isInstancedInterleavedBuffer){for(let Z=0;Z<ie.locationSize;Z++)m(ie.location+Z,K.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<ie.locationSize;Z++)g(ie.location+Z);r.bindBuffer(r.ARRAY_BUFFER,le);for(let Z=0;Z<ie.locationSize;Z++)S(ie.location+Z,te/ie.locationSize,xe,j,ae*F,(Te+te/ie.locationSize*Z)*F,N)}else{if(_e.isInstancedBufferAttribute){for(let K=0;K<ie.locationSize;K++)m(ie.location+K,_e.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let K=0;K<ie.locationSize;K++)g(ie.location+K);r.bindBuffer(r.ARRAY_BUFFER,le);for(let K=0;K<ie.locationSize;K++)S(ie.location+K,te/ie.locationSize,xe,j,te*F,te/ie.locationSize*K*F,N)}}else if(ee!==void 0){let j=ee[ce];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(ie.location,j);break;case 3:r.vertexAttrib3fv(ie.location,j);break;case 4:r.vertexAttrib4fv(ie.location,j);break;default:r.vertexAttrib1fv(ie.location,j)}}}}v()}function E(){A();for(let _ in i){let C=i[_];for(let B in C){let z=C[B];for(let G in z)f(z[G].object),delete z[G];delete C[B]}delete i[_]}}function R(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let B in C){let z=C[B];for(let G in z)f(z[G].object),delete z[G];delete C[B]}delete i[_.id]}function I(_){for(let C in i){let B=i[C];if(B[_.id]===void 0)continue;let z=B[_.id];for(let G in z)f(z[G].object),delete z[G];delete B[_.id]}}function A(){b(),a=!0,o!==s&&(o=s,h(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:A,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function p2(r,t,n){let i;function s(h){i=h}function o(h,f){r.drawArrays(i,h,f),n.update(f,i,1)}function a(h,f,u){u!==0&&(r.drawArraysInstanced(i,h,f,u),n.update(f,i,u))}function c(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x];n.update(p,i,1)}function l(h,f,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)a(h[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,f,0,d,0,u);let x=0;for(let y=0;y<u;y++)x+=f[y]*d[y];n.update(x,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function m2(r,t,n,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==vi&&i.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(I){let A=I===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Ui&&i.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ni&&!A)}function l(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:E,maxSamples:R}}function g2(r){let t=this,n=null,i=0,s=!1,o=!1,a=new Gi,c=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){n=f(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!s||x===null||x.length===0||o&&!g)o?f(null):h();else{let v=o?0:i,S=v*4,M=m.clippingState||null;l.value=M,M=f(x,d,S,p);for(let E=0;E!==S;++E)M[E]=n[E];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,p,x){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let m=p+y*4,v=d.matrixWorldInverse;c.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,M=p;S!==y;++S,M+=4)a.copy(u[S]).applyMatrix4(v,c),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function x2(r){let t=new WeakMap;function n(a,c){return c===Wc?a.mapping=ss:c===Xc&&(a.mapping=os),a}function i(a){if(a&&a.isTexture){let c=a.mapping;if(c===Wc||c===Xc)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new fc(l.height);return h.fromEquirectangularTexture(r,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var io=4,xd=[.125,.215,.35,.446,.526,.582],us=20,hu=new ta,yd=new Be,uu=null,fu=0,du=0,pu=!1,hs=(1+Math.sqrt(5))/2,no=1/hs,vd=[new W(-hs,no,0),new W(hs,no,0),new W(-no,0,hs),new W(no,0,hs),new W(0,hs,-no),new W(0,hs,no),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],y2=new W,Mi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,o={}){let{size:a=256,position:c=y2}=o;uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,c),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uu,fu,du),this._renderer.xr.enabled=pu,t.scissorTest=!1,Il(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===ss||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:Qs,format:vi,colorSpace:ts,depthBuffer:!1},s=_d(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(t,n,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v2(o)),this._blurMaterial=_2(o,t,n)}return s}_compileMaterial(t){let n=new Pe(this._lodPlanes[0],t);this._renderer.compile(n,hu)}_sceneToCubeUV(t,n,i,s,o){let l=new Rn(90,1,n,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(yd),u.toneMapping=mr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Hn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Pe(new ve,y),m=!1,v=t.background;v?v.isColor&&(y.color.copy(v),t.background=null,m=!0):(y.color.copy(yd),m=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,h[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[S],o.y,o.z)):M===1?(l.up.set(0,0,h[S]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[S],o.z)):(l.up.set(0,h[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[S]));let E=this._cubeSize;Il(s,M*E,S>2?E:0,E,E),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=v}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===ss||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let o=s?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let l=this._cubeSize;Il(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,hu)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=vd[(s-o-1)%vd.length];this._blur(t,o-1,o,a,c)}n.autoClear=i}_blur(t,n,i,s,o){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,s,"latitudinal",o),this._halfBlur(a,t,i,i,s,"longitudinal",o)}_halfBlur(t,n,i,s,o,a,c){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Pe(this._lodPlanes[s],h),d=h.uniforms,p=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*us-1),y=o/x,g=isFinite(o)?1+Math.floor(f*y):us;g>us&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${us}`);let m=[],v=0;for(let I=0;I<us;++I){let A=I/y,b=Math.exp(-A*A/2);m.push(b),I===0?v+=b:I<g&&(v+=2*b)}for(let I=0;I<m.length;I++)m[I]=m[I]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-i;let M=this._sizeLods[s],E=3*M*(s>S-io?s-S+io:0),R=4*(this._cubeSize-M);Il(n,E,R,3*M,2*M),l.setRenderTarget(n),l.render(u,hu)}};function v2(r){let t=[],n=[],i=[],s=r,o=r-io+1+xd.length;for(let a=0;a<o;a++){let c=Math.pow(2,s);n.push(c);let l=1/c;a>r-io?l=xd[a-r+io-1]:a===0&&(l=0),i.push(l);let h=1/(c-2),f=-h,u=1+h,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,x=6,y=3,g=2,m=1,v=new Float32Array(y*x*p),S=new Float32Array(g*x*p),M=new Float32Array(m*x*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,A=R>2?0:-1,b=[I,A,0,I+2/3,A,0,I+2/3,A+1,0,I,A,0,I+2/3,A+1,0,I,A+1,0];v.set(b,y*x*R),S.set(d,g*x*R);let _=[R,R,R,R,R,R];M.set(_,m*x*R)}let E=new dt;E.setAttribute("position",new Ft(v,y)),E.setAttribute("uv",new Ft(S,g)),E.setAttribute("faceIndex",new Ft(M,m)),t.push(E),s>io&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function _d(r,t,n){let i=new xi(r,t,n);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Il(r,t,n,i,s){r.viewport.set(t,n,i,s),r.scissor.set(t,n,i,s)}function _2(r,t,n){let i=new Float32Array(us),s=new W(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Md(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Sd(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function M2(r){let t=new WeakMap,n=null;function i(c){if(c&&c.isTexture){let l=c.mapping,h=l===Wc||l===Xc,f=l===ss||l===os;if(h||f){let u=t.get(c),d=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Mi(r)),u=h?n.fromEquirectangular(c,u):n.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{let p=c.image;return h&&p&&p.height>0||f&&p&&s(p)?(n===null&&(n=new Mi(r)),u=h?n.fromEquirectangular(c):n.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",o),u.texture):null}}}return c}function s(c){let l=0,h=6;for(let f=0;f<h;f++)c[f]!==void 0&&l++;return l===h}function o(c){let l=c.target;l.removeEventListener("dispose",o);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function S2(r){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=r.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Hs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function b2(r,t,n,i){let s={},o=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let p=o.get(d);p&&(t.remove(p),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function c(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],r.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,x=u.attributes.position,y=0;if(p!==null){let v=p.array;y=p.version;for(let S=0,M=v.length;S<M;S+=3){let E=v[S+0],R=v[S+1],I=v[S+2];d.push(E,R,R,I,I,E)}}else if(x!==void 0){let v=x.array;y=x.version;for(let S=0,M=v.length/3-1;S<M;S+=3){let E=S+0,R=S+1,I=S+2;d.push(E,R,R,I,I,E)}}else return;let g=new(iu(d)?Uo:Lo)(d,1);g.version=y;let m=o.get(u);m&&t.remove(m),o.set(u,g)}function f(u){let d=o.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return o.get(u)}return{get:c,update:l,getWireframeAttribute:f}}function w2(r,t,n){let i;function s(d){i=d}let o,a;function c(d){o=d.type,a=d.bytesPerElement}function l(d,p){r.drawElements(i,p,o,d*a),n.update(p,i,1)}function h(d,p,x){x!==0&&(r.drawElementsInstanced(i,p,o,d*a,x),n.update(p,i,x))}function f(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,d,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];n.update(g,i,1)}function u(d,p,x,y){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/a,p[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,o,d,0,y,0,x);let m=0;for(let v=0;v<x;v++)m+=p[v]*y[v];n.update(m,i,1)}}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function T2(r){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,c){switch(n.calls++,a){case r.TRIANGLES:n.triangles+=c*(o/3);break;case r.LINES:n.lines+=c*(o/2);break;case r.LINE_STRIP:n.lines+=c*(o-1);break;case r.LINE_LOOP:n.lines+=c*o;break;case r.POINTS:n.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function E2(r,t,n){let i=new WeakMap,s=new zt;function o(a,c,l){let h=a.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(c);if(d===void 0||d.count!==u){let b=function(){I.dispose(),i.delete(c),c.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],v=c.morphAttributes.color||[],S=0;p===!0&&(S=1),x===!0&&(S=2),y===!0&&(S=3);let M=c.attributes.position.count*S,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*E*4*u),I=new Po(R,M,E,u);I.type=Ni,I.needsUpdate=!0;let A=S*4;for(let _=0;_<u;_++){let C=g[_],B=m[_],z=v[_],G=M*E*4*_;for(let V=0;V<C.count;V++){let ee=V*A;p===!0&&(s.fromBufferAttribute(C,V),R[G+ee+0]=s.x,R[G+ee+1]=s.y,R[G+ee+2]=s.z,R[G+ee+3]=0),x===!0&&(s.fromBufferAttribute(B,V),R[G+ee+4]=s.x,R[G+ee+5]=s.y,R[G+ee+6]=s.z,R[G+ee+7]=0),y===!0&&(s.fromBufferAttribute(z,V),R[G+ee+8]=s.x,R[G+ee+9]=s.y,R[G+ee+10]=s.z,R[G+ee+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ye(M,E)},i.set(c,d),c.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,n);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let x=c.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:o}}function A2(r,t,n,i){let s=new WeakMap;function o(l){let h=i.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(n.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}var kd=new Sn,bd=new ko(1,1),Vd=new Po,Hd=new hc,Wd=new Fo,wd=[],Td=[],Ed=new Float32Array(16),Ad=new Float32Array(9),Cd=new Float32Array(4);function so(r,t,n){let i=r[0];if(i<=0||i>0)return r;let s=t*n,o=wd[s];if(o===void 0&&(o=new Float32Array(s),wd[s]=o),t!==0){i.toArray(o,0);for(let a=1,c=0;a!==t;++a)c+=n,r[a].toArray(o,c)}return o}function un(r,t){if(r.length!==t.length)return!1;for(let n=0,i=r.length;n<i;n++)if(r[n]!==t[n])return!1;return!0}function fn(r,t){for(let n=0,i=t.length;n<i;n++)r[n]=t[n]}function Ll(r,t){let n=Td[t];n===void 0&&(n=new Int32Array(t),Td[t]=n);for(let i=0;i!==t;++i)n[i]=r.allocateTextureUnit();return n}function C2(r,t){let n=this.cache;n[0]!==t&&(r.uniform1f(this.addr,t),n[0]=t)}function R2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;r.uniform2fv(this.addr,t),fn(n,t)}}function I2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;r.uniform3fv(this.addr,t),fn(n,t)}}function P2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;r.uniform4fv(this.addr,t),fn(n,t)}}function D2(r,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;r.uniformMatrix2fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Cd.set(i),r.uniformMatrix2fv(this.addr,!1,Cd),fn(n,i)}}function L2(r,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;r.uniformMatrix3fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Ad.set(i),r.uniformMatrix3fv(this.addr,!1,Ad),fn(n,i)}}function U2(r,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;r.uniformMatrix4fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Ed.set(i),r.uniformMatrix4fv(this.addr,!1,Ed),fn(n,i)}}function N2(r,t){let n=this.cache;n[0]!==t&&(r.uniform1i(this.addr,t),n[0]=t)}function F2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;r.uniform2iv(this.addr,t),fn(n,t)}}function B2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;r.uniform3iv(this.addr,t),fn(n,t)}}function O2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;r.uniform4iv(this.addr,t),fn(n,t)}}function z2(r,t){let n=this.cache;n[0]!==t&&(r.uniform1ui(this.addr,t),n[0]=t)}function G2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;r.uniform2uiv(this.addr,t),fn(n,t)}}function k2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;r.uniform3uiv(this.addr,t),fn(n,t)}}function V2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;r.uniform4uiv(this.addr,t),fn(n,t)}}function H2(r,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let o;this.type===r.SAMPLER_2D_SHADOW?(bd.compareFunction=eu,o=bd):o=kd,n.setTexture2D(t||o,s)}function W2(r,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Hd,s)}function X2(r,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Wd,s)}function q2(r,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Vd,s)}function Y2(r){switch(r){case 5126:return C2;case 35664:return R2;case 35665:return I2;case 35666:return P2;case 35674:return D2;case 35675:return L2;case 35676:return U2;case 5124:case 35670:return N2;case 35667:case 35671:return F2;case 35668:case 35672:return B2;case 35669:case 35673:return O2;case 5125:return z2;case 36294:return G2;case 36295:return k2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}function Z2(r,t){r.uniform1fv(this.addr,t)}function $2(r,t){let n=so(t,this.size,2);r.uniform2fv(this.addr,n)}function J2(r,t){let n=so(t,this.size,3);r.uniform3fv(this.addr,n)}function K2(r,t){let n=so(t,this.size,4);r.uniform4fv(this.addr,n)}function j2(r,t){let n=so(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function Q2(r,t){let n=so(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function e3(r,t){let n=so(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function t3(r,t){r.uniform1iv(this.addr,t)}function n3(r,t){r.uniform2iv(this.addr,t)}function i3(r,t){r.uniform3iv(this.addr,t)}function r3(r,t){r.uniform4iv(this.addr,t)}function s3(r,t){r.uniform1uiv(this.addr,t)}function o3(r,t){r.uniform2uiv(this.addr,t)}function a3(r,t){r.uniform3uiv(this.addr,t)}function c3(r,t){r.uniform4uiv(this.addr,t)}function l3(r,t,n){let i=this.cache,s=t.length,o=Ll(n,s);un(i,o)||(r.uniform1iv(this.addr,o),fn(i,o));for(let a=0;a!==s;++a)n.setTexture2D(t[a]||kd,o[a])}function h3(r,t,n){let i=this.cache,s=t.length,o=Ll(n,s);un(i,o)||(r.uniform1iv(this.addr,o),fn(i,o));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Hd,o[a])}function u3(r,t,n){let i=this.cache,s=t.length,o=Ll(n,s);un(i,o)||(r.uniform1iv(this.addr,o),fn(i,o));for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Wd,o[a])}function f3(r,t,n){let i=this.cache,s=t.length,o=Ll(n,s);un(i,o)||(r.uniform1iv(this.addr,o),fn(i,o));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Vd,o[a])}function d3(r){switch(r){case 5126:return Z2;case 35664:return $2;case 35665:return J2;case 35666:return K2;case 35674:return j2;case 35675:return Q2;case 35676:return e3;case 5124:case 35670:return t3;case 35667:case 35671:return n3;case 35668:case 35672:return i3;case 35669:case 35673:return r3;case 5125:return s3;case 36294:return o3;case 36295:return a3;case 36296:return c3;case 35678:case 36198:case 36298:case 36306:case 35682:return l3;case 35679:case 36299:case 36307:return h3;case 35680:case 36300:case 36308:case 36293:return u3;case 36289:case 36303:case 36311:case 36292:return f3}}var gu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Y2(n.type)}},xu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=d3(n.type)}},yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let o=0,a=s.length;o!==a;++o){let c=s[o];c.setValue(t,n[c.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Rd(r,t){r.seq.push(t),r.map[t.id]=t}function p3(r,t,n){let i=r.name,s=i.length;for(mu.lastIndex=0;;){let o=mu.exec(i),a=mu.lastIndex,c=o[1],l=o[2]==="]",h=o[3];if(l&&(c=c|0),h===void 0||h==="["&&a+2===s){Rd(n,h===void 0?new gu(c,r,t):new xu(c,r,t));break}else{let u=n.map[c];u===void 0&&(u=new yu(c),Rd(n,u)),n=u}}}var ro=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(n,s),a=t.getUniformLocation(n,o.name);p3(o,a,this)}}setValue(t,n,i,s){let o=this.map[n];o!==void 0&&o.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let o=0,a=n.length;o!==a;++o){let c=n[o],l=i[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,o=t.length;s!==o;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function Id(r,t,n){let i=r.createShader(t);return r.shaderSource(i,n),r.compileShader(i),i}var m3=37297,g3=0;function x3(r,t){let n=r.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=s;a<o;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${n[a]}`)}return i.join(`
`)}var Pd=new yt;function y3(r){Ct._getMatrix(Pd,Ct.workingColorSpace,r);let t=`mat3( ${Pd.elements.map(n=>n.toFixed(4))} )`;switch(Ct.getTransfer(r)){case Ro:return[t,"LinearTransferOETF"];case Lt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Dd(r,t,n){let i=r.getShaderParameter(t,r.COMPILE_STATUS),o=(r.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+x3(r.getShaderSource(t),c)}else return o}function v3(r,t){let n=y3(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function _3(r,t){let n;switch(t){case Wf:n="Linear";break;case Xf:n="Reinhard";break;case qf:n="Cineon";break;case Hc:n="ACESFilmic";break;case Zf:n="AgX";break;case $f:n="Neutral";break;case Yf:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Pl=new W;function M3(){Ct.getLuminanceCoefficients(Pl);let r=Pl.x.toFixed(4),t=Pl.y.toFixed(4),n=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S3(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function b3(r){let t=[];for(let n in r){let i=r[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function w3(r,t){let n={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=r.getActiveAttrib(t,s),a=o.name,c=1;o.type===r.FLOAT_MAT2&&(c=2),o.type===r.FLOAT_MAT3&&(c=3),o.type===r.FLOAT_MAT4&&(c=4),n[a]={type:o.type,location:r.getAttribLocation(t,a),locationSize:c}}return n}function la(r){return r!==""}function Ld(r,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ud(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T3=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(r){return r.replace(T3,A3)}var E3=new Map;function A3(r,t){let n=xt[t];if(n===void 0){let i=E3.get(t);if(i!==void 0)n=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vu(n)}var C3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(r){return r.replace(C3,R3)}function R3(r,t,n,i){let s="";for(let o=parseInt(t);o<parseInt(n);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Fd(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function I3(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function P3(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ss:case os:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D3(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===os&&(t="ENVMAP_MODE_REFRACTION"),t}function L3(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case Vf:t="ENVMAP_BLENDING_MIX";break;case Hf:t="ENVMAP_BLENDING_ADD";break}return t}function U3(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function N3(r,t,n,i){let s=r.getContext(),o=n.defines,a=n.vertexShader,c=n.fragmentShader,l=I3(n),h=P3(n),f=D3(n),u=L3(n),d=U3(n),p=S3(n),x=b3(o),y=s.createProgram(),g,m,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(la).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(la).join(`
`),m.length>0&&(m+=`
`)):(g=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mr?"#define TONE_MAPPING":"",n.toneMapping!==mr?xt.tonemapping_pars_fragment:"",n.toneMapping!==mr?_3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,v3("linearToOutputTexel",n.outputColorSpace),M3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(la).join(`
`)),a=vu(a),a=Ld(a,n),a=Ud(a,n),c=vu(c),c=Ld(c,n),c=Ud(c,n),a=Nd(a),c=Nd(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=v+g+a,M=v+m+c,E=Id(s,s.VERTEX_SHADER,S),R=Id(s,s.FRAGMENT_SHADER,M);s.attachShader(y,E),s.attachShader(y,R),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(C){if(r.debug.checkShaderErrors){let B=s.getProgramInfoLog(y)||"",z=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(R)||"",V=B.trim(),ee=z.trim(),ce=G.trim(),ie=!0,_e=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ie=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,y,E,R);else{let j=Dd(s,E,"vertex"),te=Dd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+j+`
`+te)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(ee===""||ce==="")&&(_e=!1);_e&&(C.diagnostics={runnable:ie,programLog:V,vertexShader:{log:ee,prefix:g},fragmentShader:{log:ce,prefix:m}})}s.deleteShader(E),s.deleteShader(R),A=new ro(s,y),b=w3(s,y)}let A;this.getUniforms=function(){return A===void 0&&I(this),A};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,m3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g3++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=R,this}var F3=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Mu(t),n.set(t,i)),i}},Mu=class{constructor(t){this.id=F3++,this.code=t,this.usedTimes=0}};function B3(r,t,n,i,s,o,a){let c=new Do,l=new _u,h=new Set,f=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return h.add(b),b===0?"uv":`uv${b}`}function g(b,_,C,B,z){let G=B.fog,V=z.geometry,ee=b.isMeshStandardMaterial?B.environment:null,ce=(b.isMeshStandardMaterial?n:t).get(b.envMap||ee),ie=ce&&ce.mapping===ia?ce.image.height:null,_e=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let j=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=j!==void 0?j.length:0,q=0;V.morphAttributes.position!==void 0&&(q=1),V.morphAttributes.normal!==void 0&&(q=2),V.morphAttributes.color!==void 0&&(q=3);let le,xe,F,N;if(_e){let Ie=Yi[_e];le=Ie.vertexShader,xe=Ie.fragmentShader}else le=b.vertexShader,xe=b.fragmentShader,l.update(b),F=l.getVertexShaderID(b),N=l.getFragmentShaderID(b);let K=r.getRenderTarget(),ae=r.state.buffers.depth.getReversed(),Te=z.isInstancedMesh===!0,Z=z.isBatchedMesh===!0,me=!!b.map,ue=!!b.matcap,P=!!ce,Y=!!b.aoMap,Q=!!b.lightMap,O=!!b.bumpMap,H=!!b.normalMap,he=!!b.displacementMap,oe=!!b.emissiveMap,be=!!b.metalnessMap,Ge=!!b.roughnessMap,We=b.anisotropy>0,U=b.clearcoat>0,T=b.dispersion>0,$=b.iridescence>0,se=b.sheen>0,ge=b.transmission>0,fe=We&&!!b.anisotropyMap,Ye=U&&!!b.clearcoatMap,Ce=U&&!!b.clearcoatNormalMap,ke=U&&!!b.clearcoatRoughnessMap,Ze=$&&!!b.iridescenceMap,Ae=$&&!!b.iridescenceThicknessMap,we=se&&!!b.sheenColorMap,Qe=se&&!!b.sheenRoughnessMap,Je=!!b.specularMap,Oe=!!b.specularColorMap,Ke=!!b.specularIntensityMap,X=ge&&!!b.transmissionMap,Re=ge&&!!b.thicknessMap,Ue=!!b.gradientMap,et=!!b.alphaMap,w=b.alphaTest>0,D=!!b.alphaHash,k=!!b.extensions,J=mr;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(J=r.toneMapping);let Me={shaderID:_e,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:xe,defines:b.defines,customVertexShaderID:F,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Z,batchingColor:Z&&z._colorsTexture!==null,instancing:Te,instancingColor:Te&&z.instanceColor!==null,instancingMorph:Te&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ts,alphaToCoverage:!!b.alphaToCoverage,map:me,matcap:ue,envMap:P,envMapMode:P&&ce.mapping,envMapCubeUVHeight:ie,aoMap:Y,lightMap:Q,bumpMap:O,normalMap:H,displacementMap:d&&he,emissiveMap:oe,normalMapObjectSpace:H&&b.normalMapType===Qf,normalMapTangentSpace:H&&b.normalMapType===Qh,metalnessMap:be,roughnessMap:Ge,anisotropy:We,anisotropyMap:fe,clearcoat:U,clearcoatMap:Ye,clearcoatNormalMap:Ce,clearcoatRoughnessMap:ke,dispersion:T,iridescence:$,iridescenceMap:Ze,iridescenceThicknessMap:Ae,sheen:se,sheenColorMap:we,sheenRoughnessMap:Qe,specularMap:Je,specularColorMap:Oe,specularIntensityMap:Ke,transmission:ge,transmissionMap:X,thicknessMap:Re,gradientMap:Ue,opaque:b.transparent===!1&&b.blending===Qr&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:w,alphaHash:D,combine:b.combine,mapUv:me&&y(b.map.channel),aoMapUv:Y&&y(b.aoMap.channel),lightMapUv:Q&&y(b.lightMap.channel),bumpMapUv:O&&y(b.bumpMap.channel),normalMapUv:H&&y(b.normalMap.channel),displacementMapUv:he&&y(b.displacementMap.channel),emissiveMapUv:oe&&y(b.emissiveMap.channel),metalnessMapUv:be&&y(b.metalnessMap.channel),roughnessMapUv:Ge&&y(b.roughnessMap.channel),anisotropyMapUv:fe&&y(b.anisotropyMap.channel),clearcoatMapUv:Ye&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&y(b.sheenRoughnessMap.channel),specularMapUv:Je&&y(b.specularMap.channel),specularColorMapUv:Oe&&y(b.specularColorMap.channel),specularIntensityMapUv:Ke&&y(b.specularIntensityMap.channel),transmissionMapUv:X&&y(b.transmissionMap.channel),thicknessMapUv:Re&&y(b.thicknessMap.channel),alphaMapUv:et&&y(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(H||We),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(me||et),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:q,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:J,decodeVideoTexture:me&&b.map.isVideoTexture===!0&&Ct.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===St,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:k&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&b.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=h.has(1),Me.vertexUv2s=h.has(2),Me.vertexUv3s=h.has(3),h.clear(),Me}function m(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)_.push(C),_.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(v(_,b),S(_,b),_.push(r.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function v(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function S(b,_){c.disableAll(),_.supportsVertexTextures&&c.enable(0),_.instancing&&c.enable(1),_.instancingColor&&c.enable(2),_.instancingMorph&&c.enable(3),_.matcap&&c.enable(4),_.envMap&&c.enable(5),_.normalMapObjectSpace&&c.enable(6),_.normalMapTangentSpace&&c.enable(7),_.clearcoat&&c.enable(8),_.iridescence&&c.enable(9),_.alphaTest&&c.enable(10),_.vertexColors&&c.enable(11),_.vertexAlphas&&c.enable(12),_.vertexUv1s&&c.enable(13),_.vertexUv2s&&c.enable(14),_.vertexUv3s&&c.enable(15),_.vertexTangents&&c.enable(16),_.anisotropy&&c.enable(17),_.alphaHash&&c.enable(18),_.batching&&c.enable(19),_.dispersion&&c.enable(20),_.batchingColor&&c.enable(21),_.gradientMap&&c.enable(22),b.push(c.mask),c.disableAll(),_.fog&&c.enable(0),_.useFog&&c.enable(1),_.flatShading&&c.enable(2),_.logarithmicDepthBuffer&&c.enable(3),_.reversedDepthBuffer&&c.enable(4),_.skinning&&c.enable(5),_.morphTargets&&c.enable(6),_.morphNormals&&c.enable(7),_.morphColors&&c.enable(8),_.premultipliedAlpha&&c.enable(9),_.shadowMapEnabled&&c.enable(10),_.doubleSided&&c.enable(11),_.flipSided&&c.enable(12),_.useDepthPacking&&c.enable(13),_.dithering&&c.enable(14),_.transmission&&c.enable(15),_.sheen&&c.enable(16),_.opaque&&c.enable(17),_.pointsUvs&&c.enable(18),_.decodeVideoTexture&&c.enable(19),_.decodeVideoTextureEmissive&&c.enable(20),_.alphaToCoverage&&c.enable(21),b.push(c.mask)}function M(b){let _=x[b.type],C;if(_){let B=Yi[_];C=hd.clone(B.uniforms)}else C=b.uniforms;return C}function E(b,_){let C;for(let B=0,z=f.length;B<z;B++){let G=f[B];if(G.cacheKey===_){C=G,++C.usedTimes;break}}return C===void 0&&(C=new N3(r,_,b,o),f.push(C)),C}function R(b){if(--b.usedTimes===0){let _=f.indexOf(b);f[_]=f[f.length-1],f.pop(),b.destroy()}}function I(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:E,releaseProgram:R,releaseShaderCache:I,programs:f,dispose:A}}function O3(){let r=new WeakMap;function t(a){return r.has(a)}function n(a){let c=r.get(a);return c===void 0&&(c={},r.set(a,c)),c}function i(a){r.delete(a)}function s(a,c,l){r.get(a)[c]=l}function o(){r=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:o}}function z3(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Bd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Od(){let r=[],t=0,n=[],i=[],s=[];function o(){t=0,n.length=0,i.length=0,s.length=0}function a(u,d,p,x,y,g){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:y,group:g},r[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=y,m.group=g),t++,m}function c(u,d,p,x,y,g){let m=a(u,d,p,x,y,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):n.push(m)}function l(u,d,p,x,y,g){let m=a(u,d,p,x,y,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):n.unshift(m)}function h(u,d){n.length>1&&n.sort(u||z3),i.length>1&&i.sort(d||Bd),s.length>1&&s.sort(d||Bd)}function f(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:o,push:c,unshift:l,finish:f,sort:h}}function G3(){let r=new WeakMap;function t(i,s){let o=r.get(i),a;return o===void 0?(a=new Od,r.set(i,[a])):s>=o.length?(a=new Od,o.push(a)):a=o[s],a}function n(){r=new WeakMap}return{get:t,dispose:n}}function k3(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new W,color:new Be};break;case"SpotLight":n={position:new W,direction:new W,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new Be,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":n={color:new Be,position:new W,halfWidth:new W,halfHeight:new W};break}return r[t.id]=n,n}}}function V3(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=n,n}}}var H3=0;function W3(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function X3(r){let t=new k3,n=V3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new W);let s=new W,o=new ut,a=new ut;function c(h){let f=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,x=0,y=0,g=0,m=0,v=0,S=0,M=0,E=0,R=0,I=0;h.sort(W3);for(let b=0,_=h.length;b<_;b++){let C=h[b],B=C.color,z=C.intensity,G=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=B.r*z,u+=B.g*z,d+=B.b*z;else if(C.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(C.sh.coefficients[ee],z);I++}else if(C.isDirectionalLight){let ee=t.get(C);if(ee.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ce=C.shadow,ie=n.get(C);ie.shadowIntensity=ce.intensity,ie.shadowBias=ce.bias,ie.shadowNormalBias=ce.normalBias,ie.shadowRadius=ce.radius,ie.shadowMapSize=ce.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=C.shadow.matrix,v++}i.directional[p]=ee,p++}else if(C.isSpotLight){let ee=t.get(C);ee.position.setFromMatrixPosition(C.matrixWorld),ee.color.copy(B).multiplyScalar(z),ee.distance=G,ee.coneCos=Math.cos(C.angle),ee.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),ee.decay=C.decay,i.spot[y]=ee;let ce=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,ce.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[y]=ce.matrix,C.castShadow){let ie=n.get(C);ie.shadowIntensity=ce.intensity,ie.shadowBias=ce.bias,ie.shadowNormalBias=ce.normalBias,ie.shadowRadius=ce.radius,ie.shadowMapSize=ce.mapSize,i.spotShadow[y]=ie,i.spotShadowMap[y]=V,M++}y++}else if(C.isRectAreaLight){let ee=t.get(C);ee.color.copy(B).multiplyScalar(z),ee.halfWidth.set(C.width*.5,0,0),ee.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=ee,g++}else if(C.isPointLight){let ee=t.get(C);if(ee.color.copy(C.color).multiplyScalar(C.intensity),ee.distance=C.distance,ee.decay=C.decay,C.castShadow){let ce=C.shadow,ie=n.get(C);ie.shadowIntensity=ce.intensity,ie.shadowBias=ce.bias,ie.shadowNormalBias=ce.normalBias,ie.shadowRadius=ce.radius,ie.shadowMapSize=ce.mapSize,ie.shadowCameraNear=ce.camera.near,ie.shadowCameraFar=ce.camera.far,i.pointShadow[x]=ie,i.pointShadowMap[x]=V,i.pointShadowMatrix[x]=C.shadow.matrix,S++}i.point[x]=ee,x++}else if(C.isHemisphereLight){let ee=t.get(C);ee.skyColor.copy(C.color).multiplyScalar(z),ee.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[m]=ee,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==p||A.pointLength!==x||A.spotLength!==y||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==v||A.numPointShadows!==S||A.numSpotShadows!==M||A.numSpotMaps!==E||A.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=g,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,A.directionalLength=p,A.pointLength=x,A.spotLength=y,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=v,A.numPointShadows=S,A.numSpotShadows=M,A.numSpotMaps=E,A.numLightProbes=I,i.version=H3++)}function l(h,f){let u=0,d=0,p=0,x=0,y=0,g=f.matrixWorldInverse;for(let m=0,v=h.length;m<v;m++){let S=h[m];if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(S.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),a.identity(),o.copy(S.matrixWorld),o.premultiply(g),a.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let M=i.hemi[y];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),y++}}}return{setup:c,setupView:l,state:i}}function zd(r){let t=new X3(r),n=[],i=[];function s(f){h.camera=f,n.length=0,i.length=0}function o(f){n.push(f)}function a(f){i.push(f)}function c(){t.setup(n)}function l(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function q3(r){let t=new WeakMap;function n(s,o=0){let a=t.get(s),c;return a===void 0?(c=new zd(r),t.set(s,[c])):o>=a.length?(c=new zd(r),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var Y3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z3=`uniform sampler2D shadow_pass;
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
}`;function $3(r,t,n){let i=new Nr,s=new ye,o=new ye,a=new zt,c=new bc({depthPacking:jf}),l=new wc,h={},f=n.maxTextureSize,u={[cr]:hn,[hn]:cr,[St]:St},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Y3,fragmentShader:Z3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new dt;x.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let m=this.type;this.render=function(R,I,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let b=r.getRenderTarget(),_=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),B=r.state;B.setBlending(dr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=m!==qi&&this.type===qi,G=m===qi&&this.type!==qi;for(let V=0,ee=R.length;V<ee;V++){let ce=R[V],ie=ce.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let _e=ie.getFrameExtents();if(s.multiply(_e),o.copy(ie.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/_e.x),s.x=o.x*_e.x,ie.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/_e.y),s.y=o.y*_e.y,ie.mapSize.y=o.y)),ie.map===null||z===!0||G===!0){let te=this.type!==qi?{minFilter:In,magFilter:In}:{};ie.map!==null&&ie.map.dispose(),ie.map=new xi(s.x,s.y,te),ie.map.texture.name=ce.name+".shadowMap",ie.camera.updateProjectionMatrix()}r.setRenderTarget(ie.map),r.clear();let j=ie.getViewportCount();for(let te=0;te<j;te++){let q=ie.getViewport(te);a.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),B.viewport(a),ie.updateMatrices(ce,te),i=ie.getFrustum(),M(I,A,ie.camera,ce,this.type)}ie.isPointLightShadow!==!0&&this.type===qi&&v(ie,A),ie.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(b,_,C)};function v(R,I){let A=t.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new xi(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(I,null,A,d,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(I,null,A,p,y,null)}function S(R,I,A,b){let _=null,C=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)_=C;else if(_=A.isPointLight===!0?l:c,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let B=_.uuid,z=I.uuid,G=h[B];G===void 0&&(G={},h[B]=G);let V=G[z];V===void 0&&(V=_.clone(),G[z]=V,I.addEventListener("dispose",E)),_=V}if(_.visible=I.visible,_.wireframe=I.wireframe,b===qi?_.side=I.shadowSide!==null?I.shadowSide:I.side:_.side=I.shadowSide!==null?I.shadowSide:u[I.side],_.alphaMap=I.alphaMap,_.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,_.map=I.map,_.clipShadows=I.clipShadows,_.clippingPlanes=I.clippingPlanes,_.clipIntersection=I.clipIntersection,_.displacementMap=I.displacementMap,_.displacementScale=I.displacementScale,_.displacementBias=I.displacementBias,_.wireframeLinewidth=I.wireframeLinewidth,_.linewidth=I.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let B=r.properties.get(_);B.light=A}return _}function M(R,I,A,b,_){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===qi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let z=t.update(R),G=R.material;if(Array.isArray(G)){let V=z.groups;for(let ee=0,ce=V.length;ee<ce;ee++){let ie=V[ee],_e=G[ie.materialIndex];if(_e&&_e.visible){let j=S(R,_e,b,_);R.onBeforeShadow(r,R,I,A,z,j,ie),r.renderBufferDirect(A,null,z,j,R,ie),R.onAfterShadow(r,R,I,A,z,j,ie)}}}else if(G.visible){let V=S(R,G,b,_);R.onBeforeShadow(r,R,I,A,z,V,null),r.renderBufferDirect(A,null,z,V,R,null),R.onAfterShadow(r,R,I,A,z,V,null)}}let B=R.children;for(let z=0,G=B.length;z<G;z++)M(B[z],I,A,b,_)}function E(R){R.target.removeEventListener("dispose",E);for(let A in h){let b=h[A],_=R.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var J3={[Fc]:Bc,[Oc]:kc,[zc]:Vc,[es]:Gc,[Bc]:Fc,[kc]:Oc,[Vc]:zc,[Gc]:es};function K3(r,t){function n(){let X=!1,Re=new zt,Ue=null,et=new zt(0,0,0,0);return{setMask:function(w){Ue!==w&&!X&&(r.colorMask(w,w,w,w),Ue=w)},setLocked:function(w){X=w},setClear:function(w,D,k,J,Me){Me===!0&&(w*=J,D*=J,k*=J),Re.set(w,D,k,J),et.equals(Re)===!1&&(r.clearColor(w,D,k,J),et.copy(Re))},reset:function(){X=!1,Ue=null,et.set(-1,0,0,0)}}}function i(){let X=!1,Re=!1,Ue=null,et=null,w=null;return{setReversed:function(D){if(Re!==D){let k=t.get("EXT_clip_control");D?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),Re=D;let J=w;w=null,this.setClear(J)}},getReversed:function(){return Re},setTest:function(D){D?K(r.DEPTH_TEST):ae(r.DEPTH_TEST)},setMask:function(D){Ue!==D&&!X&&(r.depthMask(D),Ue=D)},setFunc:function(D){if(Re&&(D=J3[D]),et!==D){switch(D){case Fc:r.depthFunc(r.NEVER);break;case Bc:r.depthFunc(r.ALWAYS);break;case Oc:r.depthFunc(r.LESS);break;case es:r.depthFunc(r.LEQUAL);break;case zc:r.depthFunc(r.EQUAL);break;case Gc:r.depthFunc(r.GEQUAL);break;case kc:r.depthFunc(r.GREATER);break;case Vc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=D}},setLocked:function(D){X=D},setClear:function(D){w!==D&&(Re&&(D=1-D),r.clearDepth(D),w=D)},reset:function(){X=!1,Ue=null,et=null,w=null,Re=!1}}}function s(){let X=!1,Re=null,Ue=null,et=null,w=null,D=null,k=null,J=null,Me=null;return{setTest:function(Ie){X||(Ie?K(r.STENCIL_TEST):ae(r.STENCIL_TEST))},setMask:function(Ie){Re!==Ie&&!X&&(r.stencilMask(Ie),Re=Ie)},setFunc:function(Ie,Se,Ee){(Ue!==Ie||et!==Se||w!==Ee)&&(r.stencilFunc(Ie,Se,Ee),Ue=Ie,et=Se,w=Ee)},setOp:function(Ie,Se,Ee){(D!==Ie||k!==Se||J!==Ee)&&(r.stencilOp(Ie,Se,Ee),D=Ie,k=Se,J=Ee)},setLocked:function(Ie){X=Ie},setClear:function(Ie){Me!==Ie&&(r.clearStencil(Ie),Me=Ie)},reset:function(){X=!1,Re=null,Ue=null,et=null,w=null,D=null,k=null,J=null,Me=null}}}let o=new n,a=new i,c=new s,l=new WeakMap,h=new WeakMap,f={},u={},d=new WeakMap,p=[],x=null,y=!1,g=null,m=null,v=null,S=null,M=null,E=null,R=null,I=new Be(0,0,0),A=0,b=!1,_=null,C=null,B=null,z=null,G=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,ce=0,ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ee=ce>=1):ie.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ee=ce>=2);let _e=null,j={},te=r.getParameter(r.SCISSOR_BOX),q=r.getParameter(r.VIEWPORT),le=new zt().fromArray(te),xe=new zt().fromArray(q);function F(X,Re,Ue,et){let w=new Uint8Array(4),D=r.createTexture();r.bindTexture(X,D),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let k=0;k<Ue;k++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(Re,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,w):r.texImage2D(Re+k,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,w);return D}let N={};N[r.TEXTURE_2D]=F(r.TEXTURE_2D,r.TEXTURE_2D,1),N[r.TEXTURE_CUBE_MAP]=F(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[r.TEXTURE_2D_ARRAY]=F(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),N[r.TEXTURE_3D]=F(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),K(r.DEPTH_TEST),a.setFunc(es),O(!1),H(Gh),K(r.CULL_FACE),Y(dr);function K(X){f[X]!==!0&&(r.enable(X),f[X]=!0)}function ae(X){f[X]!==!1&&(r.disable(X),f[X]=!1)}function Te(X,Re){return u[X]!==Re?(r.bindFramebuffer(X,Re),u[X]=Re,X===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Re),X===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Re),!0):!1}function Z(X,Re){let Ue=p,et=!1;if(X){Ue=d.get(Re),Ue===void 0&&(Ue=[],d.set(Re,Ue));let w=X.textures;if(Ue.length!==w.length||Ue[0]!==r.COLOR_ATTACHMENT0){for(let D=0,k=w.length;D<k;D++)Ue[D]=r.COLOR_ATTACHMENT0+D;Ue.length=w.length,et=!0}}else Ue[0]!==r.BACK&&(Ue[0]=r.BACK,et=!0);et&&r.drawBuffers(Ue)}function me(X){return x!==X?(r.useProgram(X),x=X,!0):!1}let ue={[Dr]:r.FUNC_ADD,[Tf]:r.FUNC_SUBTRACT,[Ef]:r.FUNC_REVERSE_SUBTRACT};ue[Af]=r.MIN,ue[Cf]=r.MAX;let P={[Rf]:r.ZERO,[If]:r.ONE,[Pf]:r.SRC_COLOR,[nc]:r.SRC_ALPHA,[Bf]:r.SRC_ALPHA_SATURATE,[Nf]:r.DST_COLOR,[Lf]:r.DST_ALPHA,[Df]:r.ONE_MINUS_SRC_COLOR,[ic]:r.ONE_MINUS_SRC_ALPHA,[Ff]:r.ONE_MINUS_DST_COLOR,[Uf]:r.ONE_MINUS_DST_ALPHA,[Of]:r.CONSTANT_COLOR,[zf]:r.ONE_MINUS_CONSTANT_COLOR,[Gf]:r.CONSTANT_ALPHA,[kf]:r.ONE_MINUS_CONSTANT_ALPHA};function Y(X,Re,Ue,et,w,D,k,J,Me,Ie){if(X===dr){y===!0&&(ae(r.BLEND),y=!1);return}if(y===!1&&(K(r.BLEND),y=!0),X!==wf){if(X!==g||Ie!==b){if((m!==Dr||M!==Dr)&&(r.blendEquation(r.FUNC_ADD),m=Dr,M=Dr),Ie)switch(X){case Qr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pr:r.blendFunc(r.ONE,r.ONE);break;case Vh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Hh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Qr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Vh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,S=null,E=null,R=null,I.set(0,0,0),A=0,g=X,b=Ie}return}w=w||Re,D=D||Ue,k=k||et,(Re!==m||w!==M)&&(r.blendEquationSeparate(ue[Re],ue[w]),m=Re,M=w),(Ue!==v||et!==S||D!==E||k!==R)&&(r.blendFuncSeparate(P[Ue],P[et],P[D],P[k]),v=Ue,S=et,E=D,R=k),(J.equals(I)===!1||Me!==A)&&(r.blendColor(J.r,J.g,J.b,Me),I.copy(J),A=Me),g=X,b=!1}function Q(X,Re){X.side===St?ae(r.CULL_FACE):K(r.CULL_FACE);let Ue=X.side===hn;Re&&(Ue=!Ue),O(Ue),X.blending===Qr&&X.transparent===!1?Y(dr):Y(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),o.setMask(X.colorWrite);let et=X.stencilWrite;c.setTest(et),et&&(c.setMask(X.stencilWriteMask),c.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),c.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),oe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):ae(r.SAMPLE_ALPHA_TO_COVERAGE)}function O(X){_!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),_=X)}function H(X){X!==Sf?(K(r.CULL_FACE),X!==C&&(X===Gh?r.cullFace(r.BACK):X===bf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ae(r.CULL_FACE),C=X}function he(X){X!==B&&(ee&&r.lineWidth(X),B=X)}function oe(X,Re,Ue){X?(K(r.POLYGON_OFFSET_FILL),(z!==Re||G!==Ue)&&(r.polygonOffset(Re,Ue),z=Re,G=Ue)):ae(r.POLYGON_OFFSET_FILL)}function be(X){X?K(r.SCISSOR_TEST):ae(r.SCISSOR_TEST)}function Ge(X){X===void 0&&(X=r.TEXTURE0+V-1),_e!==X&&(r.activeTexture(X),_e=X)}function We(X,Re,Ue){Ue===void 0&&(_e===null?Ue=r.TEXTURE0+V-1:Ue=_e);let et=j[Ue];et===void 0&&(et={type:void 0,texture:void 0},j[Ue]=et),(et.type!==X||et.texture!==Re)&&(_e!==Ue&&(r.activeTexture(Ue),_e=Ue),r.bindTexture(X,Re||N[X]),et.type=X,et.texture=Re)}function U(){let X=j[_e];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{r.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{r.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{r.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{r.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ye(){try{r.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ce(){try{r.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{r.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ze(){try{r.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(){try{r.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(X){le.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),le.copy(X))}function Qe(X){xe.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),xe.copy(X))}function Je(X,Re){let Ue=h.get(Re);Ue===void 0&&(Ue=new WeakMap,h.set(Re,Ue));let et=Ue.get(X);et===void 0&&(et=r.getUniformBlockIndex(Re,X.name),Ue.set(X,et))}function Oe(X,Re){let et=h.get(Re).get(X);l.get(Re)!==et&&(r.uniformBlockBinding(Re,et,X.__bindingPointIndex),l.set(Re,et))}function Ke(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},_e=null,j={},u={},d=new WeakMap,p=[],x=null,y=!1,g=null,m=null,v=null,S=null,M=null,E=null,R=null,I=new Be(0,0,0),A=0,b=!1,_=null,C=null,B=null,z=null,G=null,le.set(0,0,r.canvas.width,r.canvas.height),xe.set(0,0,r.canvas.width,r.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:K,disable:ae,bindFramebuffer:Te,drawBuffers:Z,useProgram:me,setBlending:Y,setMaterial:Q,setFlipSided:O,setCullFace:H,setLineWidth:he,setPolygonOffset:oe,setScissorTest:be,activeTexture:Ge,bindTexture:We,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:Ze,texImage3D:Ae,updateUBOMapping:Je,uniformBlockBinding:Oe,texStorage2D:Ce,texStorage3D:ke,texSubImage2D:se,texSubImage3D:ge,compressedTexSubImage2D:fe,compressedTexSubImage3D:Ye,scissor:we,viewport:Qe,reset:Ke}}function j3(r,t,n,i,s,o,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ye,f=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,T){return p?new OffscreenCanvas(U,T):Vs("canvas")}function y(U,T,$){let se=1,ge=We(U);if((ge.width>$||ge.height>$)&&(se=$/Math.max(ge.width,ge.height)),se<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let fe=Math.floor(se*ge.width),Ye=Math.floor(se*ge.height);u===void 0&&(u=x(fe,Ye));let Ce=T?x(fe,Ye):u;return Ce.width=fe,Ce.height=Ye,Ce.getContext("2d").drawImage(U,0,0,fe,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+fe+"x"+Ye+")."),Ce}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function g(U){return U.generateMipmaps}function m(U){r.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(U,T,$,se,ge=!1){if(U!==null){if(r[U]!==void 0)return r[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let fe=T;if(T===r.RED&&($===r.FLOAT&&(fe=r.R32F),$===r.HALF_FLOAT&&(fe=r.R16F),$===r.UNSIGNED_BYTE&&(fe=r.R8)),T===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(fe=r.R8UI),$===r.UNSIGNED_SHORT&&(fe=r.R16UI),$===r.UNSIGNED_INT&&(fe=r.R32UI),$===r.BYTE&&(fe=r.R8I),$===r.SHORT&&(fe=r.R16I),$===r.INT&&(fe=r.R32I)),T===r.RG&&($===r.FLOAT&&(fe=r.RG32F),$===r.HALF_FLOAT&&(fe=r.RG16F),$===r.UNSIGNED_BYTE&&(fe=r.RG8)),T===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(fe=r.RG8UI),$===r.UNSIGNED_SHORT&&(fe=r.RG16UI),$===r.UNSIGNED_INT&&(fe=r.RG32UI),$===r.BYTE&&(fe=r.RG8I),$===r.SHORT&&(fe=r.RG16I),$===r.INT&&(fe=r.RG32I)),T===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(fe=r.RGB8UI),$===r.UNSIGNED_SHORT&&(fe=r.RGB16UI),$===r.UNSIGNED_INT&&(fe=r.RGB32UI),$===r.BYTE&&(fe=r.RGB8I),$===r.SHORT&&(fe=r.RGB16I),$===r.INT&&(fe=r.RGB32I)),T===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(fe=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(fe=r.RGBA16UI),$===r.UNSIGNED_INT&&(fe=r.RGBA32UI),$===r.BYTE&&(fe=r.RGBA8I),$===r.SHORT&&(fe=r.RGBA16I),$===r.INT&&(fe=r.RGBA32I)),T===r.RGB&&($===r.UNSIGNED_INT_5_9_9_9_REV&&(fe=r.RGB9_E5),$===r.UNSIGNED_INT_10F_11F_11F_REV&&(fe=r.R11F_G11F_B10F)),T===r.RGBA){let Ye=ge?Ro:Ct.getTransfer(se);$===r.FLOAT&&(fe=r.RGBA32F),$===r.HALF_FLOAT&&(fe=r.RGBA16F),$===r.UNSIGNED_BYTE&&(fe=Ye===Lt?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT_4_4_4_4&&(fe=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(fe=r.RGB5_A1)}return(fe===r.R16F||fe===r.R32F||fe===r.RG16F||fe===r.RG32F||fe===r.RGBA16F||fe===r.RGBA32F)&&t.get("EXT_color_buffer_float"),fe}function M(U,T){let $;return U?T===null||T===kr||T===eo?$=r.DEPTH24_STENCIL8:T===Ni?$=r.DEPTH32F_STENCIL8:T===js&&($=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===kr||T===eo?$=r.DEPTH_COMPONENT24:T===Ni?$=r.DEPTH_COMPONENT32F:T===js&&($=r.DEPTH_COMPONENT16),$}function E(U,T){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==In&&U.minFilter!==Pi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function R(U){let T=U.target;T.removeEventListener("dispose",R),A(T),T.isVideoTexture&&f.delete(T)}function I(U){let T=U.target;T.removeEventListener("dispose",I),_(T)}function A(U){let T=i.get(U);if(T.__webglInit===void 0)return;let $=U.source,se=d.get($);if(se){let ge=se[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(U),Object.keys(se).length===0&&d.delete($)}i.remove(U)}function b(U){let T=i.get(U);r.deleteTexture(T.__webglTexture);let $=U.source,se=d.get($);delete se[T.__cacheKey],a.memory.textures--}function _(U){let T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let ge=0;ge<T.__webglFramebuffer[se].length;ge++)r.deleteFramebuffer(T.__webglFramebuffer[se][ge]);else r.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)r.deleteFramebuffer(T.__webglFramebuffer[se]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let $=U.textures;for(let se=0,ge=$.length;se<ge;se++){let fe=i.get($[se]);fe.__webglTexture&&(r.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove($[se])}i.remove(U)}let C=0;function B(){C=0}function z(){let U=C;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),C+=1,U}function G(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function V(U,T){let $=i.get(U);if(U.isVideoTexture&&be(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){let se=U.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N($,U,T);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);n.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+T)}function ee(U,T){let $=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){N($,U,T);return}n.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+T)}function ce(U,T){let $=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){N($,U,T);return}n.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+T)}function ie(U,T){let $=i.get(U);if(U.version>0&&$.__version!==U.version){K($,U,T);return}n.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+T)}let _e={[Lr]:r.REPEAT,[Pr]:r.CLAMP_TO_EDGE,[rc]:r.MIRRORED_REPEAT},j={[In]:r.NEAREST,[Jf]:r.NEAREST_MIPMAP_NEAREST,[ra]:r.NEAREST_MIPMAP_LINEAR,[Pi]:r.LINEAR,[qc]:r.LINEAR_MIPMAP_NEAREST,[Gr]:r.LINEAR_MIPMAP_LINEAR},te={[ed]:r.NEVER,[od]:r.ALWAYS,[td]:r.LESS,[eu]:r.LEQUAL,[nd]:r.EQUAL,[sd]:r.GEQUAL,[id]:r.GREATER,[rd]:r.NOTEQUAL};function q(U,T){if(T.type===Ni&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Pi||T.magFilter===qc||T.magFilter===ra||T.magFilter===Gr||T.minFilter===Pi||T.minFilter===qc||T.minFilter===ra||T.minFilter===Gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,_e[T.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,_e[T.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,_e[T.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,j[T.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,j[T.minFilter]),T.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===In||T.minFilter!==ra&&T.minFilter!==Gr||T.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");r.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function le(U,T){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",R));let se=T.source,ge=d.get(se);ge===void 0&&(ge={},d.set(se,ge));let fe=G(T);if(fe!==U.__cacheKey){ge[fe]===void 0&&(ge[fe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ge[fe].usedTimes++;let Ye=ge[U.__cacheKey];Ye!==void 0&&(ge[U.__cacheKey].usedTimes--,Ye.usedTimes===0&&b(T)),U.__cacheKey=fe,U.__webglTexture=ge[fe].texture}return $}function xe(U,T,$){return Math.floor(Math.floor(U/$)/T)}function F(U,T,$,se){let fe=U.updateRanges;if(fe.length===0)n.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,$,se,T.data);else{fe.sort((Ae,we)=>Ae.start-we.start);let Ye=0;for(let Ae=1;Ae<fe.length;Ae++){let we=fe[Ye],Qe=fe[Ae],Je=we.start+we.count,Oe=xe(Qe.start,T.width,4),Ke=xe(we.start,T.width,4);Qe.start<=Je+1&&Oe===Ke&&xe(Qe.start+Qe.count-1,T.width,4)===Oe?we.count=Math.max(we.count,Qe.start+Qe.count-we.start):(++Ye,fe[Ye]=Qe)}fe.length=Ye+1;let Ce=r.getParameter(r.UNPACK_ROW_LENGTH),ke=r.getParameter(r.UNPACK_SKIP_PIXELS),Ze=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Ae=0,we=fe.length;Ae<we;Ae++){let Qe=fe[Ae],Je=Math.floor(Qe.start/4),Oe=Math.ceil(Qe.count/4),Ke=Je%T.width,X=Math.floor(Je/T.width),Re=Oe,Ue=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ke),r.pixelStorei(r.UNPACK_SKIP_ROWS,X),n.texSubImage2D(r.TEXTURE_2D,0,Ke,X,Re,Ue,$,se,T.data)}U.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ce),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ke),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ze)}}function N(U,T,$){let se=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=r.TEXTURE_3D);let ge=le(U,T),fe=T.source;n.bindTexture(se,U.__webglTexture,r.TEXTURE0+$);let Ye=i.get(fe);if(fe.version!==Ye.__version||ge===!0){n.activeTexture(r.TEXTURE0+$);let Ce=Ct.getPrimaries(Ct.workingColorSpace),ke=T.colorSpace===_i?null:Ct.getPrimaries(T.colorSpace),Ze=T.colorSpace===_i||Ce===ke?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Ae=y(T.image,!1,s.maxTextureSize);Ae=Ge(T,Ae);let we=o.convert(T.format,T.colorSpace),Qe=o.convert(T.type),Je=S(T.internalFormat,we,Qe,T.colorSpace,T.isVideoTexture);q(se,T);let Oe,Ke=T.mipmaps,X=T.isVideoTexture!==!0,Re=Ye.__version===void 0||ge===!0,Ue=fe.dataReady,et=E(T,Ae);if(T.isDepthTexture)Je=M(T.format===to,T.type),Re&&(X?n.texStorage2D(r.TEXTURE_2D,1,Je,Ae.width,Ae.height):n.texImage2D(r.TEXTURE_2D,0,Je,Ae.width,Ae.height,0,we,Qe,null));else if(T.isDataTexture)if(Ke.length>0){X&&Re&&n.texStorage2D(r.TEXTURE_2D,et,Je,Ke[0].width,Ke[0].height);for(let w=0,D=Ke.length;w<D;w++)Oe=Ke[w],X?Ue&&n.texSubImage2D(r.TEXTURE_2D,w,0,0,Oe.width,Oe.height,we,Qe,Oe.data):n.texImage2D(r.TEXTURE_2D,w,Je,Oe.width,Oe.height,0,we,Qe,Oe.data);T.generateMipmaps=!1}else X?(Re&&n.texStorage2D(r.TEXTURE_2D,et,Je,Ae.width,Ae.height),Ue&&F(T,Ae,we,Qe)):n.texImage2D(r.TEXTURE_2D,0,Je,Ae.width,Ae.height,0,we,Qe,Ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&Re&&n.texStorage3D(r.TEXTURE_2D_ARRAY,et,Je,Ke[0].width,Ke[0].height,Ae.depth);for(let w=0,D=Ke.length;w<D;w++)if(Oe=Ke[w],T.format!==vi)if(we!==null)if(X){if(Ue)if(T.layerUpdates.size>0){let k=lu(Oe.width,Oe.height,T.format,T.type);for(let J of T.layerUpdates){let Me=Oe.data.subarray(J*k/Oe.data.BYTES_PER_ELEMENT,(J+1)*k/Oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,w,0,0,J,Oe.width,Oe.height,1,we,Me)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,w,0,0,0,Oe.width,Oe.height,Ae.depth,we,Oe.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,w,Je,Oe.width,Oe.height,Ae.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ue&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,w,0,0,0,Oe.width,Oe.height,Ae.depth,we,Qe,Oe.data):n.texImage3D(r.TEXTURE_2D_ARRAY,w,Je,Oe.width,Oe.height,Ae.depth,0,we,Qe,Oe.data)}else{X&&Re&&n.texStorage2D(r.TEXTURE_2D,et,Je,Ke[0].width,Ke[0].height);for(let w=0,D=Ke.length;w<D;w++)Oe=Ke[w],T.format!==vi?we!==null?X?Ue&&n.compressedTexSubImage2D(r.TEXTURE_2D,w,0,0,Oe.width,Oe.height,we,Oe.data):n.compressedTexImage2D(r.TEXTURE_2D,w,Je,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ue&&n.texSubImage2D(r.TEXTURE_2D,w,0,0,Oe.width,Oe.height,we,Qe,Oe.data):n.texImage2D(r.TEXTURE_2D,w,Je,Oe.width,Oe.height,0,we,Qe,Oe.data)}else if(T.isDataArrayTexture)if(X){if(Re&&n.texStorage3D(r.TEXTURE_2D_ARRAY,et,Je,Ae.width,Ae.height,Ae.depth),Ue)if(T.layerUpdates.size>0){let w=lu(Ae.width,Ae.height,T.format,T.type);for(let D of T.layerUpdates){let k=Ae.data.subarray(D*w/Ae.data.BYTES_PER_ELEMENT,(D+1)*w/Ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,D,Ae.width,Ae.height,1,we,Qe,k)}T.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,we,Qe,Ae.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,Je,Ae.width,Ae.height,Ae.depth,0,we,Qe,Ae.data);else if(T.isData3DTexture)X?(Re&&n.texStorage3D(r.TEXTURE_3D,et,Je,Ae.width,Ae.height,Ae.depth),Ue&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,we,Qe,Ae.data)):n.texImage3D(r.TEXTURE_3D,0,Je,Ae.width,Ae.height,Ae.depth,0,we,Qe,Ae.data);else if(T.isFramebufferTexture){if(Re)if(X)n.texStorage2D(r.TEXTURE_2D,et,Je,Ae.width,Ae.height);else{let w=Ae.width,D=Ae.height;for(let k=0;k<et;k++)n.texImage2D(r.TEXTURE_2D,k,Je,w,D,0,we,Qe,null),w>>=1,D>>=1}}else if(Ke.length>0){if(X&&Re){let w=We(Ke[0]);n.texStorage2D(r.TEXTURE_2D,et,Je,w.width,w.height)}for(let w=0,D=Ke.length;w<D;w++)Oe=Ke[w],X?Ue&&n.texSubImage2D(r.TEXTURE_2D,w,0,0,we,Qe,Oe):n.texImage2D(r.TEXTURE_2D,w,Je,we,Qe,Oe);T.generateMipmaps=!1}else if(X){if(Re){let w=We(Ae);n.texStorage2D(r.TEXTURE_2D,et,Je,w.width,w.height)}Ue&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,we,Qe,Ae)}else n.texImage2D(r.TEXTURE_2D,0,Je,we,Qe,Ae);g(T)&&m(se),Ye.__version=fe.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function K(U,T,$){if(T.image.length!==6)return;let se=le(U,T),ge=T.source;n.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+$);let fe=i.get(ge);if(ge.version!==fe.__version||se===!0){n.activeTexture(r.TEXTURE0+$);let Ye=Ct.getPrimaries(Ct.workingColorSpace),Ce=T.colorSpace===_i?null:Ct.getPrimaries(T.colorSpace),ke=T.colorSpace===_i||Ye===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ze=T.isCompressedTexture||T.image[0].isCompressedTexture,Ae=T.image[0]&&T.image[0].isDataTexture,we=[];for(let D=0;D<6;D++)!Ze&&!Ae?we[D]=y(T.image[D],!0,s.maxCubemapSize):we[D]=Ae?T.image[D].image:T.image[D],we[D]=Ge(T,we[D]);let Qe=we[0],Je=o.convert(T.format,T.colorSpace),Oe=o.convert(T.type),Ke=S(T.internalFormat,Je,Oe,T.colorSpace),X=T.isVideoTexture!==!0,Re=fe.__version===void 0||se===!0,Ue=ge.dataReady,et=E(T,Qe);q(r.TEXTURE_CUBE_MAP,T);let w;if(Ze){X&&Re&&n.texStorage2D(r.TEXTURE_CUBE_MAP,et,Ke,Qe.width,Qe.height);for(let D=0;D<6;D++){w=we[D].mipmaps;for(let k=0;k<w.length;k++){let J=w[k];T.format!==vi?Je!==null?X?Ue&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k,0,0,J.width,J.height,Je,J.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k,Ke,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ue&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k,0,0,J.width,J.height,Je,Oe,J.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k,Ke,J.width,J.height,0,Je,Oe,J.data)}}}else{if(w=T.mipmaps,X&&Re){w.length>0&&et++;let D=We(we[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,et,Ke,D.width,D.height)}for(let D=0;D<6;D++)if(Ae){X?Ue&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,we[D].width,we[D].height,Je,Oe,we[D].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Ke,we[D].width,we[D].height,0,Je,Oe,we[D].data);for(let k=0;k<w.length;k++){let Me=w[k].image[D].image;X?Ue&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k+1,0,0,Me.width,Me.height,Je,Oe,Me.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k+1,Ke,Me.width,Me.height,0,Je,Oe,Me.data)}}else{X?Ue&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,Je,Oe,we[D]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Ke,Je,Oe,we[D]);for(let k=0;k<w.length;k++){let J=w[k];X?Ue&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k+1,0,0,Je,Oe,J.image[D]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k+1,Ke,Je,Oe,J.image[D])}}}g(T)&&m(r.TEXTURE_CUBE_MAP),fe.__version=ge.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ae(U,T,$,se,ge,fe){let Ye=o.convert($.format,$.colorSpace),Ce=o.convert($.type),ke=S($.internalFormat,Ye,Ce,$.colorSpace),Ze=i.get(T),Ae=i.get($);if(Ae.__renderTarget=T,!Ze.__hasExternalTextures){let we=Math.max(1,T.width>>fe),Qe=Math.max(1,T.height>>fe);ge===r.TEXTURE_3D||ge===r.TEXTURE_2D_ARRAY?n.texImage3D(ge,fe,ke,we,Qe,T.depth,0,Ye,Ce,null):n.texImage2D(ge,fe,ke,we,Qe,0,Ye,Ce,null)}n.bindFramebuffer(r.FRAMEBUFFER,U),oe(T)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ge,Ae.__webglTexture,0,he(T)):(ge===r.TEXTURE_2D||ge>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,ge,Ae.__webglTexture,fe),n.bindFramebuffer(r.FRAMEBUFFER,null)}function Te(U,T,$){if(r.bindRenderbuffer(r.RENDERBUFFER,U),T.depthBuffer){let se=T.depthTexture,ge=se&&se.isDepthTexture?se.type:null,fe=M(T.stencilBuffer,ge),Ye=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=he(T);oe(T)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ce,fe,T.width,T.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,fe,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,fe,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ye,r.RENDERBUFFER,U)}else{let se=T.textures;for(let ge=0;ge<se.length;ge++){let fe=se[ge],Ye=o.convert(fe.format,fe.colorSpace),Ce=o.convert(fe.type),ke=S(fe.internalFormat,Ye,Ce,fe.colorSpace),Ze=he(T);$&&oe(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze,ke,T.width,T.height):oe(T)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ze,ke,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ke,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Z(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(r.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let ge=se.__webglTexture,fe=he(T);if(T.depthTexture.format===ks)oe(T)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ge,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ge,0);else if(T.depthTexture.format===to)oe(T)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ge,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function me(U){let T=i.get(U),$=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let se=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ge)};se.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=se}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let se=U.texture.mipmaps;se&&se.length>0?Z(T.__webglFramebuffer[0],U):Z(T.__webglFramebuffer,U)}else if($){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=r.createRenderbuffer(),Te(T.__webglDepthbuffer[se],U,!1);else{let ge=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,fe)}}else{let se=U.texture.mipmaps;if(se&&se.length>0?n.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Te(T.__webglDepthbuffer,U,!1);else{let ge=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,fe)}}n.bindFramebuffer(r.FRAMEBUFFER,null)}function ue(U,T,$){let se=i.get(U);T!==void 0&&ae(se.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&me(U)}function P(U){let T=U.texture,$=i.get(U),se=i.get(T);U.addEventListener("dispose",I);let ge=U.textures,fe=U.isWebGLCubeRenderTarget===!0,Ye=ge.length>1;if(Ye||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=T.version,a.memory.textures++),fe){$.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Ce]=[];for(let ke=0;ke<T.mipmaps.length;ke++)$.__webglFramebuffer[Ce][ke]=r.createFramebuffer()}else $.__webglFramebuffer[Ce]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)$.__webglFramebuffer[Ce]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(Ye)for(let Ce=0,ke=ge.length;Ce<ke;Ce++){let Ze=i.get(ge[Ce]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=r.createTexture(),a.memory.textures++)}if(U.samples>0&&oe(U)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ge.length;Ce++){let ke=ge[Ce];$.__webglColorRenderbuffer[Ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[Ce]);let Ze=o.convert(ke.format,ke.colorSpace),Ae=o.convert(ke.type),we=S(ke.internalFormat,Ze,Ae,ke.colorSpace,U.isXRRenderTarget===!0),Qe=he(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,Qe,we,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,$.__webglColorRenderbuffer[Ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),Te($.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(fe){n.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),q(r.TEXTURE_CUBE_MAP,T);for(let Ce=0;Ce<6;Ce++)if(T.mipmaps&&T.mipmaps.length>0)for(let ke=0;ke<T.mipmaps.length;ke++)ae($.__webglFramebuffer[Ce][ke],U,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ke);else ae($.__webglFramebuffer[Ce],U,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);g(T)&&m(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ye){for(let Ce=0,ke=ge.length;Ce<ke;Ce++){let Ze=ge[Ce],Ae=i.get(Ze),we=r.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(we=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(we,Ae.__webglTexture),q(we,Ze),ae($.__webglFramebuffer,U,Ze,r.COLOR_ATTACHMENT0+Ce,we,0),g(Ze)&&m(we)}n.unbindTexture()}else{let Ce=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ce=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Ce,se.__webglTexture),q(Ce,T),T.mipmaps&&T.mipmaps.length>0)for(let ke=0;ke<T.mipmaps.length;ke++)ae($.__webglFramebuffer[ke],U,T,r.COLOR_ATTACHMENT0,Ce,ke);else ae($.__webglFramebuffer,U,T,r.COLOR_ATTACHMENT0,Ce,0);g(T)&&m(Ce),n.unbindTexture()}U.depthBuffer&&me(U)}function Y(U){let T=U.textures;for(let $=0,se=T.length;$<se;$++){let ge=T[$];if(g(ge)){let fe=v(U),Ye=i.get(ge).__webglTexture;n.bindTexture(fe,Ye),m(fe),n.unbindTexture()}}}let Q=[],O=[];function H(U){if(U.samples>0){if(oe(U)===!1){let T=U.textures,$=U.width,se=U.height,ge=r.COLOR_BUFFER_BIT,fe=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ye=i.get(U),Ce=T.length>1;if(Ce)for(let Ze=0;Ze<T.length;Ze++)n.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ze,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ze,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);let ke=U.texture.mipmaps;ke&&ke.length>0?n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ze=0;Ze<T.length;Ze++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=r.STENCIL_BUFFER_BIT)),Ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ze]);let Ae=i.get(T[Ze]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ae,0)}r.blitFramebuffer(0,0,$,se,0,0,$,se,ge,r.NEAREST),l===!0&&(Q.length=0,O.length=0,Q.push(r.COLOR_ATTACHMENT0+Ze),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Q.push(fe),O.push(fe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Q))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ce)for(let Ze=0;Ze<T.length;Ze++){n.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ze,r.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ze]);let Ae=i.get(T[Ze]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ze,r.TEXTURE_2D,Ae,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function he(U){return Math.min(s.maxSamples,U.samples)}function oe(U){let T=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function be(U){let T=a.render.frame;f.get(U)!==T&&(f.set(U,T),U.update())}function Ge(U,T){let $=U.colorSpace,se=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==ts&&$!==_i&&(Ct.getTransfer($)===Lt?(se!==vi||ge!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function We(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=ee,this.setTexture3D=ce,this.setTextureCube=ie,this.rebindTextures=ue,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=oe}function Q3(r,t){function n(i,s=_i){let o,a=Ct.getTransfer(s);if(i===Ui)return r.UNSIGNED_BYTE;if(i===Zc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return r.BYTE;if(i===Yh)return r.SHORT;if(i===js)return r.UNSIGNED_SHORT;if(i===Yc)return r.INT;if(i===kr)return r.UNSIGNED_INT;if(i===Ni)return r.FLOAT;if(i===Qs)return r.HALF_FLOAT;if(i===Jh)return r.ALPHA;if(i===Kh)return r.RGB;if(i===vi)return r.RGBA;if(i===ks)return r.DEPTH_COMPONENT;if(i===to)return r.DEPTH_STENCIL;if(i===Jc)return r.RED;if(i===Kc)return r.RED_INTEGER;if(i===jh)return r.RG;if(i===jc)return r.RG_INTEGER;if(i===Qc)return r.RGBA_INTEGER;if(i===sa||i===oa||i===aa||i===ca)if(a===Lt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===sa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===sa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===el)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===sl||i===ol)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===rl||i===sl)return a===Lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ol)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===ll||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===yl||i===vl||i===_l||i===Ml)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===cl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_l)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return a===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===bl||i===wl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Sl)return a===Lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===El||i===Al||i===Cl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Tl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===El)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===eo?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:n}}var eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tg=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Vo(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Kt({vertexShader:eg,fragmentShader:tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Pe(new Rt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends lr{constructor(t,n){super();let i=this,s=null,o=1,a=null,c="local-floor",l=1,h=null,f=null,u=null,d=null,p=null,x=null,y=typeof XRWebGLBinding<"u",g=new Su,m={},v=n.getContextAttributes(),S=null,M=null,E=[],R=[],I=new ye,A=null,b=new Rn;b.viewport=new zt;let _=new Rn;_.viewport=new zt;let C=[b,_],B=new Uc,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=E[N];return K===void 0&&(K=new qs,E[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=E[N];return K===void 0&&(K=new qs,E[N]=K),K.getGripSpace()},this.getHand=function(N){let K=E[N];return K===void 0&&(K=new qs,E[N]=K),K.getHandSpace()};function V(N){let K=R.indexOf(N.inputSource);if(K===-1)return;let ae=E[K];ae!==void 0&&(ae.update(N.inputSource,N.frame,h||a),ae.dispatchEvent({type:N.type,data:N.inputSource}))}function ee(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",ce);for(let N=0;N<E.length;N++){let K=R[N];K!==null&&(R[N]=null,E[N].disconnect(K))}z=null,G=null,g.reset();for(let N in m)delete m[N];t.setRenderTarget(S),p=null,d=null,u=null,s=null,M=null,F.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){o=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){c=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(N){h=N},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",ce),v.xrCompatible!==!0&&await n.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Te=null,Z=null;v.depth&&(Z=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=v.stencil?to:ks,Te=v.stencil?eo:kr);let me={colorFormat:n.RGBA8,depthFormat:Z,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(me),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new xi(d.textureWidth,d.textureHeight,{format:vi,type:Ui,depthTexture:new ko(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,n,ae),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new xi(p.framebufferWidth,p.framebufferHeight,{format:vi,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(c),F.setContext(s),F.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(N){for(let K=0;K<N.removed.length;K++){let ae=N.removed[K],Te=R.indexOf(ae);Te>=0&&(R[Te]=null,E[Te].disconnect(ae))}for(let K=0;K<N.added.length;K++){let ae=N.added[K],Te=R.indexOf(ae);if(Te===-1){for(let me=0;me<E.length;me++)if(me>=R.length){R.push(ae),Te=me;break}else if(R[me]===null){R[me]=ae,Te=me;break}if(Te===-1)break}let Z=E[Te];Z&&Z.connect(ae)}}let ie=new W,_e=new W;function j(N,K,ae){ie.setFromMatrixPosition(K.matrixWorld),_e.setFromMatrixPosition(ae.matrixWorld);let Te=ie.distanceTo(_e),Z=K.projectionMatrix.elements,me=ae.projectionMatrix.elements,ue=Z[14]/(Z[10]-1),P=Z[14]/(Z[10]+1),Y=(Z[9]+1)/Z[5],Q=(Z[9]-1)/Z[5],O=(Z[8]-1)/Z[0],H=(me[8]+1)/me[0],he=ue*O,oe=ue*H,be=Te/(-O+H),Ge=be*-O;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Ge),N.translateZ(be),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Z[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let We=ue+be,U=P+be,T=he-Ge,$=oe+(Te-Ge),se=Y*P/U*We,ge=Q*P/U*We;N.projectionMatrix.makePerspective(T,$,se,ge,We,U),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function te(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let K=N.near,ae=N.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),B.near=_.near=b.near=K,B.far=_.far=b.far=ae,(z!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,G=B.far),B.layers.mask=N.layers.mask|6,b.layers.mask=B.layers.mask&3,_.layers.mask=B.layers.mask&5;let Te=N.parent,Z=B.cameras;te(B,Te);for(let me=0;me<Z.length;me++)te(Z[me],Te);Z.length===2?j(B,b,_):B.projectionMatrix.copy(b.projectionMatrix),q(N,B,Te)};function q(N,K,ae){ae===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(ae.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ac*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(N){return m[N]};let le=null;function xe(N,K){if(f=K.getViewerPose(h||a),x=K,f!==null){let ae=f.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Te=!1;ae.length!==B.cameras.length&&(B.cameras.length=0,Te=!0);for(let P=0;P<ae.length;P++){let Y=ae[P],Q=null;if(p!==null)Q=p.getViewport(Y);else{let H=u.getViewSubImage(d,Y);Q=H.viewport,P===0&&(t.setRenderTargetTextures(M,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(M))}let O=C[P];O===void 0&&(O=new Rn,O.layers.enable(P),O.viewport=new zt,C[P]=O),O.matrix.fromArray(Y.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(Y.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(Q.x,Q.y,Q.width,Q.height),P===0&&(B.matrix.copy(O.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Te===!0&&B.cameras.push(O)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let P=u.getDepthInformation(ae[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Z&&Z.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<ae.length;P++){let Y=ae[P].camera;if(Y){let Q=m[Y];Q||(Q=new Vo,m[Y]=Q);let O=u.getCameraImage(Y);Q.sourceTexture=O}}}}for(let ae=0;ae<E.length;ae++){let Te=R[ae],Z=E[ae];Te!==null&&Z!==void 0&&Z.update(Te,K,h||a)}le&&le(N,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),x=null}let F=new Gd;F.setAnimationLoop(xe),this.setAnimationLoop=function(N){le=N},this.dispose=function(){}}},ls=new Fn,ng=new ut;function ig(r,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ru(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,S,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),u(g,m)):m.isMeshPhongMaterial?(o(g,m),f(g,m)):m.isMeshStandardMaterial?(o(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(o(g,m),x(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),y(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,M=v.envMapRotation;S&&(g.envMap.value=S,ls.copy(M),ls.x*=-1,ls.y*=-1,ls.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),g.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(ls)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rg(r,t,n,i){let s={},o={},a=[],c=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let M=S.program;i.uniformBlockBinding(v,M)}function h(v,S){let M=s[v.id];M===void 0&&(x(v),M=f(v),s[v.id]=M,v.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(v,E);let R=t.render.frame;o[v.id]!==R&&(d(v),o[v.id]=R)}function f(v){let S=u();v.__bindingPointIndex=S;let M=r.createBuffer(),E=v.__size,R=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,E,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,M),M}function u(){for(let v=0;v<c;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let S=s[v.id],M=v.uniforms,E=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let R=0,I=M.length;R<I;R++){let A=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,_=A.length;b<_;b++){let C=A[b];if(p(C,R,b,E)===!0){let B=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],G=0;for(let V=0;V<z.length;V++){let ee=z[V],ce=y(ee);typeof ee=="number"||typeof ee=="boolean"?(C.__data[0]=ee,r.bufferSubData(r.UNIFORM_BUFFER,B+G,C.__data)):ee.isMatrix3?(C.__data[0]=ee.elements[0],C.__data[1]=ee.elements[1],C.__data[2]=ee.elements[2],C.__data[3]=0,C.__data[4]=ee.elements[3],C.__data[5]=ee.elements[4],C.__data[6]=ee.elements[5],C.__data[7]=0,C.__data[8]=ee.elements[6],C.__data[9]=ee.elements[7],C.__data[10]=ee.elements[8],C.__data[11]=0):(ee.toArray(C.__data,G),G+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(v,S,M,E){let R=v.value,I=S+"_"+M;if(E[I]===void 0)return typeof R=="number"||typeof R=="boolean"?E[I]=R:E[I]=R.clone(),!0;{let A=E[I];if(typeof R=="number"||typeof R=="boolean"){if(A!==R)return E[I]=R,!0}else if(A.equals(R)===!1)return A.copy(R),!0}return!1}function x(v){let S=v.uniforms,M=0,E=16;for(let I=0,A=S.length;I<A;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let _=0,C=b.length;_<C;_++){let B=b[_],z=Array.isArray(B.value)?B.value:[B.value];for(let G=0,V=z.length;G<V;G++){let ee=z[G],ce=y(ee),ie=M%E,_e=ie%ce.boundary,j=ie+_e;M+=_e,j!==0&&E-j<ce.storage&&(M+=E-j),B.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=ce.storage}}}let R=M%E;return R>0&&(M+=E-R),v.__size=M,v.__cache={},this}function y(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function g(v){let S=v.target;S.removeEventListener("dispose",g);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(let v in s)r.deleteBuffer(s[v]);a=[],s={},o={}}return{bind:l,update:h,dispose:m}}var Dl=class{constructor(t={}){let{canvas:n=ad(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,v=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=Mn;let R=0,I=0,A=null,b=-1,_=null,C=new zt,B=new zt,z=null,G=new Be(0),V=0,ee=n.width,ce=n.height,ie=1,_e=null,j=null,te=new zt(0,0,ee,ce),q=new zt(0,0,ee,ce),le=!1,xe=new Nr,F=!1,N=!1,K=new ut,ae=new W,Te=new zt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function ue(){return A===null?ie:1}let P=i;function Y(L,ne){return n.getContext(L,ne)}try{let L={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",Ue,!1),n.addEventListener("webglcontextrestored",et,!1),n.addEventListener("webglcontextcreationerror",w,!1),P===null){let ne="webgl2";if(P=Y(ne,L),P===null)throw Y(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Q,O,H,he,oe,be,Ge,We,U,T,$,se,ge,fe,Ye,Ce,ke,Ze,Ae,we,Qe,Je,Oe,Ke;function X(){Q=new S2(P),Q.init(),Je=new Q3(P,Q),O=new m2(P,Q,t,Je),H=new K3(P,Q),O.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),he=new T2(P),oe=new O3,be=new j3(P,Q,H,oe,O,Je,he),Ge=new x2(M),We=new M2(M),U=new Pp(P),Oe=new d2(P,U),T=new b2(P,U,he,Oe),$=new A2(P,T,U,he),Ae=new E2(P,O,be),Ce=new g2(oe),se=new B3(M,Ge,We,Q,O,Oe,Ce),ge=new ig(M,oe),fe=new G3,Ye=new q3(Q),Ze=new f2(M,Ge,We,H,$,p,l),ke=new $3(M,$,O),Ke=new rg(P,he,O,H),we=new p2(P,Q,he),Qe=new w2(P,Q,he),he.programs=se.programs,M.capabilities=O,M.extensions=Q,M.properties=oe,M.renderLists=fe,M.shadowMap=ke,M.state=H,M.info=he}X();let Re=new bu(M,P);this.xr=Re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let L=Q.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Q.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(L){L!==void 0&&(ie=L,this.setSize(ee,ce,!1))},this.getSize=function(L){return L.set(ee,ce)},this.setSize=function(L,ne,de=!0){if(Re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=L,ce=ne,n.width=Math.floor(L*ie),n.height=Math.floor(ne*ie),de===!0&&(n.style.width=L+"px",n.style.height=ne+"px"),this.setViewport(0,0,L,ne)},this.getDrawingBufferSize=function(L){return L.set(ee*ie,ce*ie).floor()},this.setDrawingBufferSize=function(L,ne,de){ee=L,ce=ne,ie=de,n.width=Math.floor(L*de),n.height=Math.floor(ne*de),this.setViewport(0,0,L,ne)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(te)},this.setViewport=function(L,ne,de,pe){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,ne,de,pe),H.viewport(C.copy(te).multiplyScalar(ie).round())},this.getScissor=function(L){return L.copy(q)},this.setScissor=function(L,ne,de,pe){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,ne,de,pe),H.scissor(B.copy(q).multiplyScalar(ie).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(L){H.setScissorTest(le=L)},this.setOpaqueSort=function(L){_e=L},this.setTransparentSort=function(L){j=L},this.getClearColor=function(L){return L.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(L=!0,ne=!0,de=!0){let pe=0;if(L){let re=!1;if(A!==null){let Fe=A.texture.format;re=Fe===Qc||Fe===jc||Fe===Kc}if(re){let Fe=A.texture.type,je=Fe===Ui||Fe===kr||Fe===js||Fe===eo||Fe===Zc||Fe===$c,it=Ze.getClearColor(),nt=Ze.getClearAlpha(),ht=it.r,ft=it.g,at=it.b;je?(x[0]=ht,x[1]=ft,x[2]=at,x[3]=nt,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=ht,y[1]=ft,y[2]=at,y[3]=nt,P.clearBufferiv(P.COLOR,0,y))}else pe|=P.COLOR_BUFFER_BIT}ne&&(pe|=P.DEPTH_BUFFER_BIT),de&&(pe|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",et,!1),n.removeEventListener("webglcontextcreationerror",w,!1),Ze.dispose(),fe.dispose(),Ye.dispose(),oe.dispose(),Ge.dispose(),We.dispose(),$.dispose(),Oe.dispose(),Ke.dispose(),se.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Ee),Re.removeEventListener("sessionend",Ne),Ve.stop()};function Ue(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let L=he.autoReset,ne=ke.enabled,de=ke.autoUpdate,pe=ke.needsUpdate,re=ke.type;X(),he.autoReset=L,ke.enabled=ne,ke.autoUpdate=de,ke.needsUpdate=pe,ke.type=re}function w(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function D(L){let ne=L.target;ne.removeEventListener("dispose",D),k(ne)}function k(L){J(L),oe.remove(L)}function J(L){let ne=oe.get(L).programs;ne!==void 0&&(ne.forEach(function(de){se.releaseProgram(de)}),L.isShaderMaterial&&se.releaseShaderCache(L))}this.renderBufferDirect=function(L,ne,de,pe,re,Fe){ne===null&&(ne=Z);let je=re.isMesh&&re.matrixWorld.determinant()<0,it=At(L,ne,de,pe,re);H.setMaterial(pe,je);let nt=de.index,ht=1;if(pe.wireframe===!0){if(nt=T.getWireframeAttribute(de),nt===void 0)return;ht=2}let ft=de.drawRange,at=de.attributes.position,wt=ft.start*ht,Ut=(ft.start+ft.count)*ht;Fe!==null&&(wt=Math.max(wt,Fe.start*ht),Ut=Math.min(Ut,(Fe.start+Fe.count)*ht)),nt!==null?(wt=Math.max(wt,0),Ut=Math.min(Ut,nt.count)):at!=null&&(wt=Math.max(wt,0),Ut=Math.min(Ut,at.count));let Qt=Ut-wt;if(Qt<0||Qt===1/0)return;Oe.setup(re,pe,it,de,nt);let Vt,Ot=we;if(nt!==null&&(Vt=U.get(nt),Ot=Qe,Ot.setIndex(Vt)),re.isMesh)pe.wireframe===!0?(H.setLineWidth(pe.wireframeLinewidth*ue()),Ot.setMode(P.LINES)):Ot.setMode(P.TRIANGLES);else if(re.isLine){let ct=pe.linewidth;ct===void 0&&(ct=1),H.setLineWidth(ct*ue()),re.isLineSegments?Ot.setMode(P.LINES):re.isLineLoop?Ot.setMode(P.LINE_LOOP):Ot.setMode(P.LINE_STRIP)}else re.isPoints?Ot.setMode(P.POINTS):re.isSprite&&Ot.setMode(P.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Ot.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let ct=re._multiDrawStarts,Yt=re._multiDrawCounts,It=re._multiDrawCount,Kn=nt?U.get(nt).bytesPerElement:1,Ms=oe.get(pe).currentProgram.getUniforms();for(let jn=0;jn<It;jn++)Ms.setValue(P,"_gl_DrawID",jn),Ot.render(ct[jn]/Kn,Yt[jn])}else if(re.isInstancedMesh)Ot.renderInstances(wt,Qt,re.count);else if(de.isInstancedBufferGeometry){let ct=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Yt=Math.min(de.instanceCount,ct);Ot.renderInstances(wt,Qt,Yt)}else Ot.render(wt,Qt)};function Me(L,ne,de){L.transparent===!0&&L.side===St&&L.forceSinglePass===!1?(L.side=hn,L.needsUpdate=!0,tn(L,ne,de),L.side=cr,L.needsUpdate=!0,tn(L,ne,de),L.side=St):tn(L,ne,de)}this.compile=function(L,ne,de=null){de===null&&(de=L),m=Ye.get(de),m.init(ne),S.push(m),de.traverseVisible(function(re){re.isLight&&re.layers.test(ne.layers)&&(m.pushLight(re),re.castShadow&&m.pushShadow(re))}),L!==de&&L.traverseVisible(function(re){re.isLight&&re.layers.test(ne.layers)&&(m.pushLight(re),re.castShadow&&m.pushShadow(re))}),m.setupLights();let pe=new Set;return L.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Fe=re.material;if(Fe)if(Array.isArray(Fe))for(let je=0;je<Fe.length;je++){let it=Fe[je];Me(it,de,re),pe.add(it)}else Me(Fe,de,re),pe.add(Fe)}),m=S.pop(),pe},this.compileAsync=function(L,ne,de=null){let pe=this.compile(L,ne,de);return new Promise(re=>{function Fe(){if(pe.forEach(function(je){oe.get(je).currentProgram.isReady()&&pe.delete(je)}),pe.size===0){re(L);return}setTimeout(Fe,10)}Q.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ie=null;function Se(L){Ie&&Ie(L)}function Ee(){Ve.stop()}function Ne(){Ve.start()}let Ve=new Gd;Ve.setAnimationLoop(Se),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(L){Ie=L,Re.setAnimationLoop(L),L===null?Ve.stop():Ve.start()},Re.addEventListener("sessionstart",Ee),Re.addEventListener("sessionend",Ne),this.render=function(L,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(ne),ne=Re.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,ne,A),m=Ye.get(L,S.length),m.init(ne),S.push(m),K.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),xe.setFromProjectionMatrix(K,Ii,ne.reversedDepth),N=this.localClippingEnabled,F=Ce.init(this.clippingPlanes,N),g=fe.get(L,v.length),g.init(),v.push(g),Re.enabled===!0&&Re.isPresenting===!0){let Fe=M.xr.getDepthSensingMesh();Fe!==null&&ot(Fe,ne,-1/0,M.sortObjects)}ot(L,ne,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(_e,j),me=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,me&&Ze.addToRenderList(g,L),this.info.render.frame++,F===!0&&Ce.beginShadows();let de=m.state.shadowsArray;ke.render(de,L,ne),F===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let pe=g.opaque,re=g.transmissive;if(m.setupLights(),ne.isArrayCamera){let Fe=ne.cameras;if(re.length>0)for(let je=0,it=Fe.length;je<it;je++){let nt=Fe[je];Mt(pe,re,L,nt)}me&&Ze.render(L);for(let je=0,it=Fe.length;je<it;je++){let nt=Fe[je];He(g,L,nt,nt.viewport)}}else re.length>0&&Mt(pe,re,L,ne),me&&Ze.render(L),He(g,L,ne);A!==null&&I===0&&(be.updateMultisampleRenderTarget(A),be.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(M,L,ne),Oe.resetDefaultState(),b=-1,_=null,S.pop(),S.length>0?(m=S[S.length-1],F===!0&&Ce.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ot(L,ne,de,pe){if(L.visible===!1)return;if(L.layers.test(ne.layers)){if(L.isGroup)de=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ne);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||xe.intersectsSprite(L)){pe&&Te.setFromMatrixPosition(L.matrixWorld).applyMatrix4(K);let je=$.update(L),it=L.material;it.visible&&g.push(L,je,it,de,Te.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||xe.intersectsObject(L))){let je=$.update(L),it=L.material;if(pe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Te.copy(L.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),Te.copy(je.boundingSphere.center)),Te.applyMatrix4(L.matrixWorld).applyMatrix4(K)),Array.isArray(it)){let nt=je.groups;for(let ht=0,ft=nt.length;ht<ft;ht++){let at=nt[ht],wt=it[at.materialIndex];wt&&wt.visible&&g.push(L,je,wt,de,Te.z,at)}}else it.visible&&g.push(L,je,it,de,Te.z,null)}}let Fe=L.children;for(let je=0,it=Fe.length;je<it;je++)ot(Fe[je],ne,de,pe)}function He(L,ne,de,pe){let re=L.opaque,Fe=L.transmissive,je=L.transparent;m.setupLightsView(de),F===!0&&Ce.setGlobalState(M.clippingPlanes,de),pe&&H.viewport(C.copy(pe)),re.length>0&&vt(re,ne,de),Fe.length>0&&vt(Fe,ne,de),je.length>0&&vt(je,ne,de),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Mt(L,ne,de,pe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[pe.id]===void 0&&(m.state.transmissionRenderTarget[pe.id]=new xi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Qs:Ui,minFilter:Gr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let Fe=m.state.transmissionRenderTarget[pe.id],je=pe.viewport||C;Fe.setSize(je.z*M.transmissionResolutionScale,je.w*M.transmissionResolutionScale);let it=M.getRenderTarget(),nt=M.getActiveCubeFace(),ht=M.getActiveMipmapLevel();M.setRenderTarget(Fe),M.getClearColor(G),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),me&&Ze.render(de);let ft=M.toneMapping;M.toneMapping=mr;let at=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),m.setupLightsView(pe),F===!0&&Ce.setGlobalState(M.clippingPlanes,pe),vt(L,de,pe),be.updateMultisampleRenderTarget(Fe),be.updateRenderTargetMipmap(Fe),Q.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Ut=0,Qt=ne.length;Ut<Qt;Ut++){let Vt=ne[Ut],Ot=Vt.object,ct=Vt.geometry,Yt=Vt.material,It=Vt.group;if(Yt.side===St&&Ot.layers.test(pe.layers)){let Kn=Yt.side;Yt.side=hn,Yt.needsUpdate=!0,Tt(Ot,de,pe,ct,Yt,It),Yt.side=Kn,Yt.needsUpdate=!0,wt=!0}}wt===!0&&(be.updateMultisampleRenderTarget(Fe),be.updateRenderTargetMipmap(Fe))}M.setRenderTarget(it,nt,ht),M.setClearColor(G,V),at!==void 0&&(pe.viewport=at),M.toneMapping=ft}function vt(L,ne,de){let pe=ne.isScene===!0?ne.overrideMaterial:null;for(let re=0,Fe=L.length;re<Fe;re++){let je=L[re],it=je.object,nt=je.geometry,ht=je.group,ft=je.material;ft.allowOverride===!0&&pe!==null&&(ft=pe),it.layers.test(de.layers)&&Tt(it,ne,de,nt,ft,ht)}}function Tt(L,ne,de,pe,re,Fe){L.onBeforeRender(M,ne,de,pe,re,Fe),L.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),re.onBeforeRender(M,ne,de,pe,L,Fe),re.transparent===!0&&re.side===St&&re.forceSinglePass===!1?(re.side=hn,re.needsUpdate=!0,M.renderBufferDirect(de,ne,pe,re,L,Fe),re.side=cr,re.needsUpdate=!0,M.renderBufferDirect(de,ne,pe,re,L,Fe),re.side=St):M.renderBufferDirect(de,ne,pe,re,L,Fe),L.onAfterRender(M,ne,de,pe,re,Fe)}function tn(L,ne,de){ne.isScene!==!0&&(ne=Z);let pe=oe.get(L),re=m.state.lights,Fe=m.state.shadowsArray,je=re.state.version,it=se.getParameters(L,re.state,Fe,ne,de),nt=se.getProgramCacheKey(it),ht=pe.programs;pe.environment=L.isMeshStandardMaterial?ne.environment:null,pe.fog=ne.fog,pe.envMap=(L.isMeshStandardMaterial?We:Ge).get(L.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&L.envMap===null?ne.environmentRotation:L.envMapRotation,ht===void 0&&(L.addEventListener("dispose",D),ht=new Map,pe.programs=ht);let ft=ht.get(nt);if(ft!==void 0){if(pe.currentProgram===ft&&pe.lightsStateVersion===je)return bt(L,it),ft}else it.uniforms=se.getUniforms(L),L.onBeforeCompile(it,M),ft=se.acquireProgram(it,nt),ht.set(nt,ft),pe.uniforms=it.uniforms;let at=pe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(at.clippingPlanes=Ce.uniform),bt(L,it),pe.needsLights=Jn(L),pe.lightsStateVersion=je,pe.needsLights&&(at.ambientLightColor.value=re.state.ambient,at.lightProbe.value=re.state.probe,at.directionalLights.value=re.state.directional,at.directionalLightShadows.value=re.state.directionalShadow,at.spotLights.value=re.state.spot,at.spotLightShadows.value=re.state.spotShadow,at.rectAreaLights.value=re.state.rectArea,at.ltc_1.value=re.state.rectAreaLTC1,at.ltc_2.value=re.state.rectAreaLTC2,at.pointLights.value=re.state.point,at.pointLightShadows.value=re.state.pointShadow,at.hemisphereLights.value=re.state.hemi,at.directionalShadowMap.value=re.state.directionalShadowMap,at.directionalShadowMatrix.value=re.state.directionalShadowMatrix,at.spotShadowMap.value=re.state.spotShadowMap,at.spotLightMatrix.value=re.state.spotLightMatrix,at.spotLightMap.value=re.state.spotLightMap,at.pointShadowMap.value=re.state.pointShadowMap,at.pointShadowMatrix.value=re.state.pointShadowMatrix),pe.currentProgram=ft,pe.uniformsList=null,ft}function di(L){if(L.uniformsList===null){let ne=L.currentProgram.getUniforms();L.uniformsList=ro.seqWithValue(ne.seq,L.uniforms)}return L.uniformsList}function bt(L,ne){let de=oe.get(L);de.outputColorSpace=ne.outputColorSpace,de.batching=ne.batching,de.batchingColor=ne.batchingColor,de.instancing=ne.instancing,de.instancingColor=ne.instancingColor,de.instancingMorph=ne.instancingMorph,de.skinning=ne.skinning,de.morphTargets=ne.morphTargets,de.morphNormals=ne.morphNormals,de.morphColors=ne.morphColors,de.morphTargetsCount=ne.morphTargetsCount,de.numClippingPlanes=ne.numClippingPlanes,de.numIntersection=ne.numClipIntersection,de.vertexAlphas=ne.vertexAlphas,de.vertexTangents=ne.vertexTangents,de.toneMapping=ne.toneMapping}function At(L,ne,de,pe,re){ne.isScene!==!0&&(ne=Z),be.resetTextureUnits();let Fe=ne.fog,je=pe.isMeshStandardMaterial?ne.environment:null,it=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ts,nt=(pe.isMeshStandardMaterial?We:Ge).get(pe.envMap||je),ht=pe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,ft=!!de.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),at=!!de.morphAttributes.position,wt=!!de.morphAttributes.normal,Ut=!!de.morphAttributes.color,Qt=mr;pe.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Qt=M.toneMapping);let Vt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Ot=Vt!==void 0?Vt.length:0,ct=oe.get(pe),Yt=m.state.lights;if(F===!0&&(N===!0||L!==_)){let Un=L===_&&pe.id===b;Ce.setState(pe,L,Un)}let It=!1;pe.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Yt.state.version||ct.outputColorSpace!==it||re.isBatchedMesh&&ct.batching===!1||!re.isBatchedMesh&&ct.batching===!0||re.isBatchedMesh&&ct.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&ct.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&ct.instancing===!1||!re.isInstancedMesh&&ct.instancing===!0||re.isSkinnedMesh&&ct.skinning===!1||!re.isSkinnedMesh&&ct.skinning===!0||re.isInstancedMesh&&ct.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&ct.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&ct.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&ct.instancingMorph===!1&&re.morphTexture!==null||ct.envMap!==nt||pe.fog===!0&&ct.fog!==Fe||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==Ce.numPlanes||ct.numIntersection!==Ce.numIntersection)||ct.vertexAlphas!==ht||ct.vertexTangents!==ft||ct.morphTargets!==at||ct.morphNormals!==wt||ct.morphColors!==Ut||ct.toneMapping!==Qt||ct.morphTargetsCount!==Ot)&&(It=!0):(It=!0,ct.__version=pe.version);let Kn=ct.currentProgram;It===!0&&(Kn=tn(pe,ne,re));let Ms=!1,jn=!1,po=!1,Zt=Kn.getUniforms(),pi=ct.uniforms;if(H.useProgram(Kn.program)&&(Ms=!0,jn=!0,po=!0),pe.id!==b&&(b=pe.id,jn=!0),Ms||_!==L){H.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Zt.setValue(P,"projectionMatrix",L.projectionMatrix),Zt.setValue(P,"viewMatrix",L.matrixWorldInverse);let Vn=Zt.map.cameraPosition;Vn!==void 0&&Vn.setValue(P,ae.setFromMatrixPosition(L.matrixWorld)),O.logarithmicDepthBuffer&&Zt.setValue(P,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&Zt.setValue(P,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,jn=!0,po=!0)}if(re.isSkinnedMesh){Zt.setOptional(P,re,"bindMatrix"),Zt.setOptional(P,re,"bindMatrixInverse");let Un=re.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Zt.setValue(P,"boneTexture",Un.boneTexture,be))}re.isBatchedMesh&&(Zt.setOptional(P,re,"batchingTexture"),Zt.setValue(P,"batchingTexture",re._matricesTexture,be),Zt.setOptional(P,re,"batchingIdTexture"),Zt.setValue(P,"batchingIdTexture",re._indirectTexture,be),Zt.setOptional(P,re,"batchingColorTexture"),re._colorsTexture!==null&&Zt.setValue(P,"batchingColorTexture",re._colorsTexture,be));let mi=de.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&Ae.update(re,de,Kn),(jn||ct.receiveShadow!==re.receiveShadow)&&(ct.receiveShadow=re.receiveShadow,Zt.setValue(P,"receiveShadow",re.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(pi.envMap.value=nt,pi.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&ne.environment!==null&&(pi.envMapIntensity.value=ne.environmentIntensity),jn&&(Zt.setValue(P,"toneMappingExposure",M.toneMappingExposure),ct.needsLights&&_n(pi,po),Fe&&pe.fog===!0&&ge.refreshFogUniforms(pi,Fe),ge.refreshMaterialUniforms(pi,pe,ie,ce,m.state.transmissionRenderTarget[L.id]),ro.upload(P,di(ct),pi,be)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(ro.upload(P,di(ct),pi,be),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&Zt.setValue(P,"center",re.center),Zt.setValue(P,"modelViewMatrix",re.modelViewMatrix),Zt.setValue(P,"normalMatrix",re.normalMatrix),Zt.setValue(P,"modelMatrix",re.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let Un=pe.uniformsGroups;for(let Vn=0,jl=Un.length;Vn<jl;Vn++){let Yr=Un[Vn];Ke.update(Yr,Kn),Ke.bind(Yr,Kn)}}return Kn}function _n(L,ne){L.ambientLightColor.needsUpdate=ne,L.lightProbe.needsUpdate=ne,L.directionalLights.needsUpdate=ne,L.directionalLightShadows.needsUpdate=ne,L.pointLights.needsUpdate=ne,L.pointLightShadows.needsUpdate=ne,L.spotLights.needsUpdate=ne,L.spotLightShadows.needsUpdate=ne,L.rectAreaLights.needsUpdate=ne,L.hemisphereLights.needsUpdate=ne}function Jn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,ne,de){let pe=oe.get(L);pe.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),oe.get(L.texture).__webglTexture=ne,oe.get(L.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:de,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,ne){let de=oe.get(L);de.__webglFramebuffer=ne,de.__useDefaultFramebuffer=ne===void 0};let vs=P.createFramebuffer();this.setRenderTarget=function(L,ne=0,de=0){A=L,R=ne,I=de;let pe=!0,re=null,Fe=!1,je=!1;if(L){let nt=oe.get(L);if(nt.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(P.FRAMEBUFFER,null),pe=!1;else if(nt.__webglFramebuffer===void 0)be.setupRenderTarget(L);else if(nt.__hasExternalTextures)be.rebindTextures(L,oe.get(L.texture).__webglTexture,oe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let at=L.depthTexture;if(nt.__boundDepthTexture!==at){if(at!==null&&oe.has(at)&&(L.width!==at.image.width||L.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(L)}}let ht=L.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(je=!0);let ft=oe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ft[ne])?re=ft[ne][de]:re=ft[ne],Fe=!0):L.samples>0&&be.useMultisampledRTT(L)===!1?re=oe.get(L).__webglMultisampledFramebuffer:Array.isArray(ft)?re=ft[de]:re=ft,C.copy(L.viewport),B.copy(L.scissor),z=L.scissorTest}else C.copy(te).multiplyScalar(ie).floor(),B.copy(q).multiplyScalar(ie).floor(),z=le;if(de!==0&&(re=vs),H.bindFramebuffer(P.FRAMEBUFFER,re)&&pe&&H.drawBuffers(L,re),H.viewport(C),H.scissor(B),H.setScissorTest(z),Fe){let nt=oe.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+ne,nt.__webglTexture,de)}else if(je){let nt=ne;for(let ht=0;ht<L.textures.length;ht++){let ft=oe.get(L.textures[ht]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ht,ft.__webglTexture,de,nt)}}else if(L!==null&&de!==0){let nt=oe.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nt.__webglTexture,de)}b=-1},this.readRenderTargetPixels=function(L,ne,de,pe,re,Fe,je,it=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=oe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&je!==void 0&&(nt=nt[je]),nt){H.bindFramebuffer(P.FRAMEBUFFER,nt);try{let ht=L.textures[it],ft=ht.format,at=ht.type;if(!O.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=L.width-pe&&de>=0&&de<=L.height-re&&(L.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+it),P.readPixels(ne,de,pe,re,Je.convert(ft),Je.convert(at),Fe))}finally{let ht=A!==null?oe.get(A).__webglFramebuffer:null;H.bindFramebuffer(P.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(L,ne,de,pe,re,Fe,je,it=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=oe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&je!==void 0&&(nt=nt[je]),nt)if(ne>=0&&ne<=L.width-pe&&de>=0&&de<=L.height-re){H.bindFramebuffer(P.FRAMEBUFFER,nt);let ht=L.textures[it],ft=ht.format,at=ht.type;if(!O.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,wt),P.bufferData(P.PIXEL_PACK_BUFFER,Fe.byteLength,P.STREAM_READ),L.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+it),P.readPixels(ne,de,pe,re,Je.convert(ft),Je.convert(at),0);let Ut=A!==null?oe.get(A).__webglFramebuffer:null;H.bindFramebuffer(P.FRAMEBUFFER,Ut);let Qt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cd(P,Qt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,wt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Fe),P.deleteBuffer(wt),P.deleteSync(Qt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,ne=null,de=0){let pe=Math.pow(2,-de),re=Math.floor(L.image.width*pe),Fe=Math.floor(L.image.height*pe),je=ne!==null?ne.x:0,it=ne!==null?ne.y:0;be.setTexture2D(L,0),P.copyTexSubImage2D(P.TEXTURE_2D,de,0,0,je,it,re,Fe),H.unbindTexture()};let _s=P.createFramebuffer(),m0=P.createFramebuffer();this.copyTextureToTexture=function(L,ne,de=null,pe=null,re=0,Fe=null){Fe===null&&(re!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=re,re=0):Fe=0);let je,it,nt,ht,ft,at,wt,Ut,Qt,Vt=L.isCompressedTexture?L.mipmaps[Fe]:L.image;if(de!==null)je=de.max.x-de.min.x,it=de.max.y-de.min.y,nt=de.isBox3?de.max.z-de.min.z:1,ht=de.min.x,ft=de.min.y,at=de.isBox3?de.min.z:0;else{let mi=Math.pow(2,-re);je=Math.floor(Vt.width*mi),it=Math.floor(Vt.height*mi),L.isDataArrayTexture?nt=Vt.depth:L.isData3DTexture?nt=Math.floor(Vt.depth*mi):nt=1,ht=0,ft=0,at=0}pe!==null?(wt=pe.x,Ut=pe.y,Qt=pe.z):(wt=0,Ut=0,Qt=0);let Ot=Je.convert(ne.format),ct=Je.convert(ne.type),Yt;ne.isData3DTexture?(be.setTexture3D(ne,0),Yt=P.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(be.setTexture2DArray(ne,0),Yt=P.TEXTURE_2D_ARRAY):(be.setTexture2D(ne,0),Yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ne.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,ne.unpackAlignment);let It=P.getParameter(P.UNPACK_ROW_LENGTH),Kn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ms=P.getParameter(P.UNPACK_SKIP_PIXELS),jn=P.getParameter(P.UNPACK_SKIP_ROWS),po=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Vt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Vt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,ft),P.pixelStorei(P.UNPACK_SKIP_IMAGES,at);let Zt=L.isDataArrayTexture||L.isData3DTexture,pi=ne.isDataArrayTexture||ne.isData3DTexture;if(L.isDepthTexture){let mi=oe.get(L),Un=oe.get(ne),Vn=oe.get(mi.__renderTarget),jl=oe.get(Un.__renderTarget);H.bindFramebuffer(P.READ_FRAMEBUFFER,Vn.__webglFramebuffer),H.bindFramebuffer(P.DRAW_FRAMEBUFFER,jl.__webglFramebuffer);for(let Yr=0;Yr<nt;Yr++)Zt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(L).__webglTexture,re,at+Yr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(ne).__webglTexture,Fe,Qt+Yr)),P.blitFramebuffer(ht,ft,je,it,wt,Ut,je,it,P.DEPTH_BUFFER_BIT,P.NEAREST);H.bindFramebuffer(P.READ_FRAMEBUFFER,null),H.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(re!==0||L.isRenderTargetTexture||oe.has(L)){let mi=oe.get(L),Un=oe.get(ne);H.bindFramebuffer(P.READ_FRAMEBUFFER,_s),H.bindFramebuffer(P.DRAW_FRAMEBUFFER,m0);for(let Vn=0;Vn<nt;Vn++)Zt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mi.__webglTexture,re,at+Vn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mi.__webglTexture,re),pi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Un.__webglTexture,Fe,Qt+Vn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Un.__webglTexture,Fe),re!==0?P.blitFramebuffer(ht,ft,je,it,wt,Ut,je,it,P.COLOR_BUFFER_BIT,P.NEAREST):pi?P.copyTexSubImage3D(Yt,Fe,wt,Ut,Qt+Vn,ht,ft,je,it):P.copyTexSubImage2D(Yt,Fe,wt,Ut,ht,ft,je,it);H.bindFramebuffer(P.READ_FRAMEBUFFER,null),H.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else pi?L.isDataTexture||L.isData3DTexture?P.texSubImage3D(Yt,Fe,wt,Ut,Qt,je,it,nt,Ot,ct,Vt.data):ne.isCompressedArrayTexture?P.compressedTexSubImage3D(Yt,Fe,wt,Ut,Qt,je,it,nt,Ot,Vt.data):P.texSubImage3D(Yt,Fe,wt,Ut,Qt,je,it,nt,Ot,ct,Vt):L.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Fe,wt,Ut,je,it,Ot,ct,Vt.data):L.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Fe,wt,Ut,Vt.width,Vt.height,Ot,Vt.data):P.texSubImage2D(P.TEXTURE_2D,Fe,wt,Ut,je,it,Ot,ct,Vt);P.pixelStorei(P.UNPACK_ROW_LENGTH,It),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ms),P.pixelStorei(P.UNPACK_SKIP_ROWS,jn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,po),Fe===0&&ne.generateMipmaps&&P.generateMipmap(Yt),H.unbindTexture()},this.initRenderTarget=function(L){oe.get(L).__webglFramebuffer===void 0&&be.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?be.setTextureCube(L,0):L.isData3DTexture?be.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?be.setTexture2DArray(L,0):be.setTexture2D(L,0),H.unbindTexture()},this.resetState=function(){R=0,I=0,A=null,H.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ct._getUnpackColorSpace()}};var qt={};ku(qt,{AV:()=>xn,GL_AV:()=>Tu,RODA:()=>si,RUIDO:()=>Gt,V:()=>wn,agua:()=>ps,arvore:()=>ag,aviao:()=>Xn,bosque:()=>xr,caixas:()=>ci,ceu:()=>oi,chao:()=>qn,clamp:()=>ri,comAv:()=>Zd,cortina:()=>lg,fachada:()=>ai,fatias:()=>Fl,fumaca:()=>$i,funde:()=>Bl,junta:()=>sn,luz:()=>zn,luzGuia:()=>sg,mat:()=>fs,mergeGeometries:()=>Pt,mix:()=>qd,mt:()=>Dn,palmeiras:()=>ha,pinta:()=>Zi,pista:()=>ua,planta:()=>cg,poeSombra:()=>ds,pontos:()=>ms,predio:()=>Bi,quadras:()=>Gn,recebeSombra:()=>Eu,silhueta:()=>Yd,sm:()=>oo,sombra:()=>gs,sorte:()=>gr,tela:()=>Dt});function Pt(r,t=!1){let n=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),s=new Set(Object.keys(r[0].morphAttributes)),o={},a={},c=r[0].morphTargetsRelative,l=new dt,h=0;for(let f=0;f<r.length;++f){let u=r[f],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,f),h+=p}}if(n){let f=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+f);f+=r[d].attributes.position.count}l.setIndex(u)}for(let f in o){let u=Xd(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let p=[];for(let y=0;y<a[f].length;++y)p.push(a[f][y][d]);let x=Xd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function Xd(r){let t,n,i,s=-1,o=0;for(let h=0;h<r.length;++h){let f=r[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*n}let a=new t(o),c=new Ft(a,n,i),l=0;for(let h=0;h<r.length;++h){let f=r[h];if(f.isInterleavedBufferAttribute){let u=l/n;for(let d=0,p=f.count;d<p;d++)for(let x=0;x<n;x++){let y=f.getComponent(d,x);c.setComponent(d+u,x,y)}}else a.set(f.array,l);l+=f.count*n}return s!==void 0&&(c.gpuType=s),c}var wn=(...r)=>new W(...r),ri=(r,t=0,n=1)=>Math.min(n,Math.max(t,r)),oo=(r,t,n)=>(n=ri((n-r)/(t-r)),n*n*(3-2*n)),qd=(r,t,n)=>r+(t-r)*n,gr=r=>()=>((r=Math.imul(r^r>>>15,2246822519)^Math.imul(r^r>>>13,3266489917))>>>0)/4294967296,fs=(r,t={})=>new pt({color:r,roughness:.7,metalness:0,...t}),Dt=(r,t,n)=>{let i=document.createElement("canvas");i.width=r,i.height=t,n(i.getContext("2d"),r,t);let s=new Go(i);return s.colorSpace=Mn,s.anisotropy=8,s},Gt=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;{let r="shadowmap_pars_fragment",t=xt[r],n=t.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),i=t.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",n);n>0&&i>n&&(xt[r]=t.slice(0,n)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,sf=fract(sp),sb=(floor(sp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(tx.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,sb+tx,shadowCoord.z),sf.x),sf.y);
`+t.slice(i))}function Zi(r,t,n){r=r.index?r.toNonIndexed():r,n&&r.applyMatrix4(n),r.deleteAttribute("uv"),r.computeVertexNormals();let i=new Be(t),s=r.attributes.position.count,o=new Float32Array(s*3);for(let a=0;a<s;a++)o.set([i.r,i.g,i.b],a*3);return r.setAttribute("color",new Ft(o,3)),r}var Dn=(r=0,t=0,n=0,i=0,s=0,o=0,a=1)=>new ut().compose(wn(r,t,n),new Jt().setFromEuler(new Fn(i,s,o)),Array.isArray(a)?wn(...a):wn(a,a,a)),sn=(r,t={})=>new Pe(Pt(r),new pt({vertexColors:!0,roughness:.75,...t}));function Ul(r){let t=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],n=t.length,i=[],s=[];r.forEach(c=>t.forEach(([l,h])=>{let f=l*c.c,u=h*c.e;i.push(...c.v?[c.x+u,c.y,c.z-f]:[c.x,c.y+u,c.z-f])}));for(let c=0;c<r.length-1;c++)for(let l=0;l<n;l++){let h=c*n+l,f=c*n+(l+1)%n;s.push(h,f,h+n,f,f+n,h+n)}let o=(r.length-1)*n;for(let c=1;c<n-1;c++)s.push(o,o+c,o+c+1,0,c+1,c);let a=new dt;return a.setAttribute("position",new qe(i,3)),a.setIndex(s),a.computeVertexNormals(),a}var Nl=()=>Nl.t??=Dt(64,64,r=>{let t=r.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffffffb0"),t.addColorStop(1,"#fff0"),r.fillStyle=t,r.fillRect(0,0,64,64)}),zn=(r,t=.1)=>{let n=new an(new cn({map:Nl(),color:r,blending:pr,transparent:!0,depthWrite:!1}));return n.scale.setScalar(t),n};function Xn({ca:r="#205B5B",cb:t="#E2AE53",nome:n="SAES",q:i=1}={}){let s=new gt,o=56,a=2.1,c=.13,l=_=>{let C=ri(_/.13),B=ri((1-_)/.3);return c*Math.pow(Math.sin(Math.PI/2*C),.62)*(1-.93*Math.pow(1-B,1.7))},h=[];for(let _=0;_<=o;_++){let C=_/o;h.push(new ye(Math.max(8e-4,l(1-C)),-a/2+a*C))}let f=new bn(h,40);f.rotateX(Math.PI/2);let u=f.attributes.position;for(let _=0;_<u.count;_++){let C=(u.getZ(_)+a/2)/a;C<.3&&u.setY(_,u.getY(_)+Math.pow(1-C/.3,1.6)*.085)}f.computeVertexNormals();let d=Dt(1024*i,2560*i,(_,C,B)=>{_.scale(i,i),C/=i,B/=i,_.fillStyle="#f7f8f8",_.fillRect(0,0,C,B),_.fillStyle="#c9d2d4",_.fillRect(0,0,C*.09,B),_.fillRect(C*.91,0,C*.09,B);for(let z of[1,-1]){let G=V=>C*(z>0?V:1-V);_.fillStyle=r,_.beginPath(),_.moveTo(G(.15),B*.2),_.lineTo(G(.2),B*.12),_.lineTo(G(.205),B),_.lineTo(G(.1),B),_.fill(),_.fillStyle=t,_.fillRect(Math.min(G(.21),G(.223)),B*.13,C*.013,B),_.fillStyle="#1b2b33";for(let V=0;V<44;V++)V===13||V===30||(_.beginPath(),_.roundRect(G(.303)-11,B*(.17+V*.0148),22,17,7),_.fill());_.strokeStyle="#9aa8ab",_.lineWidth=3;for(let V of[.125,.36,.61,.83])_.strokeRect(Math.min(G(.24),G(.34)),B*V,C*.1,B*.022);_.save(),_.translate(G(.375),B*.235),_.rotate(z*Math.PI/2),_.fillStyle=r,_.font='700 118px "Exo 2","Trebuchet MS",sans-serif',_.textAlign=z>0?"left":"right",_.textBaseline="middle",_.fillText(n,0,0),_.restore()}_.fillStyle="#0f1d24";for(let[z,G]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]])_.beginPath(),_.moveTo(C*z,B*.058),_.lineTo(C*G,B*.058),_.lineTo(C*(G+(G>.5?-.006:.006)*0),B*.082),_.lineTo(C*z,B*.082),_.fill()}),p=new Pe(f,new pt({map:d,roughness:.28,metalness:.05}));s.add(p);let x=fs("#eef1f2",{roughness:.35,metalness:.1}),y=fs(r,{roughness:.35}),g=fs(t,{roughness:.35,metalness:.2}),m=fs("#20282c",{roughness:.6}),v=fs("#aeb9bd",{roughness:.3,metalness:.6}),S=(_,C,B=s)=>{let z=new Pe(_,C);return B.add(z),z},M=[],E=[];for(let _ of[1,-1]){let C=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*_,y:-.045,z:.13,c:.4,e:.05},{x:1.02*_,y:.03,z:-.27,c:.15,e:.02},{x:1.07*_,y:.045,z:-.31,c:.11,e:.014}];S(Ul(_>0?C:C.map(le=>le)),x).material.side=St,S(Ul([{x:1.07*_,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*_,y:.17,z:-.4,c:.06,e:.01,v:1}]),g).material.side=St,S(Ul([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*_,y:.13,z:-.95,c:.1,e:.012}]),x);let B=new gt;B.position.set(.34*_,-.045,-.25),B.rotation.y=.3*_;let z=S(new ve(.52,.012,.1),x,B);z.position.z=-.05,s.add(B),M.push(B);let G=new gt;G.position.set(.4*_,-.015,-.12),G.rotation.y=.32*_;let V=S(new ve(.3,.008,.07),v,G);V.position.z=-.035,s.add(G),E.push(G);let ee=new gt;ee.position.set(.36*_,-.135,.2),s.add(ee);let ce=[[0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(le=>new ye(...le)),ie=new bn(ce,28);ie.rotateX(Math.PI/2),S(ie,y,ee).material.side=St;let _e=S(new ln(.066,.009,10,28),v,ee);_e.position.z=.147;let j=new gt;j.position.z=.12;for(let le=0;le<14;le++){let xe=S(new ve(.012,.052,.004),v,j);xe.position.set(-Math.sin(le*.4488)*.03,Math.cos(le*.4488)*.03,0),xe.rotation.z=le*.4488,xe.rotateY(.6)}S(new rn(.018,.04,12).rotateX(Math.PI/2),g,j);let te=S(new Wi(.058,24),m,ee);te.position.z=.105,ee.add(j),(s.userData.fans??=[]).push(j),S(new ve(.012,.075,.26),x,ee).position.set(0,.085,-.04)}for(let[_,C,B]of[[0,.3,y],[.3,.42,g]]){let z=G=>({x:0,y:.09+G,z:-.6-G*.72,c:.32-G*.36,e:.03-G*.03,v:1});S(Ul([z(_),z(C)]),B).material.side=St}let R=new gt;s.add(R);let I=(_,C,B,z)=>{let G=S(new Le(z,z,.026,18).rotateZ(Math.PI/2),m,R);G.position.set(_,C,B),S(new Le(z*.5,z*.5,.028,12).rotateZ(Math.PI/2),v,R).position.copy(G.position)};for(let _ of[1,-1]){S(new Le(.012,.012,.15,8),v,R).position.set(.17*_,-.145,-.1);for(let z of[-.022,.022])for(let G of[-.055,-.145])I(.17*_+z,-.212,G,.032);S(new ve(.05,.012,.1),v,R).position.set(.17*_,-.212,-.1)}S(new Le(.009,.009,.13,8),v,R).position.set(0,-.16,.7),I(-.018,-.218,.7,.026),I(.018,-.218,.7,.026);let A=[zn("#ff4038",.12),zn("#35e07a",.12),zn("#fff",.2),zn("#ff3b30",.13),zn("#fff3d0",.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((_,C)=>{A[C].position.set(..._),s.add(A[C])}),s.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),s.userData.estado=(_,{gear:C=0,flap:B=0,spoil:z=0,farol:G=0}={})=>{R.visible=C>.02,R.scale.set(1,Math.max(.02,C),1),R.position.y=(1-C)*-.05,M.forEach(V=>V.rotation.x=-B*.55),E.forEach(V=>V.rotation.x=z*.95),s.userData.fans.forEach(V=>V.rotation.z=_*23),A[2].visible=_*1.1%1<.09,A[3].visible=(_+.4)*1.1%1<.1,A[4].visible=G>.1};let b=new gt;return b.add(s),b.userData=s.userData,b}var si=.244;function oi(r,t,n,i,s){let o=new Kt({side:hn,depthWrite:!1,uniforms:{a:{value:new Be(r)},b:{value:new Be(t)},c:{value:new Be(n)},s:{value:i},k:{value:new Be(s)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Gt+`varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new Pe(new lt(900,40,24),o);return a.frustumCulled=!1,a.renderOrder=5,a}var xn={p:{value:new zt(0,99,-99,0)},r:{value:new zt(0,99,-99,0)},s:{value:null},l:{value:wn(0,1,0)},e:{value:3.3},h:{value:-9}},Yd=()=>xn.s.value??=Dt(256,256,(r,t)=>{r.fillStyle="#000",r.fillRect(0,0,t,t),r.filter="blur(1.6px)",r.fillStyle="#fff",r.translate(128,128),r.beginPath(),r.ellipse(0,0,8.5,98,0,0,7),r.fill();for(let n of[1,-1])r.beginPath(),r.moveTo(0,-26),r.lineTo(n*100,22),r.lineTo(n*102,34),r.lineTo(n*26,24),r.lineTo(0,30),r.fill(),r.beginPath(),r.moveTo(0,76),r.lineTo(n*37,92),r.lineTo(n*37,99),r.lineTo(0,96),r.fill(),r.beginPath(),r.ellipse(n*34,-12,6.5,14,0,0,7),r.fill()}),Tu=`uniform vec4 avP,avR;uniform sampler2D avS;uniform vec3 avL;uniform float avE,avH;float silh(vec2 d,float a,float e){float c=cos(a),s=sin(a);vec2 q=vec2(d.x*c-d.y*s,-(d.x*s+d.y*c))/e+.5;return any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))?0.:texture2D(avS,vec2(q.x,1.-q.y)).r;}
/* sobre copas e telhados baixos, projeta no ch\xE3o pelo olhar da c\xE2mera: o contorno do avi\xE3o n\xE3o se quebra */
vec3 avQ(vec3 w){vec3 d=w-cameraPosition;return avH<-1.||w.y>4.5||d.y>-.001?w:cameraPosition+d*((avH-cameraPosition.y)/d.y);}
float sombraAv(vec3 w){return w.y>avP.y-.7?0.:silh(w.xz+avL.xz*((avP.y-w.y)/avL.y)-avP.xz,avP.w,avE);}float reflAv(vec3 w,vec3 R){return R.y<.02?0.:silh(w.xz+R.xz*((avR.y-w.y)/R.y)-avR.xz,avR.w,3.1);}`,Zd=r=>{r.uniforms.avP=xn.p,r.uniforms.avR=xn.r,r.uniforms.avS=xn.s,r.uniforms.avL=xn.l,r.uniforms.avE=xn.e,r.uniforms.avH=xn.h},Eu=r=>{let t=new Set;r.traverse(n=>{if(n.isMesh)for(let i of[].concat(n.material)){if(!i.isMeshStandardMaterial||t.has(i))continue;t.add(i);let s=i.onBeforeCompile,o=i.customProgramCacheKey(),a=Object.hasOwn(i,"customProgramCacheKey");i.onBeforeCompile=function(c,l){if(s?.call(i,c,l),c.fragmentShader.includes("avP"))return;Zd(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 avW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
avW=(modelMatrix*w).xyz;}`);let h=!c.fragmentShader.includes("#include <aomap_fragment>");c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 avW;`+Tu),h||(c.fragmentShader=c.fragmentShader.replace("#include <aomap_fragment>",`{float sb=1.-.75*sombraAv(avQ(avW));reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;}
#include <aomap_fragment>`)),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=1.-"+(h?".70":".56")+`*sombraAv(avQ(avW));
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>(a?o:s?.toString()||"")+"_av"}})},sg=(r,t,n,i=0,s=0)=>{r.updateMatrixWorld();let o=t.clone().project(r),a=wn(ri(o.x+(r.aspect>.8?qd(-.22,.24,oo(.35,-.25,o.y)):0),-.6,.6),ri(Math.min(n,o.y-.26),-.84,0),.5).unproject(r).sub(r.position),c=a.y<-1e-4?(i-r.position.y)/a.y:1e4,l=Math.hypot(a.x,a.z),h=ri(l*c,s,60)/l;return wn(t.x-r.position.x-a.x*h,t.y-i,t.z-r.position.z-a.z*h).divideScalar(t.y-i)},ds=(r,t,n,i=3.3,s=-9)=>{Yd(),xn.h.value=s,xn.e.value=i,xn.p.value.set(r.x,r.y,r.z,t),xn.l.value.copy(n)};function ps(r,t,n,i,s,o){let a=new Kt({uniforms:{t:{value:0},f:{value:new Be(r)},r:{value:new Be(t)},s:{value:n},k:{value:new Be(i)},n:{value:new Be(s)},l:{value:o},avP:xn.p,avR:xn.r,avS:xn.s,avL:xn.l,avE:xn.e,avH:xn.h},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Gt+Tu+`varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);float sb=sombraAv(w+vec3(N.x,0.,N.z)*.5);q*=1.-.52*sb;q+=(1.-sb)*(k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12);q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return new Pe(new Rt(1800,1800).rotateX(-Math.PI/2),a)}function qn(r,t,n,i,s=0){let o=new jt(new ur(r.map(h=>new ye(h[0],-h[1]))).getPoints(r.length*7)),a=new gn(o,{depth:t,bevelEnabled:!0,bevelSize:1.1,bevelThickness:t*.6,bevelSegments:2,curveSegments:4});a.rotateX(-Math.PI/2),a.translate(0,s-t*1.6,0);let c=fs(n,{roughness:1});c.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xyz;`),h.uniforms.ld={value:new Be(i)},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;uniform vec3 ld;`+Gt).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep(`+(s-t*.42).toFixed(3)+","+(s-t*.03).toFixed(3)+",wq.y));")},c.customProgramCacheKey=()=>"chao"+t+"_"+s;let l=new Pe(a,c);return l.receiveShadow=!0,l}function $d(){return $d.t??=Dt(2048,512,r=>{let t=[["CAF\xC9","#1f4a3a","#f4ead2"],["BOOKS","#6b1f24","#f6e2b0"],["FASHION","#17181a","#ffffff"],["DELI","#c23a1e","#fff6dd"],["FLOWERS","#3d6b3a","#ffe9f0"],["PIZZA","#a81c22","#fff"],["ELECTRONICS","#123a6b","#dff0ff"],["BAKERY","#8a5a2a","#fff3da"]],n=gr(21);t.forEach(([i,s,o],a)=>{let c=a*256;r.save(),r.beginPath(),r.rect(c,0,256,512),r.clip(),r.fillStyle=s,r.fillRect(c,0,256,120),r.fillStyle="#0003",r.fillRect(c,104,256,16),r.fillStyle=o,r.font="700 62px Georgia,serif",r.textAlign="center",r.textBaseline="middle",r.fillText(i,c+128,56,224);let l=r.createLinearGradient(0,120,0,512);l.addColorStop(0,"#f6dfae"),l.addColorStop(.5,"#c99f66"),l.addColorStop(1,"#6b4c2e"),r.fillStyle=a===6?"#1b2a3a":a===2?"#d9d3c8":l,r.fillRect(c,120,256,392),r.fillStyle="#fff4cf";for(let f=0;f<5;f++)r.beginPath(),r.arc(c+28+f*50,146,8,0,7),r.fill(),r.fillRect(c+27+f*50,120,2,22);let h=(f,u,d,p)=>{r.fillStyle=p,r.beginPath(),r.roundRect(f-d*.13,u-d*.8,d*.26,d*.8,d*.1),r.fill(),r.fillStyle="#8a5c42",r.beginPath(),r.arc(f,u-d*.9,d*.1,0,7),r.fill()};if(a===1||a===6||a===7||a===3)for(let f=0;f<3;f++){let u=236+f*82;r.fillStyle=a===6?"#0c141c":"#5a3c22",r.fillRect(c+10,u,236,8);for(let d=0;d<14;d++){let p=22+n()*34,x=11+n()*4;if(a===6){if(d%3)continue;r.fillStyle=["#58c4ff","#ff7a5c","#8affc1","#ffd86b"][d/3&3],r.fillRect(c+14+d*16.6,u-46,42,34),r.fillStyle="#fff6",r.fillRect(c+18+d*16.6,u-42,16,8)}else a===7?(r.fillStyle=["#d99a4e","#b9742c","#eec27f"][d%3],r.beginPath(),r.ellipse(c+22+d*16.4,u-9,10,9,0,0,7),r.fill()):(r.fillStyle=`hsl(${n()*360|0} ${a===3?70:42}% ${36+n()*26}%)`,r.fillRect(c+14+d*16.4,u-p,x,p))}}if(a===2)for(let f=0;f<4;f++){let u=c+40+f*58;r.fillStyle=["#7b2f2b","#20406e","#e0b04a","#205B5B"][f],r.beginPath(),r.moveTo(u-20,300),r.lineTo(u+20,300),r.lineTo(u+15,372),r.lineTo(u+25,440),r.lineTo(u-25,440),r.lineTo(u-15,372),r.fill(),r.fillStyle="#b9b2a6",r.fillRect(u-4,276,8,26),r.beginPath(),r.arc(u,266,13,0,7),r.fill(),r.fillRect(u-3,440,6,46)}if(a===4)for(let f=0;f<70;f++)r.fillStyle=["#e24a68","#ffd23f","#f6f1ff","#c13fd0","#ff8a3d"][f%5],r.beginPath(),r.arc(c+14+n()*228,330+n()*130,6+n()*9,0,7),r.fill(),f%4===0&&(r.fillStyle="#3f7a35",r.fillRect(c+14+n()*228,360+n()*100,5,40));if(a===0||a===5){for(let f=0;f<3;f++)r.fillStyle="#4a2f1c",r.fillRect(c+26+f*80,402,48,7),r.fillRect(c+47+f*80,408,6,74);for(let f=0;f<5;f++)h(c+30+f*49,470+f%2*14,150,["#2f4a6b","#7b2f2b","#51603e","#23282d","#c9b48c"][f])}else for(let f=0;f<2;f++)h(c+70+f*110,500,170,["#2a2e35","#6b3c34"][f]);r.fillStyle="#0004",r.fillRect(c,488,256,24),r.restore()})})}function ai(r={value:.3},{esc:t=1,sol:n=wn(-.7,.4,-.5),tinta:i="#ffc987",loja:s=0}={}){let o=new pt({roughness:.86,metalness:0});return o.onBeforeCompile=a=>{a.uniforms.uL=r,a.uniforms.uT={value:new Be(i)},a.uniforms.uS={value:n.clone().normalize()},a.uniforms.uE={value:t},a.uniforms.uJ={value:s},s&&(a.uniforms.uV={value:$d()}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${s?"uniform sampler2D uV;":""}${Gt}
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
totalEmissiveRadiance+=cAce*ace*1.15;`).replace("#include <aomap_fragment>","{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}")},o.customProgramCacheKey=()=>"fachada"+(s?1:0),o}function ci(r,t){let n=new mn(new ve(1,1,1),t,r.length),i=new Bt,s=new Be;return r.forEach((o,a)=>{i.position.set(o.x,o.y+o.h/2,o.z),i.rotation.set(0,o.r||0,0),i.scale.set(o.w,o.h,o.d),i.updateMatrix(),n.setMatrixAt(a,i.matrix),n.setColorAt(a,s.set(o.c))}),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n}function Fl(r,t,n,i=s=>s.z){let s=new gt,o=new Map;return r.forEach(a=>{let c=Math.floor(i(a)/t);o.has(c)||o.set(c,[]),o.get(c).push(a)}),[...o.keys()].sort((a,c)=>a-c).forEach(a=>{let c=n(o.get(a).sort((l,h)=>i(l)-i(h)));for(let l of[].concat(c))l.computeBoundingSphere?.(),l.frustumCulled=!0,s.add(l)}),s}var og=new Hn({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2}),Gn=(r,t,n=10,i=!0)=>Fl(r,n,s=>{let o=ci(s,t);if(!i)return o;let a=new mn(o.geometry,og,s.length);return a.instanceMatrix=o.instanceMatrix,a.renderOrder=-1,[o,a]});function Bi(r,t,n,i,s,o,a,c,l,h=0,f=1,u=0){let d=u,p=o,x=a,y=Math.cos(h),g=Math.sin(h),m=(b,_)=>[i+b*y+_*g,s-b*g+_*y],v=(b,_,C,B,z,G,V)=>{let[ee,ce]=m(b,_);t.push({x:ee,y:C,z:ce,w:B,d:z,h:G,c:V,r:h})},S=new Be(l),M=S.b>S.r+.012,E=M?c>9*f&&n()>.6?2:1:c>9*f?3:c>5*f?2:1,R=M?"#59656a":"#"+S.clone().lerp(new Be("#e8e0d0"),.45).getHexString();for(let b=0;b<E;b++){let _=E===1?c:c*[.56,.28,.16][b]/(E===2?.84:1);r.push({x:i,y:d,z:s,w:p,d:x,h:_,c:l,r:h}),d+=_,M||(v(0,0,d-.1*f,p+.15*f,x+.15*f,.07*f,R),v(0,0,d-.03*f,p+.23*f,x+.23*f,.05*f,R));for(let C of[1,-1])v(C*(p/2-.03*f),0,d,.06*f,x,.16*f,R),v(0,C*(x/2-.03*f),d,p,.06*f,.16*f,R);b<E-1&&(p*=.78,x*=.78)}let I=t.length,A=n();v(p*.12,-x*.1,d,p*.4,x*.36,(.3+A*.35)*f,"#8d8a83");for(let b=0;b<3;b++)v((n()-.5)*p*.7,(n()-.5)*x*.7,d,(.16+n()*.2)*f,(.14+n()*.16)*f,(.1+n()*.14)*f,n()>.5?"#a7adac":"#767c7d");A>.6&&v(-p*.22,x*.2,d,p*.18,x*.18,.36*f,"#6d7a7c"),c>8*f&&A>.35&&(v(0,0,d,.05*f,.05*f,c*.15,"#c5cccd"),v(0,0,d,.12*f,.12*f,c*.05,"#aab2b3"));for(let b=I+1;b<t.length;b++)t[b].mi=1;return d}var $i=()=>$i.t??=Dt(128,128,r=>{let t=r.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"#fffc"),t.addColorStop(.5,"#fff5"),t.addColorStop(1,"#fff0"),r.fillStyle=t,r.fillRect(0,0,128,128)});function Bl(r){r.updateMatrixWorld(!0);let t=r.matrixWorld.clone().invert(),n=new Map,i=[];r.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){let a=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(t.clone().multiply(o.matrixWorld));for(let h of Object.keys(a.attributes))["position","normal","uv","color"].includes(h)||a.deleteAttribute(h);let c=o.material,l=c.map?c.uuid:[c.color?.getHex(),c.roughness,c.metalness,c.side,c.vertexColors,c.emissive?.getHex(),!!a.attributes.uv].join();n.has(l)||n.set(l,{m:c,l:[]}),n.get(l).l.push(a)}else o.isSprite&&i.push(o)});let s=new gt;for(let{m:o,l:a}of n.values()){let c=new Pe(Pt(a),o);c.castShadow=c.receiveShadow=!0,s.add(c)}for(let o of i){let a=new an(o.material);o.getWorldPosition(a.position).applyMatrix4(t),a.scale.copy(o.scale),s.add(a)}return s.position.copy(r.position),s.quaternion.copy(r.quaternion),s.scale.copy(r.scale),s}function ha(r){let t=Dt(256,64,(l,h,f)=>{let u=gr(4);l.strokeStyle="#cfd6a8",l.lineWidth=3,l.beginPath(),l.moveTo(0,f/2),l.lineTo(h-6,f/2),l.stroke();for(let d=0;d<60;d++){let p=d/60,x=(f/2-2)*Math.sin(Math.PI*Math.min(1,.12+p*.92))**.6,y=150+u()*90|0;l.strokeStyle=`rgb(${y},${y},${y})`,l.lineWidth=2.6;for(let g of[1,-1])l.beginPath(),l.moveTo(p*h,f/2),l.quadraticCurveTo(p*h+9,f/2+g*x*.5,p*h+20,f/2+g*x),l.stroke()}}),n=[],i=[],s=[],o=gr(5);for(let l=0;l<24;l++){let h=l*2.399,f=.95-1.55*(l/24)+o()*.12,u=[];for(let d=0;d<=5;d++){let p=d/5,x=1.12*p;u.push(wn(x*Math.cos(f*(1-p*.6)),x*Math.sin(f)*.75-.7*p*p*p,0))}for(let d=0;d<5;d++)for(let p of[1,-1]){let x=u[d],y=u[d+1],g=.115,m=(M,E,R)=>{let I=wn(M.x,M.y-Math.abs(R)*.42,R*g).applyAxisAngle(wn(0,1,0),h);n.push(I.x+.02,I.y+2.02,I.z);let A=wn(-.25,1,R*.5).applyAxisAngle(wn(0,1,0),h).normalize();i.push(A.x,A.y,A.z),s.push(E,.5+R*.5)},v=d/5,S=(d+1)/5;m(x,v,0),m(y,S,0),m(y,S,p),m(x,v,0),m(y,S,p),m(x,v,p)}}let a=new dt;a.setAttribute("position",new qe(n,3)),a.setAttribute("normal",new qe(i,3)),a.setAttribute("uv",new qe(s,2));let c=[];for(let l=0;l<9;l++){let h=l*.225,f=.058-.0022*l+.012*(l===0);c.push(Zi(new Le(f*.9,f*1.06,.225,8),l%2?"#8f7a5c":"#9b8767",Dn(.02*Math.sin(h),h+.112,0)))}for(let l=0;l<6;l++)c.push(Zi(new lt(.05,6,5),"#7a5a2c",Dn(Math.cos(l)*.07,1.95,Math.sin(l)*.07)));return Fl(r,24,l=>[[a,new pt({map:t,alphaTest:.4,side:St,roughness:.8,color:"#a6c574"})],[Pt(c),new pt({vertexColors:!0,roughness:.95})]].map(([h,f])=>{let u=new mn(h,f,l.length),d=new Bt;return l.forEach(([p,x,y,g],m)=>{d.position.set(p,x,y),d.rotation.set(.04*Math.sin(m*3),m*2.4,.05*Math.cos(m*5)),d.scale.setScalar(g),d.updateMatrix(),u.setMatrixAt(m,d.matrix)}),u.castShadow=!0,u}),l=>l[2])}function ag(){return Pt([Zi(new Le(.05,.08,.6,6),"#6b5238",Dn(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([r,t,n,i],s)=>Zi(new Br(i,1),["#3d6b35","#4b7c3c","#457438","#568744"][s],Dn(r,t,n,s,s*2,0,[1,.86,1])))])}function cg(r,t){let n=new mn(r,new pt({vertexColors:!0,roughness:.95,side:St}),t.length),i=new Bt;return t.forEach(([s,o,a,c],l)=>{i.position.set(s,o,a),i.rotation.y=l*2.4,i.scale.setScalar(c),i.updateMatrix(),n.setMatrixAt(l,i.matrix)}),n.castShadow=!0,n.frustumCulled=!1,n}function ua(r,t,n){let i=new gt,s=new pt({roughness:.8});s.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float bor,pin;${Gt}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(r/2).toFixed(1)}-abs(wq.y),W=${(t/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));`)},s.customProgramCacheKey=()=>"pista"+r+"_"+t;let o=new Pe(new Rt(t,r).rotateX(-Math.PI/2),s);o.receiveShadow=!0,i.add(o),n.forEach((u,d)=>{let p=Dt(256,512,(y,g,m)=>{y.fillStyle="#d6d4cc",y.font="700 300px Arial,sans-serif",y.textAlign="center",y.save(),y.translate(g/2,m*.82),y.scale(.72,1.75),y.fillText(u,0,0),y.restore();let v=gr(d+4);y.globalCompositeOperation="destination-out";for(let S=0;S<900;S++)y.fillStyle=`rgba(0,0,0,${v()*.35})`,y.fillRect(v()*g,v()*m,2+v()*5,4+v()*26)}),x=new Pe(new Rt(1.9,3.6).rotateX(-Math.PI/2),new pt({map:p,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));x.position.set(0,.004,(d?1:-1)*(r/2-8.4)),x.rotation.y=d?0:Math.PI,x.receiveShadow=!0,i.add(x)});let a=[],c=[],l=new Be,h=[];for(let u=-r/2;u<=r/2;u+=3.4)for(let d of[1,-1]){let p=d*(t/2+.16);h.push(Zi(new Le(.018,.026,.07,8),"#d8a024",Dn(p,.035,u))),a.push(p,.085,u),l.set(u>r*.36?"#ffb347":"#ffe9bf"),c.push(l.r,l.g,l.b)}for(let u=0;u<9;u++)for(let[d,p]of[[-r/2-.3,"#3dff8f"],[r/2+.3,"#ff4438"]])a.push((u-4)*t/8,.07,d),l.set(p),c.push(l.r,l.g,l.b);i.add(sn(h));let f=new dt;return f.setAttribute("position",new qe(a,3)),f.setAttribute("color",new qe(c,3)),i.add(new Fr(f,new hr({size:.17,map:Nl(),vertexColors:!0,transparent:!0,blending:pr,depthWrite:!1}))),i}var ms=(r,t)=>{let n=new dt;n.setAttribute("position",new qe(new Float32Array(r*3),3)),n.setAttribute("color",new qe(new Float32Array(r*3),3));let i=new Fr(n,new hr({size:t,map:Nl(),vertexColors:!0,transparent:!0,blending:pr,depthWrite:!1}));return i.frustumCulled=!1,i};function lg(){let r=new Kt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new Be("#eef4f5")}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Gt+`varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));
#include <colorspace_fragment>
}`}),t=new nn;return t.add(new Pe(new Rt(2,2),r)),t.children[0].frustumCulled=!1,{s:t,m:r}}function gs(r,t,n,i,s=2048){let o=new Xi(t,n);o.castShadow=!0,o.shadow.mapSize.set(s,s);let a=o.shadow.camera;return a.left=a.bottom=-34,a.right=a.top=34,a.near=1,a.far=160,o.shadow.bias=-6e-4,o.shadow.normalBias=.05,o.userData.dir=i.clone(),o.userData.segue=c=>{o.target.position.copy(c),o.position.copy(c).addScaledVector(o.userData.dir,80),o.target.updateMatrixWorld()},o}function xr({cores:r=["#b5541c","#d08a1f","#c9a227","#8a9a34","#5e7f33","#a83c1a","#4c7030"],longeZ:t=164,fatia:n=8}={}){let i=Dt(256,256,(y,g)=>{let m=gr(77);for(let v=0;v<95;v++){let S=Math.sqrt(m())*104,M=m()*6.3,E=135+m()*85|0;y.save(),y.translate(128+Math.cos(M)*S,128+Math.sin(M)*S),y.rotate(m()*6.3),y.fillStyle=`rgb(${E},${E},${E})`,y.beginPath(),y.moveTo(-23,0),y.quadraticCurveTo(0,-19,24,0),y.quadraticCurveTo(0,19,-23,0),y.fill(),y.restore()}}),s=[],o=[],a=[],c=[],l=gr(19),h=[];for(let y=0;y<9;y++){let g=y*2.4,m=y?.24+.09*(y%3):0;h.push([Math.cos(g)*m,.68+y%4*.13,Math.sin(g)*m,.21+.06*(y*7%4)/3])}for(let y=0;y<117;y++){let g=h[y%9],m=l()*2-1,v=l()*6.3,S=Math.sqrt(1-m*m),M=wn(S*Math.cos(v),m*.8,S*Math.sin(v)).normalize(),E=wn(g[0],g[1],g[2]).addScaledVector(M,g[3]*(.72+l()*.35)),R=wn(l()-.5,l()-.5,l()-.5).normalize(),I=R.clone().cross(M).normalize(),A=M.clone().cross(I).addScaledVector(M,(l()-.5)*1.2).normalize(),b=.135+l()*.05,_=ri(.55+(E.y-.55)*.75,.45,1),C=E.clone().sub(wn(0,.72,0)).normalize().lerp(M,.45).normalize();for(let[B,z]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let G=E.clone().addScaledVector(I,B*b).addScaledVector(A,z*b);s.push(G.x,G.y,G.z),o.push(C.x,C.y,C.z),a.push((B+1)/2,(z+1)/2),c.push(_,_,_)}}let f=new dt;f.setAttribute("position",new qe(s,3)),f.setAttribute("normal",new qe(o,3)),f.setAttribute("uv",new qe(a,2)),f.setAttribute("color",new qe(c,3));let u=new dt;{let y=s.length/3,g=[];for(let m=0;m<y;m+=18)for(let v=0;v<6;v++)g.push(m+v);for(let[m,v,S]of[["position",s,3],["normal",o,3],["uv",a,2],["color",c,3]]){let M=[];for(let E=0;E<g.length;E+=6){let R=[0,1,2].map(I=>(v[g[E]*S+I]+v[g[E+2]*S+I])/2);for(let I=0;I<6;I++)for(let A=0;A<S;A++){let b=v[g[E+I]*S+A];M.push(m==="position"?R[A]+(b-R[A])*1.4:b)}}u.setAttribute(m,new qe(M,S))}}let d=Pt(h.map((y,g)=>Zi(new Br(y[3]*.56,1),"#5f5f5f",Dn(y[0],y[1],y[2],g,g*2)))),p=Pt([Zi(new Le(.02,.042,.62,7),"#54412f",Dn(0,.31,0)),Zi(new Le(.01,.02,.36,5),"#54412f",Dn(.09,.6,0,0,0,-.6)),Zi(new Le(.01,.02,.36,5),"#54412f",Dn(-.08,.62,.04,.3,0,.6))]),x=[1,2,0].map(y=>{let g=new pt({vertexColors:!0,roughness:.95,...y===1?{map:i,alphaTest:.42,side:St}:{}});return y===1&&(g.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.24;
#include <opaque_fragment>`)}),g});return y=>Fl(y,n,g=>{let m=[],v=new Bt,S=new Be;return[[f,1],[d,2],[p,0]].forEach(([M,E],R)=>{if(E===2&&Math.abs(g[0][2]-148)<10)return;let I=new mn(E===1&&g[0][2]>t?u:M,x[R],g.length);g.forEach((A,b)=>{v.position.set(A[0],A[1],A[2]),v.rotation.y=b*2.4,v.scale.set(A[3],A[3]*(.9+b%5*.07),A[3]),v.updateMatrix(),I.setMatrixAt(b,v.matrix),E&&I.setColorAt(b,S.set(r[A[4]??(b*7+(b>>3))%7]).multiplyScalar(.75+b%4*.1))}),I.castShadow=I.receiveShadow=!0,m.push(I)}),m},g=>g[2])}var{V:hg,mt:Ln,pinta:ug,mat:Ol,mix:Sx}=qt,Au=(r,t)=>{let n=atob(r),i=new Uint8Array(n.length);for(let s=0;s<n.length;s++)i[s]=n.charCodeAt(s);return new t(i.buffer)},co=Gt+"float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n3(vec3 p){p+=57.;vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}";function fg(){let r=new pt({color:"#fff",roughness:.72,metalness:.18,envMapIntensity:.7});return r.defines={PATINA:1},r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float oc;varying float vO;varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=oc;oP=position;oN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform mat3 normalMatrix;varying float vO;varying vec3 oP,oN;`+co+"float esc,rel;").replace("#include <color_fragment>",`
 {float g=n3(oP*2.3),f=n3(oP*vec3(9.,2.2,9.)),k=n3(oP*31.);esc=smoothstep(.50,.72,n3(oP*vec3(13.,.9,13.)+3.)*.75+f*.28);float ex=clamp(oN.y*.5+.5,0.,1.);
 vec3 a=vec3(.335,.560,.480),b=vec3(.505,.705,.615),c=vec3(.150,.285,.250),d=vec3(.215,.130,.075);vec3 p=mix(a,b,smoothstep(.3,.72,g*.6+ex*.45));p=mix(p,c,esc*.62*(1.-ex*.55));p*=.86+.28*k;
 p=mix(d*.75,p,smoothstep(.10,.50,vO+.12*(k-.5)));float ch=min(abs(fract(oP.y*2.1+.13*sin(atan(oP.x,oP.z)*2.))-.5),.5);p*=1.-.10*(1.-smoothstep(0.,.018,abs(ch-.49)));diffuseColor.rgb=p*mix(.34,1.,vO);rel=k;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float e=.014;vec3 gr=vec3(n3((oP+vec3(e,0,0))*24.),n3((oP+vec3(0,e,0))*24.),n3((oP+vec3(0,0,e))*24.))-n3(oP*24.);normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*.32);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.86,.52,vO*(1.-esc*.5));`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.35,1.,vO);reflectedLight.indirectSpecular*=vO;")},r}var dg=r=>{r=r.index?r.toNonIndexed():r,r.deleteAttribute("uv");let t=r.attributes.position.count,n=new Float32Array(t).fill(.92);return r.setAttribute("oc",new Ft(n,1)),r};function ao(r,t=[.62,.34],n=1){let i=Ol(r,{roughness:.95});return i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`+co).replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 A=abs(oN);float u=A.x>A.z?oP.z:oP.x;vec2 B=vec2(${t[0]},${t[1]}),p=vec2(u,oP.y)/B;p.x+=.5*mod(floor(p.y),2.);vec2 g=fract(p),fw=fwidth(p)+1e-4;float j=A.y>.6?0.:max(1.-smoothstep(.035,.035+fw.y*1.5,min(g.y,1.-g.y)),1.-smoothstep(.02,.02+fw.x*1.5,min(g.x,1.-g.x)));j*=1.-smoothstep(.3,.9,max(fw.x,fw.y));
 float h=h2(floor(p)+2.);diffuseColor.rgb*=(.80+.24*h)*(.84+.3*n3(oP*6.))*(1.-.42*j)*(.9+.16*n3(oP*38.));diffuseColor.rgb*=1.-.30*smoothstep(.45,.8,n3(oP*vec3(5.,.7,5.)));}`)},i.customProgramCacheKey=()=>"pedra"+t,i}function zl(){let r=new gt,t=window.ESTATUA,n=fg(),i=new gt;i.position.y=8.05,r.add(i);let s=(g,m,v=i)=>{let S=new Pe(g,m);return S.castShadow=S.receiveShadow=!0,v.add(S),S};{let g=Au(t.p,Int16Array),m=Au(t.n,Int8Array),v=g.length/3,S=new Float32Array(v*3),M=new Float32Array(v*3),E=new Float32Array(v);for(let I=0;I<v;I++){for(let A=0;A<3;A++)S[I*3+A]=g[I*3+A]/4e3,M[I*3+A]=m[I*4+A]/127;E[I]=m[I*4+3]/127}let R=new dt;R.setAttribute("position",new Ft(S,3)),R.setAttribute("normal",new Ft(M,3)),R.setAttribute("oc",new Ft(E,1)),R.setIndex(new Ft(Au(t.i,Uint16Array),1)),s(R,n)}let o=[],a=(g,m)=>{g=dg(g),m&&g.applyMatrix4(m),o.push(g)};{let g=[[.268,0],[.3,.008],[.303,.03],[.29,.04],[.3,.105],[.318,.115],[.322,.14],[.302,.15],[.272,.145],[.268,0]].map(v=>new ye(...v)),m=Ln(0,5.155,-.035,-.13);a(new bn(g,56,-2,4),m);for(let v=0;v<7;v++){let S=(v-3)*.4,M=new rn(.036,.7,4,1);M.scale(1,1,.55),M.translate(0,.35,0),a(M,m.clone().multiply(Ln(Math.sin(S*1.1)*.27,.09+Math.cos(S)*.03,.03+.21*Math.cos(S*1.1),.38*Math.cos(S),0,-S*1.02)))}}{let g=[[0,-.42],[.022,-.4],[.05,-.36],[.03,-.31],[.044,-.27],[.05,-.05],[.058,.08],[.046,.14],[.075,.2],[.12,.27],[.17,.3],[.205,.31],[.212,.34],[.175,.352],[.12,.355],[.12,.47],[.14,.49],[.14,.515],[0,.52]].map(A=>new ye(...A)),m=new bn(g,40),v=m.attributes.position;for(let A=0;A<v.count;A++){let b=v.getY(A);if(b>-.28&&b<.09){let _=Math.atan2(v.getZ(A),v.getX(A)),C=1+.1*Math.cos(_*12);v.setX(A,v.getX(A)*C),v.setZ(A,v.getZ(A)*C)}}m.computeVertexNormals();let S=Ln(-.872,5.8,.125,.07,0,.05);a(m,S),a(new ln(.2,.0075,6,40).rotateX(Math.PI/2),S.clone().multiply(Ln(0,.43,0)));for(let A=0;A<26;A++)a(new Le(.0045,.0045,.09,5),S.clone().multiply(Ln(Math.cos(A*.2417)*.2,.385,Math.sin(A*.2417)*.2)));let M=new lt(1,44,40),E=M.attributes.position;for(let A=0;A<E.count;A++){let b=hg().fromBufferAttribute(E,A),_=(b.y+1)/2,C=Math.atan2(b.z,b.x),B=Math.sin(Math.PI*Math.pow(_,.62))*.145*(1+.2*Math.sin(C*5+_*7)*(.3+_)),z=.05*_*_;E.setXYZ(A,Math.cos(C+_*1.1)*B+z,_*.52*(1+.1*Math.sin(C*3+1)*_),Math.sin(C+_*1.1)*B)}M.computeVertexNormals(),M.applyMatrix4(S.clone().multiply(Ln(0,.5,0)));let R=s(M,new pt({color:"#ffbf45",metalness:1,roughness:.24,emissive:"#ff9a1f",emissiveIntensity:.55,envMapIntensity:1.6})),I=zn("#ffb54a",1.25);I.material.opacity=.5,I.position.set(-.88,6.52,.15),i.add(I),r.userData.chama=I}{let g=Dt(420,640,(M,E,R)=>{M.fillStyle="#808080",M.fillRect(0,0,E,R),M.strokeStyle="#5a5a5a",M.lineWidth=10,M.strokeRect(22,22,E-44,R-44),M.fillStyle="#3c3c3c",M.textAlign="center",M.font='700 74px Georgia,"Times New Roman",serif',["JULY","IV","MDCC","LXXVI"].forEach((I,A)=>M.fillText(I,E/2,170+A*116))});g.colorSpace=_i;let m=new pt({color:"#7fb09d",roughness:.75,metalness:.15,map:g.clone(),bumpMap:g,bumpScale:-3});m.map.colorSpace=_i,m.color.multiplyScalar(1.75);let v=Ol("#79ab99",{roughness:.8}),S=s(new ve(.56,.86,.085),[v,v,v,v,m,v]);S.position.set(.6,3.52,.7),S.rotation.set(-.24,.3,-.1)}let c=s(Pt(o.map(g=>{for(let m of Object.keys(g.attributes))["position","normal","oc"].includes(m)||g.deleteAttribute(m);return g})),n),l=ao("#cdbb9d",[.52,.27]),h=ao("#ddceb2",[1.1,.5]),f=Ol("#3b332a",{roughness:1}),u=(g,m,v,S=l,M=g)=>{let E=new ve(g,m,M);return E.translate(0,v+m/2,0),s(E,S,r)};{let g=new Le(2.29068,2.828,3,4,6);g.rotateY(Math.PI/4);let m=g.toNonIndexed();m.computeVertexNormals(),m.translate(0,1.5+1.5,0),s(m,l,r)}u(4.5,.34,1.2,h),u(4.1,.22,1.54,h),u(3.55,.2,4.5,h),u(3.2,.28,4.7,h),u(2.62,1.75,4.98),u(3.35,.16,6.73,h),u(3.55,.2,6.89,h),u(2.7,.42,7.09,h),u(2.15,.34,7.51,h),u(1.95,.2,7.85,h);let d=[],p=[],x=[];for(let g=0;g<4;g++){let m=new ut().makeRotationY(g*Math.PI/2),v=(S,M,E)=>{let R=ug(S,E,m.clone().multiply(M));p.push(R)};for(let S=0;S<4;S++)v(new Le(.115,.135,1.62,14),Ln(-1.02+S*.68,5.86,1.42),"#d9caae");for(let S=0;S<4;S++)v(new ve(.34,.1,.34),Ln(-1.02+S*.68,6.69,1.42),"#e2d4ba"),v(new ve(.36,.1,.36),Ln(-1.02+S*.68,5.03,1.42),"#e2d4ba");for(let S=0;S<3;S++)v(new ve(.4,1.4,.08),Ln(-.68+S*.68,5.8,1.29),"#2b2620");v(new ve(.62,1.15,.14),Ln(0,3.4,1.8,-.13),"#2b2620"),v(new Le(.31,.31,.14,20,1,!1,0,Math.PI).rotateX(-Math.PI/2).rotateZ(Math.PI/2),Ln(0,3.97,1.725,-.13),"#2b2620");for(let S of[-1,1])v(new ve(.14,1.3,.2),Ln(S*.4,3.42,1.82,-.13),"#e0d2b8");for(let S=0;S<9;S++)v(new Le(.075,.075,.05,12).rotateX(Math.PI/2),Ln(-1.28+S*.32,4.6,1.79),"#b9a888");for(let S=0;S<15;S++)v(new Le(.03,.045,.3,8),Ln(-1.6+S*.2285,7.24,1.66),"#d9caae");v(new ve(3.5,.07,.14),Ln(0,7.42,1.66),"#e4d7be")}let y=sn(p,{roughness:.92});y.castShadow=y.receiveShadow=!0,r.add(y);{let g=(v,S)=>{let M=[];for(let E=0;E<22;E++){let R=E%2?v:S,I=E/22*6.2832;M.push(new ye(Math.cos(I)*R,Math.sin(I)*R))}return new jt(M)},m=(v,S,M,E,R)=>{let I=new gn(g(v,S),{depth:M,bevelEnabled:!1});I.rotateX(-Math.PI/2),I.translate(0,E,0);let A=I.index?I.toNonIndexed():I;return A.computeVertexNormals(),s(A,R,r)};m(4.35,5.9,.95,0,ao("#a89679",[.7,.24])),m(4.45,6.02,.12,.95,h),m(4.05,5.5,.05,1.03,Ol("#6f8a4e",{roughness:1})),u(5.4,.2,1.02,h)}return r}var{V:yn,mix:fa,mat:li,mt:en,pinta:Wt,sorte:pg}=qt,Cu=(r,t,n="",i="")=>(r.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;float mo;`+Gt+n).replace("#include <color_fragment>",t).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+i)},r.customProgramCacheKey=()=>t+i,r),da=(r,t,n,i,s,o=.02)=>{let a=new Pe(new Rt(r,t).rotateX(-Math.PI/2),s);return a.position.set(n,o,i),a.receiveShadow=!0,a};function Oi(r,t,n=.034){let i=new Wn(r.map(l=>yn(l[0],0,l[1])),!1,"catmullrom",.35),s=r.length*14,o=[],a=[];for(let l=0;l<=s;l++){let h=i.getPoint(l/s),f=i.getTangent(l/s);if(o.push(h.x-f.z*t,n,h.z+f.x*t,h.x+f.z*t,n,h.z-f.x*t),l<s){let u=l*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}}let c=new dt;return c.setAttribute("position",new qe(o,3)),c.setIndex(a),c}function Gl(r,t,n,i){let s=ua(150,4.4,i?.num||["22","04"]);s.position.set(0,.03,49),r.add(s);let o=Cu(li("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.19,.19,.185)*(.8+.4*fbm(wq*1.1));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.35*(1.-smoothstep(0.,.012,abs(fbm(wq*.7+8.)-.5)))*(1.-smoothstep(.02,.08,f));mo=0.;float s=-26.-wq.y;if(s>0.&&abs(wq.x)<2.2){float k=abs(fract((s-abs(wq.x)*.9)/1.5)-.5)*1.5;c=mix(c,vec3(.70,.47,.05),(1.-smoothstep(.13-f*.5,.13+f*.5,k))*.85);}diffuseColor.rgb=c;}");r.add(da(6,156.5,0,48.6,o,.021));let a=Cu(li("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.150,.152,.155)*(.8+.4*fbm(wq*.9+4.));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.28*exp(-pow((abs(wq.x-7.4)-.2)/.12,2.))*n2(vec2(wq.x*20.,wq.y*.4));mo=0.;diffuseColor.rgb=c;}");r.add(da(2.5,122,7.4,52,a,.022));for(let l of[10,40,72])r.add(da(5.4,2.5,4.4,l,a,.0225));let c=Cu(li("#fff"),"{float f=length(fwidth(wq));vec2 p=wq/1.15,g=fract(p),w=fwidth(p);float j=max(1.-smoothstep(.012,.012+w.x*1.2,min(g.x,1.-g.x)),1.-smoothstep(.012,.012+w.y*1.2,min(g.y,1.-g.y)))*(1.-smoothstep(.2,.7,max(w.x,w.y)));vec3 c=vec3(.40,.395,.375)*(.84+.18*h2(floor(p)))*(.80+.36*fbm(wq*1.4));c*=1.+.22*(n2(wq*55.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.5*j;float o=smoothstep(.60,.80,fbm(wq*1.9+11.));c*=1.-.45*o;mo=o;c*=1.-.25*smoothstep(.45,.75,n2(wq*vec2(1.1,8.)))*n2(wq*.6);diffuseColor.rgb=c;}","","roughnessFactor=mix(.88,.45,mo);");r.add(da(6.6,50,11.7,37,c,.024));{let l=[],h=[],f=[];l.push(Oi([[7.4,-8],[7.4,20],[7.4,60],[7.4,112]],.028),Oi([[0,4],[1,7],[4,10],[6.4,11],[7.4,14]],.024),Oi([[0,34],[1,37],[4,40],[6.4,41],[7.4,44]],.024),Oi([[0,66],[1,69],[4,72],[6.4,73],[7.4,76]],.024));for(let d of[-1,1])l.push(Oi([[7.4+d*1.12,-8],[7.4+d*1.12,50],[7.4+d*1.12,112]],.016));let u=[20,28,36,44,52];for(let d of u)l.push(Oi([[7.4,d-3],[7.8,d-1],[9.4,d],[12.4,d]],.022));for(let d of[2.85,2.95,3.12,3.22])for(let p of[10,40,72])l.push(Oi([[d,p-1.2],[d,p],[d,p+1.2]],.018));for(let d of[24,32,40,48])for(let p=0;p<9;p++)f.push(Oi([[9.3+p*.5,d],[9.5+p*.5,d],[9.6+p*.5,d]],.014));h.push(Oi([[13.55,13],[13.55,37],[13.55,61]],.014),Oi([[13.95,13],[13.95,37],[13.95,61]],.014));for(let d=13;d<61;d+=.7)h.push(Oi([[13.75,d],[13.75,d+.15],[13.75,d+.3]],.009));for(let[d,p]of[[l,"#d9a21b"],[h,"#e9e8e2"],[f,"#b8352a"]]){let x=Pt(d);x.computeVertexNormals();let y=new Pe(x,li(p,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:St}));y.receiveShadow=!0,r.add(y)}}{let x=[],y=[],g=[],m=(F,N)=>{let K=(F-13.55)/4.6;return i?1.42+.34*Math.sin(K*1.9+.5)+.05*Math.cos((N-13)/48*Math.PI*32):1.34+.42*Math.sin(K*2.5+.25)+.17*Math.cos((N-13)/48*Math.PI*16)*(1-K*.55)};for(let F=0;F<=96;F++)for(let N=0;N<=14;N++){let K=fa(12.4,61.6,F/96),ae=fa(13.45,18.2,N/14);x.push(ae,m(ae,K),K),y.push(F/96*24,N/14)}for(let F=0;F<96;F++)for(let N=0;N<14;N++){let K=F*15+N;g.push(K,K+14+1,K+1,K+1,K+14+1,K+14+2)}let v=new dt;v.setAttribute("position",new qe(x,3)),v.setAttribute("uv",new qe(y,2)),v.setIndex(g),v.computeVertexNormals();let S=Dt(256,512,(F,N,K)=>{F.fillStyle="#eef0ee",F.fillRect(0,0,N,K),F.fillStyle="#d3d8d8";for(let ae=0;ae<8;ae++)F.fillRect(ae*32,0,2,K);F.fillStyle="#8fa9b3",F.fillRect(100,K*.1,56,K*.62),F.fillStyle="#e8ecec";for(let ae=0;ae<12;ae++)F.fillRect(100,K*(.1+ae*.055),56,3);F.fillStyle="#E2AE53",F.fillRect(0,0,N,12)});S.wrapS=Lr;let M=new Pe(v,new pt({map:S,roughness:.38,metalness:.25,side:St}));M.castShadow=M.receiveShadow=!0,r.add(M);let E=v.clone();E.translate(0,.055,0);let R=new Pe(E,M.material);R.castShadow=!0,r.add(R);let I=F=>Dt(4096,256,(N,K,ae)=>{let Te=pg(12);N.fillStyle=F?"#000":"#26343a",N.fillRect(0,0,K,ae);let Z=N.createLinearGradient(0,0,0,ae);F?(Z.addColorStop(0,"#5a3c1c"),Z.addColorStop(.4,"#8a5f30"),Z.addColorStop(1,"#4a3018")):(Z.addColorStop(0,"#4b555a"),Z.addColorStop(1,"#39424a")),N.fillStyle=Z,N.fillRect(0,0,K,ae);for(let me=0;me<64;me++){let ue=me*64;N.fillStyle=F?"#ffdca0":"#fff";for(let P=0;P<4;P++)N.fillRect(ue+10+P*2,14+P*15,44-P*6,3);N.fillStyle=F?"#3a2814":"#c9c4b8",N.fillRect(ue+28,60,7,ae)}for(let me=0;me<26;me++){let ue=Te()*K,P=["#205B5B","#8c1d2c","#1f4f8f","#E2AE53"][me%4];N.fillStyle=P,N.fillRect(ue,96,90,20),N.fillStyle=F?"#ffe9c4":"#fff",N.fillRect(ue+8,102,60,7),N.fillStyle=F?"#1a4a6a":"#0d2836",N.fillRect(ue+110,92,44,28),N.fillStyle="#7fd0ff";for(let Y=0;Y<4;Y++)N.fillRect(ue+114,96+Y*6,20+Te()*14,2)}for(let me=0;me<420;me++){let ue=Te()*K,P=30+Te()*9,Y=ae-14-Te()*26;N.fillStyle=F?"#120c06":["#2a2e35","#6b3c34","#3c506b","#9a8a6d","#51603e"][me%5],N.beginPath(),N.roundRect(ue,Y-P,9,P,4),N.fill(),N.beginPath(),N.arc(ue+4.5,Y-P-4,4,0,7),N.fill()}N.fillStyle=F?"#2a1c0e":"#5b5f60",N.fillRect(0,ae-13,K,13)}),A=new pt({map:I(0),emissiveMap:I(1),emissive:"#fff",emissiveIntensity:1.15,roughness:.1,metalness:.35,envMapIntensity:.9}),b=[],_=[],C=[];for(let F=0;F<=96;F++){let N=fa(13,61,F/96),K=m(14.3,N);if(b.push(14.3,0,N,14.3+-.22,K,N),_.push(F/96,0,F/96,1),F<96){let ae=F*2;C.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3)}}let B=new dt;if(B.setAttribute("position",new qe(b,3)),B.setAttribute("uv",new qe(_,2)),B.setIndex(C),B.computeVertexNormals(),B.attributes.normal.getX(0)>0){for(let N=0;N<C.length;N+=3){let K=C[N];C[N]=C[N+1],C[N+1]=K}B.setIndex(C),B.computeVertexNormals()}let z=new Pe(B,A);z.receiveShadow=!0,r.add(z),n.push(F=>A.emissiveIntensity=.55+F*1.5);let G=[],V=(F,N,K,ae,Te,Z,me,ue=0,P=0)=>G.push(Wt(new ve(F,N,K),ae,en(Te,Z,me,P,0,ue)));for(let F=0;F<=96;F++){let N=fa(13,61,F/96),K=m(14.3,N);V(.03,K,.018,"#e6eaea",14.3-.115,K/2,N,.11+.05)}for(let F of[.3,.62,.94])V(.02,.018,48,"#dfe4e4",14.3-F*.155,F,74/2);for(let F=0;F<=16;F++){let N=fa(13.4,60.6,F/16),K=m(13.75,N);G.push(Wt(new Le(.035,.045,.75,10),"#f2f3f1",en(13.98,.375,N)));for(let ae of[1,-1]){let Te=yn(13.98,.73,N),Z=yn(13.72,K,N+ae*.75),me=Z.clone().sub(Te);G.push(Wt(new Le(.018,.03,me.length(),8),"#f2f3f1",new ut().compose(Te.add(Z).multiplyScalar(.5),new Jt().setFromUnitVectors(yn(0,1,0),me.normalize()),yn(1,1,1))))}}V(3.4,1,.06,"#dfe3e1",16,.5,13),V(3.4,1,.06,"#dfe3e1",16,.5,61),V(.05,1.2,48,"#cfd5d5",17.7,.6,74/2),V(.25,.34,48,"#8d9698",14.3-.03,.05,74/2);let ee=[["#1d3f73","#c9d6e6","AURORA"],["#205B5B","#E2AE53","SAES"],["#8c1d2c","#e8c07a","LUMEN"],["#c65d1e","#20323c","NORTE"],["#205B5B","#E2AE53","SAES"]];[20,28,36,44,52].forEach((F,N)=>{let ae=(Y,Q,O,H,he)=>{let oe=Q.clone().sub(Y),be=new ut().makeRotationFromEuler(new Fn(0,-Math.atan2(oe.z,oe.x),0)).setPosition(Y.add(Q).multiplyScalar(.5));G.push(Wt(new ve(oe.length(),H,O),he,be))};G.push(Wt(new Le(.24,.24,.32,18),"#d9dedd",en(13.85,.34,F-1.6)),Wt(new Le(.06,.06,.3,10),"#8b9395",en(13.85,.12,F-1.6)),Wt(new Le(.27,.27,.03,18),"#205B5B",en(13.85,.34+.17,F-1.6))),V(.5,.2,.2,"#cfd5d4",14.05,.34,F-1.6);let Te=yn(13.85,.34,F-1.6),Z=yn(12.95,.34,F-.98),me=yn(12.12,.34-.01,F-.4);ae(Te.clone(),Z.clone(),.21,.2,"#e9ecea"),ae(Z.clone().lerp(Te,.1),me.clone(),.17,.165,"#cdd4d4"),ae(Te.clone().add(yn(0,.03,0)),Z.clone().add(yn(0,.03,0)),.214,.055,"#2b3d45"),ae(Z.clone().add(yn(0,.03,0)),me.clone().add(yn(0,.03,0)),.174,.045,"#2b3d45"),ae(Z.clone().add(yn(0,.103,0)),me.clone().add(yn(0,.085,0)),.12,.012,"#205B5B");for(let Y=0;Y<4;Y++)V(.05,.2,.2,Y%2?"#3a4042":"#565d60",12.08,.34,F-.36+Y*.045);V(.03,.32,.03,"#99a1a3",12.55,.17,F-.7),V(.03,.32,.03,"#99a1a3",12.45,.17,F-.62),V(.14,.03,.05,"#d79a16",12.5,.06,F-.66);for(let Y of[-.06,.06])G.push(Wt(new Le(.035,.035,.03,12).rotateX(Math.PI/2),"#15181a",en(12.5+Y,.036,F-.66)));let ue=(Y,Q,O=.022)=>{for(let H of[1,-1])G.push(Wt(new Le(O,O,.016,10).rotateX(Math.PI/2),"#121416",en(Y,O,Q+H*.05)))};V(.2,.05,.12,"#e2a91c",12.72,.055,F),V(.07,.05,.1,"#22292c",12.74,.1,F),ue(12.66,F),ue(12.78,F),V(.24,.01,.01,"#c0392b",12.52,.06,F);for(let Y=0;Y<4;Y++){let Q=11.95-Y*.19,O=F+.62;V(.15,.012,.1,"#5d6467",Q,.045,O),ue(Q-.045,O,.016),ue(Q+.045,O,.016),V(.005,.1,.1,"#c9cfd0",Q+.07,.1,O);for(let H=0;H<4;H++)V(.05,.032,.04,["#7a2f2a","#2a4a6e","#3a3a3a","#8a7a4a"][(H+Y)%4],Q-.035+H%2*.06,.068+(H>1?.033:0),O-.02+H%2*.03)}if(V(.13,.05,.09,"#e8ecea",12.16,.055,F+.62),V(.05,.05,.085,"#205B5B",12.15,.095,F+.62),ue(12.12,F+.62,.018),ue(12.2,F+.62,.018),V(.34,.018,.07,"#3a4144",11.62,.13,F+.3,0,.35),V(.22,.04,.08,"#e2a91c",11.62,.045,F+.42),ue(11.56,F+.42,.018),ue(11.68,F+.42,.018),N%2){V(.16,.15,.36,"#f2f3f0",11.25,.27,F-.62),V(.163,.03,.37,"#205B5B",11.25,.25,F-.62),V(.15,.03,.4,"#4a5154",11.25,.06,F-.62),V(.13,.09,.09,"#e8ecea",11.25,.11,F-.86);for(let Y of[1,-1])V(.012,.2,.012,"#7d8588",11.25+Y*.05,.14,F-.6+Y*.05,0,.6)}else G.push(Wt(new Le(.065,.065,.46,16).rotateX(Math.PI/2),"#e9ecec",en(10.75,.135,F+.95))),V(.12,.03,.62,"#c0392b",10.75,.055,F+.9),V(.12,.1,.11,"#c0392b",10.75,.1,F+.62);for(let Y=0;Y<6;Y++)G.push(Wt(new rn(.016,.045,8),"#ff6a1a",en([10,10,10.9,10.9,12.55,12.9][Y],.045,F+[1.12,-1.12,.42,-.42,.25,-.25][Y])));for(let Y=0;Y<5;Y++){let Q=11.4+t()*1.3,O=F+(t()-.5)*1.7;G.push(Wt(new Le(.011,.013,.05,6),Y%2?"#ff7a1a":"#d7e021",en(Q,.066,O)),Wt(new Le(.009,.009,.045,6),"#1f2a38",en(Q,.022,O)),Wt(new lt(.0095,7,6),"#e8e4da",en(Q,.102,O)))}let P=Xn({ca:ee[N][0],cb:ee[N][1],nome:ee[N][2],q:.5});P.position.set(11.3,si,F),P.rotation.y=Math.PI/2,P.userData.estado(.3+N*.17,{gear:1}),r.add(Bl(P))});let ce=Dt(2048,i?352:160,(F,N,K)=>{F.clearRect(0,0,N,K),F.fillStyle="#fff",F.textAlign="center",F.textBaseline="middle",i?(F.fillStyle="#133838",F.beginPath(),F.roundRect(6,6,N-12,K-12,46),F.fill(),F.fillStyle="#E2AE53",F.fillRect(60,K-44,N-120,10),F.fillStyle="#fff",F.font='700 138px "Exo 2",Arial,sans-serif',F.fillText(i.nome,N/2,K*.3,N-120),F.font='600 104px "Exo 2",Arial,sans-serif',F.fillText(i.sub,N/2,K*.66,N-120)):(F.font='700 128px "Exo 2",Arial,sans-serif',F.fillText("WELCOME TO NEW YORK",N/2,K/2))}),ie=new pt({map:ce,emissiveMap:ce,emissive:"#fff",emissiveIntensity:.35,transparent:!0,alphaTest:.3,color:"#fff",side:St,roughness:.5}),_e=new Pe(new Rt(i?10.6:10.5,i?1.82:.82),ie);_e.position.set(13.75,i?2.72:2.24,33),_e.rotation.y=-Math.PI/2,r.add(_e),V(.03,.03,10.6,"#8b9395",13.79,1.84,33),V(.03,.03,10.6,"#8b9395",13.79,2.05,33);for(let F=0;F<15;F++)V(.02,.62,.02,"#8b9395",13.8,1.86,27.8+F*.745);n.push(F=>ie.emissiveIntensity=.25+F*1.1);for(let F=0;F<11;F++){let N=15+F*4.3;V(.5,.22,.8,"#b5bcbd",16.6,1.72,N),V(.3,.16,.4,"#8f989a",16.6,1.86,N+.1)}for(let F of[16,24,32,40,48,56]){G.push(Wt(new Le(.022,.045,3,10),"#aab2b4",en(13.2,1.5,F))),V(.06,.05,.55,"#7e878a",13.2,3,F);for(let K=0;K<5;K++)V(.05,.07,.075,"#fff3d2",13.15,2.98,F-.2+K*.1,.5);let N=zn("#ffe8bd",.9);N.position.set(13.1,2.98,F),r.add(N),n.push(K=>N.material.opacity=.15+K*.8)}let j=(F,N,K={})=>{let ae=new Pe(new bn(F.map(Te=>new ye(...Te)),28),li(N,{roughness:.6,...K}));return ae.position.set(16.2,0,66),ae.castShadow=ae.receiveShadow=!0,r.add(ae),ae};j([[0,0],[.95,0],[.95,.55],[.52,.6],[.4,1.6],[.36,4.6],[.52,5.3],[.86,5.75],[.92,5.8],[.92,5.95],[.8,5.96]],"#eceae3"),j([[.8,5.98],[1.04,6.62]],"#1d3a44",{roughness:.06,metalness:.75,side:St,emissive:"#ffb860",emissiveIntensity:.1,envMapIntensity:1.5}),j([[1.1,6.62],[1.13,6.68],[1.08,6.8],[.5,6.92],[0,6.94]],"#f3f2ed"),j([[1.12,6.66],[1.145,6.7],[1.12,6.74]],"#E2AE53");for(let F=0;F<14;F++){let N=F*.4488,K=yn(16.2+Math.cos(N)*.81,5.98,66+Math.sin(N)*.81),ae=yn(16.2+Math.cos(N)*1.05,6.62,66+Math.sin(N)*1.05),Te=ae.clone().sub(K);G.push(Wt(new Le(.012,.012,Te.length(),5),"#e8ebea",new ut().compose(K.clone().add(ae).multiplyScalar(.5),new Jt().setFromUnitVectors(yn(0,1,0),Te.normalize()),yn(1,1,1))),Wt(new Le(.006,.006,.12,5),"#c9cfd0",en(16.2+Math.cos(N)*1,5.98,66+Math.sin(N)*1)))}G.push(Wt(new ln(1,.007,6,40).rotateX(Math.PI/2),"#c9cfd0",en(16.2,6.04,66)),Wt(new Le(1,.86,.05,28),"#d9d8d1",en(16.2,5.95,66)),Wt(new lt(.24,18,14),"#f6f6f3",en(16.5,7.12,65.8)),Wt(new Le(.012,.02,1.5,6),"#d5dada",en(15.9,7.6,66.2)),Wt(new Le(.008,.012,1,6),"#c0392b",en(16.1,7.4,66.5)));for(let F=0;F<9;F++)V(.02,.16,.1,"#22343c",15.83-0,1.4+F*.38,66);{let N=new jt;N.moveTo(-2.6,0),N.lineTo(-2.6,.9),N.quadraticCurveTo(0,2.5,2.6,.9),N.lineTo(2.6,0);let K=new fr;K.moveTo(-2.1,0),K.lineTo(-2.1,.85),K.quadraticCurveTo(0,1.75,2.1,.85),K.lineTo(2.1,0);let ae=new Pe(new gn(N,{depth:3.2,bevelEnabled:!1,curveSegments:20}),li("#d8dedd",{roughness:.5,metalness:.3}));ae.rotation.y=-Math.PI/2,ae.position.set(17.2,.02,78),ae.scale.z=1,ae.castShadow=!0,r.add(ae);let Te=new Pe(new is(new jt(K.getPoints(20))),li("#161c1f"));Te.rotation.y=-Math.PI/2,Te.position.set(13.985,.03,78),r.add(Te);let Z=new Pe(new Rt(4.6,.1),li("#205B5B"));Z.rotation.y=-Math.PI/2,Z.position.set(13.98,.98,78),r.add(Z);let me=Xn({q:.5});me.scale.setScalar(.9),me.position.set(12.9,si*.9,78+.1),me.rotation.y=-Math.PI/2,me.userData.estado(.7,{gear:1}),r.add(Bl(me)),r.add(da(6,6.4,11.6,78,c,.0235))}let te=(F,N,K,ae,Te,Z)=>{let me=Dt(256,96,(Y,Q,O)=>{Y.fillStyle=N,Y.fillRect(0,0,Q,O),Y.fillStyle=K,Y.font="700 76px Arial",Y.textAlign="center",Y.textBaseline="middle",Y.fillText(F,Q/2,O/2+5,Q-20)}),ue=new pt({map:me,emissiveMap:me,emissive:"#fff",emissiveIntensity:.45}),P=new Pe(new ve(Z,.2,.04),[li("#222"),li("#222"),li("#222"),li("#222"),ue,ue]);P.position.set(ae,.17,Te),P.rotation.y=-Math.PI/2-.35,P.castShadow=!0,r.add(P);for(let Y of[1,-1])V(.02,.08,.02,"#777",ae,.04,Te+Y*Z*.3)};te("A","#15181a","#ffd23a",3.4,12,.26),te(i?.placa||"22-04","#b3221c","#fff",3.4,8.1,.5),te("A 2","#15181a","#ffd23a",3.4,42.2,.4),te(i?.placa||"22-04","#b3221c","#fff",3.4,37.9,.5),te("B \u2192","#ffd23a","#15181a",5.8,26,.4);for(let F=0;F<4;F++){V(.24,.13,.18,"#e07a1f",-3.5-F*.5,.12,-8),V(.02,.08,.02,"#777",-3.5-F*.5,.04,-8);let N=zn(F<2?"#fff":"#ff4438",.55);N.position.set(-3.5-F*.5,.14,-8.12),r.add(N)}{G.push(Wt(new Le(.015,.02,.95,8),"#d9dddd",en(4.9,.475,21)));for(let F=0;F<5;F++)G.push(Wt(new Le(.095-F*.013,.108-F*.013,.17,14,1,!0).rotateZ(Math.PI/2),F%2?"#f7f5ef":"#ff6a1a",en(4.9-.12-F*.168,.93-F*.018,21,0,0,.1)))}for(let F=0;F<13;F++)V(.03,.26,.03,F%2?"#e9e6df":"#c0392b",(F-6)*.24,.13,126.5),V(.12,.02,.25,"#c0392b",(F-6)*.24,.26,126.5);G.push(Wt(new Le(.03,.04,1.7,6),"#c0392b",en(-4.4,.85,20)));for(let F=0;F<4;F++)V(.05,.1,.35,"#f3f1ea",-4.4,.7+F*.28,20);V(.4,.3,.5,"#c0392b",-4.9,.15,20.4);let q=sn(G,{roughness:.55,metalness:.08});q.castShadow=q.receiveShadow=!0,r.add(q);let le=ms(120,.16),xe=le.geometry.attributes;for(let F=0;F<120;F++){let N=F%2?1:-1;xe.position.setXYZ(F,7.4+N*1.3,.07,-7+(F>>1)*2),xe.color.setXYZ(F,.12,.3,1)}r.add(le)}}function Jd(r,t,n){let i=new ur([...r,r[0]].map(l=>new ye(...l))),s=620,o=new mn(new Br(.5,0),li("#fff",{roughness:1,flatShading:!0}),s),a=new Bt,c=new Be;for(let l=0;l<s;l++){let h=i.getPoint(l/s),f=.45+n()*.75;a.position.set(h.x+(n()-.5)*1.2,t+(n()-.5)*.3,h.y+(n()-.5)*1.2),a.rotation.set(n()*6,n()*6,n()*6),a.scale.set(f,f*.7,f*.9),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,c.set(["#8b8175","#6f675e","#a0968a","#5d5750"][l%4]))}return o.receiveShadow=!0,o.frustumCulled=!1,o}var{V:pa,mat:ma,mt:yr,pinta:vr}=qt;function kl(r){let t=new gt,n=[],i=[],s=0,o="#d6cab4",a=[];for(let[f,u,d]of[[7.4,5.6,3.6],[6.2,4.8,4.4],[4.9,3.9,15],[4,3.3,3.6],[3.1,2.7,2.2]]){n.push({x:0,y:s,z:0,w:f,d:u,h:d,c:o});for(let p of[1,-1]){let x=Math.round(f/.62),y=Math.round(u/.62);for(let g=0;g<=x;g++)i.push({x:-f/2+f*g/x,y:s,z:p*(u/2+.03),w:.12,d:.1,h:d+.1,c:"#e6dcc8"});for(let g=0;g<=y;g++)i.push({x:p*(f/2+.03),y:s,z:-u/2+u*g/y,w:.1,d:.12,h:d+.1,c:"#e6dcc8"})}s+=d,i.push({x:0,y:s-.05,z:0,w:f+.2,d:u+.2,h:.16,c:"#e6ddcb"})}for(let[f,u,d]of[[2.1,.7,"#b9c2c4"],[1.7,.8,"#cfd6d7"]])i.push({x:0,y:s,z:0,w:f,d:f*.88,h:u,c:d}),s+=u;let c=[[.82,0],[.8,.5],[.62,.7],[.6,2.1],[.66,2.2],[.5,2.5],[.3,3],[.16,3.2],[.13,4.2],[.07,4.3],[.05,7.6],[0,7.7]].map(f=>new ye(...f)),l=new Pe(new bn(c,16),ma("#c3cbcd",{metalness:.75,roughness:.32}));l.position.y=s,l.castShadow=!0,t.add(l);for(let f=0;f<4;f++)i.push({x:Math.cos(f*1.571)*.62,y:s,z:Math.sin(f*1.571)*.62,w:.16,d:.16,h:2.2,c:"#e8edee"});let h=zn("#ffd9a0",2.2);return h.material.opacity=.45,h.position.y=s+1.4,t.add(h),t.add(ci(n,r),ci(i,ma("#fff",{roughness:.75}))),{G:t,h:s+7.7}}function Vl(r){let t=new gt,n=[],i=[],s=0;for(let[h,f,u]of[[5.4,5.2,4.6],[4.4,4.2,3.4],[3.7,3.5,10.4]]){n.push({x:0,y:s,z:0,w:h,d:f,h:u,c:"#d4d2ca"}),s+=u,i.push({x:0,y:s-.05,z:0,w:h+.16,d:f+.16,h:.14,c:"#ece8dd"});for(let d of[1,-1])for(let p of[1,-1])i.push({x:d*h/2,y:s-u,z:p*f/2,w:.34,d:.34,h:u+.1,c:"#e9e6dc"})}let o=new pt({color:"#dfe5e6",metalness:.95,roughness:.2,vertexColors:!0,envMapIntensity:1.25}),a=[],c=[];for(let h of[1,-1])for(let f of[1,-1])a.push(vr(new rn(.12,.7,6),"#e8eced",yr(h*2.05,s-.1,f*1.95,f*1.1,0,-h*1.1)));for(let h=0;h<6;h++){let f=3.45*Math.pow(.735,h),u=s+[0,1.05,2,2.82,3.52,4.1][h],d=f*.62;for(let p=0;p<2;p++){let x=new jt;x.moveTo(-f/2,0),x.lineTo(-f/2,d*.35),x.absellipse(0,d*.35,f/2,d*1.25,Math.PI,0,!0),x.lineTo(f/2,0);let y=new gn(x,{depth:f*.94,bevelEnabled:!1,curveSegments:16});y.translate(0,0,-f*.47),a.push(vr(y,h%2?"#cfd6d8":"#f2f5f5",yr(0,u,0,0,p*Math.PI/2)))}for(let p=0;p<4;p++)for(let x=0;x<5;x++){let y=(x-2)*.52;c.push(vr(new rn(f*.052,f*.19,3).scale(1,1,.3),"#ffe2a6",new ut().makeRotationY(p*Math.PI/2).multiply(yr(Math.sin(y)*f*.36,u+d*.35+Math.cos(y)*d*.92,f*.475,0,0,-y))))}}a.push(vr(new Le(.03,.32,4.2,8),"#f4f6f6",yr(0,s+6.6,0)));let l=new Pe(Pt(a),o);return l.castShadow=!0,t.add(l,new Pe(Pt(c),new pt({color:"#403420",emissive:"#ffd98a",emissiveIntensity:1.5}))),t.add(ci(n,r),ci(i,ma("#fff",{roughness:.7}))),{G:t,h:s+8.7}}function Hl(){let r=new gt,t=2.9,n=26,i=[],s=[],o=[],a=(...x)=>{let y=pa(...x[1]).sub(pa(...x[0])).cross(pa(...x[2]).sub(pa(...x[0]))).normalize();y.dot(pa(x[0][0]+x[1][0]+x[2][0],0,x[0][2]+x[1][2]+x[2][2]))<0&&(x.reverse(),y.negate()),x.forEach(g=>{i.push(...g),s.push(y.x,y.y,y.z)})},c=[[-t,0,-t],[t,0,-t],[t,0,t],[-t,0,t]],l=t*.72*1.414,h=[[0,n,-l],[l,n,0],[0,n,l],[-l,n,0]];for(let x=0;x<4;x++){let y=(x+1)%4;a(c[x],h[x],c[y]),a(c[y],h[x],h[y])}let f=new dt;f.setAttribute("position",new qe(i,3)),f.setAttribute("normal",new qe(s,3));let u=ma("#8fb2c2",{metalness:.9,roughness:.1,envMapIntensity:1.35,side:St});u.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Gt).replace("#include <color_fragment>",`#include <color_fragment>
float fy=oP.y/.36,wy=fwidth(fy);diffuseColor.rgb*=mix(1.,.62,(1.-smoothstep(.1,.1+wy*1.5,min(fract(fy),1.-fract(fy))))*(1.-smoothstep(.3,.9,wy)));float hx=(abs(oP.x)+abs(oP.z)*1.37)/.3;vec2 pa=floor(vec2(hx,fy));diffuseColor.rgb*=.86+.26*h2(pa);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+(vec3(h2(pa),h2(pa+3.),h2(pa+7.))-.5)*.03);`)};let d=new Pe(f,u);d.castShadow=!0;let p=[{x:0,y:n,z:0,w:2.5,d:2.5,h:.5,c:"#dfe5e6",r:.785},{x:0,y:n+.5,z:0,w:.5,d:.5,h:1,c:"#c9d2d4"},{x:0,y:n+1.5,z:0,w:.16,d:.16,h:6,c:"#e8edee"},{x:0,y:0,z:0,w:6.2,d:6.2,h:1.6,c:"#aebfc6"}];return r.add(d,ci(p,ma("#fff",{metalness:.3,roughness:.4}))),{G:r,h:n+7.5}}var Wl=()=>{let r=[vr(new Le(.33,.35,.62,14),"#7f5c40",yr(0,.86,0)),vr(new rn(.4,.3,14),"#5a4636",yr(0,1.32,0)),vr(new Le(.36,.36,.04,12),"#4b4f50",yr(0,.54,0))];for(let t of[.68,.86,1.04])r.push(vr(new Le(.352,.356,.022,14),"#3f3a36",yr(0,t,0)));for(let t=0;t<4;t++)r.push(vr(new ve(.04,.56,.04),"#4b4f50",yr(Math.cos(t*1.571+.785)*.27,.27,Math.sin(t*1.571+.785)*.27)));return Pt(r)};var{V:ze,mt:De,pinta:mg,mat:Kd,mix:Ex,clamp:Xl}=qt,jd=(r,t,n)=>{let i=r.attributes.position.count,s=new Float32Array(i*2);for(let o=0;o<i;o++)s.set([t,n],o*2);return r.setAttribute("pt",new Ft(s,2)),r},Et=(r,t,n,i=0,s=0)=>jd(mg(r,t,n),i,s),tt=(r,t,n,i=0,s=0)=>{r=r.index?r.toNonIndexed():r,n&&r.applyMatrix4(n);for(let l of Object.keys(r.attributes))["position","normal"].includes(l)||r.deleteAttribute(l);let o=new Be(t),a=r.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c.set([o.r,o.g,o.b],l*3);return r.setAttribute("color",new Ft(c,3)),jd(r,i,s)},kt=(r,t,n,i,s=6,o=0,a=n)=>{let c=t.clone().sub(r);return tt(new Le(a,n,c.length(),s),i,new ut().compose(r.clone().add(t).multiplyScalar(.5),new Jt().setFromUnitVectors(ze(0,1,0),c.normalize()),ze(1,1,1)),o)};function Yn(r,t=!0){let n=r[0].p.length,i=[],s=[];r.forEach(f=>f.p.forEach(([u,d])=>i.push(u,d,f.z)));for(let f=0;f<r.length-1;f++)for(let u=0;u<n;u++){let d=f*n+u,p=f*n+(u+1)%n;s.push(d,d+n,p,p,d+n,p+n)}if(t)for(let[f,u]of[[0,1],[(r.length-1)*n,0]])for(let d=1;d<n-1;d++)u?s.push(f,f+d,f+d+1):s.push(f,f+d+1,f+d);let o=new dt;o.setAttribute("position",new qe(i,3)),o.setIndex(s),o.computeVertexNormals();let a=o.attributes.position,c=o.attributes.normal,l=0,h=ze();for(let f=0;f<a.count;f++)h.add(ze().fromBufferAttribute(a,f));h.divideScalar(a.count);for(let f=0;f<a.count;f++)l+=(a.getX(f)-h.x)*c.getX(f)+(a.getY(f)-h.y)*c.getY(f);if(l<0){let f=o.index.array;for(let u=0;u<f.length;u+=3){let d=f[u];f[u]=f[u+1],f[u+1]=d}o.computeVertexNormals()}return o}var Qd=(r,t,n,i=.012,s=.24)=>{let o=n-t;return[[-r*.86,t],[-r,t+o*.22],[-r*1.01,t+o*.62],[-r*.97,n-o*s*.55],[-r*.86,n],[-r*.4,n+i*.8],[0,n+i],[r*.4,n+i*.8],[r*.86,n],[r*.97,n-o*s*.55],[r*1.01,t+o*.62],[r,t+o*.22],[r*.86,t]]},xa=(r,t)=>Et(new Wi(.5,18).rotateX(-Math.PI/2),"#0b0c0e",De(0,.0035,0,0,0,0,[r*1.22,1,t*1.16]),1),hi="#ffffff",Ki="#0c1318",lo="#c3cbce",_r="#121517";function ql(r){let t=[xa(.145,.32)],n=r==="suv",i=n?.06:.057,s=n?.066:.054,o=n?.108:.087,a=.14,c=(p,x,y,g=0,m=0)=>t.push(Et(p,x,y,g,m)),l=(p,x,y,g,m,v,S,M=0,E=0,R=0,I=0)=>c(new ve(p,x,y),g,De(m,v,S,R,I,0),M,E),h=[[-a,.8,.034,s-.014],[-a+.006,.93,.026,s-.004],[-a*.8,1,.02,s],[-.075,1,.018,s+.003],[0,1,.018,s+.003],[.062,1,.018,s+.001],[.095,1,.019,s-.005],[.12,.97,.022,s-.012],[.133,.9,.026,s-.02],[a,.74,.032,s-.028]];t.push(tt(Yn(h.map(([p,x,y,g])=>({z:p,p:Qd(i*x,y,g,.004)}))),hi));let f=n?[[-.132,.86,s,s+.004],[-.118,.83,s,o-.01],[-.104,.8,s,o-.002],[-.03,.8,s,o],[.024,.79,s,o-.005],[.046,.84,s,s+.022],[.068,.9,s,s+.003]]:[[-.112,.86,s,s+.003],[-.09,.82,s,s+.016],[-.062,.76,s,o-.004],[-.02,.76,s,o],[.02,.76,s,o-.004],[.046,.83,s,s+.018],[.074,.9,s,s+.002]];t.push(tt(Yn(f.map(([p,x,y,g])=>{let m=i*x,v=m*(1-.16*Xl((g-s)/(o-s)));return{z:p,p:[[-m,y],[-(m+v)/2-.001,(y+g)/2],[-v,g-.003],[-v*.82,g],[0,g+.0015],[v*.82,g],[v,g-.003],[(m+v)/2+.001,(y+g)/2],[m,y]]}})),Ki));let u=n?[[-.112,o-.003],[-.1,o+.001],[-.03,o+.003],[.018,o+5e-4],[.028,o-.006]]:[[-.064,o-.004],[-.052,o+5e-4],[-.02,o+.003],[.012,o+.001],[.024,o-.005]],d=i*(n?.68:.645);t.push(tt(Yn(u.map(([p,x])=>({z:p,p:[[-d,x-.004],[-d*.98,x],[-d*.6,x+.0022],[0,x+.003],[d*.6,x+.0022],[d*.98,x],[d,x-.004]]}))),hi));for(let p of[1,-1]){let x=(y,g,m)=>ze(p*i*m,g,y);t.push(kt(x(.07,s+.001,.9),x(.023,o-.004,.67),.0026,hi,5),kt(x(n?-.126:-.106,s+.002,.86),x(n?-.11:-.062,o-.004,.67),.0034,hi,5),kt(x(-.016,s+.001,.95),x(-.016,o-.003,.67),.0028,Ki,5)),n&&t.push(kt(x(-.075,s+.001,.92),x(-.075,o-.003,.68),.003,hi,5),kt(ze(p*i*.62,o+.007,-.1),ze(p*i*.62,o+.007,.012),.0018,lo,5));for(let y of[.058,-.016,-.078])l(.0012,s*.62,.0012,"#0a0b0c",p*i*1.012,s*.62,y,1);l(.0016,.0016,.16,"#0a0b0c",p*i*1.01,s-.002,-.01,1);for(let y of[-.004,-.066])l(.003,.0026,.012,lo,p*i*1.016,s-.01,y);l(.004,.006,.2,_r,p*i*.97,.021,0,1),t.push(tt(new lt(.0085,8,6),hi,De(p*(i+.01),s+.008,.046,0,0,0,[.9,.75,.6]))),l(.008,.002,.003,_r,p*(i+.003),s+.005,.047,1),t.push(tt(new lt(.01,8,6),"#fff4d8",De(p*i*.66,s-.021,.1335,0,p*.35,0,[1.15,.55,.5]),0,2.4),tt(new lt(.011,8,6),"#ff2a18",De(p*i*.76,s-.012,-.1375,0,0,0,[1,.52,.42]),0,1.5)),l(.016,.0022,.002,"#ffffff",p*i*.7,s-.0285,.1385,0,1.2),t.push(tt(new Le(.0035,.0035,.012,8).rotateX(Math.PI/2),"#8b9295",De(p*i*.55,.026,-.14)));for(let y of[.088,-.086]){let m=p*(i-.004);t.push(tt(new ln(.0225-.006,.0066,7,20).rotateY(Math.PI/2),"#0d0e10",De(m,.0225,y),1),tt(new Le(.0225*.68,.0225*.68,.006,18).rotateZ(Math.PI/2),"#3a4044",De(m+p*.001,.0225,y),.4),tt(new ln(.0225+.0035,.0032,6,18,Math.PI).rotateY(Math.PI/2),"#08090a",De(p*i*1,.0225+.001,y),1),tt(new Le(.0045,.0045,.009,8).rotateZ(Math.PI/2),lo,De(m+p*.002,.0225,y)));for(let v=0;v<5;v++)l(.0045,.0225*1.18,.0036,lo,m+p*.0035,.0225,y,0,0,v*Math.PI/5);t.push(tt(new Le(.0225+.002,.0225+.002,.02,16).rotateZ(Math.PI/2),"#050607",De(p*(i-.016),.0225+.002,y),1))}}l(i*1.02,.011,.003,_r,0,s-.026,.1395,.5);for(let p=0;p<3;p++)l(i*1,.0012,.0036,lo,0,s-.03+p*.0036,.1398);l(i*1.35,.01,.004,_r,0,.029,.137,1),l(i*1.3,.01,.004,_r,0,.03,-.139,1),l(.03,.011,.002,"#e8dfb8",0,.036,-.1412),l(.028,.009,.002,"#e8dfb8",0,.033,.1412);for(let p of[1,-1])t.push(kt(ze(p*.004,s+.0045,.071),ze(p*.004+.026*(p>0?1:.7),s+.01,.063),8e-4,_r,4,1));if(r==="taxi"){l(.04,.013,.016,"#fff3cf",0,o+.0105,-.018,0,.9),l(.044,.004,.02,_r,0,o+.004,-.018,1);for(let p of[1,-1]){for(let x=0;x<20;x++)l(.001,.0048,.0048,x%2?"#0b0c0e":"#f7f4e8",p*i*1.017,s*.6+(x%2?.0024:-.0024),-.062+(x>>1)*.0096+(x%2,0),.5);c(new ve(.0012,.013,.034),"#0b0c0e",De(p*i*1.0165,s*.8,-.04),.5)}}return Pt(t)}function Yl(r){let t=[xa(.14,.31)],n=r==="suv",i=n?.064:.053,s=n?.108:.088,o=(a,c,l)=>t.push(Et(Yn(a.map(([h,f,u,d=1])=>({z:h,p:[[-c*d,f],[-c*d,u],[c*d,u],[c*d,f]]}))),l));o([[-.139,.026,i-.01,.95],[-.12,.02,i],[.06,.02,i],[.125,.022,i-.013],[.139,.03,i-.024,.85]],.057,hi),o(n?[[-.126,i,i+.004,.9],[-.108,i,s],[.022,i,s],[.062,i,i+.002,.95]]:[[-.108,i,i+.002,.9],[-.058,i,s],[.018,i,s],[.07,i,i+.002,.95]],.046,Ki),t.push(Et(new ve(.078,.004,n?.12:.074),hi,De(0,s+.001,n?-.044:-.02)));for(let a of[1,-1]){for(let c of[.088,-.086])t.push(Et(new Le(.022,.022,.012,7).rotateZ(Math.PI/2),"#0c0d0f",De(a*.054,.022,c),1));t.push(Et(new ve(.022,.009,.004),"#fff2cf",De(a*.04,i-.019,.139),0,2.4),Et(new ve(.022,.009,.004),"#ff2a18",De(a*.043,i-.013,-.1405),0,1.5))}return r==="taxi"&&t.push(Et(new ve(.04,.013,.016),"#fff3cf",De(0,s+.01,-.018),0,.9)),Pt(t)}function ya(r){let t=(n,i,s,o,a,c,l=0)=>Et(new ve(n,i,s),o,De(0,a,c),0,l);return Pt(r==="onibus"?[t(.15,.155,.73,hi,.1,0),t(.153,.055,.66,Ki,.118,0)]:[t(.112,.038,.276,hi,.038,0),t(.094,.03,.15,Ki,.068,-.02),t(.08,.006,.085,hi,.086,-.022),t(.09,.008,.004,"#ff2a18",.045,-.139,1.2),t(.09,.008,.004,"#fff2cf",.036,.139,1.6)])}function e0(){let r=(t,n,i,s,o)=>Et(new ve(t,n,i),s,De(0,o,0));return Pt([r(.018,.05,.012,ga,.025),r(.034,.042,.018,Mr,.07),r(.014,.018,.015,Vr,.1015)])}function Ru(r){let t=[xa(.18,.78)],n=(s,o,a,c,l,h,f,u=0,d=0)=>t.push(Et(new ve(s,o,a),c,De(l,h,f),u,d)),i=.075;if(r){t.push(tt(Yn([[-.365,.9,.03,.168],[-.355,1,.024,.178],[0,1,.022,.18],[.345,1,.024,.18],[.362,.95,.028,.172]].map(([s,o,a,c])=>({z:s,p:Qd(i*o,a,c,.004,.1)}))),hi));for(let s of[1,-1]){n(.002,.062,.655,Ki,s*(i+.0012),.118,-.01);for(let o=0;o<9;o++)n(.0035,.064,.006,"#d9dee0",s*(i+.001),.118,-.33+o*.08);n(.0025,.02,.7,"#1f5fa8",s*(i+.0012),.066,0),n(.0028,.004,.7,"#f3f5f5",s*(i+.0014),.078,0),n(.003,.004,.7,"#0b0c0e",s*(i+8e-4),.148,0,1);for(let o of[.215,-.2])t.push(tt(new ln(.018,.0085,7,18).rotateY(Math.PI/2),"#0d0e10",De(s*(i-.006),.0265,o),1),tt(new Le(.016,.016,.01,12).rotateZ(Math.PI/2),"#a9b0b3",De(s*(i-.004),.0265,o)),tt(new ln(.031,.004,6,16,Math.PI).rotateY(Math.PI/2),"#08090a",De(s*(i-0),.026,o),1));t.push(kt(ze(s*i,.15,.358),ze(s*(i+.02),.128,.375),.0018,_r,5,1)),n(.01,.022,.004,_r,s*(i+.02),.12,.375,1)}for(let s of[.29,-.05])n(.003,.115,.056,"#0a1015",-(i+.002),.09,s),n(.0035,.115,.002,lo,-(i+.0025),.09,s);n(.126,.075,.004,Ki,0,.112,.3625),n(.11,.016,.005,"#170d04",0,.163,.361);for(let s=0;s<9;s++)n(.007,.009,.002,"#ffab33",-.042+s*.0105,.163,.3645,0,2);n(.09,.028,.24,"#dfe4e5",0,.19,-.08),n(.07,.018,.12,"#cdd4d6",0,.189,.18),n(.118,.05,.004,Ki,0,.125,-.3655),n(.1,.03,.004,"#8d969a",0,.055,-.366,1)}else{n(.15,.155,.73,hi,0,.1,0);for(let s of[1,-1]){n(.002,.062,.65,Ki,s*.0757,.118,0),n(.002,.018,.7,"#1f5fa8",s*.0757,.066,0);for(let o of[.215,-.2])t.push(Et(new Le(.026,.026,.016,7).rotateZ(Math.PI/2),"#0c0d0f",De(s*.069,.026,o),1))}n(.126,.075,.004,Ki,0,.112,.3665),n(.09,.014,.005,"#ffab33",0,.162,.3665,0,1.6)}for(let s of[1,-1])n(.022,.01,.005,"#fff2cf",s*.055,.05,.366,0,2.4),n(.016,.02,.005,"#ff2a18",s*.06,.06,-.368,0,1.5);return Pt(t)}var Vr="#c68f6c",ga="#ffff00",Mr="#ffffff";function Iu(r,t=!0){let n=[],i=t?8:4,s=(a,c,l)=>new Le(a,c,l,i),o=(a,c,l,h=0)=>n.push(tt(new lt(a,t?10:5,t?8:4),l,c,h));n.push(xa(.034,.034));for(let a of[1,-1])n.push(tt(s(.0075,.0058,.028),ga,De(a*.0078,.04,0),a),tt(s(.0058,.0046,.026),ga,De(a*.0078,.0165,0),a),Et(new ve(.0085,.006,.019),"#1a1512",De(a*.0078,.0035,.004),a)),n.push(tt(s(.0052,.0044,.022),Mr,De(a*.0178,.0725,0,0,0,a*.13),-a*2),tt(s(.0044,.0036,.022),Mr,De(a*.0197,.0525,.001,-.12,0,a*.05),-a*2)),o(.0043,De(a*.0203,.0405,.003),Vr,-a*2),t&&o(.0062,De(a*.016,.0835,0),Mr);return n.push(tt(s(.0142,.012,.036),Mr,De(0,.066,0,0,0,0,[1,1,.66]))),o(.0142,De(0,.0835,0,0,0,0,[1,.42,.66]),Mr),n.push(tt(s(.004,.0046,.01),Vr,De(0,.092,0))),o(.0086,De(0,.1025,.0012,0,0,0,[.88,1.15,1]),Vr),n.push(tt(new lt(.0093,t?10:5,t?7:4,0,6.3,0,1.8),r?"#2a1a12":"#4a3524",De(0,.1043,-.0012,-.3,0,0,[.95,1.06,1.04]))),r?(n.push(Et(new ve(.006,.016,.02),"#7a3b26",De(.0235,.047,.002)),tt(s(.0142,.0195,.026),Mr,De(0,.04,0,0,0,0,[1,1,.74]))),t&&(o(.0072,De(0,.1005,-.0085,0,0,0,[1,1.5,.7]),"#2a1a12"),n.push(kt(ze(.0235,.055,.002),ze(.012,.086,0),9e-4,"#7a3b26",4)))):t&&n.push(Et(new ve(.018,.024,.009),"#2c3b34",De(0,.069,-.013))),Pt(n)}function Pu(r=!0){let t=[xa(.03,.12)],n="#b3262b",i=.0195,s=r?22:10;for(let c of[.0335,-.0335])if(t.push(tt(new ln(i,.0017,5,s).rotateY(Math.PI/2),"#101214",De(0,i+.001,c))),r)for(let l=0;l<6;l++)t.push(Et(new ve(6e-4,i*2,6e-4),"#c9cfd1",De(0,i+.001,c,l*Math.PI/6)));let o=(c,l)=>ze(0,c,l),a=(c,l,h=.0014)=>t.push(kt(c,l,h,"#ffffff",5));a(o(.0205,-.0335),o(.0215,-.004)),a(o(.0205,-.0335),o(.046,-.013)),a(o(.0215,-.004),o(.05,-.0145)),a(o(.0215,-.004),o(.047,.0215)),a(o(.046,-.013),o(.049,.0205)),a(o(.0205,.0335),o(.055,.0195)),t.push(Et(new ve(.008,.003,.016),"#15181a",De(0,.0515,-.0155)),kt(ze(-.0135,.0575,.0185),ze(.0135,.0575,.0185),.0013,"#15181a",5));for(let c of[1,-1])t.push(kt(ze(c*.006,.056,-.012),ze(c*.0065,.04,.007),.0066,ga,6,c,.0054),kt(ze(c*.0065,.04,.007),ze(c*.0065,.019,-.001),.005,ga,6,c,.004),Et(new ve(.007,.004,.015),"#f1f1ee",De(c*.0065,.0165,.002),c),kt(ze(c*.0135,.084,0),ze(c*.013,.0595,.0165),.0048,Mr,6,0,.0036),tt(new lt(.004,6,5),Vr,De(c*.013,.0585,.0178)));return t.push(kt(ze(0,.055,-.013),ze(0,.086,-.001),.0118,Mr,8,0,.0135),tt(new lt(.0084,9,7),Vr,De(0,.1005,.005,0,0,0,[.88,1.12,1])),tt(new lt(.0098,9,6,0,6.3,0,1.6),n,De(0,.103,.003,-.12,0,0,[.92,.95,1.18]))),Pt(t)}var Ji=r=>{let t=[],{ca:n="#7b2f2b",cc:i="#2a3442",cab:s="#2f2018",pe:o=Vr,sent:a=0,saia:c=0,incl:l=0,joelho:h=0,bE:f=ze(.03,.05,.02),bD:u=ze(-.03,.05,.02),cabI:d=0}=r,p=a?.022:h?.03:.05,x=8,y=(S,M,E,R,I)=>t.push(kt(S,M,E,R,x,0,I)),g=ze(0,p,0),m=ze(Math.sin(l)*.034,p+.034,0);for(let S of[1,-1]){let M=ze(S*.0075,p,0);if(a){let E=ze(S*.0085,p+.002,.026);y(M,E,.007,i,.0058),y(E,ze(S*.0085,.004,.03),.0055,i,.0044),t.push(Et(new ve(.008,.005,.017),"#1a1512",De(S*.0085,.003,.034)))}else if(h){let E=S>0?ze(.009,.028,.022):ze(-.0085,.004,-.002);y(M,E,.007,i,.0056),y(E,S>0?ze(.009,.003,.022):ze(-.0085,.005,-.026),.0054,i,.0044)}else y(M,ze(S*.0078,.026,.001),.0072,i,.0058),y(ze(S*.0078,.026,.001),ze(S*.0078,.005,0),.0056,i,.0045),t.push(Et(new ve(.0085,.006,.018),"#1a1512",De(S*.0078,.003,.004)))}y(g,m,.0122,n,.0142),t.push(tt(new lt(.0142,9,7),n,De(m.x,m.y,m.z,0,0,0,[1,.42,.68]))),c&&t.push(tt(new Le(.0125,.021,.032,x),n,De(0,p-.01,0)));for(let[S,M]of[[1,f],[-1,u]]){let E=m.clone().add(ze(S*.0155,-.002,0)),R=E.clone().lerp(M,.5).add(ze(S*.004,-.004,-.003));y(E,R,.0052,n,.0046),y(R,M,.0044,n,.0036),t.push(tt(new lt(.0042,6,5),o,De(M.x,M.y,M.z)))}let v=m.clone().add(ze(Math.sin(d+l)*.017,.0195,.001));return y(m,v,.0044,o),t.push(tt(new lt(.0088,10,8),o,De(v.x,v.y,v.z,0,0,0,[.88,1.14,1])),tt(new lt(.0095,10,7,0,6.3,0,1.85),s,De(v.x,v.y+.0018,v.z-.0014,-.3,0,-d,[.96,1.05,1.05]))),c&&t.push(tt(new lt(.0085,8,6),s,De(v.x,v.y-.007,v.z-.0055,0,0,0,[1,1.6,.6]))),Pt(t)},Du={banco(){return[Ji({sent:1,ca:"#2f4a6b",bE:ze(.03,.052,-.004),bD:ze(-.012,.03,.02),cabI:.18}).applyMatrix4(De(-.017,.022,0)),Ji({sent:1,saia:1,ca:"#c9403a",cc:"#c68f6c",cab:"#5a3216",incl:-.16,cabI:-.35,bE:ze(.012,.03,.02),bD:ze(-.018,.04,.016)}).applyMatrix4(De(.017,.022,0))]},abraco(){return[Ji({ca:"#51603e",bE:ze(.012,.066,.03),bD:ze(-.012,.06,.03)}).applyMatrix4(De(0,0,-.013)),Ji({saia:1,ca:"#e0b04a",cc:"#c68f6c",cab:"#2a1a12",bE:ze(.013,.084,.028),bD:ze(-.013,.084,.028)}).applyMatrix4(De(0,0,.013,0,Math.PI,0,.94))]},pedido(){let r=(t,n,i)=>{let s=new jt;return s.moveTo(0,-.022),s.bezierCurveTo(-.034,.004,-.02,.026,0,.01),s.bezierCurveTo(.02,.026,.034,.004,0,-.022),[tt(new gn(s,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:3,curveSegments:10}),i,De(t,n,-.004)),kt(ze(t,n-.022,0),ze(.008,.058,.034),5e-4,"#eee",3)]};return[Ji({joelho:1,ca:"#23282d",cc:"#23282d",bE:ze(.006,.058,.032),bD:ze(-.006,.054,.03)}).applyMatrix4(De(0,0,-.03)),Ji({saia:1,ca:"#f2f0ea",cc:"#c68f6c",cab:"#7a4a20",bE:ze(.008,.088,.018),bD:ze(-.008,.088,.018)}).applyMatrix4(De(0,0,.03,0,Math.PI,0,.95)),...r(.03,.15,"#e0202c"),...r(-.012,.172,"#e85a70")]},piquenique(){let r=[];for(let t=0;t<7;t++)for(let n=0;n<6;n++)r.push(Et(new ve(.022,.002,.022),(t+n)%2?"#f4efe4":"#c22f2f",De((t-3)*.022,.003,(n-2.5)*.022)));return r.push(Et(new ve(.026,.016,.018),"#9c6b36",De(.045,.012,.02)),kt(ze(.034,.02,.02),ze(.056,.02,.02),.001,"#7a5128",4),tt(new lt(.005,8,6),"#d22b2b",De(.01,.009,.01)),tt(new lt(.005,8,6),"#7fae3a",De(-.002,.009,.018)),tt(new Le(.003,.004,.018,7),"#2f5a3a",De(.022,.012,-.012))),r.push(Ji({sent:1,ca:"#d9d4c8",cc:"#33506e",bE:ze(.018,.032,.024),bD:ze(-.018,.032,.024)}).applyMatrix4(De(-.045,-.014,-.01,0,.9,0)),Ji({sent:1,saia:1,ca:"#7a4f9a",cc:"#c68f6c",cab:"#c79a4b",bE:ze(.014,.034,.024),bD:ze(-.02,.028,.01)}).applyMatrix4(De(.02,-.014,-.045,0,-.3,0))),r},barco(){let r=[tt(Yn([[-.12,.55,.018],[-.1,.85,.008],[-.03,1,.004],[.05,.95,.004],[.1,.55,.01],[.13,.08,.024]].map(([t,n,i])=>({z:t,p:[[-.04*n,.04],[-.034*n,i+.008],[0,i],[.034*n,i+.008],[.04*n,.04]]}))),"#8c5a30")];for(let t of[-.05,.035])r.push(Et(new ve(.066,.004,.018),"#b98a55",De(0,.03,t)));r.push(Ji({sent:1,ca:"#e8e4da",cc:"#2d4560",bE:ze(.03,.046,.03),bD:ze(-.03,.046,.03)}).applyMatrix4(De(0,.008,-.052)),Ji({sent:1,saia:1,ca:"#d1495b",cc:"#c68f6c",cab:"#3a2416",bE:ze(.012,.03,.018),bD:ze(-.012,.03,.018)}).applyMatrix4(De(0,.008,.042,0,Math.PI,0)));for(let t of[1,-1])r.push(kt(ze(t*.03,.054,-.022),ze(t*.11,.012,-.03),.0016,"#c99c62",5),Et(new ve(.022,.002,.01),"#c99c62",De(t*.112,.011,-.03)));return r}},ho=r=>{let t=new Pe(Pt(r.map(n=>{n=n.index?n.toNonIndexed():n;for(let i of Object.keys(n.attributes))["position","normal","color"].includes(i)||n.deleteAttribute(i);return n})),new pt({vertexColors:!0,roughness:.75}));return t.castShadow=t.receiveShadow=!0,t};function t0(){let r=new gt,t=[];for(let d=0;d<=40;d++){let p=d/40*Math.PI,x=Math.sin(p)*(1+.16*Math.cos(p))+0,y=-Math.cos(p)*.92+.16*Math.exp(-Math.pow(x/.34,2))*(p<1.57?1:-2.1);t.push(new ye(Math.max(0,x),y))}let n=new bn(t,48),i=n.attributes.position;for(let d=0;d<i.count;d++){let p=i.getX(d),x=i.getY(d),y=i.getZ(d),g=Math.atan2(y,p),m=1+.03*Math.cos(g*5)*(1-(x+1)/2*.7);i.setXYZ(d,p*m,x-.05*Math.cos(g*5)*Xl(-x),y*m)}n.computeVertexNormals();let s=new Ko({color:"#c4101c",roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3});s.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Gt).replace("#include <color_fragment>",`#include <color_fragment>
{float a=atan(oP.z,oP.x),r=length(oP.xz);float f=n2(vec2(a*9.,oP.y*1.4))*.6+n2(vec2(a*26.,oP.y*2.))*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.42,.06),smoothstep(.55,.85,f)*.34);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.50,.08),(1.-smoothstep(.10,.42,r))*step(.3,oP.y)*.8);}`)};let o=new Pe(n,s);o.scale.setScalar(.4),o.position.y=.6,o.castShadow=!0,r.add(o);let a=[],c=new Wn([ze(0,.86,0),ze(.012,.96,0),ze(.05,1.06,.01)]);a.push(tt(new On(c,8,.017,7),"#4a3018"));let l=new jt;l.moveTo(0,0),l.quadraticCurveTo(.1,.1,.26,.02),l.quadraticCurveTo(.13,-.09,0,0);let h=new gn(l,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});a.push(tt(h,"#4d8b2c",De(.022,.98,0,-.35,-.2,.42)));for(let[d,p,x,y]of[[.5,.05,0,"#b9b2a4"],[.42,.05,.05,"#cdc6b8"],[.33,.14,.1,"#5b5f61"],[.36,.025,.235,"#cdc6b8"]])a.push(tt(new Le(d,d,p,40),y,De(0,x+p/2,0)));r.add(ho(a));let f=Dt(1024,150,(d,p,x)=>{d.fillStyle="#4a4e50",d.fillRect(0,0,p,x),d.fillStyle="#f0c669",d.font='700 92px "Exo 2",Georgia,serif',d.textAlign="center",d.textBaseline="middle",d.fillText("THE BIG APPLE",p/2,x/2-8,p*.8),d.font='600 26px "Exo 2",Georgia,serif',d.fillText("NEW YORK CITY",p/2,x-22)}),u=new Pe(new Le(.332,.332,.135,40,1,!0,-1.15,2.3),new pt({map:f,roughness:.45,metalness:.3}));return u.position.y=.17,r.add(u),r}function n0(r,t){let n=new gt,i=new gt;n.add(i);let s=[],o="#E2AE53",a="#205B5B",c="#f5f4ef",l=(A,b,_,C=0)=>({z:A,p:Array.from({length:12},(B,z)=>{let G=z/12*6.2832;return[Math.cos(G)*b,C+Math.sin(G)*_]})});s.push(tt(Yn([l(.62,.05,.055),l(.58,.095,.1),l(.4,.115,.125),l(.24,.12,.13,.01),l(.05,.12,.15,.03),l(-.18,.105,.13,.025),l(-.55,.055,.075,.03),l(-.92,.018,.035,.045)]),c)),s.push(tt(Yn([l(.18,.1,.02,.15),l(.1,.105,.09,.155),l(-.05,.105,.1,.155),l(-.2,.095,.05,.145),l(-.27,.07,.01,.12)]),"#16262e"));let h=(A,b,_,C,B)=>{let z=new ti(.5,1,4,14).rotateZ(Math.PI/2);z.scale(A/2,_,b),s.push(tt(z,B,C))};h(2.35,.34,.04,De(0,.262,.02),o),h(.86,.2,.022,De(0,.065,-.86),o);{let A=new jt;A.moveTo(0,0),A.lineTo(.26,0),A.lineTo(.02,.3),A.lineTo(-.1,.3),A.quadraticCurveTo(-.1,.1,-.06,0),s.push(tt(new gn(A,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),a,De(.01,.07,-.9,0,-Math.PI/2)))}for(let A of[1,-1])s.push(kt(ze(A*.1,-.05,.08),ze(A*.68,.245,.04),.01,c,6),kt(ze(A*.08,-.09,.1),ze(A*.26,-.27,.12),.013,c,6),tt(new ln(.045,.022,7,16).rotateY(Math.PI/2),"#15181a",De(A*.275,-.28,.12)),Et(new ve(.004,.035,.8),a,De(A*.114,0,.02,0,A*-.04))),s.push(Et(new ve(.42,.006,.05),a,De(A*.85,.283,.02)));s.push(kt(ze(0,-.07,.5),ze(0,-.26,.52),.012,c,6),tt(new ln(.036,.018,7,14).rotateY(Math.PI/2),"#15181a",De(0,-.27,.52)),tt(new rn(.045,.11,14).rotateX(Math.PI/2),a,De(0,0,.675)));let f=ho(s);f.material.roughness=.35,i.add(f);let u=new gt;u.position.z=.655;for(let A of[0,Math.PI]){let b=new Pe(new ve(.045,.36,.012),Kd("#23282a"));b.position.set(-Math.sin(A)*.18,Math.cos(A)*.18,0),b.rotation.z=A,b.rotateY(.5),u.add(b)}let d=new Pe(new Wi(.37,32),new Hn({color:"#dfe6e8",transparent:!0,opacity:.2,side:St,depthWrite:!1}));d.position.z=.67,i.add(u,d);let p=2,x=8.8,y=1.22,g=Dt(4096,568,(A,b,_)=>{A.fillStyle="#fdfcf7",A.fillRect(0,0,b,_),A.fillStyle=a,A.fillRect(0,0,b,26),A.fillRect(0,_-26,b,26),A.fillStyle=o,A.fillRect(0,26,b,9),A.fillRect(0,_-35,b,9),A.textBaseline="middle",A.textAlign="center",A.fillStyle=a,A.font='800 262px "Exo 2","Trebuchet MS",sans-serif',A.fillText(r,b/2,_*.345,b*.95),A.fillStyle="#b3701a",A.font='700 196px "Exo 2","Trebuchet MS",sans-serif',A.fillText(t,b/2,_*.725,b*.9)});g.anisotropy=16;let m=new Rt(x,y,72,6),v=new Pe(m,new pt({map:g,side:St,roughness:.8,emissive:"#fff",emissiveMap:g,emissiveIntensity:.16}));v.rotation.y=Math.PI/2,v.position.z=-(.95+p+x/2),n.add(v);let S=new Hn({color:"#39444a"}),M=(A,b)=>{let _=b.clone().sub(A),C=new Pe(new Le(.006,.006,_.length(),4),S);C.position.copy(A).add(b).multiplyScalar(.5),C.quaternion.setFromUnitVectors(ze(0,1,0),_.normalize()),n.add(C)};M(ze(0,.03,-.92),ze(0,0,-.95-p+.5)),M(ze(0,0,-.95-p+.5),ze(0,y/2,-.95-p)),M(ze(0,0,-.95-p+.5),ze(0,-y/2,-.95-p));let E=new Pe(new Le(.018,.018,y+.12,8),Kd("#8a9498"));E.position.z=-.95-p,n.add(E);let R=m.attributes.position,I=R.array.slice();return n.userData={av:i,passo(A){u.rotation.z=A*41,i.rotation.z=Math.sin(A*1.3)*.05,i.position.y=Math.sin(A*1.9)*.03;for(let b=0;b<R.count;b++){let _=(I[b*3]+x/2)/x,C=.25+.75*(1-_);R.setZ(b,Math.sin(_*13+A*4.6)*.085*(1.2-_)+Math.sin(_*27+A*7+I[b*3+1])*.022),R.setY(b,I[b*3+1]+Math.sin(_*8+A*3.1)*.05*(1.1-_)-.1*(1-_)*(1-_))}R.needsUpdate=!0,m.computeVertexNormals()}},n}function Sr(r="#f6f7f5",t="#205B5B",n=1){let i=new gt,s=new gt,o=[],a=[[-.5,.9,.02],[-.46,1,-.03],[-.2,1,-.07],[.1,.94,-.07],[.32,.68,-.03],[.46,.36,.04],[.56,.03,.13]],c=(x,y,g)=>[[-.19*x,g],[-.175*x,(y+g)/2+.02],[-.1*x,y+.03],[0,y],[.1*x,y+.03],[.175*x,(y+g)/2+.02],[.19*x,g]];o.push(tt(Yn(a.map(([x,y,g])=>({z:x,p:c(y,g,.115+.05*Xl((x+.1)/.6))}))),r)),o.push(tt(Yn(a.map(([x,y])=>{let g=.115+.05*Xl((x+.1)/.6),m=.194*y;return{z:x*1.004,p:[[-m,g-.03],[-m*1.02,g],[-m*.94,g+.006],[m*.94,g+.006],[m*1.02,g],[m,g-.03]]}})),t)),o.push(Et(new ve(.27,.03,.36),"#d9c7a5",De(0,.105,-.24))),o.push(tt(Yn([[.02,.86,.13],[.12,.8,.155],[.3,.5,.172],[.44,.2,.17]].map(([x,y,g])=>({z:x,p:[[-.17*y,.12],[-.15*y,g],[0,g+.018],[.15*y,g],[.17*y,.12]]}))),r));let l=[];for(let x of[1,-1])o.push(kt(ze(x*.135,.14,.05),ze(x*.105,.215,-.02),.004,"#cfd6d8",5));o.push(tt(Yn([[-.03,.98,.215],[.055,1.18,.145]].map(([x,y,g])=>({z:x,p:[[-.105*y,g],[-.05*y,g+.004],[0,g+.006],[.05*y,g+.004],[.105*y,g],[.105*y,g-.006],[-.105*y,g-.006]]}))),"#16303a"));for(let x of[-.07,.07])o.push(Et(new ve(.085,.05,.08),"#f3efe6",De(x,.14,-.12)),Et(new ve(.085,.075,.02),"#b8322a",De(x,.18,-.165)));o.push(Et(new ve(.24,.05,.09),"#f3efe6",De(0,.14,-.36)),Et(new ve(.24,.07,.02),"#b8322a",De(0,.17,-.41)),tt(new ti(.045,.05,4,10),"#23282b",De(0,.17,-.54)),Et(new ve(.035,.18,.05),"#23282b",De(0,.05,-.55))),o.push(kt(ze(.14,.12,-.46),ze(.14,.34,-.48),.004,"#d9dee0",5));for(let x=0;x<5;x++)o.push(Et(new ve(.003,.012,.1),x%2?"#fff":"#B22234",De(.14,.285+x*.012,-.535)));o.push(Et(new ve(.0035,.032,.045),"#2f3266",De(.14,.319,-.508)));for(let[x,y,g,m]of[[.07,-.12,"#e0b04a","#2a1a12"],[-.07,-.12,"#1f5e5e","#6b4423"],[.05,-.34,"#c9403a","#1f1510"]])o.push(tt(new ti(.03,.05,4,8),g,De(x,.205,y)),tt(new lt(.021,9,7),Vr,De(x,.275,y)),tt(new lt(.0225,9,6,0,6.3,0,1.7),m,De(x,.279,y-.004,-.3)));let h=ho(o);h.material.roughness=.28,s.add(h),i.add(s);let f={t:{value:0},f:{value:1}},u=new Pe(new Rt(1,1,1,24).rotateX(-Math.PI/2),new Kt({transparent:!0,depthWrite:!1,uniforms:f,vertexShader:"varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);vec3 p=vec3(position.x*(.42+k*k*2.4+k*1.5),.0,-.36-k*6.2);v.y=1.-k;v.y=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,p.y,-.36-(position.z+.5)*6.2,1.);v.y=position.z+.5;}",fragmentShader:Gt+`varying vec2 v;uniform float t,f;void main(){float k=v.y,x=abs(v.x);float n=fbm(vec2(v.x*5.,k*13.+t*3.4)),m=n2(vec2(v.x*21.,k*52.+t*13.));float c=(1.-smoothstep(.10+.16*k,.32+.22*k,x))*(1.-k*.55)*smoothstep(.28,.62,n+.22*(1.-k));float b=smoothstep(.70,.86,x)*(1.-smoothstep(.93,1.,x))*smoothstep(.25,.6,n+.12);float a=(c*.95+b*.85*(1.-k))*(1.-smoothstep(.55,1.,k))*(.72+.4*m);gl_FragColor=vec4(vec3(.93,.96,.97),clamp(a*f,0.,.95));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));{let x=u.geometry,y=x.attributes.position;u.material.vertexShader="varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*(.36+k*2.3),0.,-.30-k*6.4,1.);}"}u.position.y=.02,i.add(u);let d=$i(),p=[];for(let x=0;x<14;x++){let y=new an(new cn({map:d,color:"#f4fafb",transparent:!0,depthWrite:!1}));i.add(y),p.push(y)}return i.scale.setScalar(n),i.userData.passo=x=>{f.t.value=x,s.rotation.x=-.09+Math.sin(x*7.3)*.022,s.position.y=.03+Math.sin(x*7.3+.8)*.016,p.forEach((y,g)=>{let m=(x*2.1+g*.37)%1,v=g%2?1:-1;y.position.set(v*(.13+m*.34),.03+.24*m*(1-m)*2.4,.14-m*.75-g%3*.1),y.scale.setScalar(.07+m*.24),y.material.opacity=.62*(1-m)})},i}var{V:kn,sm:Zn,mix:ui,clamp:Px,mat:Zl,sorte:xg,mt:Hr,pinta:ji}=qt,va=4.4;function Lu(r){let t=Dt(1140,600,r||(h=>{for(let f=0;f<13;f++)h.fillStyle=f%2?"#fff":"#B22234",h.fillRect(0,f*600/13,1140,47);h.fillStyle="#2f3266",h.fillRect(0,0,456,323),h.fillStyle="#fff";for(let f=0;f<9;f++)for(let u=0;u<(f%2?5:6);u++){let d=38+(f%2?38:0)+u*76,p=32.3+f*32.3;h.beginPath();for(let x=0;x<10;x++){let y=-1.5708+x*.6283,g=x%2?6.5:16;h.lineTo(d+Math.cos(y)*g,p+Math.sin(y)*g)}h.fill()}})),n=new Rt(5.4,2.84,36,10);n.translate(2.7,0,0);let i=new Pe(n,new pt({map:t,side:St,roughness:.85}));i.castShadow=!0;let s=new gt,o=new Pe(new Le(.05,.08,10,10),Zl("#e8ecec",{metalness:.5,roughness:.3})),a=new Pe(new lt(.13,12,10),Zl("#E2AE53",{metalness:.7,roughness:.25}));o.position.y=5,a.position.y=10.05,i.position.set(.06,8.4,0),s.add(o,a,i);let c=n.attributes.position,l=c.array.slice();return s.userData.vento=h=>{for(let f=0;f<c.count;f++){let u=l[f*3],d=u/5.4;c.setZ(f,Math.sin(u*1.9-h*5.2)*.34*d+Math.sin(u*3.7-h*7+l[f*3+1])*.09*d),c.setY(f,l[f*3+1]-d*d*.25+Math.sin(u*1.4-h*4)*.06*d)}c.needsUpdate=!0,n.computeVertexNormals()},s}function i0(r){let t=new nn,n=kn(-.72,.3,-.42).normalize(),i="#edc7a8";t.fog=new Li(i,95,430);let s=["#2c62a8","#a8b6cc",i,n,"#ffcf8c"],o=oi(...s);t.add(o);let a=ps("#123f55","#a9b7c6",n,"#ffd9a0",i,300);a.position.y=-.9,t.add(a);{let j=new nn;j.add(oi("#2c62a8","#a8b6cc","#8a7466",n,"#ffd08a")),t.environment=new Mi(r).fromScene(j,0,.1,2e3).texture,t.environmentIntensity=.75}t.add(new ii("#bcd3ee","#6b5a4a",.75));let c=gs(n,"#ffc98a",3.6,n);t.add(c,c.target);let l=xg(29);t.add(qn([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],.8,"#74844a","#8d8371",0)),t.add(qn([[56,-96],[66,-112],[92,-104],[118,-60],[126,30],[128,140],[112,190],[80,176],[64,110],[57,40],[52,-40]],1.3,"#6f7466","#8b8175",.3)),t.add(qn([[25,-46],[33,-52],[42,-48],[45,-39],[38,-31],[28,-34]],.9,"#5f8147","#a39681",.05));let h=[];Gl(t,l,h),t.add(Jd([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],-.62,l));{let j=ms(66,.5),te=j.geometry.attributes;for(let le=0;le<66;le++){let xe=le/6|0,F=le%6;te.position.setXYZ(le,(F-2.5)*.55,.15,-28-xe*3.4),te.color.setXYZ(le,1,.95,.8)}t.add(j);let q=[];for(let le=0;le<11;le++)q.push({x:0,y:-.06,z:-28-le*3.4,w:3.1,d:.22,h:.1,c:"#8b8f8c"},{x:-1.1,y:-1.2,z:-28-le*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"},{x:1.1,y:-1.2,z:-28-le*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"});t.add(ci(q,Zl("#fff")))}let f=zl();f.position.set(35,.05,-41),f.rotation.y=-2.2,f.scale.setScalar(.95),t.add(f);let u=[],d=[],p=["#b9a48a","#cbb79a","#8f7563","#a4aaa9","#d8cdb8","#7f8f95","#a36f56","#94a7ae"],x=j=>Math.exp(-((j+42)**2)/900)*17+Math.exp(-((j-62)**2)/2300)*19,y=[[78,58],[74,26],[73,-44]],g=(j,te)=>j>58+Math.max(0,(te-60)*.09)+Math.max(0,-(te+70)*.25)&&j<118&&te>-98&&te<172;for(let j=-98;j<172;j+=5.1)for(let te=58;te<118;te+=5.6){if(!g(te,j)||y.some(xe=>Math.hypot(xe[0]-te,xe[1]-j)<5.2)||j>92&&j<128&&te>74&&te<90)continue;let q=(te-58)/60,le=(2.6+l()*3+x(j)*(.28+l()*.85))*(1-.35*q)*(te<63?.62:1);Bi(u,d,l,te+l()*.7,j+l()*.6,3.3+l()*1.1,3+l()*1.1,le,p[l()*8|0])}let m={value:.2},v=ai(m,{sol:n,loja:0});{let j=(te,q,le,xe)=>{te.G.position.set(q,.3,le),te.G.scale.setScalar(xe),t.add(te.G)};j(kl(v),78,58,1),j(Vl(v),74,26,1),j(Hl(),73,-44,1)}for(let j of[Gn(u,v,30),Gn(d,Zl("#fff",{roughness:.8}),30,!1)])j.traverse(te=>te.castShadow=!1),t.add(j);{let j=u.filter((le,xe)=>le.h<7&&xe%7===0).slice(0,46),te=new mn(Wl(),new pt({vertexColors:!0}),j.length),q=new ut;j.forEach((le,xe)=>te.setMatrixAt(xe,q.makeTranslation(le.x-.7,le.y+le.h,le.z+.6))),te.frustumCulled=!1,t.add(te)}{let j="#a88e70",te=[],F=[44,20],N=new gt,K=Z=>{for(let me of[-1.7,0,1.7])te.push(ji(new ve(1.5,11,.8),j,Hr(Z,4.6,me)));te.push(ji(new ve(1.7,1.4,4.6),j,Hr(Z,10.6,0)),ji(new ve(2,.4,5),"#c3ab8a",Hr(Z,11.4,0)),ji(new ve(1.7,.7,4.6),j,Hr(Z,3.6,0)))};K(-13),K(13),te.push(ji(new ve(72,.34,3.7),"#5c6063",Hr(0,3.4,0)));let ae=(Z,me,ue,P,Y,Q)=>{let O=[];for(let H=0;H<=22;H++){let he=H/22;O.push(kn(ui(Z,ue,he),ui(me,P,he)-Y*4*he*(1-he),Q))}te.push(ji(new On(new Wn(O),22,.075,5),"#3d4446"));for(let H=1;H<22;H++){let he=O[H];he.y>3.7&&te.push(ji(new ve(.035,he.y-3.5,.035),"#4c5356",Hr(he.x,(he.y+3.5)/2,Q)))}};for(let Z of[-1.7,1.7])ae(-13,11.4,13,11.4,7,Z),ae(-36,3.6,-13,11.4,1.6,Z),ae(13,11.4,36,3.6,1.6,Z);let Te=sn(te);Te.castShadow=!0,N.add(Te),N.position.set(30,-.2,138),N.rotation.y=.12,t.add(N),t.userData.ponte=N}{let j=[];for(let te=0;te<120;te++)j.push([ui(75,89,l()),.3,ui(93,127,l()),1.1+l()*.9]);for(let te=0;te<60;te++)j.push([ui(28,41,l()),.05,ui(-47,-36,l()),.8+l()*.5]);for(let te=0;te<150;te++)j.push([56.6+l()*1.6+Math.max(0,(te/150*230-90-60)*.09),.3,-60+te/150*210,.8+l()*.5]);for(let te=0;te<50;te++)j.push([-10-l()*4,0,-10+te*2.4,.7+l()*.5]);t.add(xr({cores:["#5e7f33","#c9a227","#4c7030","#b5541c","#6f8a3a","#d08a1f","#557a34"],longeZ:-999,fatia:26})(j.filter(te=>!(te[1]===.05&&Math.hypot(te[0]-35,te[2]+41)<6.6))))}let S=Lu();S.position.set(9.4,0,17),S.scale.setScalar(.82),S.rotation.y=2.75,t.add(S);let M=150,E=ms(M,.62),R=ms(26,1.5),I=u.filter(j=>j.y+j.h>19).slice(0,26),A=[];for(let j=0;j<7;j++){let te=[ji(new ve(1.2,.5,3.4),j%2?"#d9772f":"#e9ecea"),ji(new ve(.95,.5,2.3),"#f7f5ee",Hr(0,.5,-.1)),ji(new ve(.7,.3,1),"#205B5B",Hr(0,.9,.4))],q=sn(te);q.position.set(25+l()*24,-.6,-50+j*26),t.add(q),A.push(q)}t.add(E,R);let b=[[Sr("#f6f7f5","#205B5B",1.25),23.5,-74,13,0],[Sr("#16323c","#E2AE53",1.1),30,40,-9,Math.PI]];for(let[j]of b)j.traverse(te=>te.castShadow=!1),t.add(j);let _=Xn();t.add(_);let C=[],B=kn(-.02,.5,-.8).normalize(),z=new Be("#ffd7a2"),G=new Be("#ffc98a"),V=new Be("#dccdbd"),ee=new Be(i),ce=Dt(128,128,j=>{let te=j.createRadialGradient(64,64,4,64,64,64);te.addColorStop(0,"#fffc"),te.addColorStop(.5,"#fff5"),te.addColorStop(1,"#fff0"),j.fillStyle=te,j.fillRect(0,0,128,128)});for(let j=0;j<26;j++){let te=new an(new cn({map:ce,color:"#e9e2d8",transparent:!0,depthWrite:!1}));te.visible=!1,t.add(te),C.push({s:te,l:j%2?1:-1,a:l(),b:l(),d:j/26*.42})}let ie=34,_e=j=>{let te=va-j;if(te>0)return[kn(Math.sin(te*.9)*te*te*.16,si+.03+3.1*(Math.sqrt(te*te+.5)-.7071),-ie*te),te];let q=-te;return[kn(0,si+.03,q<2.6?ie*q-5*q*q:ie*2.6-33.8+8*(q-2.6)),te]};return{S:t,aviao:_,quadro(j,te,q,le){{let O=Zn(.2,2.6,j);c.userData.dir.copy(B).lerp(n,O).normalize(),c.color.copy(z).lerp(G,O),c.intensity=ui(4,3.6,O)}b.forEach(([O,H,he,oe,be])=>{O.position.set(H+Math.sin(j*.7+he)*1.1,-.82,he+oe*j),O.rotation.y=be+Math.cos(j*.7+he)*.06,O.userData.passo(q)});let[xe,F]=_e(j);_.position.copy(xe);let N=F>0?ui(.05,.115,Zn(1.1,.12,F)):.115*(1-Zn(.28,1.15,-F)),K=.115*Zn(0,.25,-F)*0;_.rotation.set(-N,F>0?-Math.cos(F*.9)*F*.012:0,F>0?Math.sin(F*1.7)*.05*Zn(.2,1.2,F):0),F<=0&&(_.position.y+=.1*Math.sin(N)-si*(1-Math.cos(N))-.1*Math.sin(N)*0,_.position.y=si*Math.cos(N)+.03-.1*Math.sin(N)),_.userData.estado(q,{gear:1,flap:1,spoil:Zn(.05,.3,-F),farol:1}),C.forEach(O=>{let H=(-F-O.d)/1.15;if(O.s.visible=H>0&&H<1,O.s.visible){let he=ie*O.d-5*O.d*O.d;O.s.position.set(.17*O.l+(O.a-.5)*.5*H,.09+H*.55*O.b,he-.1+H*(1.4+O.a*2)),O.s.scale.setScalar(.22+H*1.25),O.s.material.opacity=.62*(1-H)*(1-O.d*1.2)}});let ae=xe.clone().add(kn(-4.4,2.5,-9.6)),Te=kn(-5.9,1.05,xe.z+3.1),Z=Zn(va-1.55,va-.25,j),me=Zn(va+1.25,va+2.5,j);te.position.copy(ae).lerp(Te,Z);let ue=xe.clone().add(kn(9,-1.6,15)).lerp(kn(xe.x+2.2,le?2.45:1.5,xe.z-.4),Z);te.position.lerp(kn(-7.5,3.2,xe.z-5),me),ue.lerp(le?kn(xe.x+3.2,2.9,xe.z+2.4):kn(13,6.4,xe.z+9),me),le&&Z>0&&(te.position.x+=.7*Z);{let O=Zn(5.7,7.7,j),H=74*O*O;te.position.y+=H,te.position.z-=10*O,ue.lerp(kn(xe.x+10*O,Math.max(.5,ue.y*(1-O)),xe.z+4+22*O),Zn(0,.5,O))}te.up.set(0,1,0),te.lookAt(ue);{let O=c.userData.dir,H=Zn(1.3,3.6,_.position.y),he=O.clone().divideScalar(O.y);he.lerp(kn(.16,1,-2.2),H),ds(_.position,_.rotation.y,he,ui(3.3,5,H))}F<0&&F>-.4&&(te.position.y+=Math.sin(F*70)*.018*(1+F/.4));{let O=Zn(.2,4.8,j);m.value=ui(.06,.24,O),h.forEach(H=>H(O))}{let O=Zn(-.7,2.7,j)*(1-Zn(6.1,7.4,j));t.fog.near=ui(10,95,O),t.fog.far=ui(74,430,O),a.material.uniforms.l.value=ui(62,300,O),t.fog.color.copy(V).lerp(ee,O),o.material.uniforms.c.value.copy(t.fog.color),a.material.uniforms.n.value.copy(t.fog.color)}S.userData.vento(q),a.material.uniforms.t.value=q,o.position.copy(te.position),c.userData.segue(xe),A.forEach((O,H)=>{O.position.z+=H%2?.012:-.01});let P=E.geometry.attributes,Y=t.userData.ponte;for(let O=0;O<M;O++){let H=O%2?1:-1,he=((O*.0731+q*.028*H)%1+1)%1;if(O<100){let oe=-70+he*230;P.position.setXYZ(O,55.6+(H>0?.5:0)+Math.max(0,(oe-60)*.09),.75,oe)}else{let oe=kn(-36+he*72,3.85,H*.8).applyMatrix4(Y.matrixWorld);P.position.setXYZ(O,oe.x,oe.y,oe.z)}H>0?P.color.setXYZ(O,1,.24,.14):P.color.setXYZ(O,1,.9,.66)}P.position.needsUpdate=P.color.needsUpdate=!0;let Q=R.geometry.attributes;I.forEach((O,H)=>{let he=(q*.7+H*.37)%1<.45?1:.05;Q.position.setXYZ(H,O.x,O.y+O.h+.5,O.z),Q.color.setXYZ(H,he,he*.16,he*.1)}),Q.position.needsUpdate=Q.color.needsUpdate=!0}}}var _a={us:[[-7471,4500,-7443,4500,-7401,4500,-7360,4500,-7318,4500,-7277,4501,-7235,4501,-7193,4501,-7152,4501,-7142,4520,-7133,4529,-7120,4526,-7106,4531,-7093,4529,-7080,4540,-7071,4550,-7059,4564,-7047,4571,-7033,4587,-7030,4606,-7025,4625,-7007,4644,-7004,4657,-7001,4671,-6987,4684,-6972,4699,-6963,4708,-6947,4724,-6936,4735,-6924,4746,-6905,4743,-6905,4727,-6894,4721,-6867,4725,-6848,4729,-6836,4734,-6824,4735,-6810,4728,-6793,4717,-6781,4708,-6780,4694,-6780,4678,-6780,4662,-6779,4634,-6779,4621,-6779,4604,-6778,4589,-6780,4577,-6770,4567,-6753,4561,-6741,4557,-6750,4547,-6744,4534,-6740,4521,-6727,4519,-6712,4517,-6708,4499,-6701,4487,-6719,4467,-6737,4470,-6756,4465,-6765,4456,-6779,4459,-6791,4445,-6801,4440,-6812,4449,-6824,4452,-6837,4445,-6852,4438,-6853,4426,-6872,4434,-6879,4445,-6876,4457,-6885,4449,-6896,4443,-6906,4417,-6914,4404,-6935,4400,-6948,4391,-6962,4388,-6976,4386,-6993,4380,-7006,4383,-7018,4377,-7027,4367,-7036,4348,-7052,4335,-7064,4314,-7078,4294,-7083,4283,-7074,4267,-7061,4265,-7075,4257,-7087,4250,-7104,4233,-7082,4227,-7062,4204,-7055,4194,-7052,4180,-7030,4173,-7013,4177,-7e3,4183,-7009,4198,-7023,4207,-7011,4208,-6998,4196,-6994,4181,-6995,4168,-7040,4163,-7066,4153,-7067,4171,-7097,4155,-7117,4149,-7120,4164,-7131,4172,-7143,4163,-7144,4145,-7177,4133,-7193,4134,-7207,4133,-7227,4129,-7248,4128,-7285,4127,-7302,4122,-7318,4118,-7358,4102,-7378,4088,-7391,4082,-7387,4106,-7392,4122,-7391,4100,-7403,4076,-7415,4067,-7426,4053,-7405,4043,-7396,4033,-7400,4017,-7405,3992,-7408,3979,-7407,3999,-7418,3973,-7426,3961,-7441,3955,-7443,3939,-7458,3932,-7464,3921,-7480,3900,-7492,3894,-7490,3915,-7505,3921,-7523,3928,-7535,3934,-7552,3949,-7547,3971,-7535,3983,-7515,3987,-7507,3998,-7517,3989,-7532,3986,-7547,3978,-7559,3964,-7557,3948,-7541,3928,-7539,3909,-7531,3897,-7518,3882,-7508,3872,-7519,3859,-7504,3850,-7505,3838,-7514,3830,-7529,3813,-7560,3763,-7570,3752,-7581,3743,-7585,3730,-7593,3715,-7600,3726,-7597,3740,-7589,3762,-7579,3776,-7566,3795,-7585,3797,-7580,3809,-7593,3817,-7588,3832,-7601,3832,-7621,3836,-7629,3849,-7620,3862,-7600,3860,-7617,3871,-7628,3877,-7617,3885,-7633,3891,-7624,3901,-7614,3908,-7624,3919,-7615,3932,-7598,3937,-7587,3951,-7601,3957,-7608,3947,-7621,3938,-7635,3939,-7640,3925,-7657,3927,-7649,3916,-7647,3903,-7652,3890,-7654,3874,-7650,3853,-7642,3842,-7657,3844,-7665,3854,-7641,3827,-7633,3814,-7646,3817,-7659,3823,-7677,3826,-7687,3839,-7700,3844,-7715,3840,-7724,3849,-7714,3865,-7702,3878,-7716,3868,-7726,3860,-7731,3840,-7711,3837,-7691,3820,-7665,3813,-7647,3801,-7635,3796,-7626,3785,-7630,3772,-7644,3767,-7679,3794,-7694,3810,-7707,3817,-7692,3803,-7671,3781,-7655,3767,-7630,3757,-7625,3743,-7640,3739,-7645,3727,-7676,3751,-7661,3732,-7650,3725,-7633,3715,-7634,3701,-7646,3703,-7660,3714,-7670,3722,-7701,3732,-7725,3733,-7700,3727,-7677,3718,-7663,3705,-7651,3696,-7640,3689,-7624,3695,-7600,3691,-7594,3677,-7589,3666,-7576,3623,-7556,3588,-7573,3610,-7581,3627,-7589,3657,-7599,3647,-7587,3627,-7582,3611,-7595,3621,-7615,3628,-7615,3615,-7627,3619,-7638,3613,-7648,3603,-7668,3607,-7673,3623,-7672,3603,-7661,3594,-7636,3595,-7621,3599,-7607,3597,-7607,3579,-7598,3590,-7585,3596,-7576,3584,-7578,3565,-7597,3551,-7610,3538,-7628,3537,-7644,3541,-7653,3551,-7674,3543,-7689,3546,-7704,3553,-7660,3533,-7661,3515,-7678,3499,-7707,3515,-7697,3502,-7674,3494,-7646,3499,-7644,3484,-7662,3477,-7673,3471,-7689,3470,-7705,3470,-7725,3461,-7738,3469,-7740,3455,-7752,3445,-7765,3436,-7775,3428,-7786,3415,-7793,3394,-7792,3407,-7801,3391,-7841,3392,-7858,3387,-7884,3372,-7914,3341,-7920,3324,-7923,3336,-7923,3318,-7942,3304,-7959,3300,-7974,3282,-7993,3281,-7994,3267,-8012,3259,-8027,3254,-8046,3252,-8064,3251,-8047,3242,-8058,3229,-8065,3240,-8080,3245,-8077,3230,-8076,3214,-8088,3207,-8092,3194,-8105,3189,-8110,3175,-8119,3167,-8126,3154,-8129,3137,-8137,3117,-8145,3109,-8150,3091,-8150,3073,-8138,3027,-8134,3014,-8125,2979,-8110,2946,-8090,2905,-8056,2856,-8057,2843,-8059,2827,-8053,2807,-8046,2790,-8061,2818,-8062,2832,-8061,2852,-8066,2838,-8073,2852,-8077,2863,-8081,2876,-8082,2864,-8075,2838,-8069,2827,-8023,2721,-8012,2708,-8005,2681,-8004,2657,-8011,2613,-8013,2583,-8022,2574,-8030,2562,-8033,2543,-8048,2523,-8074,2516,-8086,2518,-8101,2513,-8117,2523,-8097,2522,-8106,2534,-8123,2558,-8134,2573,-8157,2589,-8172,2598,-8181,2615,-8187,2643,-8190,2660,-8201,2654,-8208,2670,-8207,2689,-8218,2694,-8229,2687,-8244,2706,-8262,2740,-8272,2750,-8252,2768,-8243,2777,-8245,2790,-8258,2796,-8261,2778,-8274,2771,-8284,2785,-8275,2824,-8266,2849,-8265,2877,-8277,2905,-8329,2945,-8370,2993,-8404,3010,-8431,3006,-8436,2993,-8455,2990,-8480,2977,-8497,2975,-8519,2971,-8532,2968,-8541,2977,-8536,2988,-8550,2998,-8568,3012,-8564,3024,-8575,3017,-8618,3033,-8645,3040,-8624,3043,-8637,3048,-8653,3047,-8668,3040,-8697,3037,-8720,3034,-8699,3043,-8700,3057,-8712,3054,-8725,3040,-8748,3029,-8762,3026,-8800,3023,-8779,3029,-8786,3041,-8792,3056,-8801,3069,-8808,3057,-8812,3042,-8825,3036,-8869,3035,-8882,3041,-8905,3037,-8923,3033,-8944,3022,-8959,3017,-8996,3027,-9005,3035,-9023,3038,-9033,3028,-9041,3014,-9028,3006,-9e3,3006,-8989,3013,-8977,3014,-8982,3001,-8963,2990,-8956,3e3,-8940,3005,-8936,2992,-8946,2979,-8959,2972,-8969,2965,-8958,2949,-8925,2933,-8912,2925,-8902,2914,-8914,2905,-8933,2900,-8939,2910,-8952,2925,-8967,2932,-8979,2933,-8988,2946,-9016,2954,-9005,2943,-9007,2930,-9014,2914,-9030,2926,-9050,2930,-9068,2915,-9100,2919,-9129,2929,-9115,2932,-9124,2946,-9151,2956,-9167,2975,-9182,2975,-9202,2980,-9213,2970,-9226,2956,-9267,2960,-9279,2963,-9295,2971,-9317,2978,-9339,2978,-9370,2977,-9383,2972,-9381,2985,-9379,2998,-9394,2981,-9389,2969,-9410,2967,-9457,2948,-9476,2938,-9453,2955,-9473,2954,-9473,2966,-9483,2975,-9493,2968,-9499,2953,-9489,2937,-9502,2926,-9514,2917,-9527,2896,-9539,2890,-9565,2875,-9585,2864,-9602,2859,-9618,2850,-9601,2863,-9627,2866,-9645,2859,-9656,2868,-9653,2849,-9656,2837,-9677,2842,-9681,2822,-9693,2822,-9709,2816,-9707,2799,-9717,2788,-9738,2787,-9729,2767,-9738,2742,-9748,2732,-9768,2739,-9748,2724,-9752,2705,-9753,2691,-9749,2676,-9744,2649,-9721,2607,-9715,2596,-9728,2594,-9744,2589,-9759,2598,-9780,2604,-9808,2606,-9828,2611,-9838,2618,-9860,2624,-9877,2634,-9901,2640,-9917,2656,-9923,2676,-9930,2688,-9944,2704,-9944,2717,-9950,2729,-9949,2747,-9960,2764,-9976,2773,-9989,2787,-1e4,2805,-10011,2817,-10022,2824,-10033,2843,-10040,2861,-10055,2882,-10064,2897,-10076,2918,-10093,2931,-10102,2940,-10130,2963,-10138,2974,-10151,2977,-10175,2978,-10199,2980,-10216,2983,-10234,2987,-10248,2977,-10261,2975,-10273,2964,-10283,2944,-10288,2931,-10296,2919,-10309,2904,-10326,2900,-10342,2907,-10366,2921,-10385,2929,-10399,2932,-10411,2939,-10422,2948,-10440,2957,-10450,2968,-10462,2985,-10468,2999,-10468,3013,-10483,3045,-10492,3058,-10510,3072,-10527,3081,-10552,3098,-10581,3124,-10602,3140,-10615,3145,-10626,3154,-10635,3168,-10644,3176,-10667,3177,-10689,3177,-10711,3177,-10733,3177,-10755,3178,-10777,3178,-10799,3178,-10821,3178,-10821,3155,-10822,3133,-10857,3133,-10892,3133,-10927,3133,-10963,3133,-10998,3133,-11034,3133,-11069,3133,-11104,3133,-11152,3147,-11199,3162,-11246,3177,-11294,3192,-11341,3206,-11389,3221,-11436,3236,-11484,3251,-11472,3272,-11512,3268,-11541,3266,-11570,3264,-11598,3262,-11627,3260,-11656,3258,-11684,3255,-11713,3253,-11718,3269,-11727,3281,-11726,3294,-11732,3310,-11747,3330,-11779,3354,-11795,3362,-11808,3372,-11826,3376,-11841,3374,-11851,3402,-11883,3402,-11914,3411,-11927,3426,-11941,3434,-11961,3442,-11985,3441,-12005,3447,-12040,3446,-12056,3454,-12063,3467,-12062,3481,-12066,3495,-12063,3508,-12086,3521,-12086,3536,-12102,3548,-12114,3561,-12128,3568,-12134,3579,-12146,3593,-12167,3615,-12188,3633,-12192,3657,-12179,3673,-12188,3694,-12217,3699,-12240,3721,-12241,3737,-12250,3754,-12251,3777,-12239,3779,-12237,3766,-12223,3756,-12212,3748,-12216,3763,-12222,3773,-12233,3790,-12222,3804,-12209,3805,-12172,3803,-12157,3805,-12175,3808,-12188,3807,-12199,3812,-12215,3807,-12234,3814,-12248,3811,-12250,3795,-12252,3783,-12268,3790,-12287,3803,-12300,3799,-12298,3823,-12288,3812,-12299,3828,-12312,3845,-12329,3854,-12343,3868,-12370,3891,-12372,3911,-12382,3937,-12378,3952,-12383,3978,-12411,4010,-12433,4025,-12436,4037,-12437,4049,-12428,4071,-12420,4082,-12413,4097,-12414,4116,-12407,4138,-12412,4162,-12425,4179,-12421,4198,-12435,4212,-12441,4230,-12440,4258,-12454,4281,-12450,4294,-12435,4334,-12420,4342,-12424,4354,-12419,4365,-12413,4406,-12410,4433,-12407,4452,-12404,4465,-12406,4478,-12395,4540,-12393,4558,-12396,4584,-12395,4614,-12367,4618,-12352,4622,-12340,4616,-12322,4615,-12340,4622,-12365,4627,-12390,4627,-12407,4628,-12405,4649,-12391,4653,-12389,4666,-12407,4674,-12411,4686,-12384,4696,-12399,4698,-12411,4704,-12420,4721,-12431,4740,-12438,4766,-12446,4778,-12462,4790,-12470,4815,-12468,4829,-12443,4830,-12417,4824,-12398,4817,-12330,4812,-12316,4815,-12303,4808,-12286,4809,-12274,4801,-12266,4788,-12278,4774,-12305,4755,-12313,4744,-12303,4736,-12292,4742,-12307,4740,-12298,4756,-12281,4766,-12272,4776,-12261,4784,-12262,4771,-12259,4753,-12255,4741,-12260,4728,-12277,4722,-12281,4733,-12296,4724,-12303,4714,-12281,4715,-12263,4714,-12254,4728,-12242,4731,-12237,4753,-12241,4765,-12240,4778,-12233,4790,-12224,4801,-12235,4811,-12249,4813,-12247,4826,-12254,4841,-12266,4845,-12254,4849,-12251,4867,-12258,4878,-12272,4885,-12279,4899,-12226,4899,-12183,4899,-12141,4899,-12098,4899,-12056,4899,-12013,4899,-11970,4899,-11927,4899,-11885,4899,-11842,4899,-11800,4899,-11757,4899,-11714,4899,-11672,4899,-11629,4899,-11587,4899,-11544,4899,-11501,4899,-11458,4899,-11416,4899,-11373,4899,-11331,4899,-11288,4899,-11245,4899,-11203,4899,-11160,4899,-11117,4899,-11075,4899,-11032,4899,-10990,4899,-10947,4899,-10904,4899,-10861,4899,-10819,4899,-10776,4899,-10734,4899,-10691,4899,-10648,4899,-10606,4899,-10563,4899,-10521,4899,-10478,4899,-10435,4899,-10392,4899,-10350,4899,-10307,4899,-10265,4899,-10222,4899,-10179,4899,-10137,4899,-10094,4899,-10051,4899,-10009,4899,-9966,4899,-9924,4899,-9881,4899,-9838,4899,-9796,4899,-9753,4899,-9710,4899,-9668,4899,-9625,4899,-9582,4899,-9540,4899,-9516,4899,-9516,4920,-9515,4937,-9494,4935,-9486,4926,-9484,4912,-9481,4900,-9471,4886,-9462,4874,-9441,4870,-9406,4866,-9385,4861,-9371,4853,-9356,4854,-9338,4862,-9326,4863,-9305,4862,-9284,4857,-9258,4846,-9246,4837,-9235,4828,-9217,4834,-9200,4830,-9186,4820,-9165,4811,-9152,4806,-9139,4806,-9122,4811,-9104,4819,-9092,4821,-9080,4813,-9061,4811,-9032,4810,-9009,4812,-8999,4802,-8978,4802,-8955,4800,-8927,4802,-8906,4809,-8890,4816,-8861,4826,-8838,4830,-8816,4823,-8799,4816,-8775,4806,-8749,4796,-8721,4785,-8692,4774,-8667,4764,-8650,4757,-8623,4746,-8604,4738,-8584,4730,-8565,4722,-8546,4714,-8527,4706,-8507,4698,-8488,4690,-8483,4677,-8478,4664,-8467,4654,-8456,4646,-8444,4650,-8419,4655,-8412,4637,-8409,4623,-8398,4608,-8376,4611,-8362,4612,-8348,4602,-8359,4582,-8340,4573,-8318,4563,-8292,4552,-8276,4545,-8255,4535,-8251,4520,-8249,4508,-8245,4492,-8241,4474,-8237,4457,-8233,4439,-8228,4419,-8224,4402,-8220,4382,-8214,4357,-8231,4326,-8241,4307,-8249,4274,-8255,4262,-8275,4249,-8287,4239,-8300,4233,-8311,4225,-8314,4198,-8303,4183,-8287,4175,-8269,4168,-8244,4168,-8221,4178,-8197,4189,-8176,4199,-8151,4210,-8128,4221,-8103,4225,-8068,4230,-8025,4237,-8003,4244,-7976,4254,-7945,4265,-7917,4275,-7904,4280,-7891,4291,-7901,4300,-7907,4311,-7906,4328,-7917,4347,-7900,4353,-7885,4358,-7872,4362,-7846,4363,-7822,4363,-7788,4363,-7760,4363,-7727,4363,-7707,4363,-7682,4363,-7670,4378,-7659,4392,-7646,4406,-7625,4421,-7615,4430,-7602,4436,-7588,4442,-7540,4477,-7518,4490,-7500,4497,-7486,4500,-7471,4500,-7471,4500],[-7251,4099,-7229,4102,-7215,4105,-7200,4104,-7234,4089,-7256,4083,-7268,4079,-7319,4065,-7362,4060,-7377,4059,-7390,4057,-7380,4064,-7393,4060,-7396,4073,-7376,4083,-7364,4088,-7349,4092,-7328,4092,-7311,4096,-7283,4097,-7263,4099,-7237,4112,-7251,4099,-7251,4099],[-6819,4433,-6831,4432,-6830,4446,-6819,4436,-6819,4433],[-7554,3524,-7568,3521,-7554,3528,-7549,3548,-7551,3574,-7545,3556,-7551,3528,-7554,3524],[-11835,3339,-11847,3336,-11856,3344,-11839,3342,-11835,3339],[-12278,4867,-12290,4866,-12278,4867,-12278,4867],[-12257,4816,-12253,4803,-12237,4799,-12249,4798,-12260,4805,-12269,4817,-12267,4835,-12254,4832,-12269,4824,-12257,4816,-12257,4816]],br:[[-6688,122,-6662,99,-6643,82,-6619,76,-6600,81,-6581,94,-6564,97,-6552,84,-6555,69,-6541,79,-6526,93,-6510,111,-6491,122,-6473,125,-6458,137,-6441,145,-6420,153,-6407,177,-6401,193,-6384,198,-6368,205,-6346,214,-6337,234,-6359,243,-6392,245,-6403,258,-6404,280,-6414,301,-6422,321,-6423,349,-6428,366,-6457,390,-6467,401,-6482,423,-6467,424,-6453,414,-6426,414,-6412,407,-6402,393,-6375,393,-6360,392,-6338,394,-6314,376,-6297,359,-6276,367,-6274,394,-6261,404,-6247,414,-6215,410,-6182,420,-6156,429,-6137,443,-6121,451,-6104,452,-6091,469,-6074,477,-6063,489,-6063,508,-6074,520,-6058,519,-6041,521,-6024,526,-6010,519,-5999,508,-6001,491,-6003,474,-6013,460,-5996,450,-5974,442,-5974,423,-5962,402,-5960,382,-5973,367,-5983,346,-5987,328,-5995,309,-6e3,277,-5996,259,-5989,236,-5976,227,-5974,212,-5975,196,-5967,180,-5954,170,-5938,153,-5923,138,-5897,130,-5882,120,-5869,128,-5851,129,-5851,144,-5838,153,-5823,156,-5803,152,-5795,165,-5780,170,-5760,170,-5741,191,-5719,198,-5704,194,-5684,188,-5662,192,-5645,193,-5623,189,-5602,184,-5592,198,-5602,216,-5614,226,-5602,239,-5594,252,-5573,241,-5538,244,-5519,255,-5501,259,-5488,245,-5472,244,-5462,233,-5443,221,-5423,215,-5394,223,-5379,235,-5356,226,-5337,232,-5323,221,-5301,218,-5287,227,-5270,236,-5258,253,-5245,286,-5236,305,-5227,324,-5216,337,-5200,365,-5188,383,-5177,399,-5156,423,-5133,422,-5122,409,-5108,367,-5105,328,-5099,308,-5083,265,-5079,248,-5068,221,-5058,200,-5046,183,-5031,180,-5005,173,-4988,142,-4991,127,-4994,112,-5007,101,-5029,84,-5046,64,-5058,42,-5076,22,-5091,16,-5110,-3,-5128,-8,-5140,-39,-5155,-55,-5170,-76,-5172,-102,-5192,-118,-5198,-137,-5223,-136,-5256,-151,-5231,-156,-5195,-159,-5165,-140,-5130,-122,-5103,-103,-5090,-94,-5092,-112,-5083,-131,-5079,-149,-5068,-164,-5064,-182,-5040,-201,-5026,-192,-5012,-186,-4990,-187,-4972,-193,-4932,-173,-4940,-197,-4946,-219,-4955,-252,-4964,-266,-4946,-250,-4941,-234,-4921,-192,-4899,-183,-4871,-149,-4853,-157,-4835,-148,-4848,-132,-4845,-115,-4831,-104,-4820,-83,-4807,-71,-4788,-69,-4773,-71,-4756,-67,-4742,-77,-4727,-65,-4713,-75,-4694,-74,-4677,-84,-4662,-97,-4642,-103,-4622,-103,-4605,-110,-4578,-125,-4564,-135,-4546,-136,-4535,-157,-4533,-172,-4518,-151,-4503,-151,-4483,-167,-4472,-179,-4455,-195,-4458,-211,-4471,-224,-4452,-219,-4439,-227,-4452,-241,-4459,-257,-4464,-276,-4472,-314,-4444,-294,-4438,-274,-4431,-254,-4411,-249,-4419,-270,-4401,-264,-4386,-259,-4373,-252,-4345,-250,-4323,-239,-4294,-246,-4268,-259,-4225,-279,-4200,-281,-4172,-281,-4148,-292,-4132,-294,-4088,-287,-4047,-280,-4024,-281,-3997,-286,-3977,-299,-3961,-306,-3935,-320,-3902,-339,-3890,-350,-3869,-365,-3848,-372,-3836,-388,-3805,-422,-3779,-440,-3763,-459,-3730,-471,-3718,-491,-3696,-494,-3675,-505,-3659,-510,-3639,-508,-3616,-509,-3598,-505,-3555,-513,-3539,-525,-3524,-557,-3514,-592,-3509,-618,-3499,-639,-3493,-679,-3488,-700,-3481,-729,-3486,-753,-3487,-769,-3484,-787,-3489,-809,-3497,-841,-3516,-893,-3534,-923,-3560,-954,-3576,-970,-3589,-985,-3606,-1008,-3622,-1022,-3640,-1048,-3664,-1059,-3677,-1067,-3694,-1082,-3709,-1105,-3718,-1119,-3732,-1138,-3732,-1122,-3744,-1139,-3747,-1165,-3769,-1210,-3796,-1248,-3824,-1284,-3840,-1297,-3853,-1276,-3866,-1264,-3879,-1278,-3883,-1303,-3896,-1327,-3907,-1348,-3899,-1361,-3904,-1376,-3903,-1399,-3906,-1465,-3901,-1494,-3900,-1525,-3894,-1556,-3889,-1584,-3896,-1619,-3906,-1650,-3912,-1676,-3916,-1704,-3922,-1732,-3917,-1764,-3928,-1785,-3941,-1792,-3965,-1825,-3974,-1864,-3974,-1885,-3970,-1928,-3973,-1945,-3984,-1965,-4e3,-1974,-4014,-1997,-4020,-2021,-4032,-2043,-4039,-2057,-4060,-2078,-4079,-2091,-4096,-2124,-4105,-2150,-4099,-2192,-4112,-2208,-4158,-2224,-4198,-2258,-4199,-2274,-4204,-2295,-4258,-2294,-4283,-2297,-4302,-2294,-4307,-2277,-4323,-2275,-4320,-2294,-4337,-2300,-4353,-2305,-4374,-2307,-4390,-2310,-4368,-2301,-4386,-2291,-4405,-2294,-4437,-2300,-4464,-2306,-4467,-2321,-4495,-2338,-4521,-2358,-4542,-2369,-4553,-2381,-4584,-2376,-4663,-2411,-4687,-2424,-4714,-2449,-4759,-2478,-4783,-2495,-4799,-2504,-4802,-2524,-4820,-2542,-4840,-2527,-4848,-2544,-4865,-2544,-4851,-2552,-4854,-2582,-4862,-2618,-4875,-2627,-4865,-2641,-4868,-2661,-4862,-2688,-4860,-2706,-4860,-2726,-4864,-2756,-4861,-2783,-4862,-2808,-4869,-2831,-4880,-2844,-4902,-2870,-4927,-2887,-4950,-2908,-4975,-2936,-5004,-2980,-5030,-3043,-5062,-3090,-5075,-3107,-5092,-3126,-5115,-3148,-5146,-3170,-5180,-3190,-5192,-3199,-5204,-3212,-5206,-3191,-5189,-3187,-5168,-3178,-5145,-3156,-5127,-3148,-5117,-3134,-5116,-3112,-5098,-3109,-5094,-3090,-5077,-3081,-5072,-3043,-5055,-3032,-5093,-3037,-5104,-3026,-5123,-3012,-5116,-3036,-5129,-3059,-5128,-3075,-5146,-3091,-5151,-3111,-5172,-3124,-5193,-3134,-5199,-3149,-5212,-3170,-5220,-3189,-5217,-3209,-5227,-3232,-5251,-3288,-5265,-3314,-5276,-3327,-5292,-3340,-5337,-3374,-5352,-3368,-5353,-3350,-5353,-3317,-5339,-3301,-5321,-3282,-5316,-3268,-5336,-3258,-5349,-3250,-5365,-3230,-5375,-3210,-5388,-3199,-5410,-3190,-5437,-3175,-5448,-3162,-5459,-3149,-5490,-3139,-5504,-3128,-5526,-3122,-5535,-3109,-5545,-3096,-5560,-3085,-5576,-3099,-5595,-3108,-5600,-3084,-5610,-3071,-5641,-3045,-5672,-3019,-5694,-3010,-5712,-3015,-5721,-3028,-5738,-3028,-5755,-3026,-5740,-3003,-5730,-2986,-5709,-2972,-5694,-2959,-5677,-2942,-5667,-2929,-5657,-2914,-5639,-2900,-5632,-2885,-5610,-2865,-5602,-2853,-5591,-2840,-5573,-2839,-5573,-2820,-5558,-2812,-5541,-2804,-5524,-2790,-5506,-2784,-5491,-2771,-5483,-2755,-5466,-2753,-5448,-2746,-5433,-2742,-5420,-2729,-5404,-2724,-5384,-2712,-5376,-2698,-5373,-2681,-5372,-2644,-5367,-2629,-5375,-2608,-5387,-2575,-5401,-2558,-5415,-2552,-5433,-2557,-5450,-2561,-5461,-2543,-5447,-2522,-5445,-2507,-5441,-2487,-5431,-2453,-5428,-2431,-5432,-2413,-5437,-2397,-5453,-2385,-5472,-2385,-5493,-2395,-5508,-2400,-5529,-2400,-5544,-2387,-5546,-2369,-5554,-2352,-5553,-2336,-5556,-2315,-5562,-2296,-5563,-2274,-5571,-2259,-5575,-2241,-5591,-2231,-5607,-2228,-5625,-2227,-5640,-2209,-5655,-2214,-5670,-2223,-5694,-2227,-5714,-2222,-5733,-2222,-5757,-2218,-5772,-2210,-5788,-2214,-5798,-2201,-5795,-2185,-5792,-2170,-5794,-2155,-5787,-2136,-5783,-2113,-5786,-2092,-5789,-2075,-5799,-2059,-5803,-2042,-5812,-2029,-5807,-2011,-5789,-2002,-5803,-1983,-5807,-1962,-5797,-1942,-5788,-1923,-5780,-1908,-5773,-1892,-5772,-1873,-5764,-1848,-5757,-1828,-5759,-1812,-5766,-1795,-5778,-1767,-5783,-1751,-5799,-1751,-5821,-1736,-5835,-1728,-5842,-1708,-5846,-1691,-5848,-1670,-5835,-1649,-5834,-1634,-5850,-1633,-5896,-1631,-5943,-1630,-5983,-1628,-6018,-1627,-6021,-1590,-6022,-1574,-6024,-1548,-6038,-1532,-6053,-1514,-6027,-1509,-6030,-1462,-6037,-1442,-6046,-1426,-6043,-1410,-6042,-1394,-6051,-1379,-6072,-1367,-6091,-1356,-6108,-1349,-6141,-1353,-6158,-1352,-6179,-1353,-6194,-1341,-6210,-1324,-6226,-1314,-6253,-1306,-6269,-1300,-6284,-1295,-6296,-1285,-6307,-1267,-6325,-1271,-6347,-1260,-6369,-1248,-6394,-1253,-6426,-1248,-6442,-1244,-6451,-1225,-6469,-1215,-6483,-1203,-6499,-1198,-6504,-1183,-6518,-1175,-6521,-1158,-6532,-1144,-6537,-1129,-6537,-1111,-6534,-1089,-6540,-1071,-6545,-1051,-6531,-1025,-6532,-1003,-6531,-987,-6540,-971,-6556,-980,-6571,-977,-6593,-979,-6626,-983,-6648,-989,-6673,-998,-6711,-1027,-6728,-1032,-6742,-1039,-6758,-1051,-6772,-1068,-6799,-1067,-6816,-1079,-6827,-1093,-6840,-1102,-6862,-1111,-6878,-1104,-6900,-1099,-6923,-1096,-6946,-1095,-6967,-1095,-6984,-1093,-7007,-1098,-7022,-1105,-7039,-1106,-7053,-1095,-7064,-1084,-7064,-1059,-7064,-1036,-7064,-1018,-7064,-997,-7059,-977,-7059,-954,-7076,-957,-7088,-967,-7104,-982,-7124,-997,-7161,-1001,-7189,-1001,-7214,-1001,-7217,-984,-7227,-969,-7238,-951,-7260,-945,-7281,-941,-7301,-941,-7321,-941,-7309,-927,-7297,-912,-7307,-888,-7320,-872,-7336,-857,-7344,-843,-7355,-830,-7361,-814,-7372,-798,-7372,-783,-7390,-766,-7396,-751,-7385,-735,-7372,-726,-7381,-708,-7376,-691,-7350,-668,-7332,-658,-7318,-653,-7314,-634,-7320,-616,-7316,-593,-7307,-579,-7298,-563,-7292,-530,-7289,-512,-7270,-507,-7247,-490,-7235,-479,-7208,-464,-7194,-455,-7167,-449,-7144,-444,-7124,-439,-7097,-435,-7086,-423,-7072,-416,-7053,-417,-7034,-419,-7018,-430,-7e3,-433,-6991,-400,-6985,-366,-6980,-336,-6973,-302,-6967,-267,-6960,-231,-6955,-202,-6951,-178,-6948,-162,-6944,-142,-6942,-125,-6945,-109,-6952,-95,-6958,-80,-6959,-64,-6967,-48,-6983,-38,-7004,-20,-7007,2,-7007,19,-7006,45,-6999,59,-6981,61,-6964,66,-6947,73,-6933,66,-6917,64,-6917,80,-6922,96,-6936,106,-6952,106,-6972,106,-6985,131,-6985,154,-6985,171,-6965,174,-6947,176,-6932,172,-6912,172,-6891,172,-6868,172,-6844,172,-6824,172,-6824,190,-6808,186,-6793,175,-6771,192,-6761,204,-6746,212,-6732,203,-6721,184,-6712,170,-6709,140,-6709,121,-6688,122,-6688,122],[-4963,-23,-4940,-21,-4921,-16,-4879,-22,-4859,-23,-4839,-30,-4847,-53,-4852,-69,-4855,-85,-4862,-99,-4873,-113,-4883,-128,-4893,-148,-4909,-150,-4923,-160,-4941,-155,-4959,-171,-4975,-176,-4991,-176,-5007,-170,-5034,-176,-5051,-179,-5062,-164,-5072,-137,-5073,-113,-5058,-110,-5078,-101,-5078,-69,-5070,-53,-5069,-36,-5046,-16,-5025,-12,-4963,-23,-4963,-23],[-4974,27,-4984,1,-5e3,-3,-5029,3,-5027,23,-4988,30,-4974,27],[-5043,14,-5063,5,-5061,21,-5045,33,-5042,56,-5034,38,-5043,14,-5043,14],[-5183,-143,-5180,-120,-5168,-109,-5168,-86,-5155,-65,-5126,-54,-5116,-67,-5128,-102,-5146,-121,-5164,-134,-5183,-143,-5183,-143]],st:[[-11472,3272,-11452,3303,-11470,3336,-11453,3369,-11444,3403,-11413,3426,-11447,3471,-11461,3508,-11467,3545,-11471,3581,-11457,3615,-11424,3601,-11404,3639,-11405,3700,-11333,3700,-11254,3700,-11141,3700,-11049,3700,-10963,3700,-10904,3700,-10904,3555,-10904,3452,-10905,3400,-10905,3133,-10905,3133],[-8561,3498,-8547,3433,-8536,3375,-8519,3287,-8501,3252,-8506,3214,-8512,3173,-8509,3136,-8500,3100,-8438,3069,-8344,3064,-8270,3060,-8221,3057,-8195,3083,-8160,3073,-8144,3071],[-8840,3037,-8842,3087,-8844,3123,-8847,3189,-8837,3275,-8823,3389,-8814,3458,-8820,3500,-8766,3500,-8686,3499,-8640,3499,-8583,3499,-8547,3498,-8498,3499,-8432,3499,-8362,3499,-8311,3500,-8335,3474,-8300,3447,-8274,3421,-8246,3388,-8220,3363,-8192,3337,-8165,3309,-8143,3277,-8120,3247,-8111,3211,-8089,3203],[-8682,4176,-8579,4176,-8512,4176,-8480,4149,-8480,4030,-8481,3993,-8481,3955,-8482,3911,-8495,3878,-8535,3873,-8561,3844,-8591,3816,-8627,3806,-8659,3792,-8701,3792,-8738,3794,-8783,3788,-8798,3820,-8774,3848,-8749,3874,-8763,3910,-8753,3965,-8753,4e3,-8753,4046,-8753,4149,-8752,4171],[-10205,4e3,-10113,4e3,-10076,4e3,-9981,4e3,-9883,4e3,-9825,4e3,-9725,4e3,-9630,4e3,-9579,4e3,-9531,4e3,-9493,3989,-9511,3957,-9489,3929,-9461,3874,-9461,3804,-9462,3732,-9551,3700,-9622,3700,-9682,3700,-9761,3700,-9835,3700,-9928,3700,-9965,3700,-10020,3700,-10074,3700,-10149,3700,-10204,3699,-10204,3699],[-7070,4306,-7096,4333,-7099,4384,-7103,4466,-7108,4531,-7108,4531],[-7122,4171,-7180,4201,-7253,4203,-7301,4204,-7343,4205,-7339,4243,-7246,4273,-7174,4271,-7129,4270,-7090,4289,-7082,4287],[-9201,4671,-9229,4607,-9264,4593,-9289,4562,-9276,4529,-9275,4494,-9257,4460,-9223,4445,-9190,4427,-9158,4403,-9128,4384,-9195,4350,-9275,4350,-9317,4350,-9397,4350,-9462,4350,-9574,4350,-9645,4350,-9645,4454,-9645,4530,-9677,4552,-9658,4583,-9660,4622,-9675,4658,-9676,4693,-9684,4729,-9690,4769,-9707,4805,-9714,4840,-9715,4875,-9723,4900],[-7551,3969,-7513,3990,-7482,4013,-7506,4042,-7517,4078,-7497,4109,-7470,4136,-7391,4100,-7405,4069],[-8432,3499,-8402,3530,-8377,3556,-8337,3564,-8299,3577,-8263,3607,-8225,3613,-8191,3630,-8168,3659,-8118,3657,-8070,3656,-8029,3654,-7951,3654,-7851,3654,-7730,3654,-7692,3654,-7638,3655,-7587,3655,-7587,3655],[-7854,3385,-7887,3413,-7925,3445,-7967,3480,-8016,3481,-8080,3482,-8106,3506,-8162,3517,-8229,3520,-8266,3512,-8311,3500,-8311,3500],[-9656,4594,-9732,4593,-9799,4594,-9841,4594,-9932,4594,-10001,4594,-10065,4594,-10156,4594,-10200,4594,-10305,4595,-10367,4595,-10404,4595,-10404,4837,-10405,4900,-10405,4900],[-9462,3700,-9462,3650,-9455,3610,-9449,3573,-9444,3512,-9445,3469,-9447,3419,-9449,3364,-9483,3374,-9513,3394,-9554,3388,-9594,3389,-9630,3376,-9668,3391,-9704,3384,-9744,3382,-9784,3386,-9812,3408,-9849,3406,-9886,3416,-9921,3434,-9958,3442,-9993,3458,-1e4,3650,-10044,3650,-10108,3650,-10162,3650,-10225,3650,-10300,3650,-10300,3700,-10300,3700],[-7976,4227,-7887,4200,-7800,4200,-7713,4200,-7675,4200,-7635,4200,-7574,4200,-7536,4200,-7505,4175,-7490,4144,-7470,4136],[-7542,3980,-7579,3972,-7657,3972,-7699,3972,-7753,3972,-7838,3972,-7948,3972,-8008,3972,-8052,3972,-8052,4064,-8052,4198,-8052,4198],[-9645,4350,-9644,4312,-9659,4279,-9695,4272,-9731,4287,-9768,4284,-9813,4282,-9847,4295,-9890,4300,-9957,4300,-10012,4300,-10089,4300,-10163,4300,-10249,4300,-10300,4300,-10405,4300,-10406,4487,-10404,4575,-10404,4595],[-9449,3364,-9412,3355,-9404,3302,-9404,3199,-9380,3170,-9366,3136,-9352,3102,-9363,3068,-9377,3033,-9382,2992,-9384,2969],[-10653,3178,-10543,3200,-10453,3200,-10372,3200,-10307,3200,-10307,3304,-10305,3375,-10304,3525,-10304,3562,-10304,3632,-10300,3650],[-10405,4300,-10405,4100,-10405,4100],[-10905,4100,-10818,4100,-10763,4100,-10645,4100,-10572,4100,-10486,4100,-10405,4100,-10304,4100,-10256,4100,-10205,4100,-10205,4e3,-10205,3930,-10205,3805,-10204,3699,-10270,3700,-10373,3700,-10434,3699,-10500,3699,-10620,3699,-10687,3699,-10742,3700,-10825,3700,-10904,3700,-10904,3750,-10904,3816,-10906,3872,-10905,4050,-10905,4100,-10954,4100,-11005,4100,-11071,4100,-11105,4138,-11105,4200,-11105,4258,-11104,4366,-11105,4412,-11105,4462,-11105,4500,-11040,4499,-10980,4500,-10910,4501,-10827,4500,-10714,4500,-10657,4499,-10593,4499,-10537,4500,-10447,4500,-10406,4500,-10406,4500],[-7180,4201,-7179,4160,-7186,4132],[-7366,4098,-7354,4143,-7349,4205,-7349,4205],[-9531,4e3,-9556,4026,-9576,4059,-9517,4058,-9459,4057,-9403,4057,-9357,4058,-9264,4059,-9209,4060,-9173,4061,-9142,4038,-9149,4004,-9128,3967,-9101,3943,-9071,3916,-9041,3896,-9018,3864,-9037,3834,-9013,3806,-8980,3788,-8952,3764,-8952,3729,-8929,3699,-8916,3667,-8945,3646,-8960,3612,-9038,3600,-9011,3627,-9140,3650,-9256,3650,-9307,3650,-9387,3650,-9462,3650,-9462,3650],[-7948,3972,-7949,3921,-7914,3941,-7878,3962,-7842,3955,-7804,3964,-7775,3942,-7811,3931,-7846,3911,-7880,3887,-7909,3866,-7948,3846,-7981,3831,-8001,3799,-8025,3773,-8047,3742,-8086,3743,-8122,3724,-8168,3720,-8199,3745,-8229,3767,-8246,3798,-8257,3831,-8229,3858,-8214,3890,-8178,3892,-8168,3927,-8127,3939,-8094,3961,-8076,3995,-8060,4032,-8052,4064],[-9142,4038,-9112,4067,-9094,4101,-9107,4137,-9065,4147,-9034,4165,-9017,4196,-9043,4228,-8967,4251,-8879,4249,-8809,4250,-8780,4249],[-8803,3780,-8826,3746,-8842,3715,-8880,3719,-8917,3707,-8913,3698],[-8973,3600,-8996,3572,-9017,3542,-9021,3503,-9045,3474,-9066,3438,-9095,3414,-9103,3376,-9123,3344,-9112,3305,-9195,3301,-9251,3301,-9307,3302,-9404,3302,-9404,3302],[-12421,4200,-12366,4200,-12315,4201,-12263,4200,-12216,4201,-12145,4200,-12104,4199,-12033,4199,-12e3,4075,-12e3,4007,-12e3,3933,-11991,3893,-11949,3865,-11908,3836,-11850,3795,-11805,3763,-11738,3713,-11625,3628,-11541,3563,-11463,3500,-11463,3500],[-7505,3845,-7543,3845,-7579,3965,-7579,3972],[-9122,4350,-9115,4315,-9106,4274,-9071,4263,-9064,4251],[-9576,4059,-9583,4098,-9595,4134,-9612,4168,-9622,4203,-9641,4234,-9645,4249],[-8482,3911,-8444,3911,-8423,3883,-8385,3875,-8347,3868,-8305,3870,-8272,3856,-8260,3842],[-8197,3754,-8235,3727,-8272,3712,-8297,3686,-8331,3671,-8368,3660,-8427,3659,-8484,3661,-8529,3663,-8583,3662,-8633,3665,-8711,3664,-8785,3663,-8855,3650,-8900,3650,-8942,3650,-8942,3650],[-7524,3803,-7562,3799,-7567,3795],[-7712,3893,-7746,3908,-7772,3932,-7772,3932],[-8345,4173,-8436,4171,-8481,4170,-8481,4170],[-8500,3100,-8550,3100,-8589,3099,-8652,3099,-8700,3100,-8760,3100,-8740,3067,-8749,3032,-8752,3028],[-8759,4510,-8785,4534,-8781,4571,-8810,4592,-8850,4600,-8909,4614,-9012,4634,-9042,4657,-9042,4657],[-9031,3500,-8949,3499,-8893,3499,-8820,3500,-8820,3500],[-8953,3018,-8972,3049,-8977,3090,-9034,3100,-9083,3100,-9164,3100,-9155,3135,-9140,3171,-9116,3198,-9098,3230,-9103,3265,-9113,3298,-9117,3300],[-11105,4447,-11132,4472,-11170,4456,-11211,4452,-11247,4448,-11284,4442,-11313,4477,-11350,4495,-11369,4525,-11381,4560,-11420,4554,-11457,4564,-11441,4598,-11442,4639,-11464,4667,-11495,4686,-11520,4714,-11553,4730,-11573,4764,-11605,4798,-11605,4900,-11605,4900],[-7246,4273,-7243,4308,-7238,4348,-7218,4381,-7203,4413,-7180,4440,-7163,4475,-7150,4501],[-7334,4501,-7337,4466,-7331,4427,-7341,4393,-7340,4357,-7328,4290,-7326,4275],[-12355,4626,-12317,4619,-12281,4596,-12264,4561,-12227,4554,-12191,4565,-12153,4573,-12118,4561,-12069,4572,-12028,4572,-11980,4585,-11926,4594,-11840,4600,-11750,4600,-11692,4600,-11659,4578,-11668,4531,-11686,4498,-11710,4467,-11722,4429,-11693,4402,-11703,4200,-11762,4200,-11860,4199,-11921,4199,-12e3,4200,-12e3,4200],[-8368,3660,-8328,3660,-8270,3659,-8193,3659,-8168,3659],[-11405,3700,-11405,3776,-11405,3815,-11405,3868,-11405,4010,-11404,4077,-11404,4199,-11288,4200,-11219,4200,-11147,4200,-11105,4200,-11105,4200],[-11703,4900,-11703,4837,-11704,4752,-11704,4641,-11692,4600,-11692,4600],[-11404,4199,-11447,4200,-11503,4200,-11637,4200,-11703,4200,-11703,4200]],fr:[[4032,-1032,3952,-1090,3843,-1129,3783,-1127,3747,-1157,3678,-1160,3531,-1144,3456,-1152,3428,-1016,3394,-969,3276,-923,3219,-893,3156,-876,3116,-859,3074,-834,3020,-708,2962,-652,2942,-594,2952,-542,2934,-450,2975,-445,3012,-409,3050,-357,3074,-303,3047,-241,3081,-170,3042,-114,3187,-103,3390,-95,3770,-310,3777,-368,3920,-468,3920,-468],[-1702,2142,-1475,2150,-1422,2231,-1389,2369,-1250,2477,-1203,2603,-1139,2688,-1055,2699,-974,2686,-879,2712,-882,2766,-869,2588,-1197,2593,-1194,2337,-1288,2329,-1312,2277,-1293,2133,-1685,2133,-1706,2100],[-13054,5480,-12998,5528,-13001,5592,-13171,5655,-13273,5769,-13335,5841,-13427,5886,-13495,5927,-13547,5979,-13648,5946,-13745,5891,-13834,5956,-13904,6e3,-14001,6028,-14100,6031,-14099,6600,-14099,6971,-14099,6971],[-6714,4514,-6779,4570,-6779,4707,-6823,4735,-6891,4719,-6924,4745,-7e3,4669,-7030,4591,-7066,4546,-7108,4531,-7151,4501,-7335,4501,-7487,4500,-7532,4482,-7638,4410,-7682,4363,-7774,4363,-7872,4362,-7917,4347,-7892,4296,-8025,4237,-8128,4221,-8244,4167,-8303,4183,-8290,4243,-8243,4298,-8214,4357,-8234,4444,-8255,4535,-8359,4582,-8389,4612,-8414,4651,-8461,4644,-8488,4690,-8565,4722,-8646,4755,-8744,4794,-8838,4830,-8927,4802,-9083,4827,-9164,4814,-9261,4845,-9363,4861,-9433,4867,-9482,4939,-9516,4900,-9723,4900,-10065,4900,-10405,4900,-10705,4900,-11005,4900,-11300,4900,-11605,4900,-11703,4900,-12e3,4900,-12284,4900,-12284,4900],[-9714,2587,-9824,2606,-9902,2637,-9930,2684,-9952,2754,-10011,2811,-10046,2870,-10096,2938,-10166,2978,-10248,2976,-10311,2897,-10394,2927,-10446,2957,-10471,3012,-10504,3064,-10563,3108,-10614,3140,-10651,3175,-10824,3175,-10824,3134,-10904,3134,-11102,3133,-11331,3204,-11481,3252,-11599,3261,-11713,3253,-11713,3253],[4910,4640,4859,4656,4870,4708,4806,4774,4731,4772,4647,4839,4704,4915,4755,5045,4858,4988,4870,5060,5077,5169,5233,5172,5453,5103,5572,5062,5678,5104,5836,5106,5964,5055,5993,5084,6134,5080,6159,5127,5997,5196,6093,5245,6170,5298,6098,5366,6144,5401,6518,5435,6567,5460,6817,5497,6907,5538,7086,5517,7118,5413,7223,5438,7351,5404,7342,5349,7439,5355,7689,5449,7652,5418,7780,5340,8003,5087,8057,5139,8195,5081,8338,5107,8394,5089,8442,5031,8511,5012,8554,4969,8683,4983,8736,4922,8660,4855,8577,4846,8572,4745,8516,4700,8318,4733,8246,4554,8195,4532,7997,4492,8087,4318,8018,4292,8026,4235,7965,4250,7914,4286,7766,4296,7600,4299,7421,4330,7364,4309,7349,4250,7184,4285,7119,4270,7096,4227,7039,4208,6907,4138,6863,4067,6798,4114,6671,4117,6651,4199,6602,4199,6610,4300,6490,4373,6319,4365,6201,4350,6106,4441,6024,4478,5869,4550,5593,4500,5597,4131,5546,4126,5475,4204,5408,4232,5294,4212,5250,4178,5250,4178],[7096,4227,7042,4152,7116,4114,7187,4139,7305,4087,7178,4015,7101,4024,7060,4022,7067,4096,6933,4073,6901,4009,6854,3953,6770,3958,6744,3914,6818,3890,6839,3816,6783,3715,6707,3736,6652,3736,6654,3797,6522,3840,6417,3889,6352,3936,6238,4005,6188,4108,6046,4122,6008,4143,5997,4222,5863,4275,5779,4217,5693,4183,5709,4132,5597,4131,5597,4131],[14103,-912,14102,-586,14100,-260,14100,-260],[12497,-889,12509,-939,12509,-939],[10966,201,10983,134,11052,77,11116,98,11180,90,11238,141,11286,150,11381,122,11462,143,11513,282,11552,317,11587,431,11701,431,11788,414,11788,414],[-6696,-5490,-6756,-5487,-6863,-5487,-6863,-5264,-6863,-5264],[-6857,-5230,-6950,-5214,-7192,-5201,-7233,-5143,-7231,-5068,-7297,-5074,-7333,-5038,-7341,-4932,-7265,-4888,-7233,-4824,-7245,-4774,-7192,-4688,-7155,-4556,-7166,-4497,-7122,-4478,-7179,-4421,-7146,-4379,-7192,-4341,-7215,-4225,-7175,-4205,-7192,-4083,-7168,-3981,-7141,-3892,-7081,-3855,-7112,-3758,-7112,-3666,-7036,-3601,-7039,-3517,-6982,-3419,-6981,-3327,-7053,-3136,-6992,-3034,-7002,-2937,-6966,-2846,-6900,-2752,-6829,-2690,-6859,-2651,-6842,-2452,-6733,-2403,-6698,-2299,-6627,-2183,-6496,-2208,-6438,-2280,-6399,-2199,-6285,-2203,-6085,-2388,-6003,-2403,-5881,-2477,-5778,-2516,-5763,-2560,-5862,-2712,-5761,-2740,-5649,-2755,-5569,-2739,-5479,-2662,-5463,-2574,-5413,-2555,-5363,-2612,-5365,-2692,-5449,-2747,-5516,-2788,-5629,-2885,-5762,-3022,-5788,-3102,-5814,-3204,-5813,-3304,-5843,-3391,-5843,-3391],[-7037,-1835,-6986,-1809,-6959,-1758,-6910,-1826,-6897,-1898,-6844,-1940,-6876,-2037,-6822,-2149,-6783,-2287,-6711,-2274,-6711,-2274],[3074,-834,3035,-824,2900,-841,2845,-916,2867,-961,2850,-1079,2837,-1179,2934,-1236,2970,-1326,2894,-1325,2852,-1270,2815,-1227,2739,-1213,2716,-1161,2655,-1193,2575,-1178,2542,-1133,2478,-1124,2431,-1126,2391,-1093,2346,-1087,2284,-1102,2240,-1099,2221,-989,2188,-952,2180,-891,2195,-831,2175,-792,2173,-729,2051,-730,2009,-694,1942,-716,1917,-774,1846,-785,1747,-807,1709,-754,1657,-662,1633,-588,1338,-586,1274,-597,1232,-610,1232,-610],[1218,-579,1247,-525,1299,-478,1360,-450,1415,-451,1458,-497,1517,-434,1575,-386,1601,-354,1597,-271,1641,-174,1686,-123,1752,-74,1766,-6,1778,86,1790,174,1810,237,1839,290,1845,350,1854,420,1893,471,1947,503,2029,469,2093,432,2166,422,2240,403,2270,463,2330,461,2441,511,2481,490,2528,517,2640,515,2705,513,2798,441,2843,429,2916,439,2972,460,2995,417,3083,351,3077,234,3117,220,3085,185,3047,158,3009,106,2987,60,2982,-21,2959,-59,2958,-134,2929,-162,2926,-221,2903,-284,2928,-329,2934,-450,2934,-450],[4159,-168,4099,-86,4098,278,4186,392,4213,423,4277,425,4366,496,4496,500,4779,800,4849,884,4894,945,4894,997,4894,1098,4894,1139,4895,1141],[3390,-95,3389,11,3418,52,3467,118,3504,191,3459,305,3448,355,3400,425,3462,485,3530,551,3582,534,3582,478,3616,445,3686,445,3812,360,3867,362,3956,342,3985,384,4077,426,4117,392,4186,392,4186,392],[3841,1800,3790,1743,3717,1726,3685,1696,3675,1629,3632,1482,3643,1442,3627,1356,3587,1258,3526,1208,3483,1132,3473,1091,3426,1063,3396,958,3398,869,3396,946,3384,998,3321,1072,3309,1144,3321,1218,3274,1225,3207,1197,3240,1108,3185,1053,3135,981,3084,971,3e3,1029,2962,1008,2900,960,2797,940,2711,964,2648,955,2596,1014,2507,1027,2480,981,2454,892,2389,862,2457,823,2381,867,2346,895,2356,968,2355,1009,2298,1071,2287,1114,2251,1168,2250,1226,2229,1265,2230,1337,2218,1379,2251,1409,2257,1494,2302,1568,2389,1561,2384,1958,2385,2e3,2500,2e3,2500,2200,2902,2200,3290,2200,3687,2200,3687,2200],[2287,1114,2223,1097,2172,1057,2100,948,2006,901,1909,907,1891,863,1839,828,1797,789,1671,751,1629,775,1528,742,1512,838,1498,880,1455,897,1396,955,1417,1002,1463,992,1547,998,1492,1089,1496,1156,1490,1222,1450,1286,1460,1333,1396,1335,1396,1400,1354,1437,1397,1568,1525,1663,1530,1793,1569,1996,1590,2039,1549,2073,1510,2131,1485,2286,1586,2341,1985,2149,2384,1958,2384,1958],[-7171,1971,-7162,1917,-7194,1862,-7171,1804,-7171,1804],[2127,5519,2231,5502,2276,5486,2273,5433,2089,5431,1966,5443,1966,5443],[13078,4222,13063,4290,13114,4293,13129,4411,13103,4497,13188,4532,13310,4514,13377,4612,13411,4721,13450,4758,13502,4848,13337,4818,13251,4779,13099,4779,13058,4873,12940,4944,12766,4976,12729,5074,12694,5135,12656,5178,12595,5279,12507,5316,12357,5346,12224,5343,12100,5325,12018,5275,12073,5252,12074,5196,12018,5164,11928,5058,11929,5014,11788,4951,11668,4989,11549,4981,11496,5014,11436,5025,11290,4954,11158,4938,11066,4913,10940,4929,10847,4928,10787,4979,10689,5027,10589,5041,10462,5027,10368,5009,10226,5051,10207,5126,10089,5152,9998,5163,9886,5205,9783,5101,9823,5042,9726,4973,9581,4998,9482,5001,9415,5048,9311,5049,9223,5080,9071,5033,8880,4947,8775,4930,8736,4922,8736,4922],[4858,4181,4799,4141,4737,4122,4669,4183,4578,4209,4547,4250,4454,4271,4393,4255,4240,4322,4092,4338,4008,4355,3995,4344],[3822,4710,3826,4755,3877,4783,3974,4790,3967,4878,4008,4931,3859,4993,3801,4992,3739,5038,3662,5023,3536,5058,3502,5121,3422,5126,3439,5177,3375,5233,3272,5224,3216,5206,3154,5274,3130,5307,3230,5313,3269,5335,3173,5379,3138,5416,3076,5481,3088,5555,2990,5579,2937,5567,2818,5617,2786,5676,2777,5724,2729,5747,2772,5779,2742,5872,2813,5930,2798,5948],[2807,6050,3021,6178,3114,6236,3152,6287,3004,6355,3044,6420,2954,6495,3022,6581,2905,6694,2998,6770,2845,6836,2859,6907,2940,6916,3110,6956,3110,6956],[3344,4597,3441,4600,3486,4577,3501,4574],[2859,6907,2901,6977,2773,7016,2618,6983,2569,6909,2473,6865,2366,6889,2236,6884,2125,6937,2064,6911,2003,6907,1988,6841,1799,6857,1773,6801,1677,6801,1611,6730,1511,6619,1356,6479,1392,6444,1357,6405,1258,6407,1193,6313,1199,6180,1263,6129,1230,6012,1147,5943,1103,5886,1103,5886],[1635,-2858,1682,-2808,1722,-2836,1739,-2878,1784,-2886,1847,-2905,1900,-2897,1990,-2846,1990,-2477,2076,-2587,2067,-2648,2089,-2683,2161,-2673,2211,-2628,2258,-2598,2283,-2550,2331,-2527,2373,-2539,2421,-2567,2503,-2572,2567,-2549,2594,-2470,2649,-2462,2679,-2424,2712,-2358,2802,-2283,2943,-2209,2984,-2210,3032,-2227,3119,-2225,3167,-2366,3193,-2437,3175,-2548,3133,-2566,3095,-2602,3068,-2640,3128,-2729,3187,-2718,3207,-2673,3283,-2674,3283,-2674],[2898,-2896,2854,-2865,2807,-2885,2753,-2924,2700,-2988,2775,-3064,2829,-3023,2885,-3007,2932,-2926,2898,-2896,2898,-2896],[-8830,1850,-8885,1788,-9007,1782,-9100,1782,-9100,1725,-9145,1725,-9108,1692,-9071,1669,-9046,1607,-9175,1607,-9223,1525,-9220,1483,-9223,1454],[-5762,-3022,-5698,-3011,-5597,-3088,-5457,-3149,-5379,-3205,-5321,-3273,-5365,-3320,-5337,-3377,-5337,-3377],[-5463,-2574,-5443,-2516,-5429,-2457,-5429,-2402,-5465,-2384,-5503,-2400,-5552,-2357,-5561,-2266,-5647,-2209,-5688,-2228,-5794,-2209,-5787,-2073,-5817,-2018,-5795,-1940,-5767,-1896,-5750,-1817,-5774,-1755,-5828,-1727,-5839,-1688,-5824,-1630,-6016,-1626,-6054,-1509,-6026,-1465,-6050,-1378,-6108,-1348,-6171,-1349,-6213,-1320,-6280,-1300,-6320,-1263,-6432,-1246,-6540,-1157,-6532,-1090,-6544,-1051,-6534,-976,-6665,-993,-6717,-1031,-6805,-1071,-6879,-1104,-6953,-1095,-7009,-1112,-7055,-1101,-7048,-949,-7130,-1008,-7219,-1005,-7256,-952,-7323,-946,-7301,-903,-7357,-842,-7399,-752,-7372,-692,-7312,-663,-7322,-609,-7296,-574,-7289,-528,-7175,-459,-7093,-440,-6989,-430,-6944,-156,-6942,-112,-6958,-55,-7002,-19,-7002,54,-6945,71,-6980,109,-6982,172,-6787,169,-6754,204,-6726,172,-6706,113,-6633,72,-6555,79,-6461,133,-6420,149,-6408,192,-6337,220,-6427,250,-6441,313,-6437,380,-6482,406,-6389,402,-6309,377,-6208,416,-6097,454,-6060,492,-6021,524,-6011,458,-5954,396,-5982,361,-5997,276,-5972,225,-5965,179,-5903,132,-5854,127,-5811,151,-5766,168,-5734,195,-5678,186,-5600,182,-5607,222,-5557,242,-5510,252,-5452,231,-5409,211,-5378,238,-5342,205,-5294,212,-5256,250,-5225,324,-5166,416,-5166,416],[-5817,-2018,-5911,-1936,-6004,-1934,-6179,-1963,-6226,-2051,-6229,-2105,-6269,-2225,-6269,-2225],[-6959,-1758,-6896,-1650,-6939,-1566,-6916,-1532,-6934,-1495,-6895,-1445,-6893,-1360,-6888,-1290,-6867,-1256,-6953,-1095,-6953,-1095],[-8030,-340,-8019,-382,-8044,-443,-8003,-435,-7962,-445,-7921,-496,-7864,-455,-7845,-387,-7784,-300,-7664,-261,-7554,-156,-7524,-91,-7537,-15,-7444,-53,-7412,-100,-7366,-126,-7307,-231,-7233,-244,-7178,-217,-7141,-234,-7081,-226,-7005,-272,-7069,-374,-6989,-430,-6989,-430],[-7537,-15,-7580,9,-7629,42,-7742,39,-7767,83,-7886,138,-7886,138],[-7788,722,-7775,771,-7724,794,-7747,852,-7735,867],[-7133,1178,-7197,1161,-7223,1111,-7261,1082,-7291,1045,-7303,974,-7331,915,-7279,908,-7266,863,-7236,800,-7245,742,-7196,699,-7067,709,-7009,696,-6939,610,-6899,621,-6827,615,-6770,627,-6752,556,-6774,522,-6782,450,-6762,384,-6734,354,-6781,282,-6745,260,-6718,225,-6688,125,-6688,125],[-8296,822,-8283,863,-8293,907,-8293,948,-8255,957],[-8571,1109,-8490,1095,-8435,1100,-8389,1073,-8366,1094],[-8732,1298,-8688,1326,-8676,1375,-8631,1377,-8580,1384,-8516,1436,-8492,1479,-8445,1462,-8398,1475,-8349,1502,-8315,1500],[-8779,1338,-8772,1378,-8851,1385,-8884,1414,-8935,1442,-8923,1487,-8868,1535,-8822,1573,-8822,1573],[-9010,1374,-8972,1413,-8935,1442,-8935,1442],[-8914,1781,-8915,1702,-8923,1589,-8893,1589],[-5976,837,-6055,778,-6030,704,-6116,670,-6114,623,-6073,520,-6073,520],[-5715,597,-5731,507,-5792,481,-5805,406,-5760,333,-5715,277,-5654,190,-5654,190],[-5396,576,-5448,490,-5440,421,-5401,362,-5418,319,-5427,273,-5452,231,-5452,231],[251,5115,312,5078,359,5038,429,4991,480,4999,568,4953,619,4946,666,4920,810,4902,759,4833,747,4762,674,4754,604,4673,602,4627,650,4643,684,4599,710,4533,675,4503,701,4425,755,4413,744,4369,744,4369],[299,4247,183,4234,70,4280,34,4258,-150,4303,-190,4342,-190,4342],[2943,-2209,2879,-2164,2802,-2149,2773,-2085,2730,-2039,2616,-1929,2585,-1871,2526,-1774,2638,-1785,2705,-1794,2760,-1729,2847,-1647,2895,-1604,2952,-1565,3027,-1551,3117,-1586,3164,-1607,3233,-1639,3285,-1671,3285,-1798,3265,-1867,3261,-1942,3266,-2031,3224,-2112,3119,-2225,3119,-2225],[1990,-2477,1990,-2185,2088,-2181,2091,-1825,2166,-1822,2320,-1787,2358,-1828,2422,-1789,2508,-1766,2526,-1774],[1173,-1730,1222,-1711,1281,-1694,1346,-1697,1406,-1742,1826,-1731,1896,-1779,2138,-1793,2321,-1752,2404,-1730,2468,-1735,2508,-1758,2508,-1766],[-1646,1614,-1612,1646,-1562,1637,-1514,1659,-1458,1660,-1410,1630,-1344,1604,-1283,1530,-1217,1462,-1212,1399,-1193,1342,-1155,1314,-1151,1244,-1220,1247,-1322,1258,-1370,1259,-1555,1263,-1615,1255,-1668,1239,-1668,1239],[-1684,1315,-1593,1313,-1551,1328,-1514,1351,-1471,1330,-1428,1328,-1384,1351,-1438,1363,-1508,1388,-1563,1362,-1671,1360,-1671,1360],[-1217,1462,-1167,1539,-1065,1513,-1009,1533,-955,1549,-554,1550,-532,1620,-597,2064,-645,2496,-492,2497,-155,2279,182,2061,206,2014,268,1986,315,1969,316,1906,427,1916,427,1685,372,1618,364,1557,275,1541,138,1532,102,1497,38,1493,-26,1492,-107,1497,-200,1456,-297,1380,-352,1334,-401,1347,-443,1254,-522,1171,-547,1095,-541,1037,-582,1022,-620,1052,-667,1043,-762,1015,-803,1021,-834,1049,-841,1091,-838,1139,-879,1181,-913,1231,-957,1219,-1016,1184,-1059,1192,-1104,1221,-1146,1208,-1151,1244],[-869,2740,-492,2497,-492,2497],[187,614,162,683,167,913,142,983,108,1018,77,1047,90,1100,145,1155,194,1164,249,1223,361,1166,380,1073,360,1033,322,944,291,914,272,851,275,787,269,626,269,626],[1450,1286,1418,1248,1332,1356,1230,1304,1153,1333,1099,1339,1011,1328,952,1285,902,1283,780,1334,733,1310,682,1311,645,1349,544,1387,437,1375,397,1296,368,1255,361,1166,361,1166],[215,1194,218,1263,102,1285,99,1334,43,1399,30,1444,38,1493,38,1493],[427,1916,568,1960,857,2157,1200,2347,1358,2304,1414,2249,1485,2286,1485,2286],[1418,1248,1458,1209,1442,1157,1357,1080,1331,1016,1317,964,1275,872,1222,831,1207,780,1184,740,1175,698,1106,664,1050,706,952,645,876,548,850,477,850,477],[1528,742,1478,641,1446,545,1456,503,1495,421,1541,333,1586,301,1591,256,1594,173,1515,196,1434,223,1308,227,1236,219,1175,233,1128,226,965,228,965,228],[106,593,84,628,57,691,49,741,71,831,46,868,37,947,37,1019,-5,1071,90,1100,90,1100],[-286,500,-325,625,-298,738,-256,822,-283,964,-296,1039,-294,1096,-120,1101,-76,1094,2,1102,2,1102],[-541,1037,-496,1015,-433,961,-398,986,-351,990,-283,964,-283,964],[-771,436,-763,519,-757,571,-799,613,-860,647,-839,691,-849,740,-822,812,-783,858,-808,938,-831,979,-803,1021,-803,1021],[-844,769,-893,731,-941,753,-934,793,-975,854,-1023,841,-1050,872,-1062,927,-1084,969,-1112,1005,-1192,1005,-1243,984,-1271,934,-1325,890,-1325,890],[-1513,1104,-1469,1153,-1412,1168,-1374,1181,-1372,1225,-1370,1259],[-1144,679,-1115,740,-1069,794,-1023,841,-1023,841],[1845,350,1781,356,1713,373,1654,320,1601,227,1601,227],[2457,823,2512,783,2580,698,2621,655,2647,595,2721,555,2737,523],[1299,-478,1262,-444,1191,-504,1191,-504],[1109,-398,1186,-343,1148,-277,1182,-251,1249,-239,1258,-195,1311,-243,1399,-247,1430,-200,1443,-133,1432,-55,1384,4,1428,120,1328,131,1300,183,1308,227,1308,227],[949,101,1128,106,1128,226,1128,226],[3276,-923,3323,-968,3349,-1053,3311,-1161,3331,-1244,3299,-1278,3269,-1371,3322,-1397,3018,-1480,3027,-1551,3027,-1551],[2321,-1752,2256,-1690,2189,-1608,2193,-1290,2402,-1291,2408,-1219,2390,-1172,2402,-1124,2391,-1093],[3456,-1152,3428,-1228,3456,-1358,3527,-1389,3569,-1461,3577,-1590,3534,-1611,3503,-1680,3438,-1618,3431,-1548,3452,-1501,3446,-1461,3407,-1436,3322,-1397,3322,-1397],[3207,-2673,3198,-2629,3184,-2584,3184,-2584],[2903,-284,2963,-292,2994,-235,3047,-241,3047,-241],[3513,3309,3555,3326,3584,3287,3554,3239,3498,3187,3493,3135,3540,3149,3492,2950,3427,3122,3427,3122],[3600,3465,3645,3459,3661,3420,3607,3382,3582,3328,3582,3328],[3554,3239,3554,3178,3540,3149],[1149,3314,1143,3237,1095,3208,1064,3176,995,3138,1006,3096,997,3054,948,3031,906,3210,844,3251,761,3334,753,3410,814,3466,838,3548,822,3643,842,3695,842,3695],[-867,2766,-867,2884,-706,2958,-606,2973,-524,3e3,-486,3050,-369,3090,-365,3164,-307,3172,-262,3209,-131,3226,-113,3265,-173,3392,-179,3453,-217,3517,-217,3517],[948,3031,980,2942,986,2896,968,2814,976,2769,963,2714,971,2651,932,2609,991,2537,995,2494,1031,2438,1077,2456,1156,2410,1200,2347,1200,2347],[3572,3271,3683,3231,3879,3338,3920,3216,3700,3151,3800,3051,3750,3e3,3674,2987,3650,2951,3607,2920,3495,2936,3495,2936],[5607,2606,5626,2571],[5640,2493,5589,2492,5580,2427,5553,2393,5553,2353,5523,2311,5521,2271,5200,2300,5162,2401,5158,2424],[5139,2463,5081,2475,5081,2475],[4842,2855,4771,2853,4746,2900,4657,2910,4730,3006,4798,2998,4798,2998],[3879,3338,4101,3442,4138,3563,4129,3636,4184,3661,4235,3723,4278,3739,4394,3726,4429,3700,4477,3717,4542,3598,4608,3568,4615,3509,4565,3475,4542,3397,4611,3302,4734,3247,4785,3171,4768,3098,4802,3045,4857,2993,4857,2993],[4657,2910,4471,2918,4189,3119,4040,3189,3920,3216,3920,3216],[5311,1665,5278,1735,5200,1900,5500,2e3,5567,2200,5521,2271,5521,2271],[10258,1219,10235,1339,10299,1423,10428,1442,10522,1427,10604,1388,10650,1457,10738,1420,10761,1354,10749,1234,10581,1157,10625,1096,10520,1089,10433,1049,10433,1049],[10214,622,10181,581,10116,569,10108,621,10026,664,10009,646],[9855,993,9904,1096,9959,1189,9920,1280,9921,1327,9910,1383,9843,1462,9819,1512,9890,1618,9850,1684,9786,1757,9738,1845,9780,1863,9825,1971,9896,1975,9954,2019,10012,2042,10055,2011,10060,1951,10128,1946,10104,1841,10106,1751,10211,1811,10300,1796,10320,1831,10396,1824,10472,1743,10478,1644,10559,1557,10554,1472,10522,1427,10522,1427],[10012,2042,10033,2079,10118,2144,10180,2117,10165,2232,10217,2246,10275,2168,10320,2077,10444,2076,10482,1989,10418,1962,10390,1927,10509,1867,10593,1748,10656,1660,10731,1591,10756,1520,10738,1420,10738,1420],[9237,2067,9230,2148,9267,2204,9317,2228,9306,2270,9329,2304,9333,2408,9411,2385,9455,2467,9460,2516,9515,2600,9513,2657,9642,2726,9713,2708,9705,2770,9733,2826,9791,2834,9825,2775,9868,2751,9871,2674,9867,2592,9772,2508,9761,2390,9866,2406,9890,2314,9953,2295,9924,2212,9998,2174,10042,2156,10115,2185,10118,2144,10118,2144],[10217,2246,10271,2271,10350,2270,10448,2282,10533,2335,10581,2298,10672,2279,10657,2222,10704,2181,10805,2155,10805,2155],[12835,3861,12778,3830,12707,3826,12668,3781,12624,3784,12618,3775],[12426,3993,12508,4057,12618,4111,12687,4182,12734,4150,12821,4147,12805,4199,12960,4242,13e3,4298,13064,4240,13064,4240],[11668,4989,11619,4913,11548,4814,11574,4773,11631,4785,11729,4770,11806,4807,11887,4775,11977,4705,11887,4680,11742,4667,11672,4639,11598,4573,11446,4534,11346,4481,11243,4501,11187,4510,11135,4446,11167,4407,11113,4341,11041,4287,10924,4252,10774,4248,10613,4214,10496,4160,10452,4191,10331,4191,10183,4251,10085,4266,9952,4252,9745,4275,9635,4273,9576,4332,9531,4424,9469,4435,9348,4498,9213,4512,9095,4529,9059,4572,9097,4689,9028,4769,8885,4807,8802,4860,8775,4930,8775,4930],[9267,2204,9214,2363,9171,2299,9116,2350,9147,2407,9191,2413,9238,2498,9180,2515,9087,2513,8992,2527,8983,2596,8935,2602,8856,2645,8821,2577,8893,2524,8831,2487,8808,2450,8870,2423,8853,2363,8888,2288,8903,2206,8903,2206],[6818,2369,6884,2436,7104,2436,7084,2521,7028,2572,7017,2649,6951,2694,7062,2799,7178,2791,7282,2896,7345,2998,7442,3098,7441,3169,7526,3227,7445,3277,7410,3344,7375,3432,7424,3475,7576,3451,7687,3465,7784,3549,7891,3432,7881,3351,7921,3299,7918,3248,7846,3262,7874,3152,7972,3088,8111,3018,8048,2973,8009,2879,8106,2842,8200,2793,8330,2736,8467,2724,8525,2673,8602,2663,8723,2640,8806,2641,8817,2681,8804,2745,8812,2788,8873,2809,8881,2730,8974,2672,9037,2688,9122,2681,9203,2684,9211,2745,9170,2777,9250,2790,9341,2864,9457,2928,9541,2903,9612,2945,9659,2883,9625,2841,9733,2826,9733,2826],[8881,2730,8948,2804,9002,2830,9073,2806,9126,2804,9170,2777,9170,2777],[8111,3018,8152,3042,8233,3011,8334,2946,8390,2932,8424,2884,8501,2864,8582,2820,8695,2797,8812,2788,8812,2788],[6150,2508,6188,2624,6332,2676,6323,2722,6275,2738,6273,2826,6177,2870,6137,2930,6087,2983,6255,2932,6355,2947,6415,2934,6505,2947,6635,2989,6638,3074,6694,3130,6768,3130,6856,3171,6932,3190,6926,3250,6969,3311,7032,3336,6993,3402,7088,3399,7116,3435,7161,3515,7150,3565,7126,3607,7185,3651,7292,3672,7407,3684,7458,3702,7516,3713,7590,3667,7619,3590,7784,3549,7784,3549],[6783,3715,6886,3734,6952,3761,7012,3759,7038,3814,7081,3849,7135,3826,7154,3791,7145,3707,7184,3674,7219,3695,7264,3705,7326,3750,7395,3742,7498,3742,7516,3713],[6087,2983,6178,3074,6170,3138,6094,3155,6086,3218,6054,3298,6096,3353,6053,3368,6080,3440,6121,3565,6223,3527,6298,3540,6319,3586,6398,3601,6455,3631,6474,3711,6559,3730,6622,3739,6652,3736],[7101,4024,7065,3994,6956,4010,6946,3953,7055,3960,7178,3928,7368,3943,7393,3851,7486,3838,7498,3742,7498,3742],[8026,4235,7854,4158,7819,4119,7691,4107,7653,4043,7547,4056,7478,4037,7382,3989,7368,3943,7368,3943],[6121,3565,6112,3649,6038,3653,5923,3741,5844,3752,5733,3803,5662,3812,5618,3794,5551,3796,5480,3739,5392,3720,5392,3720],[4477,3717,4422,3797,4411,3943,4479,3971,4495,3934,4546,3887,4614,3874,4768,3951,4835,3929,4801,3879,4863,3827,4888,3832],[3615,3582,3669,3626,3674,3682,3817,3690,3870,3671,3952,3672,4068,3709,4121,3707,4235,3723,4235,3723],[4614,3874,4574,3932,4530,3947,4479,3971,4440,4e3,4366,4025,4375,4074,4497,4125,4556,4081,4589,4022,4561,3990,4604,3963,4648,3946,4651,3877,4651,3877],[2064,6911,2198,6862,2354,6794,2357,6640,2390,6601,2390,6601],[3179,5210,3093,5204,3056,5132,3016,5142,2926,5137,2862,5143,2824,5157,2746,5159,2634,5183,2533,5191,2455,5189,2401,5162,2353,5158,2351,5202,2320,5249,2380,5269,2353,5347,2348,5391,2445,5391,2554,5428,2577,5485,2659,5517,2649,5561,2710,5578,2818,5617,2818,5617],[2960,4529,2915,4546,2868,4530,2823,4549,2866,4594,2894,4626,2976,4635,2956,4693,2941,4735,2912,4785,2867,4812,2826,4816,2752,4847,2686,4837,2620,4822,2521,4789,2440,4798,2376,4799,2314,4810,2271,4788,2208,4842,2228,4883,2278,4903,2252,4948,2343,5031,2392,5043,2353,5158,2353,5158],[2256,4909,2161,4947,2089,4933,2042,4943,1982,4922,1932,4957,1891,4944,1839,4999,1765,5005,1687,5047,1618,5042,1549,5078,1502,5111,1461,5175,1444,5263,1407,5298,1412,5376,1412,5376],[2273,5433,2324,5422,2348,5391],[2271,4788,2210,4767,2163,4699,2102,4632,2022,4613,1960,4617,1883,4591,1846,4576,1763,4595,1688,4638,1637,4684,1620,4685],[1698,4812,1690,4772,1634,4771,1620,4685,1514,4666,1463,4643,1381,4651,1238,4677,1215,4711,1117,4694,1044,4689,993,4692,948,4710,960,4752,1040,4730,1142,4752,1214,4770,1262,4767,1303,4764,1288,4829,1360,4888,1434,4856,1490,4896,1603,4873,1650,4879,1696,4860,1698,4812,1749,4787,1870,4788,1918,4811,1966,4827,2024,4833,2080,4862,2187,4832,2208,4842],[2823,4549,2805,4595,2816,4637,2813,4681,2755,4741,2723,4783,2692,4812,2662,4822],[2856,4371,2797,4381,2724,4418,2607,4394,2557,4369,2410,4374,2333,4390,2266,4424,2246,4470,2156,4477,2148,4518,2087,4542,2022,4613,2022,4613],[2105,5603,2220,5634,2388,5627,2486,5637,2553,5610,2649,5561,2649,5561],[2431,5779,2517,5797,2560,5785,2646,5748,2729,5747,2729,5747],[1502,5111,1457,5100,1406,5093,1334,5073,1297,5048,1224,5027,1252,4955,1303,4931,1360,4888,1360,4888],[960,4752,852,4783,747,4762,747,4762],[619,4946,624,4990,616,5080,599,5185,659,5185,684,5223,709,5314,691,5348],[853,5496,928,5483,992,5498,992,5498],[2800,4201,2714,4214,2612,4183,2611,4133,2520,4123,2449,4158,2369,4131,2295,4134,2288,4200,2238,4232,2261,4290,2298,4321,2250,4364,2266,4424,2266,4424],[2612,4183,2660,4156,2629,4094,2606,4082],[2015,3963,2062,4011,2100,4058,2167,4093,2206,4115,2260,4113,2295,4134,2295,4134],[4155,4154,4262,4158,4358,4109,4358,4109],[1937,4188,1974,4269,2028,4232,2059,4186,2060,4109,2102,4084,2102,4084],[1883,4591,1907,4552,1939,4524,1901,4486,1855,4508,1786,4507,1700,4523,1653,4521,1596,4523,1575,4482,1624,4435,1691,4367,1730,4345,1767,4303,1856,4265,1845,4248],[1371,4550,1441,4547,1493,4547,1532,4573,1577,4624,1657,4650,1657,4650],[1044,4689,1036,4648,992,4631,918,4644,897,4604,849,4600,776,4582,727,4578,684,4599,684,4599],[568,4953,578,5009,604,5013],[331,5135,405,5127,497,5147,561,5104,616,5080,616,5080],[-903,4188,-867,4214,-826,4228,-801,4179,-742,4179,-667,4188,-639,4138,-685,4111,-686,4033,-707,3971,-750,3963,-710,3903,-737,3837,-703,3808,-754,3743,-745,3710],[-757,5513,-737,5460,-757,5406,-695,5407,-620,5387,-620,5387],[1381,4651,1370,4602,1394,4559,1394,4559],[4497,4125,4596,4112,4650,4106,4615,4172,4641,4186],[11421,453,11466,401,11487,435,11535,432,11540,495,11545,545,11545,545],[1696,4860,1754,4880,1791,4900,1840,4931,1885,4950,1885,4950],[4308,1270,4235,1254,4201,1287,4160,1345,4115,1377,4090,1412,4003,1452,3934,1453,3851,1451,3791,1496,3759,1421,3643,1442,3643,1442],[4278,1635,4322,1667,4312,1709,4338,1758,4379,1732,4522,1743,4637,1723,4700,1695,4747,1712,4818,1817,4912,1862,5200,1900,5200,1900],[3398,3506,3353,3504,3292,3509,3273,3514],[2500,2200,2500,2568,2500,2924,2470,3004,2496,3066,2480,3109,2517,3157,2517,3157],[3530,551,3471,659,3425,683,3408,723,3357,771,3295,778,3329,836,3382,838,3398,869],[4235,1254,4200,1210,4166,1163,4176,1105,4231,1103,4278,1093,4256,1057,4293,1002,4330,954,4368,918,4695,800,4779,800,4779,800],[4314,1146,4278,1093,4278,1093],[3042,-114,2982,-144,2958,-134],[3083,351,3125,378,3188,356,3269,379,3339,379,3400,425,3400,425],[1901,4486,1912,4442,1960,4404,1945,4357,1903,4343,1856,4265,1856,4265],[2059,4186,2135,4221,2192,4230,2238,4232,2238,4232],[2158,4225,2177,4268,2127,4291,2081,4327,2050,4288,1996,4311,1949,4335,1922,4352],[2026,4281,2007,4259]]};var Uu={NY:[[-7407,4066,-7409,4057,-7426,4050,-7420,4063,-7407,4066],[-7976,4227,-7915,4255,-7905,4269,-7885,4278,-7893,4296,-7901,4299,-7901,4306,-7907,4308,-7907,4326,-7849,4337,-7780,4334,-7753,4323,-7680,4331,-7642,4352,-7630,4351,-7620,4357,-7623,4380,-7630,4384,-7613,4390,-7638,4403,-7631,4420,-7591,4437,-7531,4484,-7483,4502,-7334,4501,-7338,4484,-7333,4479,-7339,4464,-7329,4444,-7333,4437,-7331,4427,-7344,4404,-7335,4377,-7343,4359,-7330,4362,-7325,4355,-7326,4275,-7351,4209,-7355,4130,-7348,4121,-7373,4110,-7366,4098,-7381,4085,-7378,4079,-7372,4087,-7349,4095,-7323,4090,-7314,4097,-7264,4098,-7228,4116,-7233,4111,-7210,4099,-7186,4107,-7305,4067,-7394,4054,-7401,4057,-7405,4069,-7391,4100,-7470,4136,-7474,4143,-7498,4148,-7508,4161,-7508,4180,-7526,4187,-7536,4200,-7976,4200,-7976,4227]],MA:[[-7028,4131,-7013,4129,-7006,4131,-7002,4137,-6996,4125,-7012,4124,-7028,4131],[-7083,4135,-7077,4135,-7060,4148,-7049,4139,-7045,4142,-7045,4135,-7071,4134,-7078,4130,-7083,4135],[-7326,4275,-7129,4270,-7126,4274,-7118,4274,-7118,4279,-7113,4282,-7106,4281,-7103,4286,-7082,4287,-7078,4269,-7069,4265,-7065,4269,-7060,4266,-7065,4258,-7087,4255,-7083,4250,-7099,4241,-7095,4234,-7100,4235,-7101,4228,-7096,4227,-7088,4231,-7072,4221,-7064,4209,-7070,4199,-7055,4193,-7052,4186,-7054,4182,-7041,4174,-7026,4171,-7e3,4181,-7003,4193,-7008,4190,-7009,4203,-7015,4206,-7020,4202,-7024,4207,-7012,4207,-7003,4202,-6997,4191,-6993,4169,-6999,4154,-7001,4155,-6997,4165,-7e3,4167,-7035,4164,-7049,4155,-7061,4154,-7079,4145,-7095,4141,-7066,4154,-7063,4171,-7072,4174,-7072,4168,-7074,4170,-7076,4165,-7091,4162,-7095,4151,-7112,4150,-7113,4166,-7120,4168,-7133,4178,-7134,4190,-7138,4189,-7138,4202,-7276,4204,-7277,4200,-7282,4200,-7281,4204,-7349,4205,-7351,4209,-7326,4275]]};var{V:zi,sm:mt,mix:Tn,clamp:uo,mat:Nu}=qt,dn=(r,t,n=1)=>{let i=r*Math.PI/180,s=t*Math.PI/180;return zi(Math.cos(i)*Math.sin(s),Math.sin(i),Math.cos(i)*Math.cos(s)).multiplyScalar(n)},Sa=(r,t,n)=>{let i=r.angleTo(t);return i<1e-4?r.clone():r.clone().multiplyScalar(Math.sin((1-n)*i)/Math.sin(i)).addScaledVector(t,Math.sin(n*i)/Math.sin(i))},Wr={SAI:.3,NY:5.8,VAI:6.5,MA:8.3,FIM:9.1},$l=(r,t,n,i=1.012,s=i)=>{class o extends Bn{getPoint(c){return c=uo(c),Sa(r,t,c).multiplyScalar(Tn(i,s,c)+n*Math.pow(Math.sin(Math.PI*c),1.2))}}return new o};function Fu(r,t,n,i){let s=Dt(512,320,a=>{a.fillStyle=i,a.beginPath(),a.roundRect(12,12,488,232,70),a.fill(),a.beginPath(),a.moveTo(120,230),a.lineTo(96,308),a.lineTo(214,236),a.fill(),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle",a.font='700 124px "Exo 2","Trebuchet MS",sans-serif',a.fillText(r,256,112),a.font="500 40px Poppins,sans-serif",a.fillText(t,256,198)}),o=new an(new cn({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.userData.k=[.24,.15],o}function Ma(r){let t=new gt,n=Dt(640,140,o=>{o.font='600 62px "Exo 2",sans-serif';let a=o.measureText(r).width+80;o.fillStyle="#133838e8",o.beginPath(),o.roundRect(320-a/2,16,a,100,50),o.fill(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.fillText(r,320,68)}),i=new an(new cn({map:n,transparent:!0,depthWrite:!1,toneMapped:!1})),s=new an(zn("#ffc45c").material);return t.add(s,i),t.userData={s:i,p:s},t}var yg=()=>{let r="#1b4d4d",t="#E2AE53",{pinta:n,mt:i}=qt;return sn([n(new Le(.42,.36,.32,24),r,i(0,-.2)),n(new ve(1.15,.07,1.15),r,i(0,0,0,0,.785)),n(new Le(.015,.015,.5,6),t,i(.62,-.25)),n(new rn(.07,.2,10),t,i(.62,-.55)),n(new lt(.05,10,8),t,i(0,.05)),n(new ve(.62,.015,.02),t,i(.31,.045))])},vg=()=>{let r=[],{pinta:t,mt:n}=qt;for(let i of[1,-1]){let s=(o,a,c=0)=>n(0,0,0,0,0,.22*i).multiply(n(o*i,a,c));r.push(t(new ve(.62,.05,.85),"#E2AE53",s(.3,-.05)),t(new ve(.56,.09,.77),"#fbfaf5",s(.29,.01)));for(let o=0;o<5;o++)r.push(t(new ve(.38,.006,.03),"#5a8f88",s(.3,.06,-.27+o*.13)))}return sn(r)},_g=()=>{let{pinta:r,mt:t}=qt;return sn([r(new ve(1,.62,.36),"#f3f4f2"),r(new ve(1.01,.22,.37),"#205B5B",t(0,-.05)),r(new Le(.23,.25,.24,28),"#1b2a2e",t(0,0,.26,1.571)),r(new ln(.2,.035,8,28),"#E2AE53",t(0,0,.38)),r(new Le(.15,.15,.03,24),"#4d8ea6",t(0,0,.37,1.571)),r(new ve(.3,.14,.22),"#1b2a2e",t(0,.36))])},Mg=()=>{let r=Dt(360,500,s=>{s.fillStyle="#143f52",s.fillRect(0,0,360,500),s.strokeStyle=s.fillStyle="#E2AE53",s.lineWidth=7,s.beginPath(),s.arc(180,235,78,0,7),s.stroke(),s.beginPath(),s.ellipse(180,235,33,78,0,0,7),s.stroke(),s.beginPath(),s.moveTo(102,235),s.lineTo(258,235),s.stroke(),s.textAlign="center",s.font="600 42px Poppins,sans-serif",s.fillText("PASSPORT",180,415)}),t=Nu("#fff",{map:r,roughness:.6}),n=Nu("#143f52"),i=Nu("#f3f0e6");return new Pe(new ve(.72,1,.09),[n,i,i,i,t,t])};function Jl(r,[t,n,i,s],o){let c=Math.round(1400*(s-i)/(n-t)*1.18),l=m=>(m-t)/(n-t)*1400,h=m=>(s-m)/(s-i)*c,f=Dt(1400,c,m=>{let v=()=>{m.beginPath();for(let S of r){for(let M=0;M<S.length;M+=2)M?m.lineTo(l(S[M]/100),h(S[M+1]/100)):m.moveTo(l(S[0]/100),h(S[1]/100));m.closePath()}};m.save(),v(),m.clip(),o(m,1400,c),m.restore(),v(),m.lineJoin="round",m.strokeStyle="#ffe2a0",m.lineWidth=7,m.stroke()}),u=44,d=30,p=[],x=[],y=[];for(let m=0;m<=d;m++)for(let v=0;v<=u;v++){let S=dn(Tn(i,s,m/d),Tn(t,n,v/u),1.0035);if(p.push(S.x,S.y,S.z),x.push(v/u,m/d),v<u&&m<d){let M=m*(u+1)+v;y.push(M,M+1,M+u+1,M+1,M+u+2,M+u+1)}}let g=new dt;return g.setAttribute("position",new qe(p,3)),g.setAttribute("uv",new qe(x,2)),g.setIndex(y),g.computeVertexNormals(),new Pe(g,new pt({map:f,transparent:!0,opacity:0,depthWrite:!1,roughness:1,emissive:"#fff",emissiveMap:f,emissiveIntensity:.32}))}var Sg=(r,t,n)=>{for(let o=0;o<13;o++)r.fillStyle=o%2?"#fff":"#B22234",r.fillRect(0,o*n/13,t,n/13+1);let i=t*.42,s=n*7/13;r.fillStyle="#2f3266",r.fillRect(0,0,i,s),r.fillStyle="#fff";for(let o=0;o<9;o++)for(let a=0;a<(o%2?5:6);a++){let c=i*(a*2+1+o%2)/12,l=s*(o+1)/10;r.beginPath();for(let h=0;h<10;h++){let f=-1.5708+h*.6283,u=h%2?6.5:16;r.lineTo(c+Math.cos(f)*u,l+Math.sin(f)*u)}r.fill()}},Bu=(r,t,n)=>{r.fillStyle="#0a9a48",r.fillRect(0,0,t,n),r.fillStyle="#ffdf22",r.beginPath(),r.moveTo(t*.5,n*.1),r.lineTo(t*.93,n*.48),r.lineTo(t*.5,n*.86),r.lineTo(t*.07,n*.48),r.fill(),r.fillStyle="#123a86",r.beginPath(),r.arc(t*.5,n*.48,n*.17,0,7),r.fill(),r.strokeStyle="#fff",r.lineWidth=n*.028,r.save(),r.clip(),r.beginPath(),r.arc(t*.42,n*.86,n*.4,-2.2,-.6),r.stroke(),r.restore()};function r0(r,t,n=!1,i=!1){let s=new nn;s.background=new Be("#06151b"),s.add(new ii("#e8f3f6","#23404a",1.5));let o=new Xi("#fff3dc",2.6),a=zi(-.75,.42,.55).normalize();o.position.copy(a).multiplyScalar(5),s.add(o);{let Z=[],me=[],ue=gr(7);for(let Y=0;Y<1500;Y++){let Q=zi(ue()-.5,ue()-.5,ue()-.5).normalize().multiplyScalar(26+ue()*8);Z.push(Q.x,Q.y,Q.z);let O=.25+ue()**4*.75;me.push(O,O,O*1.05)}let P=new dt;P.setAttribute("position",new qe(Z,3)),P.setAttribute("color",new qe(me,3)),s.add(new Fr(P,new hr({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let c=new Xi("#ffffff",1.7);s.add(c,c.target);let l=new ut,h=new gt;s.add(h);let f={d:{value:t.dia},w:{value:t.agua},n:{value:t.nuvens},s:{value:a},g:{value:0},pt:{value:0}},u=new Pe(new lt(1,128,80),new Kt({uniforms:f,vertexShader:"varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Gt+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;void main(){vec3 c=texture2D(d,u).rgb;float a=smoothstep(.35,.75,texture2D(w,u).r);vec3 V=normalize(cameraPosition-W),M=normalize(N);
  c=pow(c,vec3(.8))*1.75;float ruga=fbm(u*vec2(900.,450.))*.6+fbm(u*vec2(2600.,1300.))*.4;c*=mix(1.,.72+.56*ruga,(1.-a)*pt*.75);c=mix(c,vec3(.018,.12,.2)+c*vec3(.42,.72,.86),a*.88);
  float dn=dot(M,s),l=smoothstep(-.25,.75,dn);vec3 o=c*(.2+.98*l);o*=1.-.34*texture2D(n,u+vec2(-.0016,.001)).r*g;vec3 H=normalize(s+V);o+=vec3(1.,.9,.7)*a*pow(max(dot(M,H),0.),400.)*.0;
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));u.rotation.y=-Math.PI/2,h.add(u);let d=new Pe(new lt(1.011,96,60),new pt({color:"#fff",alphaMap:t.nuvens,transparent:!0,depthWrite:!1,roughness:1}));d.rotation.y=-Math.PI/2,h.add(d),h.add(new Pe(new lt(1.14,64,40),new Kt({transparent:!0,side:hn,depthWrite:!1,blending:pr,uniforms:{s:{value:a}},vertexShader:"varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}"})));let p=(Z,me,ue)=>{let P=[];for(let O of Z)for(let H=0;H<O.length-2;H+=2){let he=dn(O[H+1]/100,O[H]/100,ue),oe=dn(O[H+3]/100,O[H+2]/100,ue);P.push(he.x,he.y,he.z,oe.x,oe.y,oe.z)}let Y=new dt;Y.setAttribute("position",new qe(P,3));let Q=new Oo(Y,new Zs({color:me,transparent:!0,opacity:.4,depthWrite:!1}));return h.add(Q),Q},x=p(_a.fr,"#fff3d6",1.0025),y=p(_a.st,"#fff",1.0045),g=Jl(_a.us,[-125.5,-66,24,50],Sg),m=Jl(_a.br,[-74.5,-34,-34.2,5.6],Bu);h.add(g,m);let v=n?dn(-22.9,-43.2):dn(-23.4,-46.5),S=dn(40.7,-73.9),M=i?$l(v,S,.13,1.009,1.0056):$l(v,S,.13),E=280,R=new On(M,E,.0032,8),I=new Pe(R,new Hn({color:"#ffc65e",toneMapped:!1}));h.add(I);let A={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]},b=[n?[-23.5,-46.6,"S\xE3o Paulo","BOS"]:[-22.9,-43.2,"Rio de Janeiro","BOS"],[4.7,-74,"Bogot\xE1","MIA"],[38.7,-9.1,"Lisboa","BOS"],[-8.8,13.2,"Luanda","NY"],[19.4,-99.1,"Ciudad de M\xE9xico","HOU"],[40.4,-3.7,"Madrid","MIA"],[-12,-77,"Lima","HOU"],[6.5,3.4,"Lagos","NY"],[51.5,-.1,"London","CHI"],[-34.6,-58.4,"Buenos Aires","MIA"],[14.7,-17.4,"Dakar","NY"],[48.9,2.3,"Paris","NY"],[10.5,-66.9,"Caracas","MIA"],[-1.3,36.8,"Nairobi","BOS"],[-33.4,-70.6,"Santiago","LA"],[41.9,12.5,"Roma","CHI"],[18.5,-69.9,"Santo Domingo","NY"],[33.6,-7.6,"Casablanca","BOS"],[-16.5,-68.1,"La Paz","HOU"],[52.5,13.4,"Berlin","NY"],[-33.9,18.4,"Cape Town","MIA"],[30,31.2,"Cairo","NY"]],_=.85,C=b.length*_,{pinta:B,mt:z}=qt,G=(Z,me)=>{let ue=[];for(let Y of[1,-1])for(let Q of Y>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])ue.push(Z[Q][0]*Y,Z[Q][1],Z[Q][2]);let P=new dt;return P.setAttribute("position",new qe(ue,3)),P.setAttribute("uv",new qe(new Float32Array(ue.length/3*2),2)),B(P,me)},V=sn([B(new ti(.14,1.75,6,14).rotateX(Math.PI/2),"#ffffff"),G([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],"#eef2f2"),G([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],"#eef2f2"),B(new ve(.03,.42,.26),"#E2AE53",z(0,.28,-.93,-.5)),B(new Le(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",z(.36,-.12,.12)),B(new Le(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",z(-.36,-.12,.12))],{side:St,roughness:.4,emissive:"#ffffff",emissiveIntensity:.12}),ee=b.map(([Z,me,ue,P],Y)=>{let Q=dn(Z,me),O=dn(...A[P]),H=Q.angleTo(O),he=$l(Q,O,.05+H*.2),oe=Y%3===1?"#a9f0dc":Y%3===2?"#ffffff":"#ffc65e",be=new Pe(new On(he,80,.0042,6),new Kt({transparent:!0,depthWrite:!1,uniforms:{h:{value:0},o:{value:0},c:{value:new Be(oe)}},vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));
#include <colorspace_fragment>
}`})),Ge=new Pe(V.geometry,V.material),We=Ma(ue);return We.position.copy(Q).multiplyScalar(1.006),h.add(be,Ge,We),{c:he,m:be,av:Ge,et:We,dur:3.6+H*2.6}});function ce(Z,me){ee.forEach((ue,P)=>{let Y=Z-P*_,Q=Y<0?-1:Y%C,O=Q>=0&&Q<ue.dur+1.6;if(ue.m.visible=ue.av.visible=ue.et.visible=O,!O)return;let H=mt(0,1,Q/ue.dur)*.5+uo(Q/ue.dur)*.5,he=ue.c.getPoint(H),oe=ue.c.getPoint(Math.min(1,H+.01)).sub(ue.c.getPoint(Math.max(0,H-.01))).normalize(),be=he.clone().normalize(),Ge=be.clone().addScaledVector(oe,-be.dot(oe)).normalize(),We=oe.clone().cross(Ge);ue.m.material.uniforms.h.value=H,ue.m.material.uniforms.o.value=1-mt(ue.dur,ue.dur+1.6,Q),ue.av.position.copy(he),l.makeBasis(We.negate(),Ge,oe),ue.av.quaternion.setFromRotationMatrix(l),ue.av.scale.setScalar(.058*mt(0,.5,Q)*(1-mt(ue.dur-.25,ue.dur+.15,Q))+1e-4);let U=ue.et.position.clone().normalize(),T=mt(.12,.4,U.dot(me.position.clone().normalize())),$=mt(0,.35,Q)*(1-mt(1.9,2.6,Q))*T,se=me.position.distanceTo(ue.et.position);ue.et.visible=$>.01,ue.et.userData.s.scale.set(.215*se,.047*se,1),ue.et.userData.s.position.copy(U).multiplyScalar(.036*se),ue.et.userData.s.material.opacity=$,ue.et.userData.p.scale.setScalar(.06*se*$)})}let ie=Ma(n?"Rio de Janeiro":"S\xE3o Paulo"),_e=Ma("Nova York");ie.position.copy(v).multiplyScalar(1.006),_e.position.copy(S).multiplyScalar(1.006),h.add(ie,_e);let j=Xn();h.add(j);let te=(Z,me,ue)=>{let P=M.getPoint(Z),Y=M.getPoint(Math.min(1,Z+.01)).sub(P).normalize(),Q=P.clone().normalize(),O=Y.clone().cross(Q).normalize();return P.addScaledVector(O,me).addScaledVector(Q,ue)},q=()=>innerWidth/innerHeight<.8,le=[[Fu("Ol\xE1","portugu\xEAs","#fff","#205B5B"),.24,-.17,.07,1],[Mg(),.3,.17,.02,.1],[Fu("Hola","espa\xF1ol","#133838","#E2AE53"),.42,.19,.07,1],[vg(),.48,-.17,.02,.1],[_g(),.57,.17,.01,.09],[Fu("Hello","English","#133838","#fff"),.66,-.19,.07,1],[yg(),.73,.16,.03,.1]].filter(Z=>!i||Z[0].isSprite).map(([Z,me,ue,P,Y])=>{h.add(Z);let Q=O=>Z.position.copy(te(me,ue*O,P));return Q(1),{m:Z,t:me,e:Y,poe:Q,q:new Jt().setFromUnitVectors(zi(0,1,0),Z.position.clone().normalize())}}),xe=Z=>{let me=M.getPoint(Z),ue=M.getPoint(Math.min(1,Z+.004)).sub(M.getPoint(Math.max(0,Z-.004))).normalize(),P=me.clone().normalize(),Y=P.clone().addScaledVector(ue,-P.dot(ue)).normalize();return{p:me,f:ue,r:P,up:Y,s:ue.clone().cross(Y).normalize()}},F=dn(39.5,-90,1),N=Z=>(Z=uo(Z),Z*Z*Z*(Z*(Z*6-15)+10)),K=null;if(i){let Z=dn(42.36,-71.06),me=$l(S,Z,.013,1.0056);((Ge,We,U,T)=>{let $=Ge.attributes.position,se=[];for(let ge=0;ge<=U;ge++)se.push(We.getPointAt(ge/U));for(let ge=0;ge<$.count;ge++){let fe=ge/9|0,Ye=se[fe],Ce=T(fe/U);$.setXYZ(ge,Tn(Ye.x,$.getX(ge),Ce),Tn(Ye.y,$.getY(ge),Ce),Tn(Ye.z,$.getZ(ge),Ce))}})(R,M,E,Ge=>Tn(1,.24,mt(.55,.97,Ge)));let P=new On(me,60,77e-5,8),Y=new Pe(P,new Hn({color:"#ffc65e",toneMapped:!1,transparent:!0}));h.add(Y);let Q=Ge=>(We,U,T)=>{We.fillStyle=Ge,We.fillRect(0,0,U,T)},O=Jl(Uu.NY,[-79.9,-71.7,40.4,45.1],Q("#E2AE53")),H=Jl(Uu.MA,[-73.6,-69.8,41.1,43],Q("#4fc3a1"));for(let Ge of[O,H])Ge.renderOrder=3,h.add(Ge);let he=Ma("Nova York"),oe=Ma("Massachusetts");he.position.copy(S).multiplyScalar(1.006),oe.position.copy(Z).multiplyScalar(1.006),he.userData.s.center.set(.84,.2),oe.userData.s.center.set(q()?.52:.2,q()?-.5:-.1);for(let Ge of[he,oe])Ge.userData.s.renderOrder=Ge.userData.p.renderOrder=6;h.add(he,oe);let be=(Ge,We)=>[0,.28].map(U=>{let T=new Pe(new Jo(.82,1,56),new Hn({color:"#fff1cf",transparent:!0,depthWrite:!1,side:St,toneMapped:!1}));return T.position.copy(Ge).multiplyScalar(1.0048),T.quaternion.setFromUnitVectors(zi(0,0,1),Ge.clone().normalize()),T.renderOrder=4,h.add(T),{m:T,t0:We+U}});K={BO:Z,R2:me,t2:Y,eNY:O,eMA:H,mNY:he,mMA:oe,on:[...be(S,Wr.NY-.12),...be(Z,Wr.MA-.12)],qa:new Jt,qb:new Jt}}let ae=(Z,me,ue)=>{let P=Z.getPoint(me),Y=P.clone().normalize(),Q=Z.getPoint(Math.min(1,me+.006)).sub(Z.getPoint(Math.max(0,me-.006))).normalize();Q.addScaledVector(Y,-Y.dot(Q)*.45).normalize();let O=Y.clone().addScaledVector(Q,-Y.dot(Q)).normalize(),H=Q.clone().cross(O).normalize();return ue&&(l.makeBasis(H.clone().negate(),O,Q),ue.setFromRotationMatrix(l)),{p:P,f:Q,r:Y,s:H}};function Te(Z,me,ue,P,Y,Q){let O=q(),H=Wr,he=uo((Z-H.SAI)/(H.NY-H.SAI)),oe=N(he)*.45+mt(0,1,he)*.55,be=uo((Z-H.VAI)/(H.MA-H.VAI)),Ge=mt(0,1,be),We=N((Z-2.5)/3.3),U=mt(0,1,P),T=1-P,$=ae(M,oe,K.qa),se=ae(K.R2,Ge,K.qb),ge=Z<H.VAI?$.p:se.p;R.setDrawRange(0,Math.floor(E*oe)*48),K.t2.geometry.setDrawRange(0,Math.floor(60*Ge)*48),j.position.copy(ge),j.quaternion.copy(K.qa).slerp(K.qb,N((Z-H.NY+.05)/(H.VAI-H.NY+.25))),j.rotateZ(Math.sin(he*Math.PI*2)*-.13*(1-We)),j.scale.setScalar(Tn(Tn(.03,.055,mt(.2,1.8,Z))*(O?.85:1),O?.0165:.0125,We)*(1-mt(0,.35,P))),j.visible=P<.34,j.userData.estado(ue,{});for(let Ke of le){let X=mt(Ke.t-.17,Ke.t-.08,oe)*(1-mt(Ke.t+.015,Ke.t+.07,oe))*(1-We),Re=Math.max(1e-4,(O?.5:1)*X);Ke.m.scale.set(Ke.m.userData.k[0]*Re,Ke.m.userData.k[1]*Re,1),Ke.m.visible=X>.001}let fe=Tn(.5,1,N(Z/2.4)),Ye=$.p.clone().addScaledVector($.f,-.44*fe).addScaledVector($.r,.29*fe).addScaledVector($.s,-.08),Ce=N((Z-H.NY-.2)/2.2),ke=Ye.lerp(dn(O?34:34.6,-76.4+Ce*2.6,O?1.205:1.135),We),Ze=$.p.clone().addScaledVector($.f,.1*fe).addScaledVector($.r,-.05*fe).lerp(dn(O?40.7:41.1,-74.3).lerp(dn(41.9,-72.4),Ce),We),Ae=$.r.clone().lerp(zi(0,1,0),We).normalize();ke.length()<1.06&&ke.setLength(1.06),Ze.lerp(ge,4*We*(1-We)*(O?.85:.5));let we=innerWidth/innerHeight,Qe=-49-29*Math.cos((Y-2)*2*Math.PI/(C*2)+.55)-Q*30,Je=dn(17+3*Math.sin(Y*.12),Qe,we>1.1?4.05:we>.7?4.5:5.1);if(U>0){let Ke=ke.length();ke=Sa(ke.clone().normalize(),Je.clone().normalize(),U).multiplyScalar(1+Math.exp(Tn(Math.log(Ke-1),Math.log(Je.length()-1),U))),Ze.lerp(zi(0,0,0),U),Ae.lerp(zi(0,1,0),U).normalize()}c.position.copy(ke),c.target.position.copy(Ze),c.intensity=1.7*(1-U),me.up.copy(Ae),me.position.copy(ke),me.lookAt(Ze);let Oe=ke.length()-1;ce(Y,me),I.material.transparent=!0,I.material.opacity=1-mt(1.5,3.5,Y),I.visible=I.material.opacity>.01,K.t2.material.opacity=T,K.t2.visible=Z>H.VAI&&P<.98,m.material.opacity=.8*(1-mt(1.6,3,Z))*T,g.material.opacity=Math.max(.92*mt(2.2,3.4,Z)*(1-We)*T,.55*P),y.material.opacity=.6*mt(3,4.4,Z)*T,x.material.opacity=Tn(.42,.2,P),K.eNY.material.opacity=(.18*mt(3.6,5,Z)+.55*mt(H.NY-.2,H.NY+.5,Z))*T,K.eMA.material.opacity=(.18*mt(3.6,5,Z)+.6*mt(H.MA-.2,H.MA+.4,Z))*T,K.eNY.visible=K.eMA.visible=Z>3.5&&P<.99;for(let{m:Ke,t0:X}of K.on){let Re=(Z-X)/1.1;Ke.visible=Re>0&&Re<1,Ke.visible&&(Ke.scale.setScalar((O?.016:.0125)*(.15+1.1*(1-(1-Re)**3))),Ke.material.opacity=.95*(1-Re)**1.3)}f.pt.value=1-mt(.5,1.6,Oe),f.g.value=d.material.opacity=Tn(.12,.85,mt(.18,2,Oe)),d.rotation.y=-Math.PI/2+ue*.004,_e.visible=!1;for(let[Ke,X]of[[ie,1-mt(1.5,2.6,Z)],[K.mNY,mt(4.3,5.1,Z)],[K.mMA,mt(H.VAI+.1,H.VAI+.9,Z)]]){let Re=X*(1-mt(0,.5,P)),Ue=me.position.distanceTo(Ke.position);Ke.visible=Re>.01,Ke.userData.s.scale.set((O?.27:.2)*Ue,(O?.0594:.044)*Ue,1),Ke.userData.s.position.copy(Ke.position).normalize().multiplyScalar(.045*Ue),Ke.userData.s.material.opacity=Re,Ke.userData.p.scale.setScalar((.055+.02*Math.sin(ue*5))*Ue*Re+1e-5)}return U}return{S:s,aviao:j,tamanho(){le.forEach(Z=>Z.poe(q()?.31:i?.74:1))},quadro(Z,me,ue,P=0,Y=0,Q=0,O=0){if(i)return Te(Z,me,ue,P,Y,Q);let H=.05+.93*(mt(0,5.7,Z)*.45+uo(Z/5.7)*.55),{p:he,f:oe,r:be,up:Ge,s:We}=xe(H);R.setDrawRange(0,Math.floor(E*H)*48),j.visible=P<.02&&O<.6,I.visible=O<.75,j.position.copy(he),l.makeBasis(We.clone().negate(),Ge,oe),j.quaternion.setFromRotationMatrix(l),j.rotateZ(Math.sin(Z*1.2)*.12),j.scale.setScalar(.055*(1-mt(.15,.6,O))*(q()?.85:1)),j.userData.estado(ue,{});for(let we of le){let Qe=mt(we.t-.17,we.t-.08,H)*(1-mt(we.t+.015,we.t+.07,H))*(1-P),Je=Math.max(1e-4,(q()?.5:1)*Qe);we.m.isSprite?we.m.scale.set(we.m.userData.k[0]*Je,we.m.userData.k[1]*Je,1):(we.m.scale.setScalar(we.e*Je),we.m.quaternion.copy(we.q),we.m.rotateY(ue*.7+we.t*9),we.m.rotateX(.35)),we.m.visible=Qe>.001}let U=he.clone().addScaledVector(oe,-.44).addScaledVector(be,.29).addScaledVector(We,-.08),T=q()?dn(27,-82,2.15):dn(24,-81,1.62),$=mt(3.5,5.6,Z),se=U.lerp(T,$),ge=innerWidth/innerHeight,fe=-49-29*Math.cos((Y-2)*2*Math.PI/(C*2)+.55)-Q*30,Ye=dn(17+3*Math.sin(Y*.12),fe,ge>1.1?4.05:ge>.7?4.5:5.1),Ce=mt(0,1,P),ke=he.clone().addScaledVector(oe,.1).addScaledVector(be,-.05).lerp(Sa(S,F.clone().normalize(),q()?.12:.55),$),Ze=be.clone().lerp(zi(0,1,0),Math.max(Ce,$)).normalize();if(Ce>0){let we=se.length();se=Sa(se.clone().normalize(),Ye.clone().normalize(),Ce).multiplyScalar(Tn(we,Ye.length(),Ce)),ke.lerp(zi(0,0,0),Ce)}if(O>0){let we=dn(39.6,-73.4),Qe=Math.exp(Tn(Math.log(se.length()-1),Math.log(.085),O));se=Sa(se.clone().normalize(),we,mt(0,.8,O)).multiplyScalar(1+Qe),ke.lerp(dn(41.6,-74.2),mt(0,.8,O)),Ze.lerp(zi(0,1,0),O).normalize()}se.length()<1.05&&se.setLength(1.05),c.position.copy(se),c.target.position.copy(ke),c.intensity=1.7*(1-Ce),me.up.copy(Ze),me.position.copy(se),me.lookAt(ke);let Ae=se.length()-1;ce(Y,me),I.material.opacity=(1-mt(2.5,4.5,Y))*(1-mt(.1,.7,O)),I.material.transparent=!0,m.material.opacity=.8*(1-mt(1.1,2.6,Z))*(1-P),g.material.opacity=Math.max(.92*mt(2.7,4.3,Z)*(1-P),.55*P)*(1-mt(.1,.75,O)),y.material.opacity=.55*Math.max(mt(3.2,4.6,Z)*(1-P),0),x.material.opacity=Tn(.42,.2,P),f.pt.value=1-mt(.5,1.6,Ae),f.g.value=d.material.opacity=Tn(.3,.85,mt(.25,2,Ae)),d.rotation.y=-Math.PI/2+ue*.004;for(let[we,Qe]of[[ie,1-mt(1.2,2.2,Z)],[_e,mt(3.4,4.4,Z)]]){let Je=we===_e?Math.max(Qe*(1-P),0):Qe*(1-P),Oe=me.position.distanceTo(we.position);we.visible=Je*(1-O)>.01,we.userData.s.scale.set(.2*Oe,.044*Oe,1),we.userData.s.position.copy(we.position).normalize().multiplyScalar(.045*Oe),we.userData.s.material.opacity=Je*(1-O),we.userData.p.scale.setScalar((.055+.02*Math.sin(ue*5))*Oe)}return Ce}}}var{V:Xr,sm:Si,mix:qr,mat:Kl,sorte:bg}=qt;function s0(r){let t=new nn,n=Xr(-.55,.62,-.3).normalize(),i="#d3e0e8",s=new Be("#86aecb"),o=new Be("#06151b"),a=["#2f78bd","#93bfe0",i].map(b=>new Be(b));t.fog=new Li(i,110,430);let c=oi("#2f78bd","#93bfe0",i,n,"#ffe9bd");t.add(c);{let b=new Mi(r),_=new nn;_.add(oi("#2f78bd","#93bfe0","#8a9a84",n,"#ffe9bd")),t.environment=b.fromScene(_,0,.1,2e3).texture,t.environmentIntensity=.6}t.add(new ii("#dcebf6","#66704e",.9));let l=gs(n,"#fff0d2",3.1,n);t.add(l,l.target);let h=bg(11);{let b=Kl("#fff",{roughness:1});b.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+Gt).replace("#include <color_fragment>",`{float f=length(fwidth(wq));vec3 g=mix(vec3(.13,.21,.055),vec3(.26,.32,.10),fbm(wq*.22));g*=.8+.35*n2(wq*4.)*(1.-smoothstep(.1,.5,f));
   vec2 r=vec2(wq.x*.94+wq.y*.34,-wq.x*.34+wq.y*.94);vec2 b=vec2(6.2,3.4),c=floor(r/b),u=fract(r/b)*b;float ru=1.-smoothstep(.30,.30+f,min(min(u.x,b.x-u.x),min(u.y,b.y-u.y)));vec2 l=floor(r/vec2(.62,.85));float h=h2(l),k=h2(c+7.);vec3 t=h<.42?vec3(.42,.20,.12):h<.62?vec3(.50,.47,.43):h<.80?vec3(.60,.58,.54):vec3(.30,.31,.32);t*=.7+.5*h2(l+3.);t=mix(t,vec3(.40,.33,.28),smoothstep(.25,.9,f));t=mix(t,vec3(.10,.17,.05),step(.86,k)*.9);t=mix(t,vec3(.20,.20,.205),ru);
   float d=max(abs(wq.x-2.)-23.,max(-70.-wq.y,wq.y-133.));diffuseColor.rgb=mix(g,t,smoothstep(-.4,.4,d));}`)},b.customProgramCacheKey=()=>"mancha";let _=new Pe(new Rt(1500,1500).rotateX(-Math.PI/2),b);_.receiveShadow=!0,t.add(_)}let f=[];Gl(t,h,f,{num:["28","10"],placa:"10-28",nome:"AEROPORTO INTERNACIONAL",sub:"DE S\xC3O PAULO, GUARULHOS"}),f.forEach(b=>b(.05));let u=Lu(b=>Bu(b,1140,600));u.position.set(9.6,0,31.8),u.scale.setScalar(.62),u.rotation.y=2.75,t.add(u);let d=()=>{let b=new pt({color:"#fff",roughness:1,envMapIntensity:.3});return b.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=(modelMatrix*vec4(position,1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+co).replace("#include <color_fragment>","{float b=n3(oP*.9),c=n3(oP*2.6);vec3 g=mix(vec3(.040,.085,.032),vec3(.095,.150,.058),b*.6+c*.4);g*=.6+.75*n3(oP*3.6);diffuseColor.rgb=g;}").replace("#include <normal_fragment_maps>","{float e=.12;vec3 p=oP*2.2;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*4.);}")},b.customProgramCacheKey=()=>"mata",b},p=d();{let _=new Rt(520,120,150,30).rotateX(-Math.PI/2),C=_.attributes.position,B=(z,G)=>.62+.26*Math.sin(z*.013+G)+.16*Math.sin(z*.031+G*2.1)+.07*Math.sin(z*.083+G*3);for(let z=0;z<C.count;z++){let G=C.getX(z),V=C.getZ(z),ee=1-Math.abs(V)/60;C.setY(z,Math.pow(Math.max(0,ee),.8)*(6+21*B(G,1.3))+1.4*Math.sin(G*.31+V*.2)*ee+1.1*Math.sin(V*.4-G*.17)*ee-.6)}_.computeVertexNormals();for(let[z,G,V,ee]of[[205,70,-Math.PI/2+.1,1],[300,120,-Math.PI/2-.05,1.55]]){let ce=new Pe(_,p);ce.position.set(z,0,G),ce.rotation.y=V,ce.scale.set(1,ee,1),t.add(ce)}}{let b=[],_=[],C=["#efeae0","#e2d8c8","#d9dcdc","#cfc3b2","#f4f2ec","#c9ced0","#e6cfb4","#b9a99a"],B=["#a4512f","#b8643c","#8f4a30","#c7b9a6","#9aa0a2"],z=(V,ee)=>{let ce=.35+h()*.5,ie=.8+h()*.7,_e=.8+h()*.7;_.push({x:V,y:0,z:ee,w:ie,d:_e,h:ce,c:C[h()*8|0],r:.35},{x:V,y:ce,z:ee,w:ie+.12,d:_e+.12,h:.1,c:B[h()*5|0],r:.35})};for(let V=0;V<900;V++){let ee=27+h()*46,ce=-70+h()*330;z(ee,ce)}for(let V=0;V<1100;V++){let ee=-95+h()*122,ce=146+h()*170;z(ee,ce)}for(let V=0;V<330;V++){let ee=h(),ce=62+h()*78,ie=-90+ee*330,_e=Math.exp(-((ie-30)**2)/2600)+.75*Math.exp(-((ie-135)**2)/1800);Bi(b,_,h,ce,ie,2+h()*1.3,2+h()*1.3,3+h()*5+_e*h()*13,C[h()*8|0],.35)}for(let V=0;V<120;V++){let ee=-90+h()*150,ce=175+h()*130;Bi(b,_,h,ee,ce,1.8+h(),1.8+h(),2+h()*5,C[h()*8|0],.35)}let G={value:.05};for(let V of[Gn(b,ai(G,{sol:n}),40),Gn(_.filter(ee=>!ee.mi),Kl("#fff",{roughness:.85}),40,!1)])V.traverse(ee=>ee.castShadow=!1),t.add(V)}let x=Kl("#4a4e51",{roughness:.95}),y=(b,_,C,B)=>{let z=new Pe(new Rt(C,B).rotateX(-Math.PI/2),x);z.position.set(b,.03,_),z.receiveShadow=!0,t.add(z)};y(23.2,40,1.5,420),y(24.9,40,1.5,420),y(0,139.2,420,1.5),y(0,140.9,420,1.5);let g=170,m=new mn(new ve(.24,.15,.5).translate(0,.11,0),Kl("#fff",{roughness:.35,metalness:.2}),g),v=new Bt,S=new Be,M=[];for(let b=0;b<g;b++)M.push([b%4,h(),4+h()*2.5]),m.setColorAt(b,S.set(["#f4f4f2","#22262a","#9aa1a5","#b3262b","#e9e6df","#2b4f86"][h()*6|0]));m.frustumCulled=!1,t.add(m);{let b=[];for(let C=0;C<150;C++)b.push([20.2+h()*1.6,0,-60+C*1.25+h(),.7+h()*.6]);for(let C=0;C<90;C++)b.push([-19-h()*3,0,-60+C*2.1+h(),.7+h()*.7]);for(let C=0;C<260;C++)b.push([27+h()*44,0,-70+h()*300,.7+h()*.6]);for(let C=0;C<200;C++)b.push([-80+h()*100,0,147+h()*130,.7+h()*.7]);let _=[];for(let C=0;C<16;C++)_.push([19.4,0,14+C*3,.6+h()*.2]);t.add(ha(_),xr({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:30})(b)),t.children.at(-1).traverse(C=>{C.isInstancedMesh&&!C.material.map&&(C.castShadow=!1)})}let E=[],R=$i();for(let b=0;b<34;b++){let _=new an(new cn({map:R,color:b%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));_.visible=!1,_.position.set((h()-.5)*150,14+h()*34,105+h()*170),_.scale.set(16+h()*30,6+h()*10,1),_.userData.o=.35+h()*.4,t.add(_),E.push(_)}let I=Xn();t.add(I);let A=b=>{let _=11+4*b+8.6*b*b,C=b-1.75,B=C>0?6.2*(Math.sqrt(C*C+.12)-.346):0,z=Math.max(0,b-2.35);return Xr(0,si+.03+B+9*z*z*z+5*z*z,_)};return{S:t,aviao:I,quadro(b,_,C,B){let z=A(b);I.position.copy(z),I.rotation.set(-(Si(1.5,2.05,b)*.17+Si(1.9,2.8,b)*.07+Si(2.6,3.5,b)*.1),0,Math.sin(b*2)*.02*Si(1.9,2.4,b)),I.userData.estado(C,{gear:1-Si(2.35,3,b),flap:.5*(1-Si(2.6,3.4,b)),farol:1});let G=Xr(-5.6,1.15,z.z+6.4-b*2.2),V=z.clone().add(Xr(-7.2,2.2,-9.5)),ee=Si(1.1,2.9,b),ce=Xr(qr(z.x+1.2,z.x+5.5,ee),qr(1.45,z.y+2.6,ee),qr(z.z+.6,z.z+13,ee)),ie=Si(2.55,3.75,b),_e=B?.85:1;B&&(G.set(-5.5,1.4,z.z+5-b*1.6),V.copy(z).add(Xr(-5.6,2.4,-9.5)),ce.set(qr(0,z.x+1.4,ee),qr(1.9,z.y+1,ee),qr(z.z+.15,z.z+5,ee))),_.position.copy(G).lerp(V,ee).lerp(z.clone().add(Xr(1.45,5.27,-8).divideScalar(_e)),ie),ce.lerp(z.clone().add(Xr(0,-.9,1.8).divideScalar(_e)),ie),_.up.set(0,1,0),_.lookAt(ce);{let j=Si(2.7,4.3,b),te=Si(2.6,4.05,b),q=c.material.uniforms;[q.a,q.b,q.c].forEach((le,xe)=>le.value.copy(a[xe]).lerp(o,j*[1,.9,.6][xe])),t.fog.color.copy(a[2]).lerp(s,te),t.fog.near=qr(110,22,te),t.fog.far=qr(430,120,te),E.forEach(le=>{let xe=le.userData.o*Si(2.4,3.1,b)*Si(7,20,_.position.distanceTo(le.position));le.visible=xe>.01,le.material.opacity=xe})}M.forEach(([j,te,q],le)=>{let xe=j%2?1:-1,F=((te*400+xe*q*C*1.6)%400+400)%400-160;j<2?(v.position.set(xe>0?24.9:23.2,0,F),v.rotation.y=0):(v.position.set(F,0,xe>0?139.2:140.9),v.rotation.y=Math.PI/2),v.position[j<2?"x":"z"]+=le%8<4?.32:-.32,v.updateMatrix(),m.setMatrixAt(le,v.matrix)}),m.instanceMatrix.needsUpdate=!0,u.userData.vento(C),c.position.copy(_.position),l.userData.segue(z)}}}var{V:En,sm:bi,mix:$n,clamp:Xx,mat:Qi,sorte:wg}=qt;function o0(r){let t=new nn,n=En(-.55,.62,-.3).normalize(),i="#cfe3ea",s=new Be("#7fb2cf"),o=new Be("#06151b"),a=["#2f7fc4","#8cc4e6",i].map(q=>new Be(q));t.fog=new Li(i,120,520);let c=oi("#2f7fc4","#8cc4e6",i,n,"#ffe9bd");t.add(c);let l=ps("#0b5a6e","#a5d3e6",n,"#fff1cf",i,330);l.position.y=-.9,t.add(l);let h=new Mi(r);{let q=new nn;q.add(oi("#2f7fc4","#8cc4e6","#7fa3a0",n,"#ffe9bd")),t.environment=h.fromScene(q,0,.1,2e3).texture,t.environmentIntensity=.55}t.add(new ii("#d6edf8","#5a6b4a",.9));let f=gs(n,"#fff0d2",3.1,n);t.add(f,f.target);let u=wg(11);t.add(qn([[-15,-75],[9,-78],[15,-40],[15,30],[13,92],[2,112],[-12,108],[-17,60],[-16,0]],.8,"#7f9a55","#b9a987",0)),t.add(qn([[34,-90],[70,-120],[150,-130],[230,-60],[240,80],[190,170],[120,190],[98,120],[60,96],[70,60],[48,30],[36,-20]],1.2,"#5f8a4a","#ead9b0",.25)),t.add(qn([[58,54],[74,46],[96,52],[108,76],[96,104],[72,106],[58,84]],1,"#4f7d42","#c9b893",.1));let d=ua(170,4.4,["20","02"]);d.position.set(0,.03,15),t.add(d);let p=Qi("#5b6165",{roughness:.95}),x=new Pe(new Rt(2.4,120).rotateX(-Math.PI/2),p);x.position.set(8,.02,5),x.receiveShadow=!0,t.add(x);let y=q=>{let le=new pt({color:"#fff",roughness:.95,envMapIntensity:.35});return le.onBeforeCompile=xe=>{xe.uniforms.uH={value:q},xe.vertexShader=xe.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),xe.fragmentShader=xe.fragmentShader.replace("#include <common>",`#include <common>
uniform float uH;uniform mat3 normalMatrix;varying vec3 oP,oN;`+co+"float ve;").replace("#include <color_fragment>",`{float s=normalize(oN).y,y=oP.y/uH,a=n3(oP*.42),b=n3(oP*1.9),e=n3(oP*vec3(1.5,.09,1.5)+4.),f=n3(oP*7.);float bs=1.-smoothstep(.10,.30,y);ve=smoothstep(.50,.62,s*.72+a*.34+b*.16+bs*.55);
 vec3 r=mix(vec3(.36,.32,.28),vec3(.52,.47,.41),a);r=mix(r,vec3(.17,.155,.15),smoothstep(.48,.72,e)*.75);r=mix(r,vec3(.60,.50,.38),smoothstep(.60,.78,n3(oP*vec3(.9,.25,.9)+9.))*.45);r*=.78+.44*f;r*=1.-.22*smoothstep(.02,.0,abs(fract(oP.y*.21+a*.8)-.5)-.0);
 vec3 g=mix(vec3(.055,.115,.030),vec3(.155,.235,.065),b*.7+f*.4);g*=.62+.75*n3(oP*3.4);diffuseColor.rgb=mix(r,g,ve);}`).replace("#include <normal_fragment_maps>","{float k=mix(1.6,2.9,ve),e=.12;vec3 p=oP*k;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*mix(3.4,6.,ve));}")},le.customProgramCacheKey=()=>"rocha",le},g=(q,le,xe,F,N,K,ae=1)=>{let Te=new lt(1,72,44,0,7,0,Math.PI/2),Z=Te.attributes.position,me=[],ue=En(),P=new Be,Y=new Be("#8f8a80"),Q=new Be("#6e6a66"),O=new Be("#3f6e38"),H=new Be("#5a8747");for(let oe=0;oe<Z.count;oe++){ue.fromBufferAttribute(Z,oe);let be=Math.atan2(ue.z,ue.x),Ge=ue.y,We=Math.hypot(ue.x,ue.z),U=.5*Math.sin(be*3+K)+.3*Math.sin(be*7+K*2+Ge*4)+.2*Math.sin(be*13-Ge*9+K),T=Math.pow(We,N)*(1+.07*U*(1-Ge*.6));Z.setXYZ(oe,Math.cos(be)*T*xe*ae,(Ge+.02*Math.sin(be*5+Ge*14)*We)*F,Math.sin(be)*T*xe)}Te.computeVertexNormals();let he=new Pe(Te,y(F));return he.receiveShadow=!0,he.position.set(q,0,le),t.add(he),he};g(84,78,15,38,.72,1),g(64,66,11,15,.8,3,1.2),g(190,120,34,58,.95,2),g(160,40,30,30,1,5),g(220,20,42,44,1,7),g(150,160,30,34,.95,4),g(120,-120,36,26,1,8),t.add(qn([[110,176],[150,158],[196,176],[206,220],[186,256],[140,262],[104,230]],1.2,"#4f7d42","#c9b893",.05));{g(150,215,34,66,1.55,9);let q=[],le="#e9e4d8";q.push(tt(Yn([[0,.62,.5],[1.5,.5,.42],[3.2,.46,.38],[4.6,.52,.4],[5.4,.4,.34],[5.75,.16,.16]].map(([N,K,ae])=>({z:N,p:Array.from({length:12},(Te,Z)=>{let me=Z/12*6.2832;return[Math.cos(me)*K,Math.sin(me)*ae]})}))).rotateX(-Math.PI/2),le),tt(new lt(.34,14,10),le,Dn(0,6.15,.04,0,0,0,[.86,1.15,.95])),kt(En(0,5,0),En(3.2,5.05,0),.42,le,8,0,.17),kt(En(0,5,0),En(-3.2,5.05,0),.42,le,8,0,.17),tt(new lt(.2,8,6),le,Dn(3.35,5.05,0,0,0,0,[1.4,.8,.6])),tt(new lt(.2,8,6),le,Dn(-3.35,5.05,0,0,0,0,[1.4,.8,.6])));for(let N of[-1,1])q.push(tt(new rn(.5,2.2,8),le,Dn(N*1,4.2,0,Math.PI,0,N*.42,[1,1,.45])));q.push(tt(new Le(1,1.3,1.4,8),"#cfc8b8",Dn(0,-.6,0)));let xe=Pt(q),F=new Pe(xe,new pt({vertexColors:!0,roughness:.8,emissive:"#fff",emissiveIntensity:.06}));F.position.set(150,67,215),F.rotation.y=Math.PI+.55,F.scale.setScalar(1.5),t.add(F)}let m=En(64,15.4,66),v=En(82,38.2,77),S=new Wn([m,m.clone().lerp(v,.5).add(En(0,-1.7,0)),v]),M=Qi("#30383b");t.add(new Pe(new On(S,30,.05,5),M));let E=new gt;E.add(new Pe(new ti(.42,.9,6,14).rotateZ(Math.PI/2),Qi("#E2AE53",{roughness:.3})));let R=new Pe(new ve(1.5,.3,.88),Qi("#17323a",{roughness:.15,metalness:.5}));E.add(R),E.children.forEach(q=>q.position.y=-.9),E.scale.setScalar(1.25),t.add(E);for(let[q,le]of[[m,1.2],[v,1.3]]){let xe=new Pe(new ve(2.4,le,1.8),Qi("#e9e6dc"));xe.position.copy(q).add(En(0,-.3,0)),t.add(xe)}let I=[],A=[],b=["#f1eadc","#e6d6bd","#f6f3ec","#dcc3a2","#cfdad6","#e9c9a8"];for(let q=0;q<230;q++){let le=u(),xe=$n(-86,30,le)+u()*3,F=44+Math.abs(xe+28)*.16+u()*52,N=2.2+u()*5.5*(1-(F-44)/90);F<48||Bi(I,A,u,F,xe,2.2+u()*1.4,2.2+u()*1.6,N,b[u()*6|0],u()*.2)}let _={value:.05};for(let q of[Gn(I,ai(_,{sol:n}),30),Gn(A.filter(le=>!le.mi),Qi("#fff"),30,!1)])q.traverse(le=>le.castShadow=!1),t.add(q);let C=[],B=[];C.push({x:12.6,y:0,z:-22,w:3,d:26,h:1.7,c:"#dfe8e6"}),B.push({x:12.2,y:1.7,z:-22,w:4.4,d:27,h:.16,c:"#205B5B"},{x:12.8,y:0,z:4,w:3.2,d:6,h:2,c:"#e8e4d8"},{x:11.17,y:0,z:4,w:.06,d:4.8,h:1.55,c:"#2b3a40"},...[-2,-1,0,1,2].map(q=>({x:11.13,y:0,z:4+q*.95,w:.05,d:.05,h:1.55,c:"#c9d2d4"})),{x:11.14,y:1.6,z:4,w:.05,d:5.2,h:.1,c:"#205B5B"},{x:12.8,y:2,z:4,w:3.5,d:6.3,h:.18,c:"#E2AE53"},{x:13,y:0,z:-38,w:.9,d:.9,h:4.4,c:"#efeee8"},{x:13,y:5.3,z:-38,w:2,d:2,h:.14,c:"#205B5B"}),t.add(ci(C,ai({value:.1},{sol:n})),ci(B,Qi("#fff")));let z=new Pe(new Le(1,.75,.9,10),Qi("#1d3a42",{roughness:.12,metalness:.6}));z.position.set(13,4.85,-38),t.add(z);let G=[],V=[];for(let q=0;q<26;q++)G.push([10.8+u()*.6+q%2*2.6,0,14+q*2.6+u(),.8+u()*.35]);for(let q=0;q<34;q++)G.push([-9.4-u()*4.5,0,-55+q*4.6+u()*2,.8+u()*.4]);for(let q=0;q<60;q++)G.push([37+Math.abs(-28-(-86+q*1.9))*.09+u()*3,.2,-86+q*1.9,1+u()*.5]);for(let q=0;q<260;q++)V.push([$n(62,104,u()),0,$n(52,104,u()),1+u()*1.6]);for(let q=0;q<150;q++)V.push([$n(-14,-10,u()),0,$n(-60,100,u()),.6+u()*.5]);t.add(ha(G),xr({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:26})(V.filter(q=>q[0]<0||Math.hypot(q[0]-84,q[2]-78)>13).map(q=>[q[0],q[1],q[2],q[3]*1.5]))),t.children.at(-1).traverse(q=>{q.isInstancedMesh&&q.material.map||(q.castShadow=!1)});let ee=[];for(let q=0;q<11;q++){let le=new gt,xe=new Pe(new lt(.5,14,8,0,7,Math.PI/2,Math.PI/2).scale(.5,.5,1.7),Qi("#f7f7f4")),F=new jt([new ye(0,0),new ye(1,0),new ye(0,2.7)]),N=new Pe(new is(F).rotateY(Math.PI/2),Qi(q%3?"#fff":"#E2AE53",{side:St}));N.position.y=.2,le.add(xe,N),le.position.set(20+u()*28,-.75,-20+q*13+u()*6),le.rotation.y=u()*3,t.add(le),ee.push(le)}let ce=[],ie=$i();for(let q=0;q<34;q++){let le=new an(new cn({map:ie,color:q%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));le.visible=!1,le.position.set((u()-.5)*150,14+u()*34,60+u()*170),le.scale.set(16+u()*30,6+u()*10,1),le.userData.o=.35+u()*.4,t.add(le),ce.push(le)}let _e=Sr("#f6f7f5","#205B5B",1.5);_e.traverse(q=>q.castShadow=!1),t.add(_e);let j=Xn();t.add(j);let te=q=>{let le=-34+4*q+8.6*q*q,xe=q-1.75,F=xe>0?6.2*(Math.sqrt(xe*xe+.12)-.346):0,N=Math.max(0,q-2.35);return En(0,si+.03+F+9*N*N*N+5*N*N,le)};return{S:t,aviao:j,quadro(q,le,xe,F){let N=te(q);j.position.copy(N),j.rotation.set(-(bi(1.5,2.05,q)*.17+bi(1.9,2.8,q)*.07+bi(2.6,3.5,q)*.1),0,Math.sin(q*2)*.02*bi(1.9,2.4,q)),j.userData.estado(xe,{gear:1-bi(2.35,3,q),flap:.5*(1-bi(2.6,3.4,q)),farol:1});let K=En(-5.6,1.15,N.z+6.4-q*2.2),ae=N.clone().add(En(-7.2,2.2,-9.5)),Te=bi(1.1,2.9,q);al=En($n(N.x+1.2,N.x+5.5,Te),$n(1.35,N.y+2.6,Te),$n(N.z+.6,N.z+13,Te)),su=bi(2.55,3.75,q),e=F?.85:1,F&&(K.set(-5.5,1.4,N.z+5-q*1.6),ae.copy(N).add(En(-5.6,2.4,-9.5)),al.set($n(0,N.x+1.4,Te),$n(1.9,N.y+1,Te),$n(N.z+.15,N.z+5,Te))),le.position.copy(K).lerp(ae,Te).lerp(N.clone().add(En(1.45,5.27,-8).divideScalar(e)),su),al.lerp(N.clone().add(En(0,-.9,1.8).divideScalar(e)),su),le.up.set(0,1,0),le.lookAt(al);{let me=bi(2.7,4.3,q),ue=bi(2.5,4,q),P=c.material.uniforms;[P.a,P.b,P.c].forEach((Y,Q)=>Y.value.copy(a[Q]).lerp(o,me*[1,.9,.6][Q])),t.fog.color.copy(a[2]).lerp(s,ue),l.material.uniforms.n.value.copy(t.fog.color),t.fog.near=$n(120,30,ue),t.fog.far=$n(520,170,ue),l.material.uniforms.l.value=$n(330,70,ue),ce.forEach(Y=>{let Q=Y.userData.o*bi(2.4,3.1,q)*bi(7,20,le.position.distanceTo(Y.position));Y.visible=Q>.01,Y.material.opacity=Q})}let Z=.5-.5*Math.cos(xe*.35);S.getPoint(Z,E.position),ee.forEach((me,ue)=>{me.position.z+=.004,me.rotation.z=Math.sin(xe*1.1+ue)*.05}),l.material.uniforms.t.value=xe,c.position.copy(le.position),_e.position.set(24+1.5*Math.sin(xe*.6),-.8,-8+15*xe),_e.rotation.y=.08*Math.cos(xe*.6),_e.userData.passo(xe),f.userData.segue(N),ds(N,0,n)}}}var{V:Xe,sm:ys,mix:fi,clamp:ba,mat:fo,sorte:Tg,mt:st,pinta:rt}=qt,c0=20.6,wi=.55,xs=153.1,vn=68,Xt=141,Ti=212,wr=9,Ei=5.2,Eg=r=>vn+Math.round((r-vn)/Ei)*Ei;var l0=1.5,br=r=>l0*(1-ys(54,67,r)),$x=`float deck(float z){return ${l0.toFixed(2)}*(1.-smoothstep(54.,67.,z));}`,Ag="float cam1(float z){return -6.+2.6*sin(z*.16);}float cam2(float z){return 8.6+2.2*sin(z*.13+1.);}",zu=r=>-6+2.6*Math.sin(r*.16),Gu=r=>8.6+2.2*Math.sin(r*.13+1),a0=(r,t)=>{let n=(r-1.6)/5.4,i=(t-172)/12;return Math.hypot(n,i)-1-.18*Math.sin(Math.atan2(i,n)*3+1)-.08*Math.sin(Math.atan2(i,n)*7)},{AV:Cg,GL_AV:h0,comAv:u0,silhueta:Jx}=qt;function Ou(r,t,{tipo:n=0,mata:i={},perto:s=6,meio:o=17,longe:a=70,raio:c=.2}={}){let l={value:0},h=new pt({vertexColors:!0,roughness:.6,...i}),f=t.length,u=new Be,d=new gt;t.forEach(x=>{u.set(x.c),x.cr=[u.r,u.g,u.b],x.sa=Math.sin(x.a||0),x.ca=Math.cos(x.a||0),x.l??=1,x.f??=0,x.v??=0,x.s??=1,x.k??=0}),h.onBeforeCompile=x=>{u0(x),x.uniforms.uT=l,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA,iB,iK;attribute vec2 pt;uniform float uT;varying float vLuz,vFo;varying vec3 vW;`).replace("#include <beginnormal_vertex>","float gc=cos(iA.w),gs=sin(iA.w);mat2 gir=mat2(gc,-gs,gs,gc);vec3 objectNormal=normal;objectNormal.xz=gir*objectNormal.xz;").replace("#include <begin_vertex>",`vec3 transformed=position;vLuz=pt.y;vFo=${n?"1.":"pt.x"};
 ${n===1?"{float fa=uT*9.*iB.y+iB.x*40.,ab=abs(pt.x),pv=ab>1.5?.082:.052,sg=pt.x>0.?1.:-1.;if(ab>.5){float am=ab>1.5?-.55:.62,an=sin(fa)*sg*am*(iB.y>.5?1.:.05),dy=transformed.y-pv;float dob=ab<1.5&&transformed.y<.027?max(0.,sin(fa+1.2*sg))*.5*iB.y:0.;transformed.z+=-dy*sin(an)-dob*(.027-transformed.y);transformed.y=pv+dy*cos(an);}transformed.y+=abs(cos(fa))*.0022*iB.y;}":n===2?"if(abs(pt.x)>.5){float fa=uT*8.+iB.x*40.+(pt.x>0.?0.:3.1416),w=clamp((.056-transformed.y)/.037,0.,1.);transformed.z+=sin(fa)*.0085*w;transformed.y+=cos(fa)*.0085*w;}":""}
 transformed*=iB.z;transformed.xz=gir*transformed.xz;transformed+=iA.xyz;vW=transformed;`).replace("#include <color_vertex>",`vColor=color.rgb;if(color.r>.98&&color.b>.98)vColor.rgb=iK.rgb;${n?"else if(color.r>.98&&color.g>.98)vColor.rgb=fract(iK.rgb*3.7+iK.w)*vec3(.30,.30,.36)+.02;":""}`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vLuz,vFo;varying vec3 vW;`+h0).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.88,vFo);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-vFo;`).replace("#include <aomap_fragment>",`{float sb=1.-.92*sombraAv(vW);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;${n?"":"vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float rf=reflAv(vW,rw)*(1.-vFo);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.80,.84,.85),rf*.62);"}}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor*vLuz;`)},h.customProgramCacheKey=()=>"traf"+n;let p=r.map(x=>{let y=new na;for(let E in x.attributes)y.setAttribute(E,x.attributes[E]);x.index&&y.setIndex(x.index);let g=E=>{let R=new Ur(new Float32Array(f*4),4);return R.setUsage(tu),y.setAttribute(E,R),R},m=g("iA"),v=g("iB"),S=g("iK"),M=new Pe(y,h);return M.frustumCulled=!1,M.receiveShadow=!0,d.add(M),{g:y,A:m,B:v,Q:S,o:M,n:0}});return d.userData.passo=(x,y,g,m)=>{l.value=x;for(let A of p)A.n=0;let v=y.position.x,S=y.position.y,M=y.position.z,E=a*a,R=s*s,I=o*o;for(let A=0;A<f;A++){let b=t[A];if(m<1&&A*.618034%1>m)continue;let _=(b.f+b.v*x)%b.l,C=b.x+b.sa*_,B=b.z+b.ca*_,z=b.y||0,G=b.a||0;if(b.tp===1)z=br(B);else if(b.tp>1){let F=b.tp===2?zu:Gu,N=F(B+.1)-F(B);C+=F(B),G=Math.atan2(N*b.ca,.1*b.ca)}let V=C-v,ee=z-S,ce=B-M,ie=V*V+ee*ee+ce*ce;if(ie>E)continue;let _e=!0;for(let F=0;F<5;F++){let N=g[F];if(N.normal.x*C+N.normal.y*(z+.05)+N.normal.z*B+N.constant<-c){_e=!1;break}}if(!_e)continue;let j=p[ie>I?p.length-1:ie>R?1:0],te=j.n++*4,q=j.A.array,le=j.B.array,xe=j.Q.array;q[te]=C,q[te+1]=z,q[te+2]=B,q[te+3]=G,le[te]=b.f,le[te+1]=b.v>.001?1:0,le[te+2]=b.s,le[te+3]=0,xe[te]=b.cr[0],xe[te+1]=b.cr[1],xe[te+2]=b.cr[2],xe[te+3]=b.k}for(let A of p)if(A.g.instanceCount=A.n,A.o.visible=A.n>0,A.n)for(let b of[A.A,A.B,A.Q])b.clearUpdateRanges(),b.addUpdateRange(0,A.n*4),b.needsUpdate=!0},d}function Rg(){let r=fo("#fff",{roughness:.9});r.onBeforeCompile=n=>{u0(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float molh;${h0}${Gt}float fx(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 fw=fwidth(wq)+1e-5;float u=mod(wq.x+${wr/2},${wr}.)-${wr/2},v=mod(wq.y-${vn}.+${Ei/2},${Ei})-${Ei/2},f=max(fw.x,fw.y);bool cp=wq.y>${Xt}.&&wq.y<${Ti}.&&abs(wq.x)<17.;if(cp)v=9.;
 float av=1.-smoothstep(.95-f,.95+f,abs(u)),ru=1.-smoothstep(.30-f,.30+f,abs(v)),as=max(av,ru);float det=1.-smoothstep(.004,.03,f);
 vec3 a=vec3(.150,.150,.150)*(.80+.45*fbm(wq*1.7))*(1.+.35*(n2(wq*95.)-.5)*det);float rem=step(.80,n2(floor(wq*vec2(1.1,.45))+7.));a*=1.-.22*rem*step(.2,n2(wq*.7));a*=1.-.18*smoothstep(.42,.58,n2(wq*vec2(9.,.35)));
 molh=as*smoothstep(.52,.74,fbm(wq*.9+4.));
 float cz=av*ru,fa=0.;float gst=smoothstep(.25,.7,n2(wq*13.))*.5+.5;fa=max(fa,fx(abs(u)-.47,.011,fw.x)*step(.5,fract(wq.y*2.4))*step(.62,abs(v)));fa=max(fa,fx(abs(v)-.45,.085,fw.y)*step(.5,fract(wq.x*7.2))*av);fa=max(fa,fx(abs(u)-1.13,.10,fw.x)*step(.5,fract(wq.y*7.2))*ru);fa=max(fa,fx(abs(v)-.60,.016,fw.y)*av);
 vec3 c=mix(a,vec3(.70,.70,.67),fa*gst*as);float am=max(fx(abs(u)-.016,.006,fw.x),0.)*step(.62,abs(v))*av;c=mix(c,vec3(.72,.50,.06),am*gst);
 float bu=length(vec2(u-.29,mod(wq.y+1.1,2.6)-1.3));c=mix(c,vec3(.05)*(1.+step(.5,fract(bu*90.))),(1.-smoothstep(.028,.030+f,bu))*av);
 vec2 l=wq/.088,lw=fwidth(l),lg=fract(l);float ju=max(1.-smoothstep(.02,.03+lw.x,min(lg.x,1.-lg.x)),1.-smoothstep(.02,.03+lw.y,min(lg.y,1.-lg.y)))*(1.-smoothstep(.3,.8,max(lw.x,lw.y)));vec3 cal=vec3(.40,.385,.36)*(.80+.28*h2(floor(l*.5))*det+.24*fbm(wq*2.))*(1.-.35*ju);cal*=1.-.35*smoothstep(.72,.8,n2(wq*31.))*det;
 float mf=max(fx(abs(u)-.965,.016,fw.x)*step(.30,abs(v)),fx(abs(v)-.312,.014,fw.y)*step(.95,abs(u)));cal=mix(cal,vec3(.56,.55,.52),mf);c=mix(cal,c,as);c*=1.-.45*fx(abs(u)-.94,.02,fw.x)*step(.3,abs(v));diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.92,.16,molh);`).replace("#include <aomap_fragment>","{vec3 w3=vec3(wq.x,0.,wq.y);float sb=1.-.94*sombraAv(w3);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;reflectedLight.indirectDiffuse*=mix(.72,1.,sb);}")};let t=new Pe(new Rt(96,176).rotateX(-Math.PI/2),r);return t.position.set(0,0,vn-1.4+88),t.receiveShadow=!0,t}function Ig(){let r=fo("#fff",{roughness:1});r.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float ag;${Gt}${Ag}float lago(vec2 p){vec2 q=(p-vec2(1.6,172.))/vec2(5.4,12.);float a=atan(q.y,q.x);return length(q)-1.-.18*sin(a*3.+1.)-.08*sin(a*7.);}`).replace("#include <color_fragment>",`{float f=length(fwidth(wq));float g=fbm(wq*.55),h=n2(wq*26.);vec3 c=mix(vec3(.105,.170,.040),vec3(.235,.285,.075),g);c=mix(c,vec3(.36,.27,.09),smoothstep(.50,.78,fbm(wq*.8+9.))*.55);c*=.78+.44*h;c*=.94+.1*step(.5,fract((wq.x+wq.y*.6)*.55));float fo=step(.93,h2(floor(wq*22.)))*(1.-smoothstep(.01,.05,f));c=mix(c,vec3(.62,.30,.07),fo*.8);
 float d=min(abs(wq.x-cam1(wq.y))-.20,abs(wq.x-cam2(wq.y))-.20);d=min(d,abs(wq.y-155.-1.2*sin(wq.x*.35))-.16);d=min(d,abs(wq.y-191.-1.4*sin(wq.x*.3+2.))-.17);d=min(d,abs(length((wq-vec2(1.2,154.5))/vec2(1.,.8))-1.4)-.22);d=min(d,length(wq-vec2(1.2,154.5))-.62);d=min(d,max(abs(wq.x-.55)-.27,max(142.4-wq.y,wq.y-154.)));d=min(d,length(wq-vec2(1.57,149.))-.60);d=min(d,min(abs(abs(wq.x)-16.3)-.16,abs(wq.y-142.4)-.2));
 vec3 ca=vec3(.47,.43,.36)*(.85+.25*n2(wq*9.))*(1.-.12*step(.94,fract(wq.y*7.)));float cm=1.-smoothstep(-f,f+.01,d);c=mix(c,mix(vec3(.17,.12,.06),ca,cm),max(cm,1.-smoothstep(.02,.10,d)));
 float L=lago(wq);c=mix(c,vec3(.30,.25,.17)*(.7+.6*h),1.-smoothstep(.0,.035,L));ag=1.-smoothstep(-.004-f*.05,.004,L);c=mix(c,vec3(.022,.050,.046)+vec3(.03,.035,.02)*smoothstep(-.18,0.,L),ag);diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,.07,ag);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(ag>.0){vec2 e=vec2(n2(wq*7.)-.5,n2(wq*7.+9.)-.5)*.035;normal=normalize(mix(normal,normalize(normal+(viewMatrix*vec4(e.x,0.,e.y,0.)).xyz),ag));}`)};let t=new Pe(new Rt(34,Ti-Xt).rotateX(-Math.PI/2),r);return t.position.set(0,.012,(Xt+Ti)/2),t.receiveShadow=!0,t}function Pg(){let r=new gt,t=ao("#b59b7c",[.34,.17]),n=[],i=[],s=22,o=46,a=1.3,c=new jt([[-1.75,-1.6],[1.75,-1.6],[1.62,6.6],[-1.62,6.6]].map(g=>new ye(...g)));for(let g of[-.66,.66]){let m=new fr,v=.5;m.moveTo(g-v,.95),m.lineTo(g+v,.95),m.lineTo(g+v,4.05),m.quadraticCurveTo(g+v*.95,4.75,g,5.25),m.quadraticCurveTo(g-v*.95,4.75,g-v,4.05),m.lineTo(g-v,.95),c.holes.push(m)}for(let g of[s,o]){let m=new gn(c,{depth:.95,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:10}),v=new Pe(m,t);v.position.set(0,0,g-.475),v.castShadow=v.receiveShadow=!0,r.add(v);for(let[S,M,E,R]of[[3.7,.16,1.35,6.6],[3.95,.14,1.55,6.76],[3.5,.3,1.2,6.9],[4,.5,1.5,.45],[4.5,1.1,2,-1.2]]){let I=new Pe(new ve(S,M,E),t);I.position.set(0,R+M/2,g),I.castShadow=I.receiveShadow=!0,r.add(I)}for(let S of[-1.55,0,1.55])for(let M of[1,-1]){let E=new Pe(new ve(.24,5.9,.18),t);E.position.set(S*.98,3.55,g+M*.53),E.castShadow=!0,r.add(E)}}let l=(g,m,v,S,M)=>{for(let E of[-a,a]){let R=[];for(let I=0;I<=30;I++){let A=I/30;R.push(Xe(E,fi(m,S,A)-M*4*A*(1-A),fi(g,v,A)))}i.push(rt(new On(new Wn(R),40,.038,7),"#5d544c"));for(let I=1;I<60;I++){let A=fi(g,v,I/60),b=I/60,_=fi(m,S,b)-M*4*b*(1-b),C=br(A)+.05;_>C+.06&&i.push(rt(new ve(.009,_-C,.009),"#6a625a",st(E,(_+C)/2,A)))}}};l(s,6.7,o,6.7,4.75),l(7,1.55,s,6.7,.5),l(o,6.7,61,.9,.5);for(let g of[s,o])for(let m of[1,-1])for(let v of[-a,a])for(let S=1;S<10;S++){let M=Xe(v,6.6,g),E=Xe(v,br(g+m*S*.95)+.08,g+m*S*.95),R=E.clone().sub(M);i.push(rt(new Le(.006,.006,R.length(),4),"#6f675f",new ut().compose(M.add(E).multiplyScalar(.5),new Jt().setFromUnitVectors(Xe(0,1,0),R.normalize()),Xe(1,1,1))))}let h="#7d6a55";for(let g=6;g<67;g+=.62){let m=br(g),v=br(g+.62),S=Math.atan2(v-m,.62);for(let M of[-a,a,-.05,.05]){let E=Math.abs(M)>1;n.push(rt(new ve(E?.03:.018,.02,.63),h,st(M,(m+v)/2+(E?.17:.07),g+.31,-S))),E&&n.push(rt(new ve(.03,.03,.63),h,st(M,(m+v)/2+.02,g+.31,-S)),rt(new ve(.014,.18,.018),h,st(M,m+.09,g)),rt(new ve(.01,.012,.64),h,st(M,(m+v)/2+.09,g+.31,-S+.25)))}n.push(rt(new ve(2.7,.07,.06),"#5c5046",st(0,m-.08,g)))}for(let g=9;g<62;g+=3.1)for(let m of[-1.24,1.24]){let v=br(g);n.push(rt(new Le(.007,.01,.5,6),"#2f3a3a",st(m,v+.25,g)),rt(new lt(.024,8,6),"#fff0c8",st(m,v+.52,g)))}for(let g=58;g<66;g+=2.4)n.push(rt(new ve(2.3,br(g),.3),"#9b8468",st(0,br(g)/2-.08,g)));let f=sn(n,{roughness:.7}),u=sn(i,{roughness:.5,metalness:.3});f.castShadow=u.castShadow=f.receiveShadow=!0,r.add(f,u);let d=new Rt(2.62,62,1,124).rotateX(-Math.PI/2);d.translate(0,0,37);let p=d.attributes.position;for(let g=0;g<p.count;g++)p.setY(g,br(p.getZ(g))+0);d.computeVertexNormals();let x=fo("#fff",{roughness:.85,side:St});x.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+Gt).replace("#include <color_fragment>","{vec2 f=fwidth(wq)+1e-5;float x=abs(wq.x);vec3 a=vec3(.12,.122,.126)*(.8+.4*fbm(wq*2.2))*(1.-.2*n2(wq*vec2(11.,.4)));float fa=(1.-smoothstep(.010,.010+f.x,abs(x-.47)))*step(.5,fract(wq.y*2.4))+(1.-smoothstep(.008,.008+f.x,abs(x-.93)))+(1.-smoothstep(.007,.007+f.x,abs(x-.10)));a=mix(a,vec3(.72,.71,.66),min(fa,1.)*.85);float jt=1.-smoothstep(.01,.01+f.y,abs(fract(wq.y/3.1)-.5)*3.1);a*=1.-.5*jt;vec3 md=vec3(.36,.27,.18)*(.75+.4*h2(vec2(floor(wq.y*14.),1.)))*(1.-.5*step(.92,fract(wq.y*14.)));diffuseColor.rgb=mix(a,md,smoothstep(.97,.975,x));}")};let y=new Pe(d,x);return y.receiveShadow=!0,r.add(y),r}function f0(r,t,n){let i=t||n,s=new nn,o=Xe(-.02,.5,-.8).normalize(),a="#dfcdb8";s.fog=new Li(a,60,300);let c=oi("#2e6db3","#9dbbd8",a,o,"#ffdca6");s.add(c);let l=ps("#15465a","#a3bccd",o,"#ffe2b0",a,230);l.position.set(0,-.9,60),s.add(l);{let w=new nn;w.add(oi("#2e6db3","#a9c2da","#75695c",o,"#ffdca6")),s.environment=new Mi(r).fromScene(w,0,.1,2e3).texture,s.environmentIntensity=.62}s.add(new ii("#d8e0ec","#7d6a55",.95));let h=new Xi("#ffd7a2",4),f=t?2048:4096;h.castShadow=!0,h.shadow.mapSize.set(f,f),h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,h.shadow.bias=-4e-4,h.shadow.normalBias=.035,h.target.position.set(0,0,95),h.position.copy(h.target.position).addScaledVector(o,160),s.add(h,h.target);{let w=h.shadow.camera,D=new ut().lookAt(h.position,h.target.position,Xe(0,1,0)).setPosition(h.position).invert(),k=new yi;for(let J of[-20,22])for(let Me of[0,15])for(let Ie of[0,196])k.expandByPoint(Xe(J,Me,Ie).applyMatrix4(D));w.left=k.min.x,w.right=k.max.x,w.bottom=k.min.y,w.top=k.max.y,w.near=1,w.far=340}let u=Tg(41),d=fo("#fff",{roughness:.8});s.add(qn([[-20,-6],[-13,-9],[-6,-5],[-4.5,3],[-7,9],[-14,11],[-20,6]],.7,"#66874a","#a39681",.02));let p=zl();p.position.set(-13,0,2),p.scale.setScalar(.6),p.rotation.y=Math.PI+.36,s.add(p),s.add(qn([[-3,2],[3,-16],[40,-26],[70,-10],[74,20],[40,14],[14,10],[4,10],[-3,9]],.9,"#777566","#8b8175",0));let x=[],y=[],g=[],m=[],v=["#b9a48a","#cbb79a","#8f6250","#c2bcae","#d8cdb8","#7f94a0","#9c6650","#8aa3b2","#a98f72","#ded5c4"],S=.45,M=()=>v[u()*10|0];for(let w=0;w<70;w++){let D=6+u()*50,k=-12+u()*17;D<9&&k>-2||Bi(x,y,u,D,k,1.2+u(),1.2+u(),.8+u()*2.6,M(),0,S)}for(let w=0;w<(i?150:260);w++){let D=w%2?1:-1,k=D*(74+u()*50),J=-40+u()*250;m.push({x:k,y:-.4,z:J,w:3+u()*4,d:3+u()*5,h:1+u()*u()*9,c:M()})}for(let w of[1,-1])m.push({x:w*100,y:-1,z:90,w:60,d:300,h:.9,c:"#7f8168"});s.add(qn([[-46,64],[-30,63.5],[0,63],[30,63.5],[46,64],[49,100],[49,240],[-49,240],[-49,100]],1,"#777468","#8b8175",-.03),Rg());let E=[[4.95,91.4,2.12],[-13.9,107,1.72],[-4.75,75.8,1.62]],R=[],I=(w,D,k,J,Me,Ie)=>Bi(x,y,u,w,D,k,J,Me,Ie,0,S);for(let w=-5;w<5;w++)for(let D=0;D<33;D++){let k=w*wr+1.4,J=(w+1)*wr-1.4,Me=vn+D*Ei+.48,Ie=Me+Ei-.96;if(Ie>237||Me>Ti+2&&(D+w)%7===3||Ie>Xt&&Me<Ti&&J<18&&k>-18)continue;let Se=Me<Xt?1:.62,Ee=Math.exp(-((Me-100)**2)/900);for(let Ne=0;Ne<2;Ne++){let Ve=k;for(;Ve<J-.1;){let ot=Math.min(1.15+u()*1.5,J-Ve);J-Ve-ot<.8&&(ot=J-Ve);let He=Ve+ot/2,Mt=(Ie-Me)/2-.02,vt=Me+Mt/2+Ne*(Mt+.04);if(Ve+=ot,E.some(di=>Math.abs(di[0]-He)<di[2]+ot/2-.15&&Math.abs(di[1]-vt)<di[2]+Mt/2-.15))continue;let Tt=Math.min(He-k,J-He)<1.6,tn=(1.3+u()*2.4+(u()<.36?u()*7*(.45+Ee):0)+(Tt?u()*2.6:0))*Se;Me>Xt&&(tn=1.5+u()*2.2+(u()<.12?u()*4:0)),Me<vn+6&&Math.abs(He)<6&&(tn=Math.min(tn,4)),I(He,vt,ot-.03,Mt,tn,M())}}}for(let[w,D,k]of E){let J=Math.floor(w/wr)*wr+1.4,Me=J+wr-2.8;for(let[Ie,Se]of[[J,w-k],[w+k,Me]])if(Se-Ie>.6)for(let Ee of[1,-1])I((Ie+Se)/2,D+Ee*1.06,Se-Ie-.05,2.06,2.6+u()*2.4,M())}let A={value:.09},b=ai(A,{esc:S,sol:o,loja:1});for(let w of[[5.9,143.5-4],[-7.2,Xt-3.6]])x.push({x:w[0],y:0,z:w[1],w:1,d:1,h:w[0]>0?19:15,c:w[0]>0?"#e4e0d6":"#8fabbb"});{let w=kl(ai(A,{esc:.72,sol:o}));w.G.scale.setScalar(.56),w.G.position.set(4.95,0,91.4);let D=Vl(ai(A,{esc:.72,sol:o}));D.G.scale.setScalar(.6),D.G.position.set(-13.9,0,107);let k=Hl();k.G.scale.setScalar(.5),k.G.position.set(-4.75,0,75.8),s.add(w.G,D.G,k.G)}let _=Gn(x,b),C=Gn(y.filter(w=>!w.mi),d,10,!1),B=Gn(y.filter(w=>w.mi),d,10,!1),z=Gn(m,ai(A,{esc:.9,sol:o}),40);z.traverse(w=>w.castShadow=!1),s.add(_,C,B,z);{let w=x.filter((J,Me)=>J.y+J.h<5.5&&J.y+J.h>1.2&&Me%4===0).slice(0,90),D=new mn(Wl(),new pt({vertexColors:!0,roughness:.9}),w.length),k=new ut;w.forEach((J,Me)=>D.setMatrixAt(Me,k.compose(Xe(J.x-J.w*.25,J.y+J.h,J.z+J.d*.2),new Jt,Xe(.42,.42,.42)))),D.castShadow=!0,D.frustumCulled=!1,s.add(D)}s.add(Pg(),Ig());{let w=[["STUDY IN","THE USA","#0f3f7d","#fff"],["BEM-VINDO","A NOVA YORK","#205B5B","#E2AE53"],["BIENVENIDO","A NUEVA YORK","#8c1d2c","#fff"],["WELCOME","TO NEW YORK","#E2AE53","#133838"],["SAES","Professional Services","#133838","#E2AE53"],["BROADWAY","TONIGHT 8 PM","#26124d","#ffd45e"]];for(let D=0;D<10;D++){let k=w[D%6],J=D%2?1:-1,Me=Eg(74+D*5.2)+2.6+(D%3-1)*.5,Ie=Dt(512,320,(Ne,Ve,ot)=>{let He=Ne.createLinearGradient(0,0,Ve,ot);He.addColorStop(0,k[2]),He.addColorStop(1,"#"+new Be(k[2]).multiplyScalar(.55).getHexString()),Ne.fillStyle=He,Ne.fillRect(0,0,Ve,ot),Ne.strokeStyle=k[3],Ne.lineWidth=8,Ne.strokeRect(14,14,Ve-28,ot-28),Ne.fillStyle=k[3],Ne.textAlign="center",Ne.font='700 86px "Exo 2",Arial,sans-serif',Ne.fillText(k[0],Ve/2,150,Ve-70),Ne.font='600 48px "Exo 2",Arial,sans-serif',Ne.fillText(k[1],Ve/2,232,Ve-70)}),Se=new Pe(new Rt(1.15,.72),new pt({color:"#111",emissive:"#fff",emissiveMap:Ie,emissiveIntensity:.95,roughness:.4}));Se.position.set(J*1.33,.95+D%3*.42,Me),Se.rotation.y=-J*(Math.PI/2+0)+(J>0?-.32:.32)*0,Se.rotation.y=J>0?-Math.PI/2-.42:Math.PI/2+.42,s.add(Se);let Ee=new Pe(new ve(1.2,.77,.05),fo("#22272a"));Ee.position.copy(Se.position).add(Xe(Math.sin(Se.rotation.y),0,Math.cos(Se.rotation.y)).multiplyScalar(-.032)),Ee.rotation.y=Se.rotation.y,Ee.castShadow=!0,s.add(Ee)}}{let w=[],D=[],k="#2d4a3c";for(let Se=0;Se<15;Se++){let Ee=vn+Se*Ei;for(let Ne of[1,-1]){let Ve=Ne*1.03,ot=Ee-Ne*.4;w.push(rt(new Le(.01,.014,.42,8),"#3b4446",st(Ve,.21,ot)),rt(new Le(.006,.008,.5,6),"#3b4446",st(Ve-Ne*.25,.41,ot,0,0,Math.PI/2)));for(let He of[.18,.46])w.push(rt(new ve(.03,.078,.03),"#d79a16",st(Ve-Ne*He,.365,ot)),rt(new Le(.009,.009,.034,10).rotateX(Math.PI/2),"#401010",st(Ve-Ne*He,.39,ot)),rt(new Le(.009,.009,.034,10).rotateX(Math.PI/2),"#5dffa0",st(Ve-Ne*He,.342,ot)));D.push(st(Ve-Ne*.02,.455,ot-.02,0,Math.PI)),w.push(rt(new Le(.01,.013,.045,8),"#b8322a",st(Ve,.022,Ee+1.2)),rt(new lt(.011,8,6),"#b8322a",st(Ve,.047,Ee+1.2)));for(let He=0;He<3;He++)w.push(rt(new ve(.028,.055,.026),["#c23b2e","#2b61a8","#d9a31c"][He],st(Ve,.03,Ee+3.3+He*.036)));w.push(rt(new Le(.016,.014,.05,10),"#2f3a36",st(Ve,.026,Ee-.44*Ne)))}for(let Ne of[1.4,3.8])for(let Ve of[1,-1])w.push(rt(new Le(.007,.011,.52,6),"#454d50",st(Ve*1,.26,Ee+Ne)),rt(new ve(.2,.008,.012),"#454d50",st(Ve*.92,.52,Ee+Ne)),rt(new ve(.055,.01,.022),"#fff0cf",st(Ve*.83,.515,Ee+Ne)));if(Se%3===1){let Ne=Se%2?1:-1,Ve=Ne*1.1,ot=Ee+2.2;w.push(rt(new ve(.07,.06,.13),"#d5dadb",st(Ve,.055,ot)),rt(new Le(.003,.003,.12,5),"#999",st(Ve,.13,ot)));for(let He=0;He<8;He++)w.push(rt(new rn(.095,.035,8,1,!0,He*.7854,.7854),He%2?"#e9e4d6":"#c9302a",st(Ve,.19,ot)))}if(Se%4===2){let Ne=Se%2?-1:1,Ve=Ne*1.12,ot=Ee+.95;for(let He of[-.05,.05])w.push(rt(new ve(.006,.055,.24),k,st(Ve+He,.03,ot)));w.push(rt(new ve(.11,.055,.006),k,st(Ve,.03,ot+.12)),rt(new Rt(.095,.23).rotateX(-Math.PI/2),"#0c0d0e",st(Ve,.004,ot)));for(let He of[-.05,.05])w.push(rt(new Le(.004,.004,.11,5),k,st(Ve+He,.055,ot-.12)),rt(new lt(.013,8,6),"#4fd08a",st(Ve+He,.118,ot-.12)))}}let J=Dt(320,64,(Se,Ee,Ne)=>{Se.fillStyle="#14623d",Se.fillRect(0,0,Ee,Ne),Se.strokeStyle="#fff",Se.lineWidth=3,Se.strokeRect(5,5,Ee-10,Ne-10),Se.fillStyle="#fff",Se.font="700 42px Arial,sans-serif",Se.textAlign="center",Se.textBaseline="middle",Se.fillText("Broadway",Ee/2,Ne/2+3)}),Me=new mn(new ve(.16,.032,.004),new pt({map:J,roughness:.5}),D.length);D.forEach((Se,Ee)=>Me.setMatrixAt(Ee,Se)),Me.frustumCulled=!1,s.add(Me);let Ie=sn(w,{roughness:.6});Ie.castShadow=!0,Ie.receiveShadow=!0,Ie.frustumCulled=!1,s.add(Ie)}let G=xr({longeZ:i?150:164}),V=[];for(let w=0;w<14;w++)for(let D of[.85,1.75,2.65,3.45,4.25])for(let k of[1,-1])u()<.62&&!(k<0&&w>0&&w<4)&&V.push([k*1.06,0,vn+w*Ei+D,.32+u()*.1]);for(let w=0;w<70;w++){let D=-44+w*1.28+u()*.5;Math.abs(D)>1.9&&V.push([D,0,64.7+u()*1.1,.45+u()*.35])}for(let w=0;w<9;w++)for(let D of[1,-1]){let k=143.5+w*1.12+(D>0?.3:0);D>0&&k>146.6&&k<150.3||V.push([wi+D*(.66+w%2*.1),.01,k,1+u()*.18,[1,2,0,3,1,5][(w*2+(D>0))%6]])}let ee=(w,D)=>a0(w,D)>.1&&!(Math.abs(w-wi)<1.75&&D<156.8)&&!(Math.abs(w-.4)<1.15&&D>150&&D<163)&&Math.abs(w-zu(D))>.5&&Math.abs(w-Gu(D))>.5&&Math.abs(D-155-1.2*Math.sin(w*.35))>.42&&Math.abs(D-191-1.4*Math.sin(w*.3+2))>.42&&Math.hypot(w-1.2,D-154.5)>2.1&&!(Math.hypot((w+11)/3.4,(D-166)/6)<1)&&!(Math.hypot((w-12.6)/2.6,(D-160)/5)<1);for(let w=0,D=0;D<(t?520:n?720:1e3)&&w<6e3;w++){let k=-15.8+u()*31.6,J=Xt+2.1+u()*(Ti-Xt-3.4);!ee(k,J)||Dg(k*.35,J*.35)<.3||(V.push([k,.01,J,.62+u()*.55]),D++)}for(let w=0;w<(i?130:210);w++){let D=-45+u()*90;V.push([D,.01,238.6+u()*(2+11*(1-(D/47)**2)),.8+u()*.8])}s.add(G(V));{let w=ao("#d9cfbb",[.3,.12]),D=new jt,k=2;D.moveTo(-k,0),D.lineTo(-k,.12),D.quadraticCurveTo(0,.86,k,.12),D.lineTo(k,0),D.lineTo(1.35,0),D.quadraticCurveTo(0,.92,-1.35,0);let J=new Pe(new gn(D,{depth:.34,bevelEnabled:!1,curveSegments:24}),w);J.position.set(-3,0,168.6),J.rotation.y=.35,J.castShadow=J.receiveShadow=!0,s.add(J);let Me=[];for(let He=0;He<=22;He++){let Mt=-k+He*2*k/22,vt=.12+2*.25*(1-(Mt/k)**2)*.74+0;for(let Tt of[.02,.32])Me.push(rt(new Le(.008,.01,.09,6),"#e4dac6",st(Mt,vt+.04,Tt)));if(He<22){let Tt=Mt+2*k/22,tn=.12+.5*(1-(Tt/k)**2)*.74;for(let di of[.02,.32])Me.push(rt(new ve(Math.hypot(Tt-Mt,tn-vt)+.01,.016,.024),"#eee6d4",st((Mt+Tt)/2,(vt+tn)/2+.09,di,0,0,Math.atan2(tn-vt,Tt-Mt))))}}let Ie=sn(Me);Ie.position.copy(J.position),Ie.rotation.copy(J.rotation),s.add(Ie);let Se=[[0,0],[.6,0],[.62,.07],[.55,.08],[.53,.04],[.12,.04],[.09,.2],[.26,.27],[.27,.3],[.07,.3],[.05,.44],[.14,.48],[.03,.5],[.03,.6],[0,.62]].map(He=>new ye(...He)),Ee=new Pe(new bn(Se,32),w);Ee.position.set(1.2,.012,154.5),Ee.castShadow=!0,s.add(Ee);let Ne=new Pe(new Wi(.53,32).rotateX(-Math.PI/2),fo("#4c8390",{roughness:.08,metalness:.3}));Ne.position.set(1.2,.066,154.5),s.add(Ne);let Ve=[];for(let He=Xt+3;He<Ti-3;He+=1.5)for(let[Mt,vt]of[[zu,1],[Gu,-1]]){let Tt=Mt(He)+vt*.27;a0(Tt,He)<.05||Ve.push(rt(new ve(.035,.006,.15),"#6b4a2e",st(Tt,.036,He)),rt(new ve(.006,.034,.15),"#6b4a2e",st(Tt+vt*.018,.055,He)),rt(new ve(.03,.032,.008),"#2a2e2c",st(Tt,.018,He+.05)),rt(new ve(.03,.032,.008),"#2a2e2c",st(Tt,.018,He-.05)),rt(new Le(.005,.009,.24,6),"#1f2a27",st(Tt,.12,He+.5)),rt(new lt(.017,8,6),"#fff3cf",st(Tt,.255,He+.5)))}for(let He=143.6;He<152.6;He+=1.45)for(let Mt of[1,-1]){let vt=wi+Mt*.355,Tt=He===143.6?He:He-.1;Ve.push(rt(new ve(.035,.005,.17),"#6b4a2e",st(vt,.034,Tt+1)),rt(new ve(.005,.032,.17),"#6b4a2e",st(vt+Mt*.018,.053,Tt+1)),rt(new ve(.03,.032,.007),"#2a2e2c",st(vt,.017,Tt+1.06)),rt(new ve(.03,.032,.007),"#2a2e2c",st(vt,.017,Tt+.94)),rt(new Le(.005,.009,.26,7),"#1f2a27",st(vt,.13,Tt+.4)),rt(new lt(.018,9,7),"#fff3cf",st(vt,.275,Tt+.4)),rt(new Le(.02,.012,.012,8),"#1f2a27",st(vt,.293,Tt+.4)))}for(let He=0;He<9;He++){let Mt=u()*6.3,vt=.2+u()*.5,Tt=1.6+Math.cos(Mt)*5.4*vt,tn=172+Math.sin(Mt)*12*vt;Ve.push(rt(new lt(.075,10,5,0,6.3,1.57,1.57),["#a8542f","#e9e4d8","#2f6b62"][He%3],st(Tt,.045,tn,0,Mt,0,[.8,.55,2.1])),rt(new ti(.014,.03,3,6),["#c9402f","#2b5fa5"][He%2],st(Tt,.07,tn)))}let ot=sn(Ve);ot.castShadow=!0,ot.receiveShadow=!0,s.add(ot)}let ce=[],ie=[],_e=[],j=[],te=[],q=["#f4f4f2","#1b1d20","#7d858a","#a11f22","#20406e","#c9cdd0","#30363a","#e9e6df","#5b1f28","#33564a"],le=(w,D)=>{let k=u();k<.36?ie.push({...w,c:"#f0ac12"}):k<.7?_e.push({...w,c:q[u()*10|0]}):k<.955||D?j.push({...w,c:q[u()*10|0]}):te.push({...w,c:"#eef0f1"})},xe=Xt-.6-6;for(let[w,D]of[[-.28,1.55],[-.7,1.15],[.28,1.45],[.7,1.05]])for(let k=0;k<xe-.8;k+=.62+u()*1.1)le({x:w,z:w<0?6:Xt-.6,a:w<0?0:Math.PI,tp:1,v:D,f:k,l:xe},w===-.7);for(let w of[-3,-2,-1,1,2,3])for(let[D,k]of[[-.28,1.5],[-.7,1.1],[.28,1.4],[.7,1]]){let J=Math.abs(w)<2?Xt-vn:Ti-vn;for(let Me=0;Me<J;Me+=1.1+u()*2.2)le({x:w*wr+D,z:D<0?vn:vn+J,a:D<0?0:Math.PI,v:k,f:Me,l:J})}for(let w=0;w<15;w++)for(let D of[1,-1])for(let k=0;k<9;k++)u()<.8-k*.05&&le({x:D*(1.42+k*.4+u()*.04),z:vn+w*Ei-D*.15,a:-D*Math.PI/2},1);let F={roughness:.16,metalness:.28,envMapIntensity:1.25};for(let[w,D]of[[[ql("taxi"),Yl("taxi"),ya("taxi")],ie],[[ql("sedan"),Yl("sedan"),ya("sedan")],_e],[[ql("suv"),Yl("suv"),ya("suv")],j],[[Ru(1),Ru(0),ya("onibus")],te]])ce.push(Ou(w,D,{mata:F,perto:t?3.4:i?4.2:5.2,meio:i?14:18,longe:62,raio:.25}));{let w=[[],[]],D=[],k=["#23282d","#7b2f2b","#2f4a6b","#c9b48c","#51603e","#8c8f92","#d9d4c8","#b0532c","#3a2f45","#c9403a","#1f5e5e","#e0b04a"],J=(Se,Ee)=>w[Ee??u()*2|0].push({c:k[u()*12|0],k:u(),s:.86+u()*.24,...Se});for(let Se=0;Se<620;Se++){let Ee=u()<.5?1:-1,Ne=u()<.5;J({x:Ee*(1.1+u()*.23),z:Ne?vn:Xt,a:Ne?0:Math.PI,v:.085+u()*.06,f:u()*(Xt-vn),l:Xt-vn})}for(let Se=0;Se<14;Se++)for(let Ee of[1,-1]){for(let Ne=0;Ne<5;Ne++)J({x:Ee*(1+u()*.14),z:vn+Se*Ei+(u()<.5?1:-1)*(.38+u()*.14),a:-Ee*Math.PI/2+(u()-.5)*.8});for(let Ne=0;Ne<2;Ne++)J({x:Ee*(1.12+u()*.2),z:vn+Se*Ei+.7+u()*3.6,a:u()*6.3})}for(let Se=0;Se<110;Se++){let Ee=u()<.5?1:-1,Ne=u()<.5;J({x:Ee*(1.02+u()*.2),z:Ne?6:66,a:Ne?0:Math.PI,tp:1,v:.09+u()*.05,f:u()*60,l:60})}let Me=Ti-Xt-2;for(let Se=0;Se<230;Se++){let Ee=u()<.5,Ne=u()<.5?2:3;J({x:(u()-.5)*.3,z:Ee?Xt+1:Ti-1,a:Ee?0:Math.PI,tp:Ne,v:.08+u()*.08,f:u()*Me,l:Me})}for(let Se=0;Se<44;Se++){let Ee=u()<.5;J({x:wi+(Ee?-1:1)*(.05+u()*.16),z:Ee?Xt+1.6:xs,a:Ee?0:Math.PI,v:.07+u()*.05,f:u()*(xs-Xt-1.6),l:xs-Xt-1.6})}for(let Se=0;Se<34;Se++){let Ee=Se<14,Ne=u()<.5,Ve=Ee?xs-Xt-1.6:Me,ot={z:Ne?Xt+(Ee?1.6:1):Ee?xs:Ti-1,a:Ne?0:Math.PI,tp:Ee?0:Se%2?2:3,v:.072,f:u()*Ve,l:Ve,s:.95},He=Ee?wi+(Ne?-.14:.14):0;J({...ot,x:He-.021},0),J({...ot,x:He+.021,s:.88},1)}for(let Se=0;Se<44;Se++){let Ee=u()*6.3,Ne=.78+u()*.9;J({x:1.2+Math.cos(Ee)*Ne,z:154.5+Math.sin(Ee)*Ne*.8,a:Ee+1.6})}for(let Se=0;Se<50;Se++)J({x:-11+(u()-.5)*5,z:166+(u()-.5)*9,a:u()*6.3});let Ie=["#b3262b","#205B5B","#E2AE53","#2b61a8","#e9e6df","#3a3f42","#d1495b"];for(let Se=0;Se<58;Se++){let Ee=Se<16,Ne=u()<.5,Ve=Ee?xs-Xt-1.6:Me;D.push({x:Ee?wi+(Ne?-.055:.055):Ne?-.08:.08,z:Ne?Xt+(Ee?1.6:1):Ee?xs:Ti-1,a:Ne?0:Math.PI,tp:Ee?0:Se%2?2:3,v:.55+u()*.3,f:u()*Ve,l:Ve,c:Ie[Se%7],k:u(),s:1})}w.forEach((Se,Ee)=>ce.push(Ou([Iu(Ee,!0),Iu(Ee,!1),e0()],Se,{tipo:1,mata:{roughness:.85},perto:t?2.4:i?2.8:3.6,meio:9,longe:i?24:30,raio:.12}))),ce.push(Ou([Pu(!0),Pu(!1)],D,{tipo:2,mata:{roughness:.5},perto:t?2.6:4,longe:34,raio:.12}))}ce.forEach(w=>s.add(w));{let w=[],D=(J,Me,Ie,Se,Ee=1)=>{for(let Ne of Du[J]())w.push(Ne.applyMatrix4(st(Me,.013,Ie,0,Se,0,Ee)))};for(let[J,Me]of[[146.4,-1],[149.3,1],[151.6,-1],[144.6,1]])D("banco",wi+Me*.335,J,-Me*Math.PI/2);D("abraco",wi-.42,148.2,.7),D("abraco",wi+.5,151.9,2.1),D("abraco",2.75,154.2,1.2),D("pedido",.02,153.25,1.25),D("piquenique",wi-1.05,150.4,.5),D("piquenique",wi+1.25,147.2,2.2),D("piquenique",-1.6,156.9,1.1),s.add(ho(w));let k=t0();k.position.set(wi+1.02,.012,149),k.rotation.y=Math.PI+.26,k.scale.setScalar(.86),s.add(k)}let N=[[.1,163.4,.7],[1.9,165.2,-1.2],[-.9,166.6,2],[3.1,168.5,.2],[1,172.5,1.5]].map(([w,D,k])=>{let J=ho(Du.barco());return J.position.set(w,.012,D),J.rotation.y=k,J.scale.setScalar(1.12),s.add(J),J}),K=document.documentElement.lang==="es",ae=n0("SAES PROFESSIONAL SERVICES",K?"Su futuro comienza aqu\xED":"O seu futuro come\xE7a aqui");ae.traverse(w=>w.castShadow=!1),s.add(ae);let Te=[[Sr("#f6f7f5","#205B5B",1.7),(w,D)=>[D?-6.4+2.3*(w-1.6):-9+5.2*(w-1.6),17.6+1.2*Math.sin(w*.8)]],[Sr("#16323c","#E2AE53",1.35),w=>[4.6+1.1*Math.sin(w*.55),9+7.4*(w-1.4)]],[Sr("#b8322a","#f6f7f5",1.35),w=>[-5.2+1.2*Math.sin(w*.7+1),54-6.5*(w-1.5)]]];Te.forEach(([w])=>{w.traverse(D=>D.castShadow=!1),s.add(w)});let Z=[],me=$i();for(let w=0;w<24;w++){let D=new an(new cn({map:me,color:"#f1e6d6",transparent:!0,depthWrite:!1}));s.add(D),Z.push({s:D,x:[.88,-.86,.9][w%3],z:[80.6,92.4,103][w%3],f:w/24*3+u(),r:u()})}let ue=[];for(let w=0;w<6;w++){let D=w<2,k=D?[rt(new ve(.9,.36,3.2),"#d9772f"),rt(new ve(.8,.3,2.8),"#e8842f",st(0,.33,0)),rt(new ve(.82,.09,2.6),"#1d2a30",st(0,.36,0)),rt(new ve(.5,.18,.5),"#f3efe6",st(0,.56,1)),rt(new Le(.09,.09,.4,8),"#2b2f31",st(0,.68,-.3))]:[rt(new lt(.16,10,6,0,6.3,1.57,1.57),"#f4f2ec",st(0,.1,0,0,0,0,[.8,.8,2.6])),rt(new Le(.008,.01,1.1,5),"#ddd",st(0,.6,.05)),rt(new Le(.001,.3,1,3,1).scale(.05,1,1),"#fbfaf5",st(0,.62,-.16))],J=sn(k,{side:St});J.position.set(D?6+w*9:-9+w*5,-.76,[24,40,16,30,38,50][w]),J.rotation.y=D?1.35:.6*w,s.add(J),ue.push(J)}let P=Xn();P.traverse(w=>w.castShadow=!1),s.add(P);let Y=Xe(-Math.sin(.36),0,-Math.cos(.36)),Q=Xe(-13,7.93,2),O=[[0,Xe(-2.6,9.6,-18),Xe(-9.4,5.2,6)],[1,Xe(-3.6,8.8,-15),Xe(-10.4,5.4,5)],[1.7,Xe(-4.6,7.9,-10.6),Xe(-10.4,5.4,7)],[2.4,Xe(-4.4,6.9,-5),Xe(-6.6,5.8,14)],[3.2,Xe(-2,5.4,3.2),Xe(-.6,5.4,26)],[4.4,Xe(.35,3.5,12.4),Xe(.2,4.3,33)],[5.2,Xe(.64,2.48,23),Xe(.3,3.5,50)],[6,Xe(.58,2.5,37),Xe(.2,3.7,64)],[6.8,Xe(.62,2.3,49),Xe(.1,2.4,72)],[7.6,Xe(.15,1.25,63.5),Xe(0,1,84)],[8.5,Xe(-.8,.34,73),Xe(-.55,.5,88)],[9.5,Xe(-.905,.215,79.4),Xe(-.62,.42,92)],[10.2,Xe(-.58,.86,82),Xe(-.1,.25,90)],[10.9,Xe(-.25,2.9,87),Xe(0,-.2,93.6)],[11.6,Xe(-.1,4.9,97.5),Xe(.1,1.3,111)],[12.2,Xe(-.1,6.6,115),Xe(.3,3,143)],[13,Xe(.12,3.3,129.5),Xe(.6,.7,148)],[13.8,Xe(.4,.72,139.6),Xe(.95,.52,149)],[14.6,Xe(.5,.4,144.4),Xe(1,.4,152)],[15.5,Xe(.44,.33,149.3),Xe(.82,.3,155.5)],[16.3,Xe(-.05,.62,154),Xe(.7,.45,165)],[17,Xe(.1,1.5,160.5),Xe(.9,3.2,176)],[19.6,Xe(.5,9,190),Xe(6,12,214)]],H=(w,D,k)=>{let J=0;for(;J<w.length-2&&D>w[J+1][0];)J++;let[Me,Ie]=[w[J],w[J+1]],Se=w[Math.max(0,J-1)],Ee=w[Math.min(w.length-1,J+2)],Ne=Ie[0]-Me[0],Ve=ba((D-Me[0])/Ne),ot=Ie[k].clone().sub(Se[k]).multiplyScalar(J?Ne/(Ie[0]-Se[0]):Ne/(Ie[0]-Me[0])*.4),He=Ee[k].clone().sub(Me[k]).multiplyScalar(Ne/(Ee[0]-Me[0])),Mt=Ve*Ve,vt=Mt*Ve;return Me[k].clone().multiplyScalar(2*vt-3*Mt+1).addScaledVector(ot,vt-2*Mt+Ve).addScaledVector(Ie[k],3*Mt-2*vt).addScaledVector(He,vt-Mt)},he=w=>(w=ba(w),w*w*w*(w*(w*6-15)+10)),oe=6.8,be=(w,D)=>w>=0?H(O,w,D):O[0][D].clone().addScaledVector(O[1][D].clone().sub(O[0][D]),w),Ge=(w,D)=>{let k=.62*(1-ys(3.9,5.4,w));if(k<.01)return be(w,D);let J=Xe(0,0,0),Me=0;for(let Ie=-6;Ie<=6;Ie++){let Se=Math.exp(-Ie*Ie/9);J.addScaledVector(be(w+Ie/6*k,D),Se),Me+=Se}return J.multiplyScalar(1/Me)},We=[],U=[],T=[],$=[];{let w=null,D=0;for(let k=0;k<=1e3;k++){let J=k*.01-1,Me=Ge(J,1);w&&(D+=Me.distanceTo(w)),We.push(Me),U.push(Ge(J,2)),T.push(D),$.push(J),w=Me}}let se=(w,D)=>{let k=ba((D+1)*100,0,w.length-1.001),J=k|0;return w[J].clone().lerp(w[J+1],k-J)},ge=w=>{if(w<=T[0])return $[0];let D=0,k=T.length-1;if(w>=T[k])return $[k];for(;k-D>1;){let J=D+k>>1;T[J]<=w?D=J:k=J}return fi($[D],$[k],(w-T[D])/(T[k]-T[D]))},fe=T[100],Ye=T[Math.round((oe+1)*100)],Ce=(T[Math.round((oe+1)*100)+4]-T[Math.round((oe+1)*100)-4])/.08,ke=Math.max(3.2,2*(Ye-fe)/oe-Ce),Ze=w=>{if(w<=0)return fe+ke*w;let D=w/oe,k=D*D,J=k*D;return fe*(2*J-3*k+1)+ke*oe*(J-2*k+D)+Ye*(3*k-2*J)+Ce*oe*(J-k)},Ae=w=>{let D=se(We,ge(Ze(w)+fi(8.2,4.6,he((w-.6)/3.8))));return D.y-=fi(.95,.1,he((w-.8)/2.8)),D},we=[[7.6,Xe(-.75,30,12)],[9.6,Xe(-1.1,30,26)],[10.5,Xe(-1.1,30,37.5)],[10.95,Xe(-1.1,30,44)],[11.4,Xe(-1.1,30,53)],[12.8,Xe(-.9,23,70)],[14.6,Xe(-.8,15.2,92)],[15.9,Xe(.2,12.6,120)],[16.6,Xe(.8,12.2,141)],[17.1,Xe(1.1,12.3,157)],[17.9,Xe(1.4,12.8,183)],[18.7,Xe(1.4,13,210)],[19.6,Xe(1.4,12.9,238)],[20.6,Xe(1.4,11.6,271)],[21.6,Xe(1.4,8.6,305)]],Qe=w=>w>=6.8?H(we,w,1):Ae(w),Je=[],Oe=[];{let w=new Map;P.traverse(D=>{if(D.isSprite||D.isPoints){Oe.push(D);return}if(!D.isMesh)return;let k=J=>{if(!w.has(J)){let Me=J.clone();Me.onBeforeCompile=J.onBeforeCompile,Object.hasOwn(J,"customProgramCacheKey")&&(Me.customProgramCacheKey=J.customProgramCacheKey),Me.transparent=!0,Me.depthWrite=!0,w.set(J,Me),Je.push([Me,J.opacity])}return w.get(J)};D.material=Array.isArray(D.material)?D.material.map(k):k(D.material)})}Eu(s);let Ke=new Nr,X=new ut,Re=Pt,Ue=1,et={};return{S:s,aviao:P,luz:h,nivel(w){Ue=w},pos:Qe,quadro(w,D,k,J){let Me=w<oe?ge(Ze(w)):w,Ie=w<oe?se(We,Me):H(O,w,1),Se=w<oe?se(U,Me):H(O,w,2),Ee=Qe(w),Ne=Qe(w+.05),Ve=Ne.clone().sub(Ee),ot=Qe(w+.35).sub(Qe(w+.3)),He=ys(17.2,19.4,w),Mt=Math.atan2(Ve.x,Ve.z)-Math.atan2(ot.x,ot.z),vt=ys(16.5,18.9,w);if(Ie.lerp(Ee.clone().add(Xe(-4.4,2.5,-9.6)),vt),Se.lerp(Ee.clone().add(Xe(9,-1.6,15)),vt),w<oe){let bt=.72*(1-he((w-1.7)/3.6));if(bt>0){let _n=Se.distanceTo(Ie),Jn=Se.clone().sub(Ie).normalize().lerp(Ee.clone().sub(Ie).normalize(),bt).normalize();Se.copy(Ie).addScaledVector(Jn,_n)}let At=1-he((w+.5)/2.7);At>0&&(Ie.y+=46*At*At,Ie.z-=16*At*(1-At)+5*At,Se.lerp(Xe(-7.5,0,16),At*.7))}if(D.position.copy(Ie),D.up.set(Math.sin(k*.7)*.004*(1-vt),1,0),D.lookAt(Se),D.updateMatrixWorld(),P.position.copy(Ee),P.rotation.order="YXZ",P.rotation.set(fi(-Math.atan2(Ve.y,Math.hypot(Ve.x,Ve.z))*.7,-.05,He),fi(Math.atan2(Ve.x,Ve.z),0,He),fi(ba(Mt*(w<6.8?1.1:2.4),w<6.8?-.2:-.45,w<6.8?.2:.45),0,He)),w<oe){let bt=Ae(w-.12),At=Ae(w+.12).sub(bt),_n=Jn=>{let vs=Ae(Jn-.2),_s=Ae(Jn+.2);return Math.atan2(_s.x-vs.x,_s.z-vs.z)};P.rotation.set(-Math.atan2(At.y,Math.hypot(At.x,At.z))*.75,Math.atan2(At.x,At.z),ba(-(_n(w+.3)-_n(w-.3))/.6*.55,-.32,.32))}P.userData.estado(k,{farol:1,gear:He,flap:He});{let bt=ys(12.5,13.5,w);ds(Ee,P.rotation.y,Xe(fi(.04,.16,bt),1,-fi(1.6,2.2,bt)),fi(3.3,5,bt),w>15?0:-9)}let Tt=Ee.x-o.x/o.y*Ee.y,tn=Ee.z-o.z/o.y*Ee.y;{let bt=w>6.8?1:1-he((w-2.3)/1.35);P.visible=bt>.01,Je.forEach(([_n,Jn])=>{_n.opacity=Jn*bt});let At=w>6.8?1:1-ys(1.5,2.3,w);Oe.forEach(_n=>{let Jn=_n.userData.b||(_n.userData.b=_n.scale.clone());_n.scale.copy(Jn).multiplyScalar(Math.max(At,.001)),At<.01&&(_n.visible=!1)})}Cg.r.value.set(Tt,3.4,tn+5.5,P.rotation.y),Ke.setFromProjectionMatrix(X.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));for(let bt of ce)bt.userData.passo(k,D,Ke.planes,Ue);l.material.uniforms.t.value=k,c.position.copy(D.position),ue.forEach((bt,At)=>bt.position.y=-.76+Math.sin(k*1.3+At)*.02),N.forEach((bt,At)=>{bt.position.y=.014+Math.sin(k*1.6+At)*.003,bt.rotation.z=Math.sin(k*1.2+At*2)*.025}),B.visible=Ie.y>1.5&&(w<1||w>7),ae.visible=w<5,ae.visible&&(J?ae.position.set(5.3+(w-3)*.9,10+Math.sin(w*1.1)*.08,27):ae.position.set(3.6+(w-2.75)*5.4,8.15+Math.sin(w*1.1)*.08,17),ae.rotation.y=Math.PI/2,ae.userData.passo(k)),Te.forEach(([bt,At])=>{if(bt.visible=w<7.4,!bt.visible)return;let[_n,Jn]=At(w,J),[vs,_s]=At(w+.05,J);bt.position.set(_n,-.84,Jn),bt.rotation.y=Math.atan2(vs-_n,_s-Jn),bt.userData.passo(k)});let di=w>6&&w<12.5;Z.forEach(bt=>{if(bt.s.visible=di,!di)return;let At=(k*.35+bt.f)%1;bt.s.position.set(bt.x+Math.sin(At*3+bt.r*6)*.05,.02+At*.75,bt.z+At*.2),bt.s.scale.setScalar(.1+At*.55),bt.s.material.opacity=.3*(1-At)*ys(0,.15,At)})}}}function Dg(r,t){return .5+.5*Math.sin(r*1.7+Math.sin(t*1.3)*1.4)*Math.cos(t*1.1-Math.sin(r*.9))}var wa=.75,Lg=(()=>{let n=9.75+c0,i=n+7;return{T1:4.05,T2:9.75,TC:n,T3:i,T4:i+2.5,MOSTRA:i+5}})(),Ug={T1:-9,T2:1e9,TC:1e9,T3:Wr.FIM,T4:Wr.FIM+2.3,MOSTRA:Wr.FIM+2.4},Ng=()=>{let r=new Kt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{q:{value:null},k:{value:0},a:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Gt+"varying vec2 v;uniform sampler2D q;uniform float k,a;void main(){float f=fbm(vec2(v.x*a*1.6,v.y*3.2)+vec2(k*.5,2.));gl_FragColor=vec4(texture2D(q,v).rgb,1.-smoothstep(f*.42,f*.42+.58,k));}"}),t=new nn,n=new Pe(new Rt(2,2),r);return n.frustumCulled=!1,t.add(n),{s:t,m:r,x:null}},p0=(r,t)=>new Promise((n,i)=>{if(window[r])return n();let s=document.createElement("script");s.src=(window.BASE||"")+"js/"+t+".js?v=24",s.onload=n,s.onerror=i,document.head.append(s)}),d0=()=>p0("TERRA","terra").then(()=>Promise.all(["dia","agua","nuvens"].map(r=>new Qo().loadAsync(window.TERRA[r])))).then(([r,t,n])=>{r.colorSpace=Mn;for(let i of[r,t,n])i.anisotropy=8,i.wrapS=Lr;return{dia:r,agua:t,nuvens:n}});function Fg(r,{onCaption:t=()=>{},onEnd:n=()=>{},onCarga:i=()=>{},onPerda:s=()=>{},onLenta:o=()=>{},direto:a=!1,parado:c=!1,saida:l="sp",leve:h=!1}={}){let f=h&&!a,{T1:u,T2:d,TC:p,T3:x,T4:y,MOSTRA:g}=f?Ug:Lg,m=f?[[.4,0],[2.3,1],[4.2,3],[Wr.NY-.3,-1]]:[[.4,0],[4.9,1],[7.3,2],[10.4,-1],[p+.9,3],[x-.65,-1]],v=new Dl({antialias:!0,powerPreference:"high-performance"}),S=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);v.setPixelRatio(S),v.toneMapping=Hc,v.toneMappingExposure=1,v.shadowMap.enabled=!0,v.shadowMap.type=Nc,v.autoClear=!1,r.appendChild(v.domElement);let M=Ng(),E=new Rn(38,1,.02,1500),R=null,I=null,A=null,b=null,_=!0,C=!1,B=0,z=0,G=0,V=-2,ee=!1,ce=0,ie=[],_e=0,j="",te=0,q=S,le=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((w=>{let D=w.getExtension("WEBGL_debug_renderer_info");return D?w.getParameter(D.UNMASKED_RENDERER_WEBGL):""})(v.getContext())),xe=null,F=0,N=0,K=0,ae=!0,Te=()=>{let w=r.clientWidth||innerWidth,D=r.clientHeight||innerHeight;if(!xe){E.clearViewOffset(),v.setScissorTest(!1);return}let{x:k,y:J,w:Me,h:Ie,k:Se}=xe,Ee=2*D*.5*Math.tan(Math.asin(1/E.position.length()))/Math.tan(E.fov*Math.PI/360),Ne=Math.min(Me,Ie)*.9/Ee,Ve=Math.pow(Ne,Se);E.setViewOffset(w*Ve,D*Ve,w*Ve/2-k-Me/2,D*Ve/2-J-Ie/2,w,D),v.setScissorTest(!0),v.setScissor(Math.max(0,k-2),Math.max(0,D-J-Ie-2),Me+4,Ie+4)},Z=()=>{let w=r.clientWidth||innerWidth,D=r.clientHeight||innerHeight;v.setSize(w,D),E.aspect=w/D,E.fov=54,E.updateProjectionMatrix(),I?.tamanho(),_&&I&&c&&H(y+6,y+6)},me=(w,D)=>{let k=E.near!==w||E.far!==D;E.near=w,E.far=D,k&&E.updateProjectionMatrix()},ue=(w,D=1)=>{let k=E.aspect,J=k>=.8?38:w==="G"?54:54+(Math.min(76,Math.atan(Math.tan(.335)/k)*114.6)-54)*D;Math.abs(J-E.fov)>.001&&(E.fov=J,E.updateProjectionMatrix())},P={A(w,D,k){return me(.2,1400),ue("A",1-oo(2.4,3.3,w)),v.toneMappingExposure=.95,R.quadro(Math.min(w,u+.7),E,D,k),R},G(w,D){if(me(.01,60),ue("G"),v.toneMappingExposure=1.05,f)return I.quadro(w,E,D,ri((w-x)/(y-x)),Math.max(0,w-x-.7),F),I;let k=w<x-1?oo(d-1.15,d+.55,w):1-oo(x-.55,x+1.5,w);return I.quadro(w<x-1?ri(w-u,0,5.7):5.7,E,D,w<x?0:ri((w-x)/(y-x)),Math.max(0,w-x-.7),F,k),I},M(w,D,k){return me(.03,1200),ue("M"),v.toneMappingExposure=.92,b.quadro(w-d,E,D,k),b},N(w,D,k){return me(.2,1400),ue("N"),v.toneMappingExposure=.92,A.quadro(w-p,E,D,k),A}},Y=[[u,.55,"A","G",1],[d,.5,"G","M",0],[p,wa,"M","N",1],[x,.5,"N","G",0]],Q=w=>({A:R,G:I,M:b,N:A})[w];function O([w,D,k,J,Me],Ie,Se,Ee){let Ne=v.getDrawingBufferSize(new ye),Ve=ri((Ie-w+D)/(2*D));(!M.x||M.x.image.width!==Ne.x||M.x.image.height!==Ne.y)&&(M.x?.dispose(),M.x=new zo(Ne.x,Ne.y),M.m.uniforms.q.value=M.x);let ot=P[k](Ie,Se,Ee);Me&&(ot.aviao.visible=!1),v.render(ot.S,E),Me&&(ot.aviao.visible=!0),v.copyFramebufferToTexture(M.x),v.clear();let He=P[J](Ie,Se,Ee);if(v.render(He.S,E),M.m.uniforms.k.value=Ve,M.m.uniforms.a.value=E.aspect,v.render(M.s,E),Me){let Mt=v.shadowMap.autoUpdate,vt=He.S.background;He.S.background=null,v.shadowMap.autoUpdate=!1,v.clearDepth(),E.layers.set(1),v.render(He.S,E),E.layers.set(0),v.shadowMap.autoUpdate=Mt,He.S.background=vt}}function H(w,D){let k=E.aspect<.8;w<x+.5&&(E.clearViewOffset(),v.setScissorTest(!1)),v.clear();let J=Y.find(Se=>Math.abs(w-Se[0])<Se[1]&&Q(Se[2])&&Q(Se[3]));if(J)return O(J,w,D,k);let Me=w<u||!I?"A":w>=d&&w<p&&b?"M":w>=p&&w<x&&A?"N":"G";if(!Q(Me))return;let Ie=P[Me](w,D,k);Me==="G"&&w>=x+.5&&Te(),v.render(Ie.S,E)}let he=w=>w<u||!I?"A":w>=d&&w<p+wa?"M":w>=p+wa&&w<x?"N":"G";function oe(w,D){{let J=he(w);J!==j&&(j=J,!C&&X[J]!==S&&(S=X[J],ie=[],_e=0,v.setPixelRatio(S),Z()))}let k=-1;for(let[J,Me]of m)w>=J&&(k=Me);k!==V&&(V=k,t(k)),H(w,D),w>=(N||g)&&!ee&&(ee=!0,n(),setTimeout(()=>{C||(be(R),be(A),be(b),R=A=b=null)},2500))}let be=w=>w?.S.traverse(D=>{D.geometry?.dispose(),[].concat(D.material||[]).forEach(k=>{k.map?.dispose(),k.dispose()})});function Ge(w){if(!_)return;if(B=requestAnimationFrame(Ge),document.hidden){ce=0;return}if(C)return;if(ce||(z=w-G*1e3),ce){let k=w-ce;if(k>80&&(z+=k-80),te=k>130?te+Math.min(k,400):Math.max(0,te-k*2),te>3500&&G<g-1.6&&!ee&&!window.__semMedida&&(te=-1e9,f||o(),et.skip()),k<700&&(ie.push(k),_e+=k,ie.length>8&&_e>1400)){let J=ie.sort((Ie,Se)=>Ie-Se)[ie.length*.6|0];ie=[],_e=0;let Me=Math.min(1,q)*.66;J>27&&S>Me?(X[j]=S=Math.max(Me,S*(J>45?.74:.86)),v.setPixelRatio(S),Z()):J>40&&j==="M"&&b?.nivel(.5)}}if(ce=w,G=(w-z)/1e3,(!ae||ee)&&G<x){if(!Ye)return;z=w-(y+.7)*1e3,G=y+.7}let D=G>=u-.55&&G<d&&!Ye?u-.55:G>=d-.5&&G<p&&!ke?d-.5:G>=p-wa&&G<x&&!Ce?p-wa:0;D&&(z=w-D*1e3,G=D,K+=.012),!f&&G>=u+.9&&Ye&&!fe&&G<d&&Je().catch(Ke),ke&&!ge&&G>=d+.9&&G<x&&Oe().catch(Ke),oe(G,G+K)}let We=new xi(64,64),U=()=>new Promise(w=>requestAnimationFrame(()=>setTimeout(w,0))),T=async(w,D)=>{if(w.S.traverse(J=>{J.isLight&&J.layers.enable(1)}),w.aviao?.traverse(J=>J.layers.enable(1)),await v.compileAsync(w.S,E),!_)return;await U();let k=xe;xe=null,v.setScissorTest(!1),E.clearViewOffset();for(let J of D)J(),v.setRenderTarget(We),v.render(w.S,E),v.setRenderTarget(null),await U();xe=k},$=null,se=null,ge=null,fe=null,Ye=!1,Ce=!1,ke=!1,Ze=!1,Ae=null,we=new Promise(w=>Ae=w),Qe=()=>se??=(async()=>{if($=$||await d0(),!_)return;let w=r0(v,$,l==="rio",f);for(let D in $)v.initTexture($[D]);await T(w,[()=>{me(.01,60),w.quadro(2,E,0)}]),_&&(I=w,I.tamanho(),Ye=!0)})(),Je=()=>fe??=(async()=>{if(await Promise.all([Qe(),p0("ESTATUA","estatua")]),await U(),!_)return;let w=f0(v,innerWidth<700,le),D=k=>()=>{me(.03,1200),w.quadro(k,E,0)};await T(w,[D(1),D(4),D(9.5),D(14.6),D(17.5)]),_&&(b=w,ke=!0)})(),Oe=()=>ge??=(async()=>{if(await Je(),await U(),!_)return;let w=i0(v),D=k=>()=>{me(.2,1400),w.quadro(k,E,0,!1)};await T(w,[D(1),D(4)]),_&&(A=w,Ce=!0)})(),Ke=w=>{console.warn("abertura",w),ee||(ee=!0,n())};v.domElement.addEventListener("webglcontextlost",w=>{if(w.preventDefault(),!_)return;_=!1,console.warn("abertura: placa de v\xEDdeo reiniciou");let D=ee;ee=!0,s(D)});let X=le?{A:Math.min(q,.85),G:Math.min(q,1.15),M:Math.min(q,.72),N:Math.min(q,.85)}:{A:q,G:q,M:q,N:q};async function Re(){if(window.__semMedida||c)return;let w=v.getContext(),D=new Uint8Array(4),k=Ee=>{S=Ee,v.setPixelRatio(Ee),Z()},J=Ee=>{Ee(),w.readPixels(0,0,1,1,w.RGBA,w.UNSIGNED_BYTE,D);let Ne=performance.now();return Ee(),Ee(),w.readPixels(0,0,1,1,w.RGBA,w.UNSIGNED_BYTE,D),(performance.now()-Ne)/2},Me=async(Ee,Ne,Ve)=>{let ot=q*.5,He=q*.85;k(ot);let Mt=J(Ne);if(await U(),Mt>70)return X[Ee]=Ve,Mt;k(He);let vt=J(Ne);await U();let Tt=Math.max(.01,(vt-Mt)/(He*He-ot*ot)),tn=Math.max(0,Mt-Tt*ot*ot);return X[Ee]=Math.min(q,Math.max(Ve,Math.sqrt(Math.max(0,13.5-tn)/Tt))),tn},Ie=Math.min(1,q)*.7;if(f){await Me("G",()=>H(5,1),Ie),k(X.G);return}let Se=await Me("M",()=>H(d+15,1),Ie);Se>11&&b&&b.nivel(Se>20?.45:.7),await Me("N",()=>H(p+3.6,1),Ie),X.A=Math.min(q,Math.max(X.N*.95,Ie)),X.G=Math.min(q,Math.max(X.N*1.25,Ie)),k(X.A)}let Ue=(async()=>{let w=d0();if(w.catch(()=>{}),await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load("500 40px Poppins")]),a)$=await w,await Qe();else if(f){if(i(.15),$=await w,i(.5),await Qe(),!_)return;i(.9),Z(),ae&&await Re(),i(1)}else{let D=performance.now(),k=innerWidth<700?14e3:13e3;i(.06);let J=l==="rio"?o0(v):s0(v);if(await T(J,[()=>{me(.2,1400),J.quadro(1,E,0)},()=>J.quadro(3,E,0)]),!_)return;R=J,i(.25);let Me=(async()=>{for(let[Ie,Se]of[[Qe,.42],[Je,.8],[Oe,.95]]){if(!_||!ae)return;await Ie(),i(Se)}_&&ae&&!Ze&&(Z(),await Re()),i(1)})();Me.catch(Ke),await Promise.race([Me,we,new Promise(Ie=>setTimeout(Ie,Math.max(0,k-performance.now()+D)))]),ae||await Qe()}_&&(Z(),Ze=!0,G=a?y+.7:0,ce=0,z=performance.now()-(a?(y+.7)*1e3:0),c?H(y+6,y+6):B=requestAnimationFrame(Ge))})();Ue.catch(Ke),addEventListener("resize",Z);let et={FIM:g,pronto:Ue,tudo:()=>f?Ue:Ue.then(Oe),nitido(){let w=X.G;S<w&&(S=w,ie=[],v.setPixelRatio(S),Z())},skip(){if(!Ze||!I){ae=!1,Ae(),ee||(ee=!0,n());return}if(G<g-.6){let w=G<x?y-1.5:G;G=w,z=performance.now()-w*1e3,N=w+1.5}},janela(w){xe=w,c&&I&&H(y+6,y+6)},gira(w){F=w},get cedo(){return!I},get _d(){return{R:v,A:R,G:I,N:A,M:b,cam:E}},seek(w){C=!0,G=w,oe(w,w)},dispose(){_=!1,cancelAnimationFrame(B),removeEventListener("resize",Z),[R,I,A,b].forEach(be),v.dispose(),v.forceContextLoss(),v.domElement.remove()}};return et}return _0(Bg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
