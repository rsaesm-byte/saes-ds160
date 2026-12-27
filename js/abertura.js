var Abertura=(()=>{var Ul=Object.defineProperty;var o0=Object.getOwnPropertyDescriptor;var a0=Object.getOwnPropertyNames;var c0=Object.prototype.hasOwnProperty;var Eu=(s,t)=>{for(var n in t)Ul(s,n,{get:t[n],enumerable:!0})},l0=(s,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of a0(t))!c0.call(s,r)&&r!==n&&Ul(s,r,{get:()=>t[r],enumerable:!(i=o0(t,r))||i.enumerable});return s};var h0=s=>l0(Ul({},"__esModule",{value:!0}),s);var Ag={};Eu(Ag,{start:()=>Eg});var af=0,Mh=1,cf=2;var Sh=1,gc=2,Ti=3,Wi=0,$t=1,ut=2,Ji=0,Os=1,Ki=2,bh=3,wh=4,lf=5,ms=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,Ba=204,Oa=205,yf=206,vf=207,_f=208,Mf=209,Sf=210,bf=211,wf=212,Tf=213,Ef=214,xc=0,yc=1,vc=2,zs=3,_c=4,Mc=5,Sc=6,bc=7,Th=0,Af=1,Cf=2,ji=0,Rf=1,If=2,Pf=3,wc=4,Df=5,Lf=6,Uf=7;var Eh=300,Ws=301,Xs=302,Tc=303,Ec=304,Bo=306,gs=1e3,ps=1001,za=1002,dn=1003,Nf=1004;var Oo=1005;var hi=1006,Ac=1007;var bs=1008;var di=1009,Ah=1010,Ch=1011,Nr=1012,Cc=1013,ws=1014,pi=1015,Fr=1016,Rc=1017,Ic=1018,Br=1020,Rh=35902,Ih=35899,Ph=1021,Dh=1022,$n=1023,wr=1026,Or=1027,Pc=1028,Dc=1029,Lh=1030,Lc=1031;var Uc=1033,zo=33776,Go=33777,ko=33778,Vo=33779,Nc=35840,Fc=35841,Bc=35842,Oc=35843,zc=36196,Gc=37492,kc=37496,Vc=37808,Hc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Zc=37814,$c=37815,Jc=37816,Kc=37817,jc=37818,Qc=37819,el=37820,tl=37821,nl=36492,il=36494,sl=36495,rl=36283,ol=36284,cl=36285,ll=36286;var co=2300,Ga=2301,Na=2302,hh=2400,uh=2401,fh=2402;var Ff=3200,Bf=3201;var Uh=0,Of=1,Jn="",rn="srgb",Gs="srgb-linear",lo="linear",_t="srgb";var Bs=7680;var dh=519,zf=512,Gf=513,kf=514,Nh=515,Vf=516,Hf=517,Wf=518,Xf=519,ka=35044,Fh=35048;var Bh="300 es",li=2e3,ho=2001;var Xi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,Va=180/Math.PI;function Vi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function ht(s,t,n){return Math.max(t,Math.min(n,s))}function u0(s,t){return(s%t+t)%t}function Fl(s,t,n){return(1-n)*s+n*t}function _i(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var be=class s{constructor(t=0,n=0){s.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*r+t.x,this.y=o*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,o,a,c){let l=i[r+0],f=i[r+1],u=i[r+2],h=i[r+3],d=o[a+0],m=o[a+1],x=o[a+2],y=o[a+3];if(c===0){t[n+0]=l,t[n+1]=f,t[n+2]=u,t[n+3]=h;return}if(c===1){t[n+0]=d,t[n+1]=m,t[n+2]=x,t[n+3]=y;return}if(h!==y||l!==d||f!==m||u!==x){let g=1-c,p=l*d+f*m+u*x+h*y,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),A=Math.atan2(E,p*M);g=Math.sin(g*A)/E,c=Math.sin(c*A)/E}let S=c*M;if(l=l*g+d*S,f=f*g+m*S,u=u*g+x*S,h=h*g+y*S,g===1-c){let E=1/Math.sqrt(l*l+f*f+u*u+h*h);l*=E,f*=E,u*=E,h*=E}}t[n]=l,t[n+1]=f,t[n+2]=u,t[n+3]=h}static multiplyQuaternionsFlat(t,n,i,r,o,a){let c=i[r],l=i[r+1],f=i[r+2],u=i[r+3],h=o[a],d=o[a+1],m=o[a+2],x=o[a+3];return t[n]=c*x+u*h+l*m-f*d,t[n+1]=l*x+u*d+f*h-c*m,t[n+2]=f*x+u*m+c*d-l*h,t[n+3]=u*x-c*h-l*d-f*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,o=t._z,a=t._order,c=Math.cos,l=Math.sin,f=c(i/2),u=c(r/2),h=c(o/2),d=l(i/2),m=l(r/2),x=l(o/2);switch(a){case"XYZ":this._x=d*u*h+f*m*x,this._y=f*m*h-d*u*x,this._z=f*u*x+d*m*h,this._w=f*u*h-d*m*x;break;case"YXZ":this._x=d*u*h+f*m*x,this._y=f*m*h-d*u*x,this._z=f*u*x-d*m*h,this._w=f*u*h+d*m*x;break;case"ZXY":this._x=d*u*h-f*m*x,this._y=f*m*h+d*u*x,this._z=f*u*x+d*m*h,this._w=f*u*h-d*m*x;break;case"ZYX":this._x=d*u*h-f*m*x,this._y=f*m*h+d*u*x,this._z=f*u*x-d*m*h,this._w=f*u*h+d*m*x;break;case"YZX":this._x=d*u*h+f*m*x,this._y=f*m*h+d*u*x,this._z=f*u*x-d*m*h,this._w=f*u*h-d*m*x;break;case"XZY":this._x=d*u*h-f*m*x,this._y=f*m*h-d*u*x,this._z=f*u*x+d*m*h,this._w=f*u*h+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],o=n[8],a=n[1],c=n[5],l=n[9],f=n[2],u=n[6],h=n[10],d=i+c+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(o-f)*m,this._z=(a-r)*m}else if(i>c&&i>h){let m=2*Math.sqrt(1+i-c-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(o+f)/m}else if(c>h){let m=2*Math.sqrt(1+c-i-h);this._w=(o-f)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-c);this._w=(a-r)/m,this._x=(o+f)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ht(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,o=t._z,a=t._w,c=n._x,l=n._y,f=n._z,u=n._w;return this._x=i*u+a*c+r*f-o*l,this._y=r*u+a*l+o*c-i*f,this._z=o*u+a*f+i*l-r*c,this._w=a*u-i*c-r*l-o*f,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,o=this._z,a=this._w,c=a*t._w+i*t._x+r*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;let l=1-c*c;if(l<=Number.EPSILON){let m=1-n;return this._w=m*a+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*o+n*this._z,this.normalize(),this}let f=Math.sqrt(l),u=Math.atan2(f,c),h=Math.sin((1-n)*u)/f,d=Math.sin(n*u)/f;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=o*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class s{constructor(t=0,n=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Au.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,o=t.x,a=t.y,c=t.z,l=t.w,f=2*(a*r-c*i),u=2*(c*n-o*r),h=2*(o*i-a*n);return this.x=n+l*f+a*h-c*u,this.y=i+l*u+c*f-o*h,this.z=r+l*h+o*u-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this.z=ht(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this.z=ht(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,o=t.z,a=n.x,c=n.y,l=n.z;return this.x=r*l-o*c,this.y=o*a-i*l,this.z=i*c-r*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new W,Au=new Vt,lt=class s{constructor(t,n,i,r,o,a,c,l,f){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,c,l,f)}set(t,n,i,r,o,a,c,l,f){let u=this.elements;return u[0]=t,u[1]=r,u[2]=c,u[3]=n,u[4]=o,u[5]=l,u[6]=i,u[7]=a,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,o=this.elements,a=i[0],c=i[3],l=i[6],f=i[1],u=i[4],h=i[7],d=i[2],m=i[5],x=i[8],y=r[0],g=r[3],p=r[6],M=r[1],v=r[4],S=r[7],E=r[2],A=r[5],D=r[8];return o[0]=a*y+c*M+l*E,o[3]=a*g+c*v+l*A,o[6]=a*p+c*S+l*D,o[1]=f*y+u*M+h*E,o[4]=f*g+u*v+h*A,o[7]=f*p+u*S+h*D,o[2]=d*y+m*M+x*E,o[5]=d*g+m*v+x*A,o[8]=d*p+m*S+x*D,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],f=t[7],u=t[8];return n*a*u-n*c*f-i*o*u+i*c*l+r*o*f-r*a*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],f=t[7],u=t[8],h=u*a-c*f,d=c*l-u*o,m=f*o-a*l,x=n*h+i*d+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=h*y,t[1]=(r*f-u*i)*y,t[2]=(c*i-r*a)*y,t[3]=d*y,t[4]=(u*n-r*l)*y,t[5]=(r*o-c*n)*y,t[6]=m*y,t[7]=(i*l-f*n)*y,t[8]=(a*n-i*o)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,o,a,c){let l=Math.cos(o),f=Math.sin(o);return this.set(i*l,i*f,-i*(l*a+f*c)+a+t,-r*f,r*l,-r*(-f*a+l*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(Ol.makeScale(t,n)),this}rotate(t){return this.premultiply(Ol.makeRotation(-t)),this}translate(t,n){return this.premultiply(Ol.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new lt;function Oh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qf(){let s=Tr("canvas");return s.style.display="block",s}var Cu={};function Er(s){s in Cu||(Cu[s]=!0,console.warn(s))}function Yf(s,t,n){return new Promise(function(i,r){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}var Ru=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f0(){let s={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===_t&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Jn?lo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,o)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Gs]:{primaries:t,whitePoint:i,transfer:lo,toXYZ:Ru,fromXYZ:Iu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:_t,toXYZ:Ru,fromXYZ:Iu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var pt=f0();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function br(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rr,Ha=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rr===void 0&&(rr=Tr("canvas")),rr.width=t.width,rr.height=t.height;let r=rr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=rr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Tr("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Hi(o[a]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Hi(n[i]/255)*255):n[i]=Hi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},d0=0,Ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,c=r.length;a<c;a++)r[a].isDataTexture?o.push(zl(r[a].image)):o.push(zl(r[a]))}else o=zl(r);i.url=o}return n||(t.images[this.uuid]=i),i}};function zl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p0=0,Gl=new W,on=class s extends Xi{constructor(t=s.DEFAULT_IMAGE,n=s.DEFAULT_MAPPING,i=ps,r=ps,o=hi,a=bs,c=$n,l=di,f=s.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Vi(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Eh;on.DEFAULT_ANISOTROPY=1;var Et=class s{constructor(t=0,n=0,i=0,r=1){s.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,o,l=t.elements,f=l[0],u=l[4],h=l[8],d=l[1],m=l[5],x=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(x+g)<.1&&Math.abs(f+m+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(f+1)/2,S=(m+1)/2,E=(p+1)/2,A=(u+d)/4,D=(h+y)/4,T=(x+g)/4;return v>S&&v>E?v<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(v),r=A/i,o=D/i):S>E?S<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(S),i=A/r,o=T/r):E<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(E),i=D/o,r=T/o),this.set(i,r,o,n),this}let M=Math.sqrt((g-x)*(g-x)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(h-y)/M,this.z=(d-u)/M,this.w=Math.acos((f+m+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this.z=ht(this.z,t.z,n.z),this.w=ht(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this.z=ht(this.z,t,n),this.w=ht(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends Xi{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Et(0,0,t,n),this.scissorTest=!1,this.viewport=new Et(0,0,t,n);let r={width:t,height:n,depth:i.depth},o=new on(r);this.textures=[];let a=i.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new Ar(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Wa{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},uo=class extends on{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends on{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(oi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=oi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(o,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),aa.subVectors(this.max,$r),or.subVectors(t.a,$r),ar.subVectors(t.b,$r),cr.subVectors(t.c,$r),cs.subVectors(ar,or),ls.subVectors(cr,ar),Ls.subVectors(or,cr);let n=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Ls.z,Ls.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Ls.z,0,-Ls.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Ls.y,Ls.x,0];return!kl(n,or,ar,cr,aa)||(n=[1,0,0,0,1,0,0,0,1],!kl(n,or,ar,cr,aa))?!1:(ca.crossVectors(cs,ls),n=[ca.x,ca.y,ca.z],kl(n,or,ar,cr,aa))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new W,new W,new W,new W,new W,new W,new W,new W],oi=new W,oa=new Yn,or=new W,ar=new W,cr=new W,cs=new W,ls=new W,Ls=new W,$r=new W,aa=new W,ca=new W,Us=new W;function kl(s,t,n,i,r){for(let o=0,a=s.length-3;o<=a;o+=3){Us.fromArray(s,o);let c=r.x*Math.abs(Us.x)+r.y*Math.abs(Us.y)+r.z*Math.abs(Us.z),l=t.dot(Us),f=n.dot(Us),u=i.dot(Us);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>c)return!1}return!0}var m0=new Yn,Jr=new W,Vl=new W,Si=class{constructor(t=new W,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):m0.setFromPoints(t).getCenter(i);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let n=Jr.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Jr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Vl)),this.expandByPoint(Jr.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bi=new W,Hl=new W,la=new W,hs=new W,Wl=new W,ha=new W,Xl=new W,Cr=class{constructor(t=new W,n=new W(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Bi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,n),Bi.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Hl.copy(t).add(n).multiplyScalar(.5),la.copy(n).sub(t).normalize(),hs.copy(this.origin).sub(Hl);let o=t.distanceTo(n)*.5,a=-this.direction.dot(la),c=hs.dot(this.direction),l=-hs.dot(la),f=hs.lengthSq(),u=Math.abs(1-a*a),h,d,m,x;if(u>0)if(h=a*l-c,d=a*c-l,x=o*u,h>=0)if(d>=-x)if(d<=x){let y=1/u;h*=y,d*=y,m=h*(h+a*d+2*c)+d*(a*h+d+2*l)+f}else d=o,h=Math.max(0,-(a*d+c)),m=-h*h+d*(d+2*l)+f;else d=-o,h=Math.max(0,-(a*d+c)),m=-h*h+d*(d+2*l)+f;else d<=-x?(h=Math.max(0,-(-a*o+c)),d=h>0?-o:Math.min(Math.max(-o,-l),o),m=-h*h+d*(d+2*l)+f):d<=x?(h=0,d=Math.min(Math.max(-o,-l),o),m=d*(d+2*l)+f):(h=Math.max(0,-(a*o+c)),d=h>0?o:Math.min(Math.max(-o,-l),o),m=-h*h+d*(d+2*l)+f);else d=a>0?-o:o,h=Math.max(0,-(a*d+c)),m=-h*h+d*(d+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Hl).addScaledVector(la,d),m}intersectSphere(t,n){Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),r=Bi.dot(Bi)-i*i,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),c=i-a,l=i+a;return l<0?null:c<0?this.at(l,n):this.at(c,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,o,a,c,l,f=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return f>=0?(i=(t.min.x-d.x)*f,r=(t.max.x-d.x)*f):(i=(t.max.x-d.x)*f,r=(t.min.x-d.x)*f),u>=0?(o=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(o=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),h>=0?(c=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(c=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||c>r)||((c>i||i!==i)&&(i=c),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,n,i,r,o){Wl.subVectors(n,t),ha.subVectors(i,t),Xl.crossVectors(Wl,ha);let a=this.direction.dot(Xl),c;if(a>0){if(r)return null;c=1}else if(a<0)c=-1,a=-a;else return null;hs.subVectors(this.origin,t);let l=c*this.direction.dot(ha.crossVectors(hs,ha));if(l<0)return null;let f=c*this.direction.dot(Wl.cross(hs));if(f<0||l+f>a)return null;let u=-c*hs.dot(Xl);return u<0?null:this.at(u/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class s{constructor(t,n,i,r,o,a,c,l,f,u,h,d,m,x,y,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,c,l,f,u,h,d,m,x,y,g)}set(t,n,i,r,o,a,c,l,f,u,h,d,m,x,y,g){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=r,p[1]=o,p[5]=a,p[9]=c,p[13]=l,p[2]=f,p[6]=u,p[10]=h,p[14]=d,p[3]=m,p[7]=x,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/lr.setFromMatrixColumn(t,0).length(),o=1/lr.setFromMatrixColumn(t,1).length(),a=1/lr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,o=t.z,a=Math.cos(i),c=Math.sin(i),l=Math.cos(r),f=Math.sin(r),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){let d=a*u,m=a*h,x=c*u,y=c*h;n[0]=l*u,n[4]=-l*h,n[8]=f,n[1]=m+x*f,n[5]=d-y*f,n[9]=-c*l,n[2]=y-d*f,n[6]=x+m*f,n[10]=a*l}else if(t.order==="YXZ"){let d=l*u,m=l*h,x=f*u,y=f*h;n[0]=d+y*c,n[4]=x*c-m,n[8]=a*f,n[1]=a*h,n[5]=a*u,n[9]=-c,n[2]=m*c-x,n[6]=y+d*c,n[10]=a*l}else if(t.order==="ZXY"){let d=l*u,m=l*h,x=f*u,y=f*h;n[0]=d-y*c,n[4]=-a*h,n[8]=x+m*c,n[1]=m+x*c,n[5]=a*u,n[9]=y-d*c,n[2]=-a*f,n[6]=c,n[10]=a*l}else if(t.order==="ZYX"){let d=a*u,m=a*h,x=c*u,y=c*h;n[0]=l*u,n[4]=x*f-m,n[8]=d*f+y,n[1]=l*h,n[5]=y*f+d,n[9]=m*f-x,n[2]=-f,n[6]=c*l,n[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*f,x=c*l,y=c*f;n[0]=l*u,n[4]=y-d*h,n[8]=x*h+m,n[1]=h,n[5]=a*u,n[9]=-c*u,n[2]=-f*u,n[6]=m*h+x,n[10]=d-y*h}else if(t.order==="XZY"){let d=a*l,m=a*f,x=c*l,y=c*f;n[0]=l*u,n[4]=-h,n[8]=f*u,n[1]=d*h+y,n[5]=a*u,n[9]=m*h-x,n[2]=x*h-m,n[6]=c*u,n[10]=y*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g0,t,x0)}lookAt(t,n,i){let r=this.elements;return Ln.subVectors(t,n),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),us.crossVectors(i,Ln),us.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),us.crossVectors(i,Ln)),us.normalize(),ua.crossVectors(Ln,us),r[0]=us.x,r[4]=ua.x,r[8]=Ln.x,r[1]=us.y,r[5]=ua.y,r[9]=Ln.y,r[2]=us.z,r[6]=ua.z,r[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,o=this.elements,a=i[0],c=i[4],l=i[8],f=i[12],u=i[1],h=i[5],d=i[9],m=i[13],x=i[2],y=i[6],g=i[10],p=i[14],M=i[3],v=i[7],S=i[11],E=i[15],A=r[0],D=r[4],T=r[8],b=r[12],_=r[1],R=r[5],O=r[9],H=r[13],k=r[2],ee=r[6],oe=r[10],ye=r[14],ie=r[3],Ae=r[7],$=r[11],J=r[15];return o[0]=a*A+c*_+l*k+f*ie,o[4]=a*D+c*R+l*ee+f*Ae,o[8]=a*T+c*O+l*oe+f*$,o[12]=a*b+c*H+l*ye+f*J,o[1]=u*A+h*_+d*k+m*ie,o[5]=u*D+h*R+d*ee+m*Ae,o[9]=u*T+h*O+d*oe+m*$,o[13]=u*b+h*H+d*ye+m*J,o[2]=x*A+y*_+g*k+p*ie,o[6]=x*D+y*R+g*ee+p*Ae,o[10]=x*T+y*O+g*oe+p*$,o[14]=x*b+y*H+g*ye+p*J,o[3]=M*A+v*_+S*k+E*ie,o[7]=M*D+v*R+S*ee+E*Ae,o[11]=M*T+v*O+S*oe+E*$,o[15]=M*b+v*H+S*ye+E*J,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],o=t[12],a=t[1],c=t[5],l=t[9],f=t[13],u=t[2],h=t[6],d=t[10],m=t[14],x=t[3],y=t[7],g=t[11],p=t[15];return x*(+o*l*h-r*f*h-o*c*d+i*f*d+r*c*m-i*l*m)+y*(+n*l*m-n*f*d+o*a*d-r*a*m+r*f*u-o*l*u)+g*(+n*f*h-n*c*m-o*a*h+i*a*m+o*c*u-i*f*u)+p*(-r*c*u-n*l*h+n*c*d+r*a*h-i*a*d+i*l*u)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],f=t[7],u=t[8],h=t[9],d=t[10],m=t[11],x=t[12],y=t[13],g=t[14],p=t[15],M=h*g*f-y*d*f+y*l*m-c*g*m-h*l*p+c*d*p,v=x*d*f-u*g*f-x*l*m+a*g*m+u*l*p-a*d*p,S=u*y*f-x*h*f+x*c*m-a*y*m-u*c*p+a*h*p,E=x*h*l-u*y*l-x*c*d+a*y*d+u*c*g-a*h*g,A=n*M+i*v+r*S+o*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/A;return t[0]=M*D,t[1]=(y*d*o-h*g*o-y*r*m+i*g*m+h*r*p-i*d*p)*D,t[2]=(c*g*o-y*l*o+y*r*f-i*g*f-c*r*p+i*l*p)*D,t[3]=(h*l*o-c*d*o-h*r*f+i*d*f+c*r*m-i*l*m)*D,t[4]=v*D,t[5]=(u*g*o-x*d*o+x*r*m-n*g*m-u*r*p+n*d*p)*D,t[6]=(x*l*o-a*g*o-x*r*f+n*g*f+a*r*p-n*l*p)*D,t[7]=(a*d*o-u*l*o+u*r*f-n*d*f-a*r*m+n*l*m)*D,t[8]=S*D,t[9]=(x*h*o-u*y*o-x*i*m+n*y*m+u*i*p-n*h*p)*D,t[10]=(a*y*o-x*c*o+x*i*f-n*y*f-a*i*p+n*c*p)*D,t[11]=(u*c*o-a*h*o-u*i*f+n*h*f+a*i*m-n*c*m)*D,t[12]=E*D,t[13]=(u*y*r-x*h*r+x*i*d-n*y*d-u*i*g+n*h*g)*D,t[14]=(x*c*r-a*y*r-x*i*l+n*y*l+a*i*g-n*c*g)*D,t[15]=(a*h*r-u*c*r+u*i*l-n*h*l-a*i*d+n*c*d)*D,this}scale(t){let n=this.elements,i=t.x,r=t.y,o=t.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),o=1-i,a=t.x,c=t.y,l=t.z,f=o*a,u=o*c;return this.set(f*a+i,f*c-r*l,f*l+r*c,0,f*c+r*l,u*c+i,u*l-r*a,0,f*l-r*c,u*l+r*a,o*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,o,a){return this.set(1,i,o,0,t,1,a,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,o=n._x,a=n._y,c=n._z,l=n._w,f=o+o,u=a+a,h=c+c,d=o*f,m=o*u,x=o*h,y=a*u,g=a*h,p=c*h,M=l*f,v=l*u,S=l*h,E=i.x,A=i.y,D=i.z;return r[0]=(1-(y+p))*E,r[1]=(m+S)*E,r[2]=(x-v)*E,r[3]=0,r[4]=(m-S)*A,r[5]=(1-(d+p))*A,r[6]=(g+M)*A,r[7]=0,r[8]=(x+v)*D,r[9]=(g-M)*D,r[10]=(1-(d+y))*D,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,o=lr.set(r[0],r[1],r[2]).length(),a=lr.set(r[4],r[5],r[6]).length(),c=lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),t.x=r[12],t.y=r[13],t.z=r[14],ai.copy(this);let f=1/o,u=1/a,h=1/c;return ai.elements[0]*=f,ai.elements[1]*=f,ai.elements[2]*=f,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,n.setFromRotationMatrix(ai),i.x=o,i.y=a,i.z=c,this}makePerspective(t,n,i,r,o,a,c=li,l=!1){let f=this.elements,u=2*o/(n-t),h=2*o/(i-r),d=(n+t)/(n-t),m=(i+r)/(i-r),x,y;if(l)x=o/(a-o),y=a*o/(a-o);else if(c===li)x=-(a+o)/(a-o),y=-2*a*o/(a-o);else if(c===ho)x=-a/(a-o),y=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=u,f[4]=0,f[8]=d,f[12]=0,f[1]=0,f[5]=h,f[9]=m,f[13]=0,f[2]=0,f[6]=0,f[10]=x,f[14]=y,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,n,i,r,o,a,c=li,l=!1){let f=this.elements,u=2/(n-t),h=2/(i-r),d=-(n+t)/(n-t),m=-(i+r)/(i-r),x,y;if(l)x=1/(a-o),y=a/(a-o);else if(c===li)x=-2/(a-o),y=-(a+o)/(a-o);else if(c===ho)x=-1/(a-o),y=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=u,f[4]=0,f[8]=0,f[12]=d,f[1]=0,f[5]=h,f[9]=0,f[13]=m,f[2]=0,f[6]=0,f[10]=x,f[14]=y,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},lr=new W,ai=new nt,g0=new W(0,0,0),x0=new W(1,1,1),us=new W,ua=new W,Ln=new W,Pu=new nt,Du=new Vt,_n=class s{constructor(t=0,n=0,i=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,o=r[0],a=r[4],c=r[8],l=r[1],f=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,f),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Lu=new W,hr=new Vt,Oi=new nt,fa=new W,Kr=new W,v0=new W,_0=new Vt,Uu=new W(1,0,0),Nu=new W(0,1,0),Fu=new W(0,0,1),Bu={type:"added"},M0={type:"removed"},ur={type:"childadded",child:null},ql={type:"childremoved",child:null},At=class s extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,n=new _n,i=new Vt,r=new W(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new lt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return hr.setFromAxisAngle(t,n),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,n){return hr.setFromAxisAngle(t,n),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,n){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?fa.copy(t):fa.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Kr,fa,this.up):Oi.lookAt(fa,Kr,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(Oi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(M0),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,v0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let h=l[f];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,f=this.material.length;l<f;l++)c.push(o(t.materials,this.material[l]));r.material=c}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];r.animations.push(o(t.animations,l))}}if(n){let c=a(t.geometries),l=a(t.materials),f=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),m=a(t.animations),x=a(t.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(c){let l=[];for(let f in c){let u=c[f];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};At.DEFAULT_UP=new W(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new W,zi=new W,Yl=new W,Gi=new W,fr=new W,dr=new W,Ou=new W,Zl=new W,$l=new W,Jl=new W,Kl=new Et,jl=new Et,Ql=new Et,ki=class s{constructor(t=new W,n=new W,i=new W){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),ci.subVectors(t,n),r.cross(ci);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,n,i,r,o){ci.subVectors(r,n),zi.subVectors(i,n),Yl.subVectors(t,n);let a=ci.dot(ci),c=ci.dot(zi),l=ci.dot(Yl),f=zi.dot(zi),u=zi.dot(Yl),h=a*f-c*c;if(h===0)return o.set(0,0,0),null;let d=1/h,m=(f*l-c*u)*d,x=(a*u-c*l)*d;return o.set(1-m-x,x,m)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,n,i,r,o,a,c,l){return this.getBarycoord(t,n,i,r,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(c,Gi.z),l)}static getInterpolatedAttribute(t,n,i,r,o,a){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(t,n),jl.fromBufferAttribute(t,i),Ql.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Kl,o.x),a.addScaledVector(jl,o.y),a.addScaledVector(Ql,o.z),a}static isFrontFacing(t,n,i,r){return ci.subVectors(i,n),zi.subVectors(t,n),ci.cross(zi).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ci.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return s.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,o){return s.getInterpolation(t,this.a,this.b,this.c,n,i,r,o)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,o=this.c,a,c;fr.subVectors(r,i),dr.subVectors(o,i),Zl.subVectors(t,i);let l=fr.dot(Zl),f=dr.dot(Zl);if(l<=0&&f<=0)return n.copy(i);$l.subVectors(t,r);let u=fr.dot($l),h=dr.dot($l);if(u>=0&&h<=u)return n.copy(r);let d=l*h-u*f;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(fr,a);Jl.subVectors(t,o);let m=fr.dot(Jl),x=dr.dot(Jl);if(x>=0&&m<=x)return n.copy(o);let y=m*f-l*x;if(y<=0&&f>=0&&x<=0)return c=f/(f-x),n.copy(i).addScaledVector(dr,c);let g=u*x-m*h;if(g<=0&&h-u>=0&&m-x>=0)return Ou.subVectors(o,r),c=(h-u)/(h-u+(m-x)),n.copy(r).addScaledVector(Ou,c);let p=1/(g+y+d);return a=y*p,c=d*p,n.copy(i).addScaledVector(fr,a).addScaledVector(dr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},da={h:0,s:0,l:0};function eh(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}var ze=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=pt.workingColorSpace){return this.r=t,this.g=n,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=pt.workingColorSpace){if(t=u0(t,1),n=ht(n,0,1),i=ht(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=eh(a,o,t+1/3),this.g=eh(a,o,t),this.b=eh(a,o,t-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(t,n=rn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=rn){let i=Zf[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return pt.workingToColorSpace(un.copy(this),t),Math.round(ht(un.r*255,0,255))*65536+Math.round(ht(un.g*255,0,255))*256+Math.round(ht(un.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=pt.workingColorSpace){pt.workingToColorSpace(un.copy(this),n);let i=un.r,r=un.g,o=un.b,a=Math.max(i,r,o),c=Math.min(i,r,o),l,f,u=(c+a)/2;if(c===a)l=0,f=0;else{let h=a-c;switch(f=u<=.5?h/(a+c):h/(2-a-c),a){case i:l=(r-o)/h+(r<o?6:0);break;case r:l=(o-i)/h+2;break;case o:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=f,t.l=u,t}getRGB(t,n=pt.workingColorSpace){return pt.workingToColorSpace(un.copy(this),n),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=rn){pt.workingToColorSpace(un.copy(this),t);let n=un.r,i=un.g,r=un.b;return t!==rn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+n,fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(fs),t.getHSL(da);let i=Fl(fs.h,da.h,n),r=Fl(fs.s,da.s,n),o=Fl(fs.l,da.l,n);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ze;ze.NAMES=Zf;var S0=0,ui=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Os,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=Oa,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ba&&(i.blendSrc=this.blendSrc),this.blendDst!==Oa&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}if(n){let o=r(t.textures),a=r(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zn=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qt=new W,pa=new be,b0=0,wt=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=ka,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)pa.fromBufferAttribute(this,n),pa.applyMatrix3(t),this.setXY(n,pa.x,pa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(t),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(t),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(t),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(t),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=bt(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=_i(n,this.array)),n}setX(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=_i(n,this.array)),n}setY(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=_i(n,this.array)),n}setZ(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=_i(n,this.array)),n}setW(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array),o=bt(o,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ka&&(t.usage=this.usage),t}};var po=class extends wt{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var mo=class extends wt{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var ke=class extends wt{constructor(t,n,i){super(new Float32Array(t),n,i)}},w0=0,Xn=new nt,th=new At,pr=new W,Un=new Yn,jr=new Yn,jt=new W,rt=class s extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oh(t)?mo:po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new lt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,n,i){return Xn.makeTranslation(t,n,i),this.applyMatrix4(Xn),this}scale(t,n,i){return Xn.makeScale(t,n,i),this.applyMatrix4(Xn),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let o=t[r];n.setXYZ(r,o.x,o.y,o.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let o=n[i];Un.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){let c=n[o];jr.setFromBufferAttribute(c),this.morphTargetsRelative?(jt.addVectors(Un.min,jr.min),Un.expandByPoint(jt),jt.addVectors(Un.max,jr.max),Un.expandByPoint(jt)):(Un.expandByPoint(jr.min),Un.expandByPoint(jr.max))}Un.getCenter(i);let r=0;for(let o=0,a=t.count;o<a;o++)jt.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(jt));if(n)for(let o=0,a=n.length;o<a;o++){let c=n[o],l=this.morphTargetsRelative;for(let f=0,u=c.count;f<u;f++)jt.fromBufferAttribute(c,f),l&&(pr.fromBufferAttribute(t,f),jt.add(pr)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),c=[],l=[];for(let T=0;T<i.count;T++)c[T]=new W,l[T]=new W;let f=new W,u=new W,h=new W,d=new be,m=new be,x=new be,y=new W,g=new W;function p(T,b,_){f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,_),d.fromBufferAttribute(o,T),m.fromBufferAttribute(o,b),x.fromBufferAttribute(o,_),u.sub(f),h.sub(f),m.sub(d),x.sub(d);let R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(R),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(R),c[T].add(y),c[b].add(y),c[_].add(y),l[T].add(g),l[b].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,b=M.length;T<b;++T){let _=M[T],R=_.start,O=_.count;for(let H=R,k=R+O;H<k;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new W,S=new W,E=new W,A=new W;function D(T){E.fromBufferAttribute(r,T),A.copy(E);let b=c[T];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),S.crossVectors(A,b);let R=S.dot(l[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,R)}for(let T=0,b=M.length;T<b;++T){let _=M[T],R=_.start,O=_.count;for(let H=R,k=R+O;H<k;H+=3)D(t.getX(H+0)),D(t.getX(H+1)),D(t.getX(H+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new W,o=new W,a=new W,c=new W,l=new W,f=new W,u=new W,h=new W;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),u.subVectors(a,o),h.subVectors(r,o),u.cross(h),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),f.fromBufferAttribute(i,g),c.add(u),l.add(u),f.add(u),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,f.x,f.y,f.z)}else for(let d=0,m=n.count;d<m;d+=3)r.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),u.subVectors(a,o),h.subVectors(r,o),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)jt.fromBufferAttribute(t,n),jt.normalize(),t.setXYZ(n,jt.x,jt.y,jt.z)}toNonIndexed(){function t(c,l){let f=c.array,u=c.itemSize,h=c.normalized,d=new f.constructor(l.length*u),m=0,x=0;for(let y=0,g=l.length;y<g;y++){c.isInterleavedBufferAttribute?m=l[y]*c.data.stride+c.offset:m=l[y]*u;for(let p=0;p<u;p++)d[x++]=f[m++]}return new wt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new s,i=this.index.array,r=this.attributes;for(let c in r){let l=r[c],f=t(l,i);n.setAttribute(c,f)}let o=this.morphAttributes;for(let c in o){let l=[],f=o[c];for(let u=0,h=f.length;u<h;u++){let d=f[u],m=t(d,i);l.push(m)}n.morphAttributes[c]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let f=a[c];n.addGroup(f.start,f.count,f.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let f=i[l];t.data.attributes[l]=f.toJSON(t.data)}let r={},o=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let h=0,d=f.length;h<d;h++){let m=f[h];u.push(m.toJSON(t.data))}u.length>0&&(r[l]=u,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let f in r){let u=r[f];this.setAttribute(f,u.clone(n))}let o=t.morphAttributes;for(let f in o){let u=[],h=o[f];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(n));this.morphAttributes[f]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,u=a.length;f<u;f++){let h=a[f];this.addGroup(h.start,h.count,h.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zu=new nt,Ns=new Cr,ma=new Si,Gu=new W,ga=new W,xa=new W,ya=new W,nh=new W,va=new W,ku=new W,_a=new W,Ne=class extends At{constructor(t=new rt,n=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){va.set(0,0,0);for(let l=0,f=o.length;l<f;l++){let u=c[l],h=o[l];u!==0&&(nh.fromBufferAttribute(h,t),a?va.addScaledVector(nh,u):va.addScaledVector(nh.sub(n),u))}n.add(va)}return n}raycast(t,n){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(o),Ns.copy(t.ray).recast(t.near),!(ma.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(ma,Gu)===null||Ns.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(zu.copy(o).invert(),Ns.copy(t.ray).applyMatrix4(zu),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ns)))}_computeIntersections(t,n,i){let r,o=this.geometry,a=this.material,c=o.index,l=o.attributes.position,f=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,d=o.groups,m=o.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let g=d[x],p=a[g.materialIndex],M=Math.max(g.start,m.start),v=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let S=M,E=v;S<E;S+=3){let A=c.getX(S),D=c.getX(S+1),T=c.getX(S+2);r=Ma(this,p,t,i,f,u,h,A,D,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let x=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let g=x,p=y;g<p;g+=3){let M=c.getX(g),v=c.getX(g+1),S=c.getX(g+2);r=Ma(this,a,t,i,f,u,h,M,v,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let g=d[x],p=a[g.materialIndex],M=Math.max(g.start,m.start),v=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=M,E=v;S<E;S+=3){let A=S,D=S+1,T=S+2;r=Ma(this,p,t,i,f,u,h,A,D,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let x=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=x,p=y;g<p;g+=3){let M=g,v=g+1,S=g+2;r=Ma(this,a,t,i,f,u,h,M,v,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function T0(s,t,n,i,r,o,a,c){let l;if(t.side===$t?l=i.intersectTriangle(a,o,r,!0,c):l=i.intersectTriangle(r,o,a,t.side===Wi,c),l===null)return null;_a.copy(c),_a.applyMatrix4(s.matrixWorld);let f=n.ray.origin.distanceTo(_a);return f<n.near||f>n.far?null:{distance:f,point:_a.clone(),object:s}}function Ma(s,t,n,i,r,o,a,c,l,f){s.getVertexPosition(c,ga),s.getVertexPosition(l,xa),s.getVertexPosition(f,ya);let u=T0(s,t,n,i,ga,xa,ya,ku);if(u){let h=new W;ki.getBarycoord(ku,ga,xa,ya,h),r&&(u.uv=ki.getInterpolatedAttribute(r,c,l,f,h,new be)),o&&(u.uv1=ki.getInterpolatedAttribute(o,c,l,f,h,new be)),a&&(u.normal=ki.getInterpolatedAttribute(a,c,l,f,h,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:l,c:f,normal:new W,materialIndex:0};ki.getNormal(ga,xa,ya,d.normal),u.face=d,u.barycoord=h}return u}var we=class s extends rt{constructor(t=1,n=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};let c=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let l=[],f=[],u=[],h=[],d=0,m=0;x("z","y","x",-1,-1,i,n,t,a,o,0),x("z","y","x",1,-1,i,n,-t,a,o,1),x("x","z","y",1,1,t,i,n,r,a,2),x("x","z","y",1,-1,t,i,-n,r,a,3),x("x","y","z",1,-1,t,n,i,r,o,4),x("x","y","z",-1,-1,t,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2));function x(y,g,p,M,v,S,E,A,D,T,b){let _=S/D,R=E/T,O=S/2,H=E/2,k=A/2,ee=D+1,oe=T+1,ye=0,ie=0,Ae=new W;for(let $=0;$<oe;$++){let J=$*R-H;for(let K=0;K<ee;K++){let ge=K*_-O;Ae[y]=ge*M,Ae[g]=J*v,Ae[p]=k,f.push(Ae.x,Ae.y,Ae.z),Ae[y]=0,Ae[g]=0,Ae[p]=A>0?1:-1,u.push(Ae.x,Ae.y,Ae.z),h.push(K/D),h.push(1-$/T),ye+=1}}for(let $=0;$<T;$++)for(let J=0;J<D;J++){let K=d+J+ee*$,ge=d+J+ee*($+1),L=d+(J+1)+ee*($+1),X=d+(J+1)+ee*$;l.push(K,ge,X),l.push(ge,L,X),ie+=6}c.addGroup(m,ie,b),m+=ie,d+=ye}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(s){let t={};for(let n in s){t[n]={};for(let i in s[n]){let r=s[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function mn(s){let t={};for(let n=0;n<s.length;n++){let i=qs(s[n]);for(let r in i)t[r]=i[r]}return t}function E0(s){let t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function zh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pt.workingColorSpace}var $f={clone:qs,merge:mn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=E0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},go=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ds=new W,Vu=new be,Hu=new be,fn=class extends go{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,n){return this.getViewBounds(t,Vu,Hu),n.subVectors(Hu,Vu)}setViewOffset(t,n,i,r,o,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Nl*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;o+=a.offsetX*r/l,n-=a.offsetY*i/f,r*=a.width/l,i*=a.height/f}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},mr=-90,gr=1,qa=class extends At{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(mr,gr,t,n);r.layers=this.layers,this.add(r);let o=new fn(mr,gr,t,n);o.layers=this.layers,this.add(o);let a=new fn(mr,gr,t,n);a.layers=this.layers,this.add(a);let c=new fn(mr,gr,t,n);c.layers=this.layers,this.add(c);let l=new fn(mr,gr,t,n);l.layers=this.layers,this.add(l);let f=new fn(mr,gr,t,n);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,o,a,c,l]=n;for(let f of n)this.remove(f);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of n)this.add(f),f.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,c,l,f,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,o),t.setRenderTarget(i,1,r),t.render(n,a),t.setRenderTarget(i,2,r),t.render(n,c),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,f),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,r),t.render(n,u),t.setRenderTarget(h,d,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},xo=class extends on{constructor(t=[],n=Ws,i,r,o,a,c,l,f,u){super(t,n,i,r,o,a,c,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends qn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new xo(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new we(5,5,5),o=new Ot({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:Ji});o.uniforms.tEquirect.value=n;let a=new Ne(r,o),c=n.minFilter;return n.minFilter===bs&&(n.minFilter=hi),new qa(1,10,this).update(t,a),n.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,r);t.setRenderTarget(o)}},at=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},R0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,o=null,a=null,c=this._targetRay,l=this._grip,f=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let y of t.hand.values()){let g=n.getJointPose(y,i),p=this._getHandJoint(f,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,x=.005;f.inputState.pinching&&d>m+x?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&d<=m-x&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=n.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var qi=class s{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(t),this.near=n,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qt=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},yo=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=ka,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,o=this.stride;r<o;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new W,Ir=class s{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix4(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyNormalMatrix(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.transformDirection(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=bt(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=_i(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=_i(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=_i(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=_i(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array),o=bt(o,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return new wt(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},an=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xr,Qr=new W,yr=new W,vr=new W,_r=new be,eo=new be,Jf=new nt,Sa=new W,to=new W,ba=new W,Wu=new be,ih=new be,Xu=new be,en=class extends At{constructor(t=new an){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new rt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yo(n,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Ir(i,3,0,!1)),xr.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=xr,this.material=t,this.center=new be(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-vr.z);let i=this.material.rotation,r,o;i!==0&&(o=Math.cos(i),r=Math.sin(i));let a=this.center;wa(Sa.set(-.5,-.5,0),vr,a,yr,r,o),wa(to.set(.5,-.5,0),vr,a,yr,r,o),wa(ba.set(.5,.5,0),vr,a,yr,r,o),Wu.set(0,0),ih.set(1,0),Xu.set(1,1);let c=t.ray.intersectTriangle(Sa,to,ba,!1,Qr);if(c===null&&(wa(to.set(-.5,.5,0),vr,a,yr,r,o),ih.set(0,1),c=t.ray.intersectTriangle(Sa,ba,to,!1,Qr),c===null))return;let l=t.ray.origin.distanceTo(Qr);l<t.near||l>t.far||n.push({distance:l,point:Qr.clone(),uv:ki.getInterpolation(Qr,Sa,to,ba,Wu,ih,Xu,new be),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function wa(s,t,n,i,r,o){_r.subVectors(s,n).addScalar(.5).multiply(i),r!==void 0?(eo.x=o*_r.x-r*_r.y,eo.y=r*_r.x+o*_r.y):eo.copy(_r),s.copy(t),s.x+=eo.x,s.y+=eo.y,s.applyMatrix4(Jf)}var Za=class extends on{constructor(t=null,n=1,i=1,r,o,a,c,l,f=dn,u=dn,h,d){super(null,a,c,l,f,u,r,o,h,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=class extends wt{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new nt,qu=new nt,Ta=[],Yu=new Yn,I0=new nt,no=new Ne,io=new Si,pn=class extends Ne{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,I0)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Mr),Yu.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Mr),io.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(io)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=r[a+c]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Mr),qu.multiplyMatrices(i,Mr),no.matrixWorld=qu,no.raycast(t,Ta);for(let a=0,c=Ta.length;a<c;a++){let l=Ta[a];l.instanceId=o,l.object=this,n.push(l)}Ta.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(r*this.count),r,this.count,Pc,pi));let o=this.morphTexture.source.data.data,a=0;for(let f=0;f<i.length;f++)a+=i[f];let c=this.geometry.morphTargetsRelative?1:1-a,l=r*t;o[l]=c,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new W,P0=new W,D0=new lt,vi=class{constructor(t=new W(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=sh.subVectors(i,n).cross(P0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(sh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||D0.getNormalMatrix(t),r=this.coplanarPoint(sh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Si,L0=new be(.5,.5),Ea=new W,ys=class{constructor(t=new vi,n=new vi,i=new vi,r=new vi,o=new vi,a=new vi){this.planes=[t,n,i,r,o,a]}set(t,n,i,r,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(r),c[4].copy(o),c[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=li,i=!1){let r=this.planes,o=t.elements,a=o[0],c=o[1],l=o[2],f=o[3],u=o[4],h=o[5],d=o[6],m=o[7],x=o[8],y=o[9],g=o[10],p=o[11],M=o[12],v=o[13],S=o[14],E=o[15];if(r[0].setComponents(f-a,m-u,p-x,E-M).normalize(),r[1].setComponents(f+a,m+u,p+x,E+M).normalize(),r[2].setComponents(f+c,m+h,p+y,E+v).normalize(),r[3].setComponents(f-c,m-h,p-y,E-v).normalize(),i)r[4].setComponents(l,d,g,S).normalize(),r[5].setComponents(f-l,m-d,p-g,E-S).normalize();else if(r[4].setComponents(f-l,m-d,p-g,E-S).normalize(),n===li)r[5].setComponents(f+l,m+d,p+g,E+S).normalize();else if(n===ho)r[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let n=L0.distanceTo(t.center);return Fs.radius=.7071067811865476+n,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Ea.x=r.normal.x>0?t.max.x:t.min.x,Ea.y=r.normal.y>0?t.max.y:t.min.y,Ea.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new W,Ja=new W,Zu=new nt,so=new Cr,Aa=new Si,rh=new W,$u=new W,Ka=class extends At{constructor(t=new rt,n=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let r=1,o=n.count;r<o;r++)$a.fromBufferAttribute(n,r-1),Ja.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=$a.distanceTo(Ja);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(r),Aa.radius+=o,t.ray.intersectsSphere(Aa)===!1)return;Zu.copy(r).invert(),so.copy(t.ray).applyMatrix4(Zu);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,f=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let y=m,g=x-1;y<g;y+=f){let p=u.getX(y),M=u.getX(y+1),v=Ca(this,t,so,l,p,M,y);v&&n.push(v)}if(this.isLineLoop){let y=u.getX(x-1),g=u.getX(m),p=Ca(this,t,so,l,y,g,x-1);p&&n.push(p)}}else{let m=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let y=m,g=x-1;y<g;y+=f){let p=Ca(this,t,so,l,y,y+1,y);p&&n.push(p)}if(this.isLineLoop){let y=Ca(this,t,so,l,x-1,m,x-1);y&&n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function Ca(s,t,n,i,r,o,a){let c=s.geometry.attributes.position;if($a.fromBufferAttribute(c,r),Ja.fromBufferAttribute(c,o),n.distanceSqToSegment($a,Ja,rh,$u)>i)return;rh.applyMatrix4(s.matrixWorld);let f=t.ray.origin.distanceTo(rh);if(!(f<t.near||f>t.far))return{distance:f,point:$u.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Ju=new W,Ku=new W,vo=class extends Ka{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let r=0,o=n.count;r<o;r+=2)Ju.fromBufferAttribute(n,r),Ku.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ju.distanceTo(Ku);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yi=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ju=new nt,ph=new Cr,Ra=new Si,Ia=new W,vs=class extends At{constructor(t=new rt,n=new Yi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(r),Ra.radius+=o,t.ray.intersectsSphere(Ra)===!1)return;ju.copy(r).invert(),ph.copy(t.ray).applyMatrix4(ju);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,f=i.index,h=i.attributes.position;if(f!==null){let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,y=m;x<y;x++){let g=f.getX(x);Ia.fromBufferAttribute(h,g),Qu(Ia,g,l,r,t,n,this)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,y=m;x<y;x++)Ia.fromBufferAttribute(h,x),Qu(Ia,x,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function Qu(s,t,n,i,r,o,a){let c=ph.distanceSqToPoint(s);if(c<n){let l=new W;ph.closestPointToPoint(s,l),l.applyMatrix4(i);let f=r.ray.origin.distanceTo(l);if(f<r.near||f>r.far)return;o.push({distance:f,distanceToRay:Math.sqrt(c),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _o=class extends on{constructor(t,n){super({width:t,height:n}),this.isFramebufferTexture=!0,this.magFilter=dn,this.minFilter=dn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Mo=class extends on{constructor(t,n,i,r,o,a,c,l,f){super(t,n,i,r,o,a,c,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},So=class extends on{constructor(t,n,i=ws,r,o,a,c=dn,l=dn,f,u=wr,h=1){if(u!==wr&&u!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:h};super(d,r,o,a,c,l,u,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},bo=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nn=class s extends rt{constructor(t=1,n=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:r,heightSegments:o},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let a=[],c=[],l=[],f=[],u=n/2,h=Math.PI/2*t,d=n,m=2*h+d,x=i*2+o,y=r+1,g=new W,p=new W;for(let M=0;M<=x;M++){let v=0,S=0,E=0,A=0;if(M<=i){let b=M/i,_=b*Math.PI/2;S=-u-t*Math.cos(_),E=t*Math.sin(_),A=-t*Math.cos(_),v=b*h}else if(M<=i+o){let b=(M-i)/o;S=-u+b*n,E=t,A=0,v=h+b*d}else{let b=(M-i-o)/i,_=b*Math.PI/2;S=u+t*Math.sin(_),E=t*Math.cos(_),A=t*Math.sin(_),v=h+d+b*h}let D=Math.max(0,Math.min(1,v/m)),T=0;M===0?T=.5/r:M===x&&(T=-.5/r);for(let b=0;b<=r;b++){let _=b/r,R=_*Math.PI*2,O=Math.sin(R),H=Math.cos(R);p.x=-E*H,p.y=S,p.z=E*O,c.push(p.x,p.y,p.z),g.set(-E*H,A,E*O),g.normalize(),l.push(g.x,g.y,g.z),f.push(_+T,D)}if(M>0){let b=(M-1)*y;for(let _=0;_<r;_++){let R=b+_,O=b+_+1,H=M*y+_,k=M*y+_+1;a.push(R,O,H),a.push(O,k,H)}}}this.setIndex(a),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bi=class s extends rt{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let o=[],a=[],c=[],l=[],f=new W,u=new be;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){let m=i+h/n*r;f.x=t*Math.cos(m),f.y=t*Math.sin(m),a.push(f.x,f.y,f.z),c.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=n;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class s extends rt{constructor(t=1,n=1,i=1,r=32,o=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:l};let f=this;r=Math.floor(r),o=Math.floor(o);let u=[],h=[],d=[],m=[],x=0,y=[],g=i/2,p=0;M(),a===!1&&(t>0&&v(!0),n>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(m,2));function M(){let S=new W,E=new W,A=0,D=(n-t)/i;for(let T=0;T<=o;T++){let b=[],_=T/o,R=_*(n-t)+t;for(let O=0;O<=r;O++){let H=O/r,k=H*l+c,ee=Math.sin(k),oe=Math.cos(k);E.x=R*ee,E.y=-_*i+g,E.z=R*oe,h.push(E.x,E.y,E.z),S.set(ee,D,oe).normalize(),d.push(S.x,S.y,S.z),m.push(H,1-_),b.push(x++)}y.push(b)}for(let T=0;T<r;T++)for(let b=0;b<o;b++){let _=y[b][T],R=y[b+1][T],O=y[b+1][T+1],H=y[b][T+1];(t>0||b!==0)&&(u.push(_,R,H),A+=3),(n>0||b!==o-1)&&(u.push(R,O,H),A+=3)}f.addGroup(p,A,0),p+=A}function v(S){let E=x,A=new be,D=new W,T=0,b=S===!0?t:n,_=S===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,g*_,0),d.push(0,_,0),m.push(.5,.5),x++;let R=x;for(let O=0;O<=r;O++){let k=O/r*l+c,ee=Math.cos(k),oe=Math.sin(k);D.x=b*oe,D.y=g*_,D.z=b*ee,h.push(D.x,D.y,D.z),d.push(0,_,0),A.x=ee*.5+.5,A.y=oe*.5*_+.5,m.push(A.x,A.y),x++}for(let O=0;O<r;O++){let H=E+O,k=R+O;S===!0?u.push(k,k+1,H):u.push(k+1,k,H),T+=3}f.addGroup(p,T,S===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ht=class s extends Ue{constructor(t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(0,t,n,i,r,o,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class s extends rt{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let o=[],a=[];c(r),f(i),u(),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(o.slice(),3)),this.setAttribute("uv",new ke(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let v=new W,S=new W,E=new W;for(let A=0;A<n.length;A+=3)m(n[A+0],v),m(n[A+1],S),m(n[A+2],E),l(v,S,E,M)}function l(M,v,S,E){let A=E+1,D=[];for(let T=0;T<=A;T++){D[T]=[];let b=M.clone().lerp(S,T/A),_=v.clone().lerp(S,T/A),R=A-T;for(let O=0;O<=R;O++)O===0&&T===A?D[T][O]=b:D[T][O]=b.clone().lerp(_,O/R)}for(let T=0;T<A;T++)for(let b=0;b<2*(A-T)-1;b++){let _=Math.floor(b/2);b%2===0?(d(D[T][_+1]),d(D[T+1][_]),d(D[T][_])):(d(D[T][_+1]),d(D[T+1][_+1]),d(D[T+1][_]))}}function f(M){let v=new W;for(let S=0;S<o.length;S+=3)v.x=o[S+0],v.y=o[S+1],v.z=o[S+2],v.normalize().multiplyScalar(M),o[S+0]=v.x,o[S+1]=v.y,o[S+2]=v.z}function u(){let M=new W;for(let v=0;v<o.length;v+=3){M.x=o[v+0],M.y=o[v+1],M.z=o[v+2];let S=g(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;a.push(S,1-E)}x(),h()}function h(){for(let M=0;M<a.length;M+=6){let v=a[M+0],S=a[M+2],E=a[M+4],A=Math.max(v,S,E),D=Math.min(v,S,E);A>.9&&D<.1&&(v<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function d(M){o.push(M.x,M.y,M.z)}function m(M,v){let S=M*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function x(){let M=new W,v=new W,S=new W,E=new W,A=new be,D=new be,T=new be;for(let b=0,_=0;b<o.length;b+=9,_+=6){M.set(o[b+0],o[b+1],o[b+2]),v.set(o[b+3],o[b+4],o[b+5]),S.set(o[b+6],o[b+7],o[b+8]),A.set(a[_+0],a[_+1]),D.set(a[_+2],a[_+3]),T.set(a[_+4],a[_+5]),E.copy(M).add(v).add(S).divideScalar(3);let R=g(E);y(A,_+0,M,R),y(D,_+2,v,R),y(T,_+4,S,R)}}function y(M,v,S,E){E<0&&M.x===1&&(a[v]=M.x-1),S.x===0&&S.z===0&&(a[v]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),o=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(r),n.push(o),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),r=0,o=i.length,a;n?a=n:a=t*i[o-1];let c=0,l=o-1,f;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),f=i[r]-a,f<0)c=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(o-1);let u=i[r],d=i[r+1]-u,m=(a-u)/d;return(r+m)/(o-1)}getTangent(t,n){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let a=this.getPoint(r),c=this.getPoint(o),l=n||(a.isVector2?new be:new W);return l.copy(c).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new W,r=[],o=[],a=[],c=new W,l=new nt;for(let m=0;m<=t;m++){let x=m/t;r[m]=this.getTangentAt(x,new W)}o[0]=new W,a[0]=new W;let f=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=f&&(f=u,i.set(1,0,0)),h<=f&&(f=h,i.set(0,1,0)),d<=f&&i.set(0,0,1),c.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],c),a[0].crossVectors(r[0],o[0]);for(let m=1;m<=t;m++){if(o[m]=o[m-1].clone(),a[m]=a[m-1].clone(),c.crossVectors(r[m-1],r[m]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ht(r[m-1].dot(r[m]),-1,1));o[m].applyMatrix4(l.makeRotationAxis(c,x))}a[m].crossVectors(r[m],o[m])}if(n===!0){let m=Math.acos(ht(o[0].dot(o[t]),-1,1));m/=t,r[0].dot(c.crossVectors(o[0],o[t]))>0&&(m=-m);for(let x=1;x<=t;x++)o[x].applyMatrix4(l.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],o[x])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dr=class extends Mn{constructor(t=0,n=0,i=1,r=1,o=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(t,n=new be){let i=n,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);let c=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(c),f=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,m=f-this.aY;l=d*u-m*h+this.aX,f=d*h+m*u+this.aY}return i.set(l,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qa=class extends Dr{constructor(t,n,i,r,o,a){super(t,n,i,i,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let s=0,t=0,n=0,i=0;function r(o,a,c,l){s=o,t=c,n=-3*o+3*a-2*c-l,i=2*o-2*a+c+l}return{initCatmullRom:function(o,a,c,l,f){r(a,c,f*(c-o),f*(l-a))},initNonuniformCatmullRom:function(o,a,c,l,f,u,h){let d=(a-o)/f-(c-o)/(f+u)+(c-a)/u,m=(c-a)/u-(l-a)/(u+h)+(l-c)/h;d*=u,m*=u,r(a,c,d,m)},calc:function(o){let a=o*o,c=a*o;return s+t*o+n*a+i*c}}}var Pa=new W,oh=new Gh,ah=new Gh,ch=new Gh,wn=class extends Mn{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new W){let i=n,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:l===0&&c===o-1&&(c=o-2,l=1);let f,u;this.closed||c>0?f=r[(c-1)%o]:(Pa.subVectors(r[0],r[1]).add(r[0]),f=Pa);let h=r[c%o],d=r[(c+1)%o];if(this.closed||c+2<o?u=r[(c+2)%o]:(Pa.subVectors(r[o-1],r[o-2]).add(r[o-1]),u=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(f.distanceToSquared(h),m),y=Math.pow(h.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),oh.initNonuniformCatmullRom(f.x,h.x,d.x,u.x,x,y,g),ah.initNonuniformCatmullRom(f.y,h.y,d.y,u.y,x,y,g),ch.initNonuniformCatmullRom(f.z,h.z,d.z,u.z,x,y,g)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(f.x,h.x,d.x,u.x,this.tension),ah.initCatmullRom(f.y,h.y,d.y,u.y,this.tension),ch.initCatmullRom(f.z,h.z,d.z,u.z,this.tension));return i.set(oh.calc(l),ah.calc(l),ch.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ef(s,t,n,i,r){let o=(i-t)*.5,a=(r-n)*.5,c=s*s,l=s*c;return(2*n-2*i+o+a)*l+(-3*n+3*i-2*o-a)*c+o*s+n}function U0(s,t){let n=1-s;return n*n*t}function N0(s,t){return 2*(1-s)*s*t}function F0(s,t){return s*s*t}function oo(s,t,n,i){return U0(s,t)+N0(s,n)+F0(s,i)}function B0(s,t){let n=1-s;return n*n*n*t}function O0(s,t){let n=1-s;return 3*n*n*s*t}function z0(s,t){return 3*(1-s)*s*s*t}function G0(s,t){return s*s*s*t}function ao(s,t,n,i,r){return B0(s,t)+O0(s,n)+z0(s,i)+G0(s,r)}var wo=class extends Mn{constructor(t=new be,n=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new be){let i=n,r=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(ao(t,r.x,o.x,a.x,c.x),ao(t,r.y,o.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends Mn{constructor(t=new W,n=new W,i=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new W){let i=n,r=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(ao(t,r.x,o.x,a.x,c.x),ao(t,r.y,o.y,a.y,c.y),ao(t,r.z,o.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends Mn{constructor(t=new be,n=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new be){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new be){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tc=class extends Mn{constructor(t=new W,n=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new W){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new W){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Mn{constructor(t=new be,n=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new be){let i=n,r=this.v0,o=this.v1,a=this.v2;return i.set(oo(t,r.x,o.x,a.x),oo(t,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Mn{constructor(t=new W,n=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new W){let i=n,r=this.v0,o=this.v1,a=this.v2;return i.set(oo(t,r.x,o.x,a.x),oo(t,r.y,o.y,a.y),oo(t,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zi=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new be){let i=n,r=this.points,o=(r.length-1)*t,a=Math.floor(o),c=o-a,l=r[a===0?a:a-1],f=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(ef(c,l.x,f.x,u.x,h.x),ef(c,l.y,f.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new be().fromArray(r))}return this}},nc=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:wn,CubicBezierCurve:wo,CubicBezierCurve3:ec,EllipseCurve:Dr,LineCurve:To,LineCurve3:tc,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:Ao,SplineCurve:Zi}),ic=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let a=r[o]-i,c=this.curves[o],l=c.getLength(),f=l===0?0:1-a/l;return c.getPointAt(f,n)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let r=0,o=this.curves;r<o.length;r++){let a=o[r],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(c);for(let f=0;f<l.length;f++){let u=l[f];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let r=t.curves[n];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let r=t.curves[n];this.curves.push(new nc[r.type]().fromJSON(r))}return this}},$i=class extends ic{constructor(t){super(),this.type="Path",this.currentPoint=new be,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new To(this.currentPoint.clone(),new be(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,r){let o=new Eo(this.currentPoint.clone(),new be(t,n),new be(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,n,i,r,o,a){let c=new wo(this.currentPoint.clone(),new be(t,n),new be(i,r),new be(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Zi(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,r,o,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,n+l,i,r,o,a),this}absarc(t,n,i,r,o,a){return this.absellipse(t,n,i,i,r,o,a),this}ellipse(t,n,i,r,o,a,c,l){let f=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+f,n+u,i,r,o,a,c,l),this}absellipse(t,n,i,r,o,a,c,l){let f=new Dr(t,n,i,r,o,a,c,l);if(this.curves.length>0){let h=f.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(f);let u=f.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zt=class extends $i{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let r=t.holes[n];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let r=t.holes[n];this.holes.push(new $i().fromJSON(r))}return this}};function k0(s,t,n=2){let i=t&&t.length,r=i?t[0]*n:s.length,o=Kf(s,0,r,n,!0),a=[];if(!o||o.next===o.prev)return a;let c,l,f;if(i&&(o=q0(s,t,o,n)),s.length>80*n){c=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=n;d<r;d+=n){let m=s[d],x=s[d+1];m<c&&(c=m),x<l&&(l=x),m>u&&(u=m),x>h&&(h=x)}f=Math.max(u-c,h-l),f=f!==0?32767/f:0}return Co(o,a,n,c,l,f,0),a}function Kf(s,t,n,i,r){let o;if(r===ip(s,t,n,i)>0)for(let a=t;a<n;a+=i)o=tf(a/i|0,s[a],s[a+1],o);else for(let a=n-i;a>=t;a-=i)o=tf(a/i|0,s[a],s[a+1],o);return o&&Lr(o,o.next)&&(Io(o),o=o.next),o}function ks(s,t){if(!s)return s;t||(t=s);let n=s,i;do if(i=!1,!n.steiner&&(Lr(n,n.next)||Bt(n.prev,n,n.next)===0)){if(Io(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Co(s,t,n,i,r,o,a){if(!s)return;!a&&o&&K0(s,i,r,o);let c=s;for(;s.prev!==s.next;){let l=s.prev,f=s.next;if(o?H0(s,i,r,o):V0(s)){t.push(l.i,s.i,f.i),Io(s),s=f.next,c=f.next;continue}if(s=f,s===c){a?a===1?(s=W0(ks(s),t),Co(s,t,n,i,r,o,2)):a===2&&X0(s,t,n,i,r,o):Co(ks(s),t,n,i,r,o,1);break}}}function V0(s){let t=s.prev,n=s,i=s.next;if(Bt(t,n,i)>=0)return!1;let r=t.x,o=n.x,a=i.x,c=t.y,l=n.y,f=i.y,u=Math.min(r,o,a),h=Math.min(c,l,f),d=Math.max(r,o,a),m=Math.max(c,l,f),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=m&&ro(r,c,o,l,a,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function H0(s,t,n,i){let r=s.prev,o=s,a=s.next;if(Bt(r,o,a)>=0)return!1;let c=r.x,l=o.x,f=a.x,u=r.y,h=o.y,d=a.y,m=Math.min(c,l,f),x=Math.min(u,h,d),y=Math.max(c,l,f),g=Math.max(u,h,d),p=mh(m,x,t,n,i),M=mh(y,g,t,n,i),v=s.prevZ,S=s.nextZ;for(;v&&v.z>=p&&S&&S.z<=M;){if(v.x>=m&&v.x<=y&&v.y>=x&&v.y<=g&&v!==r&&v!==a&&ro(c,u,l,h,f,d,v.x,v.y)&&Bt(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=m&&S.x<=y&&S.y>=x&&S.y<=g&&S!==r&&S!==a&&ro(c,u,l,h,f,d,S.x,S.y)&&Bt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=p;){if(v.x>=m&&v.x<=y&&v.y>=x&&v.y<=g&&v!==r&&v!==a&&ro(c,u,l,h,f,d,v.x,v.y)&&Bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=M;){if(S.x>=m&&S.x<=y&&S.y>=x&&S.y<=g&&S!==r&&S!==a&&ro(c,u,l,h,f,d,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function W0(s,t){let n=s;do{let i=n.prev,r=n.next.next;!Lr(i,r)&&Qf(i,n,n.next,r)&&Ro(i,r)&&Ro(r,i)&&(t.push(i.i,n.i,r.i),Io(n),Io(n.next),n=s=r),n=n.next}while(n!==s);return ks(n)}function X0(s,t,n,i,r,o){let a=s;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&ep(a,c)){let l=ed(a,c);a=ks(a,a.next),l=ks(l,l.next),Co(a,t,n,i,r,o,0),Co(l,t,n,i,r,o,0);return}c=c.next}a=a.next}while(a!==s)}function q0(s,t,n,i){let r=[];for(let o=0,a=t.length;o<a;o++){let c=t[o]*i,l=o<a-1?t[o+1]*i:s.length,f=Kf(s,c,l,i,!1);f===f.next&&(f.steiner=!0),r.push(Q0(f))}r.sort(Y0);for(let o=0;o<r.length;o++)n=Z0(r[o],n);return n}function Y0(s,t){let n=s.x-t.x;if(n===0&&(n=s.y-t.y,n===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),r=(t.next.y-t.y)/(t.next.x-t.x);n=i-r}return n}function Z0(s,t){let n=$0(s,t);if(!n)return t;let i=ed(n,s);return ks(i,i.next),ks(n,n.next)}function $0(s,t){let n=t,i=s.x,r=s.y,o=-1/0,a;if(Lr(s,n))return n;do{if(Lr(s,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let h=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>o&&(o=h,a=n.x<n.next.x?n:n.next,h===i))return a}n=n.next}while(n!==t);if(!a)return null;let c=a,l=a.x,f=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&jf(r<f?i:o,r,l,f,r<f?o:i,r,n.x,n.y)){let h=Math.abs(r-n.y)/(i-n.x);Ro(n,s)&&(h<u||h===u&&(n.x>a.x||n.x===a.x&&J0(a,n)))&&(a=n,u=h)}n=n.next}while(n!==c);return a}function J0(s,t){return Bt(s.prev,s,t.prev)<0&&Bt(t.next,s,s.next)<0}function K0(s,t,n,i){let r=s;do r.z===0&&(r.z=mh(r.x,r.y,t,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,j0(r)}function j0(s){let t,n=1;do{let i=s,r;s=null;let o=null;for(t=0;i;){t++;let a=i,c=0;for(let f=0;f<n&&(c++,a=a.nextZ,!!a);f++);let l=n;for(;c>0||l>0&&a;)c!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,c--):(r=a,a=a.nextZ,l--),o?o.nextZ=r:s=r,r.prevZ=o,o=r;i=a}o.nextZ=null,n*=2}while(t>1);return s}function mh(s,t,n,i,r){return s=(s-n)*r|0,t=(t-i)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Q0(s){let t=s,n=s;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==s);return n}function jf(s,t,n,i,r,o,a,c){return(r-a)*(t-c)>=(s-a)*(o-c)&&(s-a)*(i-c)>=(n-a)*(t-c)&&(n-a)*(o-c)>=(r-a)*(i-c)}function ro(s,t,n,i,r,o,a,c){return!(s===a&&t===c)&&jf(s,t,n,i,r,o,a,c)}function ep(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!tp(s,t)&&(Ro(s,t)&&Ro(t,s)&&np(s,t)&&(Bt(s.prev,s,t.prev)||Bt(s,t.prev,t))||Lr(s,t)&&Bt(s.prev,s,s.next)>0&&Bt(t.prev,t,t.next)>0)}function Bt(s,t,n){return(t.y-s.y)*(n.x-t.x)-(t.x-s.x)*(n.y-t.y)}function Lr(s,t){return s.x===t.x&&s.y===t.y}function Qf(s,t,n,i){let r=La(Bt(s,t,n)),o=La(Bt(s,t,i)),a=La(Bt(n,i,s)),c=La(Bt(n,i,t));return!!(r!==o&&a!==c||r===0&&Da(s,n,t)||o===0&&Da(s,i,t)||a===0&&Da(n,s,i)||c===0&&Da(n,t,i))}function Da(s,t,n){return t.x<=Math.max(s.x,n.x)&&t.x>=Math.min(s.x,n.x)&&t.y<=Math.max(s.y,n.y)&&t.y>=Math.min(s.y,n.y)}function La(s){return s>0?1:s<0?-1:0}function tp(s,t){let n=s;do{if(n.i!==s.i&&n.next.i!==s.i&&n.i!==t.i&&n.next.i!==t.i&&Qf(n,n.next,s,t))return!0;n=n.next}while(n!==s);return!1}function Ro(s,t){return Bt(s.prev,s,s.next)<0?Bt(s,t,s.next)>=0&&Bt(s,s.prev,t)>=0:Bt(s,t,s.prev)<0||Bt(s,s.next,t)<0}function np(s,t){let n=s,i=!1,r=(s.x+t.x)/2,o=(s.y+t.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&r<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==s);return i}function ed(s,t){let n=gh(s.i,s.x,s.y),i=gh(t.i,t.x,t.y),r=s.next,o=t.prev;return s.next=t,t.prev=s,n.next=r,r.prev=n,i.next=n,n.prev=i,o.next=i,i.prev=o,i}function tf(s,t,n,i){let r=gh(s,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Io(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gh(s,t,n){return{i:s,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ip(s,t,n,i){let r=0;for(let o=t,a=n-i;o<n;o+=i)r+=(s[a]-s[o])*(s[o+1]+s[a+1]),a=o;return r}var xh=class{static triangulate(t,n,i=2){return k0(t,n,i)}},Mi=class s{static area(t){let n=t.length,i=0;for(let r=n-1,o=0;o<n;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,n){let i=[],r=[],o=[];nf(t),sf(i,t);let a=t.length;n.forEach(nf);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,sf(i,n[l]);let c=xh.triangulate(i,r);for(let l=0;l<c.length;l+=3)o.push(c.slice(l,l+3));return o}};function nf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function sf(s,t){for(let n=0;n<t.length;n++)s.push(t[n].x),s.push(t[n].y)}var tn=class s extends rt{constructor(t=new zt([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let c=0,l=t.length;c<l;c++){let f=t[c];a(f)}this.setAttribute("position",new ke(r,3)),this.setAttribute("uv",new ke(o,2)),this.computeVertexNormals();function a(c){let l=[],f=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,m=n.bevelThickness!==void 0?n.bevelThickness:.2,x=n.bevelSize!==void 0?n.bevelSize:m-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,p=n.extrudePath,M=n.UVGenerator!==void 0?n.UVGenerator:sp,v,S=!1,E,A,D,T;p&&(v=p.getSpacedPoints(u),S=!0,d=!1,E=p.computeFrenetFrames(u,!1),A=new W,D=new W,T=new W),d||(g=0,m=0,x=0,y=0);let b=c.extractPoints(f),_=b.shape,R=b.holes;if(!Mi.isClockWise(_)){_=_.reverse();for(let he=0,ae=R.length;he<ae;he++){let Z=R[he];Mi.isClockWise(Z)&&(R[he]=Z.reverse())}}function H(he){let Z=10000000000000001e-36,ne=he[0];for(let ve=1;ve<=he.length;ve++){let Me=ve%he.length,Te=he[Me],Ze=Te.x-ne.x,Je=Te.y-ne.y,N=Ze*Ze+Je*Je,w=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ne.x),Math.abs(ne.y)),j=Z*w*w;if(N<=j){he.splice(Me,1),ve--;continue}ne=Te}}H(_),R.forEach(H);let k=R.length,ee=_;for(let he=0;he<k;he++){let ae=R[he];_=_.concat(ae)}function oe(he,ae,Z){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ae,Z)}let ye=_.length;function ie(he,ae,Z){let ne,ve,Me,Te=he.x-ae.x,Ze=he.y-ae.y,Je=Z.x-he.x,N=Z.y-he.y,w=Te*Te+Ze*Ze,j=Te*N-Ze*Je;if(Math.abs(j)>Number.EPSILON){let C=Math.sqrt(w),G=Math.sqrt(Je*Je+N*N),F=ae.x-Ze/C,re=ae.y+Te/C,le=Z.x-N/G,Re=Z.y+Je/G,B=((le-F)*N-(Re-re)*Je)/(Te*N-Ze*Je);ne=F+Te*B-he.x,ve=re+Ze*B-he.y;let V=ne*ne+ve*ve;if(V<=2)return new be(ne,ve);Me=Math.sqrt(V/2)}else{let C=!1;Te>Number.EPSILON?Je>Number.EPSILON&&(C=!0):Te<-Number.EPSILON?Je<-Number.EPSILON&&(C=!0):Math.sign(Ze)===Math.sign(N)&&(C=!0),C?(ne=-Ze,ve=Te,Me=Math.sqrt(w)):(ne=Te,ve=Ze,Me=Math.sqrt(w/2))}return new be(ne/Me,ve/Me)}let Ae=[];for(let he=0,ae=ee.length,Z=ae-1,ne=he+1;he<ae;he++,Z++,ne++)Z===ae&&(Z=0),ne===ae&&(ne=0),Ae[he]=ie(ee[he],ee[Z],ee[ne]);let $=[],J,K=Ae.concat();for(let he=0,ae=k;he<ae;he++){let Z=R[he];J=[];for(let ne=0,ve=Z.length,Me=ve-1,Te=ne+1;ne<ve;ne++,Me++,Te++)Me===ve&&(Me=0),Te===ve&&(Te=0),J[ne]=ie(Z[ne],Z[Me],Z[Te]);$.push(J),K=K.concat(J)}let ge;if(g===0)ge=Mi.triangulateShape(ee,R);else{let he=[],ae=[];for(let Z=0;Z<g;Z++){let ne=Z/g,ve=m*Math.cos(ne*Math.PI/2),Me=x*Math.sin(ne*Math.PI/2)+y;for(let Te=0,Ze=ee.length;Te<Ze;Te++){let Je=oe(ee[Te],Ae[Te],Me);pe(Je.x,Je.y,-ve),ne===0&&he.push(Je)}for(let Te=0,Ze=k;Te<Ze;Te++){let Je=R[Te];J=$[Te];let N=[];for(let w=0,j=Je.length;w<j;w++){let C=oe(Je[w],J[w],Me);pe(C.x,C.y,-ve),ne===0&&N.push(C)}ne===0&&ae.push(N)}}ge=Mi.triangulateShape(he,ae)}let L=ge.length,X=x+y;for(let he=0;he<ye;he++){let ae=d?oe(_[he],K[he],X):_[he];S?(D.copy(E.normals[0]).multiplyScalar(ae.x),A.copy(E.binormals[0]).multiplyScalar(ae.y),T.copy(v[0]).add(D).add(A),pe(T.x,T.y,T.z)):pe(ae.x,ae.y,0)}for(let he=1;he<=u;he++)for(let ae=0;ae<ye;ae++){let Z=d?oe(_[ae],K[ae],X):_[ae];S?(D.copy(E.normals[he]).multiplyScalar(Z.x),A.copy(E.binormals[he]).multiplyScalar(Z.y),T.copy(v[he]).add(D).add(A),pe(T.x,T.y,T.z)):pe(Z.x,Z.y,h/u*he)}for(let he=g-1;he>=0;he--){let ae=he/g,Z=m*Math.cos(ae*Math.PI/2),ne=x*Math.sin(ae*Math.PI/2)+y;for(let ve=0,Me=ee.length;ve<Me;ve++){let Te=oe(ee[ve],Ae[ve],ne);pe(Te.x,Te.y,h+Z)}for(let ve=0,Me=R.length;ve<Me;ve++){let Te=R[ve];J=$[ve];for(let Ze=0,Je=Te.length;Ze<Je;Ze++){let N=oe(Te[Ze],J[Ze],ne);S?pe(N.x,N.y+v[u-1].y,v[u-1].x+Z):pe(N.x,N.y,h+Z)}}}U(),q();function U(){let he=r.length/3;if(d){let ae=0,Z=ye*ae;for(let ne=0;ne<L;ne++){let ve=ge[ne];ce(ve[2]+Z,ve[1]+Z,ve[0]+Z)}ae=u+g*2,Z=ye*ae;for(let ne=0;ne<L;ne++){let ve=ge[ne];ce(ve[0]+Z,ve[1]+Z,ve[2]+Z)}}else{for(let ae=0;ae<L;ae++){let Z=ge[ae];ce(Z[2],Z[1],Z[0])}for(let ae=0;ae<L;ae++){let Z=ge[ae];ce(Z[0]+ye*u,Z[1]+ye*u,Z[2]+ye*u)}}i.addGroup(he,r.length/3-he,0)}function q(){let he=r.length/3,ae=0;fe(ee,ae),ae+=ee.length;for(let Z=0,ne=R.length;Z<ne;Z++){let ve=R[Z];fe(ve,ae),ae+=ve.length}i.addGroup(he,r.length/3-he,1)}function fe(he,ae){let Z=he.length;for(;--Z>=0;){let ne=Z,ve=Z-1;ve<0&&(ve=he.length-1);for(let Me=0,Te=u+g*2;Me<Te;Me++){let Ze=ye*Me,Je=ye*(Me+1),N=ae+ne+Ze,w=ae+ve+Ze,j=ae+ve+Je,C=ae+ne+Je;Pe(N,w,j,C)}}}function pe(he,ae,Z){l.push(he),l.push(ae),l.push(Z)}function ce(he,ae,Z){De(he),De(ae),De(Z);let ne=r.length/3,ve=M.generateTopUV(i,r,ne-3,ne-2,ne-1);P(ve[0]),P(ve[1]),P(ve[2])}function Pe(he,ae,Z,ne){De(he),De(ae),De(ne),De(ae),De(Z),De(ne);let ve=r.length/3,Me=M.generateSideWallUV(i,r,ve-6,ve-3,ve-2,ve-1);P(Me[0]),P(Me[1]),P(Me[3]),P(Me[1]),P(Me[2]),P(Me[3])}function De(he){r.push(l[he*3+0]),r.push(l[he*3+1]),r.push(l[he*3+2])}function P(he){o.push(he.x),o.push(he.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return rp(n,i,t)}static fromJSON(t,n){let i=[];for(let o=0,a=t.shapes.length;o<a;o++){let c=n[t.shapes[o]];i.push(c)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new nc[r.type]().fromJSON(r)),new s(i,t.options)}},sp={generateTopUV:function(s,t,n,i,r){let o=t[n*3],a=t[n*3+1],c=t[i*3],l=t[i*3+1],f=t[r*3],u=t[r*3+1];return[new be(o,a),new be(c,l),new be(f,u)]},generateSideWallUV:function(s,t,n,i,r,o){let a=t[n*3],c=t[n*3+1],l=t[n*3+2],f=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[r*3],m=t[r*3+1],x=t[r*3+2],y=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(c-u)<Math.abs(a-f)?[new be(a,1-l),new be(f,1-h),new be(d,1-x),new be(y,1-p)]:[new be(c,1-l),new be(u,1-h),new be(m,1-x),new be(g,1-p)]}};function rp(s,t,n){if(n.shapes=[],Array.isArray(s))for(let i=0,r=s.length;i<r;i++){let o=s[i];n.shapes.push(o.uuid)}else n.shapes.push(s.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var _s=class s extends ja{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new s(t.radius,t.detail)}},cn=class s extends rt{constructor(t=[new be(0,-.5),new be(.5,0),new be(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ht(r,0,Math.PI*2);let o=[],a=[],c=[],l=[],f=[],u=1/n,h=new W,d=new be,m=new W,x=new W,y=new W,g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,m.x=p*1,m.y=-g,m.z=p*0,y.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),l.push(m.x,m.y,m.z),y.copy(x)}for(let M=0;M<=n;M++){let v=i+M*u*r,S=Math.sin(v),E=Math.cos(v);for(let A=0;A<=t.length-1;A++){h.x=t[A].x*S,h.y=t[A].y,h.z=t[A].x*E,a.push(h.x,h.y,h.z),d.x=M/n,d.y=A/(t.length-1),c.push(d.x,d.y);let D=l[3*A+0]*S,T=l[3*A+1],b=l[3*A+0]*E;f.push(D,T,b)}}for(let M=0;M<n;M++)for(let v=0;v<t.length-1;v++){let S=v+M*t.length,E=S,A=S+t.length,D=S+t.length+1,T=S+1;o.push(E,A,T),o.push(D,T,A)}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(c,2)),this.setAttribute("normal",new ke(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Mt=class s extends rt{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let o=t/2,a=n/2,c=Math.floor(i),l=Math.floor(r),f=c+1,u=l+1,h=t/c,d=n/l,m=[],x=[],y=[],g=[];for(let p=0;p<u;p++){let M=p*d-a;for(let v=0;v<f;v++){let S=v*h-o;x.push(S,-M,0),y.push(0,0,1),g.push(v/c),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<c;M++){let v=M+f*p,S=M+f*(p+1),E=M+1+f*(p+1),A=M+1+f*p;m.push(v,S,A),m.push(S,E,A)}this.setIndex(m),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vs=class s extends rt{constructor(t=new zt([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],r=[],o=[],a=[],c=0,l=0;if(Array.isArray(t)===!1)f(t);else for(let u=0;u<t.length;u++)f(t[u]),this.addGroup(c,l,u),c+=l,l=0;this.setIndex(i),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(a,2));function f(u){let h=r.length/3,d=u.extractPoints(n),m=d.shape,x=d.holes;Mi.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=x.length;g<p;g++){let M=x[g];Mi.isClockWise(M)===!0&&(x[g]=M.reverse())}let y=Mi.triangulateShape(m,x);for(let g=0,p=x.length;g<p;g++){let M=x[g];m=m.concat(M)}for(let g=0,p=m.length;g<p;g++){let M=m[g];r.push(M.x,M.y,0),o.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=y.length;g<p;g++){let M=y[g],v=M[0]+h,S=M[1]+h,E=M[2]+h;i.push(v,S,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return op(n,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=n[t.shapes[r]];i.push(a)}return new s(i,t.curveSegments)}};function op(s,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t}var et=class s extends rt{constructor(t=1,n=32,i=16,r=0,o=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+c,Math.PI),f=0,u=[],h=new W,d=new W,m=[],x=[],y=[],g=[];for(let p=0;p<=i;p++){let M=[],v=p/i,S=0;p===0&&a===0?S=.5/n:p===i&&l===Math.PI&&(S=-.5/n);for(let E=0;E<=n;E++){let A=E/n;h.x=-t*Math.cos(r+A*o)*Math.sin(a+v*c),h.y=t*Math.cos(a+v*c),h.z=t*Math.sin(r+A*o)*Math.sin(a+v*c),x.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(A+S,1-v),M.push(f++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<n;M++){let v=u[p][M+1],S=u[p][M],E=u[p+1][M],A=u[p+1][M+1];(p!==0||a>0)&&m.push(v,S,A),(p!==i-1||l<Math.PI)&&m.push(S,E,A)}this.setIndex(m),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zt=class s extends rt{constructor(t=1,n=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);let a=[],c=[],l=[],f=[],u=new W,h=new W,d=new W;for(let m=0;m<=i;m++)for(let x=0;x<=r;x++){let y=x/r*o,g=m/i*Math.PI*2;h.x=(t+n*Math.cos(g))*Math.cos(y),h.y=(t+n*Math.cos(g))*Math.sin(y),h.z=n*Math.sin(g),c.push(h.x,h.y,h.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),f.push(x/r),f.push(m/i)}for(let m=1;m<=i;m++)for(let x=1;x<=r;x++){let y=(r+1)*m+x-1,g=(r+1)*(m-1)+x-1,p=(r+1)*(m-1)+x,M=(r+1)*m+x;a.push(y,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Tn=class s extends rt{constructor(t=new Ao(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),n=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:r,closed:o};let a=t.computeFrenetFrames(n,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new W,l=new W,f=new be,u=new W,h=[],d=[],m=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(m,2));function y(){for(let v=0;v<n;v++)g(v);g(o===!1?n:0),M(),p()}function g(v){u=t.getPointAt(v/n,u);let S=a.normals[v],E=a.binormals[v];for(let A=0;A<=r;A++){let D=A/r*Math.PI*2,T=Math.sin(D),b=-Math.cos(D);l.x=b*S.x+T*E.x,l.y=b*S.y+T*E.y,l.z=b*S.z+T*E.z,l.normalize(),d.push(l.x,l.y,l.z),c.x=u.x+i*l.x,c.y=u.y+i*l.y,c.z=u.z+i*l.z,h.push(c.x,c.y,c.z)}}function p(){for(let v=1;v<=n;v++)for(let S=1;S<=r;S++){let E=(r+1)*(v-1)+(S-1),A=(r+1)*v+(S-1),D=(r+1)*v+S,T=(r+1)*(v-1)+S;x.push(E,A,T),x.push(A,D,T)}}function M(){for(let v=0;v<=n;v++)for(let S=0;S<=r;S++)f.x=v/n,f.y=S/r,m.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ot=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Po=class extends ot{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var sc=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ua(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ap(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Hs=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],o=n[i-1];n:{e:{let a;t:{i:if(!(t<r)){for(let c=i+2;;){if(r===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=r,r=n[++i],t<r)break e}a=n.length;break t}if(!(t>=o)){let c=n[1];t<c&&(i=2,o=c);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=o,o=n[--i-1],t>=o)break e}a=i,i=0;break t}break n}for(;i<a;){let c=i+a>>>1;t<n[c]?a=c:i=c+1}if(r=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)n[a]=i[o+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends Hs{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,n,i){let r=this.parameterPositions,o=t-2,a=t+1,c=r[o],l=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case uh:o=t,c=2*n-i;break;case fh:o=r.length-2,c=n+r[o]-r[o+1];break;default:o=t,c=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:a=t,l=2*i-n;break;case fh:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=n}let f=(i-n)*.5,u=this.valueSize;this._weightPrev=f/(n-c),this._weightNext=f/(l-i),this._offsetPrev=o*u,this._offsetNext=a*u}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,f=l-c,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(i-n)/(r-n),y=x*x,g=y*x,p=-d*g+2*d*y-d*x,M=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*x+1,v=(-1-m)*g+(1.5+m)*y+.5*x,S=m*g-m*y;for(let E=0;E!==c;++E)o[E]=p*a[u+E]+M*a[f+E]+v*a[l+E]+S*a[h+E];return o}},ac=class extends Hs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,f=l-c,u=(i-n)/(r-n),h=1-u;for(let d=0;d!==c;++d)o[d]=a[f+d]*h+a[l+d]*u;return o}},cc=class extends Hs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ua(n,this.TimeBufferType),this.values=Ua(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ua(t.times,Array),values:Ua(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case co:n=this.InterpolantFactoryMethodDiscrete;break;case Ga:n=this.InterpolantFactoryMethodLinear;break;case Na:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,o=0,a=r-1;for(;o!==r&&i[o]<t;)++o;for(;a!==-1&&i[a]>n;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==o;c++){let l=i[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,a),t=!1;break}a=l}if(r!==void 0&&ap(r))for(let c=0,l=r.length;c!==l;++c){let f=r[c];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Na,o=t.length-1,a=1;for(let c=1;c<o;++c){let l=!1,f=t[c],u=t[c+1];if(f!==u&&(c!==1||f!==t[0]))if(r)l=!0;else{let h=c*i,d=h-i,m=h+i;for(let x=0;x!==i;++x){let y=n[h+x];if(y!==n[d+x]||y!==n[m+x]){l=!0;break}}}if(l){if(c!==a){t[a]=t[c];let h=c*i,d=a*i;for(let m=0;m!==i;++m)n[d+m]=n[h+m]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,l=a*i,f=0;f!==i;++f)n[l+f]=n[c+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ga;var Ms=class extends Fn{constructor(t,n,i){super(t,n,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=co;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Fn{constructor(t,n,i,r){super(t,n,i,r)}};lc.prototype.ValueTypeName="color";var hc=class extends Fn{constructor(t,n,i,r){super(t,n,i,r)}};hc.prototype.ValueTypeName="number";var uc=class extends Hs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(i-n)/(r-n),f=t*c;for(let u=f+c;f!==u;f+=4)Vt.slerpFlat(o,0,a,f-c,a,f,l);return o}},Do=class extends Fn{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Fn{constructor(t,n,i){super(t,n,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=co;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Fn{constructor(t,n,i,r){super(t,n,i,r)}};fc.prototype.ValueTypeName="vector";var Fa={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},dc=class{constructor(t,n,i){let r=this,o=!1,a=0,c=0,l,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){c++,o===!1&&r.onStart!==void 0&&r.onStart(u,a,c),o=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,c),a===c&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return f.push(u,h),this},this.removeHandler=function(u){let h=f.indexOf(u);return h!==-1&&f.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=f.length;h<d;h+=2){let m=f[h],x=f[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},td=new dc,Ur=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,o){i.load(t,r,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=new WeakMap,pc=class extends Ur{constructor(t){super(t)}load(t,n,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=Fa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){n&&n(a),o.manager.itemEnd(t)},0);else{let h=Sr.get(a);h===void 0&&(h=[],Sr.set(a,h)),h.push({onLoad:n,onError:r})}return a}let c=Tr("img");function l(){u(),n&&n(this);let h=Sr.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onLoad&&m.onLoad(this)}Sr.delete(this),o.manager.itemEnd(t)}function f(h){u(),r&&r(h),Fa.remove(`image:${t}`);let d=Sr.get(this)||[];for(let m=0;m<d.length;m++){let x=d[m];x.onError&&x.onError(h)}Sr.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){c.removeEventListener("load",l,!1),c.removeEventListener("error",f,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",f,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Fa.add(`image:${t}`,c),o.manager.itemStart(t),c.src=t,c}};var Lo=class extends Ur{constructor(t){super(t)}load(t,n,i,r){let o=new on,a=new pc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){o.image=c,o.needsUpdate=!0,n!==void 0&&n(o)},i,r),o}},Uo=class extends At{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},fi=class extends Uo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},lh=new nt,rf=new W,of=new W,yh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;rf.setFromMatrixPosition(t.matrixWorld),n.position.copy(rf),of.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(of),n.updateMatrixWorld(),lh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var No=class extends go{constructor(t=-1,n=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,a=i+t,c=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,a=o+f*this.view.width,c-=u*this.view.offsetY,l=c-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},vh=class extends yh{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends Uo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fo=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mc=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var kh="\\[\\]\\.:\\/",cp=new RegExp("["+kh+"]","g"),Vh="[^"+kh+"]",lp="[^"+kh.replace("\\.","")+"]",hp=/((?:WC+[\/:])*)/.source.replace("WC",Vh),up=/(WCOD+)?/.source.replace("WCOD",lp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),pp=new RegExp("^"+hp+up+fp+dp+"$"),mp=["material","materials","bones","map"],_h=class{constructor(t,n,i){let r=i||It.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},It=class s{constructor(t,n,i){this.path=n,this.parsedPath=i||s.parseTrackName(n),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,n,i):new s(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cp,"")}static parseTrackName(t){let n=pp.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);mp.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===n||c.uuid===n)return c;let l=i(c.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,o=n.propertyIndex;if(t||(t=s.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===f){f=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[r];if(a===void 0){let f=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=_h;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rg=new Float32Array(1);function Hh(s,t,n,i){let r=gp(i);switch(n){case Ph:return s*t;case Pc:return s*t/r.components*r.byteLength;case Dc:return s*t/r.components*r.byteLength;case Lh:return s*t*2/r.components*r.byteLength;case Lc:return s*t*2/r.components*r.byteLength;case Dh:return s*t*3/r.components*r.byteLength;case $n:return s*t*4/r.components*r.byteLength;case Uc:return s*t*4/r.components*r.byteLength;case zo:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Oc:return Math.max(s,16)*Math.max(t,8)/4;case Nc:case Bc:return Math.max(s,8)*Math.max(t,8)/2;case zc:case Gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case kc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case nl:case il:case sl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case rl:case ol:return Math.ceil(s/4)*Math.ceil(t/4)*8;case cl:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function gp(s){switch(s){case di:case Ah:return{byteLength:1,components:1};case Nr:case Ch:case Fr:return{byteLength:2,components:1};case Rc:case Ic:return{byteLength:2,components:4};case ws:case Cc:case pi:return{byteLength:4,components:1};case Rh:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Td(){let s=null,t=!1,n=null,i=null;function r(o,a){n(o,a),i=s.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){s=o}}}function Mp(s){let t=new WeakMap;function n(c,l){let f=c.array,u=c.usage,h=f.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,f,u),c.onUploadCallback();let m;if(f instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=s.HALF_FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=s.SHORT;else if(f instanceof Uint32Array)m=s.UNSIGNED_INT;else if(f instanceof Int32Array)m=s.INT;else if(f instanceof Int8Array)m=s.BYTE;else if(f instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,f){let u=l.array,h=l.updateRanges;if(s.bindBuffer(f,c),h.length===0)s.bufferSubData(f,0,u);else{h.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<h.length;m++){let x=h[d],y=h[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,h[d]=y)}h.length=d+1;for(let m=0,x=h.length;m<x;m++){let y=h[m];s.bufferSubData(f,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(s.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,n(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,l),f.version=c.version}}return{get:r,remove:o,update:a}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,Fp=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,_1=`struct PhysicalMaterial {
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
}`,M1=`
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,D1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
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
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`uniform samplerCube tCube;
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
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Bm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,jm=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,e2=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Sp,alphahash_pars_fragment:bp,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:Ap,aomap_fragment:Cp,aomap_pars_fragment:Rp,batching_pars_vertex:Ip,batching_vertex:Pp,begin_vertex:Dp,beginnormal_vertex:Lp,bsdfs:Up,iridescence_fragment:Np,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Gp,color_fragment:kp,color_pars_fragment:Vp,color_pars_vertex:Hp,color_vertex:Wp,common:Xp,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Zp,displacementmap_vertex:$p,emissivemap_fragment:Jp,emissivemap_pars_fragment:Kp,colorspace_fragment:jp,colorspace_pars_fragment:Qp,envmap_fragment:e1,envmap_common_pars_fragment:t1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:s1,fog_vertex:r1,fog_pars_vertex:o1,fog_fragment:a1,fog_pars_fragment:c1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:h1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:d1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:x1,lights_phong_pars_fragment:y1,lights_physical_fragment:v1,lights_physical_pars_fragment:_1,lights_fragment_begin:M1,lights_fragment_maps:S1,lights_fragment_end:b1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:A1,map_fragment:C1,map_pars_fragment:R1,map_particle_fragment:I1,map_particle_pars_fragment:P1,metalnessmap_fragment:D1,metalnessmap_pars_fragment:L1,morphinstance_vertex:U1,morphcolor_vertex:N1,morphnormal_vertex:F1,morphtarget_pars_vertex:B1,morphtarget_vertex:O1,normal_fragment_begin:z1,normal_fragment_maps:G1,normal_pars_fragment:k1,normal_pars_vertex:V1,normal_vertex:H1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:$1,packing:J1,premultiplied_alpha_fragment:K1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:em,roughnessmap_fragment:tm,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:om,skinbase_vertex:am,skinning_pars_vertex:cm,skinning_vertex:lm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:fm,tonemapping_fragment:dm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:xm,uv_pars_vertex:ym,uv_vertex:vm,worldpos_vertex:_m,background_vert:Mm,background_frag:Sm,backgroundCube_vert:bm,backgroundCube_frag:wm,cube_vert:Tm,cube_frag:Em,depth_vert:Am,depth_frag:Cm,distanceRGBA_vert:Rm,distanceRGBA_frag:Im,equirect_vert:Pm,equirect_frag:Dm,linedashed_vert:Lm,linedashed_frag:Um,meshbasic_vert:Nm,meshbasic_frag:Fm,meshlambert_vert:Bm,meshlambert_frag:Om,meshmatcap_vert:zm,meshmatcap_frag:Gm,meshnormal_vert:km,meshnormal_frag:Vm,meshphong_vert:Hm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:Ym,meshtoon_frag:Zm,points_vert:$m,points_frag:Jm,shadow_vert:Km,shadow_frag:jm,sprite_vert:Qm,sprite_frag:e2},Ve={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ei={basic:{uniforms:mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:mn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:mn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:mn([Ve.points,Ve.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:mn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:mn([Ve.common,Ve.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:mn([Ve.sprite,Ve.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:mn([Ve.common,Ve.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:mn([Ve.lights,Ve.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ei.physical={uniforms:mn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var hl={r:0,b:0,g:0},Ys=new _n,t2=new nt;function n2(s,t,n,i,r,o,a){let c=new ze(0),l=o===!0?0:1,f,u,h=null,d=0,m=null;function x(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?n:t).get(S)),S}function y(v){let S=!1,E=x(v);E===null?p(c,l):E&&E.isColor&&(p(E,1),S=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,S){let E=x(S);E&&(E.isCubeTexture||E.mapping===Bo)?(u===void 0&&(u=new Ne(new we(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:qs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,D,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ys.copy(S.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t2.makeRotationFromEuler(Ys)),u.material.toneMapped=pt.getTransfer(E.colorSpace)!==_t,(h!==E||d!==E.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,m=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(f===void 0&&(f=new Ne(new Mt(2,2),new Ot({name:"BackgroundMaterial",uniforms:qs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=E,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.toneMapped=pt.getTransfer(E.colorSpace)!==_t,E.matrixAutoUpdate===!0&&E.updateMatrix(),f.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||m!==s.toneMapping)&&(f.material.needsUpdate=!0,h=E,d=E.version,m=s.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null))}function p(v,S){v.getRGB(hl,zh(s)),i.buffers.color.setClear(hl.r,hl.g,hl.b,S,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return c},setClearColor:function(v,S=1){c.set(v),l=S,p(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(c,l)},render:y,addToRenderList:g,dispose:M}}function i2(s,t){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=d(null),o=r,a=!1;function c(_,R,O,H,k){let ee=!1,oe=h(H,O,R);o!==oe&&(o=oe,f(o.object)),ee=m(_,H,O,k),ee&&x(_,H,O,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,S(_,R,O,H),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function f(_){return s.bindVertexArray(_)}function u(_){return s.deleteVertexArray(_)}function h(_,R,O){let H=O.wireframe===!0,k=i[_.id];k===void 0&&(k={},i[_.id]=k);let ee=k[R.id];ee===void 0&&(ee={},k[R.id]=ee);let oe=ee[H];return oe===void 0&&(oe=d(l()),ee[H]=oe),oe}function d(_){let R=[],O=[],H=[];for(let k=0;k<n;k++)R[k]=0,O[k]=0,H[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:H,object:_,attributes:{},index:null}}function m(_,R,O,H){let k=o.attributes,ee=R.attributes,oe=0,ye=O.getAttributes();for(let ie in ye)if(ye[ie].location>=0){let $=k[ie],J=ee[ie];if(J===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),$===void 0||$.attribute!==J||J&&$.data!==J.data)return!0;oe++}return o.attributesNum!==oe||o.index!==H}function x(_,R,O,H){let k={},ee=R.attributes,oe=0,ye=O.getAttributes();for(let ie in ye)if(ye[ie].location>=0){let $=ee[ie];$===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&($=_.instanceColor));let J={};J.attribute=$,$&&$.data&&(J.data=$.data),k[ie]=J,oe++}o.attributes=k,o.attributesNum=oe,o.index=H}function y(){let _=o.newAttributes;for(let R=0,O=_.length;R<O;R++)_[R]=0}function g(_){p(_,0)}function p(_,R){let O=o.newAttributes,H=o.enabledAttributes,k=o.attributeDivisors;O[_]=1,H[_]===0&&(s.enableVertexAttribArray(_),H[_]=1),k[_]!==R&&(s.vertexAttribDivisor(_,R),k[_]=R)}function M(){let _=o.newAttributes,R=o.enabledAttributes;for(let O=0,H=R.length;O<H;O++)R[O]!==_[O]&&(s.disableVertexAttribArray(O),R[O]=0)}function v(_,R,O,H,k,ee,oe){oe===!0?s.vertexAttribIPointer(_,R,O,k,ee):s.vertexAttribPointer(_,R,O,H,k,ee)}function S(_,R,O,H){y();let k=H.attributes,ee=O.getAttributes(),oe=R.defaultAttributeValues;for(let ye in ee){let ie=ee[ye];if(ie.location>=0){let Ae=k[ye];if(Ae===void 0&&(ye==="instanceMatrix"&&_.instanceMatrix&&(Ae=_.instanceMatrix),ye==="instanceColor"&&_.instanceColor&&(Ae=_.instanceColor)),Ae!==void 0){let $=Ae.normalized,J=Ae.itemSize,K=t.get(Ae);if(K===void 0)continue;let ge=K.buffer,L=K.type,X=K.bytesPerElement,U=L===s.INT||L===s.UNSIGNED_INT||Ae.gpuType===Cc;if(Ae.isInterleavedBufferAttribute){let q=Ae.data,fe=q.stride,pe=Ae.offset;if(q.isInstancedInterleavedBuffer){for(let ce=0;ce<ie.locationSize;ce++)p(ie.location+ce,q.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ce=0;ce<ie.locationSize;ce++)g(ie.location+ce);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let ce=0;ce<ie.locationSize;ce++)v(ie.location+ce,J/ie.locationSize,L,$,fe*X,(pe+J/ie.locationSize*ce)*X,U)}else{if(Ae.isInstancedBufferAttribute){for(let q=0;q<ie.locationSize;q++)p(ie.location+q,Ae.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let q=0;q<ie.locationSize;q++)g(ie.location+q);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let q=0;q<ie.locationSize;q++)v(ie.location+q,J/ie.locationSize,L,$,J*X,J/ie.locationSize*q*X,U)}}else if(oe!==void 0){let $=oe[ye];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(ie.location,$);break;case 3:s.vertexAttrib3fv(ie.location,$);break;case 4:s.vertexAttrib4fv(ie.location,$);break;default:s.vertexAttrib1fv(ie.location,$)}}}}M()}function E(){T();for(let _ in i){let R=i[_];for(let O in R){let H=R[O];for(let k in H)u(H[k].object),delete H[k];delete R[O]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let R=i[_.id];for(let O in R){let H=R[O];for(let k in H)u(H[k].object),delete H[k];delete R[O]}delete i[_.id]}function D(_){for(let R in i){let O=i[R];if(O[_.id]===void 0)continue;let H=O[_.id];for(let k in H)u(H[k].object),delete H[k];delete O[_.id]}}function T(){b(),a=!0,o!==r&&(o=r,f(o.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:T,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function s2(s,t,n){let i;function r(f){i=f}function o(f,u){s.drawArrays(i,f,u),n.update(u,i,1)}function a(f,u,h){h!==0&&(s.drawArraysInstanced(i,f,u,h),n.update(u,i,h))}function c(f,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,u,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x];n.update(m,i,1)}function l(f,u,h,d){if(h===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)a(f[x],u[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(i,f,0,u,0,d,0,h);let x=0;for(let y=0;y<h;y++)x+=u[y]*d[y];n.update(x,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function r2(s,t,n,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(D){return!(D!==$n&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(D){let T=D===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==di&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==pi&&!T)}function l(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=n.precision!==void 0?n.precision:"highp",u=l(f);u!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let h=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:E,maxSamples:A}}function o2(s){let t=this,n=null,i=0,r=!1,o=!1,a=new vi,c=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,m){let x=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!r||x===null||x.length===0||o&&!g)o?u(null):f();else{let M=o?0:i,v=M*4,S=p.clippingState||null;l.value=S,S=u(x,d,v,m);for(let E=0;E!==v;++E)S[E]=n[E];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function f(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,m,x){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let p=m+y*4,M=d.matrixWorldInverse;c.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,S=m;v!==y;++v,S+=4)a.copy(h[v]).applyMatrix4(M,c),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function a2(s){let t=new WeakMap;function n(a,c){return c===Tc?a.mapping=Ws:c===Ec&&(a.mapping=Xs),a}function i(a){if(a&&a.isTexture){let c=a.mapping;if(c===Tc||c===Ec)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let f=new Ya(l.height);return f.fromEquirectangularTexture(s,a),t.set(a,f),a.addEventListener("dispose",r),n(f.texture,a.mapping)}else return null}}return a}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var Gr=4,nd=[.125,.215,.35,.446,.526,.582],Js=20,Wh=new No,id=new ze,Xh=null,qh=0,Yh=0,Zh=!1,$s=(1+Math.sqrt(5))/2,zr=1/$s,sd=[new W(-$s,zr,0),new W($s,zr,0),new W(-zr,0,$s),new W(zr,0,$s),new W(0,$s,-zr),new W(0,$s,zr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],c2=new W,Ai=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,o={}){let{size:a=256,position:c=c2}=o;Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,c),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xh,qh,Yh),this._renderer.xr.enabled=Zh,t.scissorTest=!1,ul(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Fr,format:$n,colorSpace:Gs,depthBuffer:!1},r=rd(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(t,n,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l2(o)),this._blurMaterial=h2(o,t,n)}return r}_compileMaterial(t){let n=new Ne(this._lodPlanes[0],t);this._renderer.compile(n,Wh)}_sceneToCubeUV(t,n,i,r,o){let l=new fn(90,1,n,i),f=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(id),h.toneMapping=ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let y=new Zn({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new Ne(new we,y),p=!1,M=t.background;M?M.isColor&&(y.color.copy(M),t.background=null,p=!0):(y.color.copy(id),p=!0);for(let v=0;v<6;v++){let S=v%3;S===0?(l.up.set(0,f[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[v],o.y,o.z)):S===1?(l.up.set(0,0,f[v]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[v],o.z)):(l.up.set(0,f[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[v]));let E=this._cubeSize;ul(r,S*E,v>2?E:0,E,E),h.setRenderTarget(r),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=m,h.autoClear=d,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===Ws||t.mapping===Xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let o=r?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let l=this._cubeSize;ul(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Wh)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let o=1;o<r;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=sd[(r-o-1)%sd.length];this._blur(t,o-1,o,a,c)}n.autoClear=i}_blur(t,n,i,r,o){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,r,"latitudinal",o),this._halfBlur(a,t,i,i,r,"longitudinal",o)}_halfBlur(t,n,i,r,o,a,c){let l=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ne(this._lodPlanes[r],f),d=f.uniforms,m=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*Js-1),y=o/x,g=isFinite(o)?1+Math.floor(u*y):Js;g>Js&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Js}`);let p=[],M=0;for(let D=0;D<Js;++D){let T=D/y,b=Math.exp(-T*T/2);p.push(b),D===0?M+=b:D<g&&(M+=2*b)}for(let D=0;D<p.length;D++)p[D]=p[D]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let S=this._sizeLods[r],E=3*S*(r>v-Gr?r-v+Gr:0),A=4*(this._cubeSize-S);ul(n,E,A,3*S,2*S),l.setRenderTarget(n),l.render(h,Wh)}};function l2(s){let t=[],n=[],i=[],r=s,o=s-Gr+1+nd.length;for(let a=0;a<o;a++){let c=Math.pow(2,r);n.push(c);let l=1/c;a>s-Gr?l=nd[a-s+Gr-1]:a===0&&(l=0),i.push(l);let f=1/(c-2),u=-f,h=1+f,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,x=6,y=3,g=2,p=1,M=new Float32Array(y*x*m),v=new Float32Array(g*x*m),S=new Float32Array(p*x*m);for(let A=0;A<m;A++){let D=A%3*2/3-1,T=A>2?0:-1,b=[D,T,0,D+2/3,T,0,D+2/3,T+1,0,D,T,0,D+2/3,T+1,0,D,T+1,0];M.set(b,y*x*A),v.set(d,g*x*A);let _=[A,A,A,A,A,A];S.set(_,p*x*A)}let E=new rt;E.setAttribute("position",new wt(M,y)),E.setAttribute("uv",new wt(v,g)),E.setAttribute("faceIndex",new wt(S,p)),t.push(E),r>Gr&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function rd(s,t,n){let i=new qn(s,t,n);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ul(s,t,n,i,r){s.viewport.set(t,n,i,r),s.scissor.set(t,n,i,r)}function h2(s,t,n){let i=new Float32Array(Js),r=new W(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function od(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ad(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function u2(s){let t=new WeakMap,n=null;function i(c){if(c&&c.isTexture){let l=c.mapping,f=l===Tc||l===Ec,u=l===Ws||l===Xs;if(f||u){let h=t.get(c),d=h!==void 0?h.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Ai(s)),h=f?n.fromEquirectangular(c,h):n.fromCubemap(c,h),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),h.texture;if(h!==void 0)return h.texture;{let m=c.image;return f&&m&&m.height>0||u&&m&&r(m)?(n===null&&(n=new Ai(s)),h=f?n.fromEquirectangular(c):n.fromCubemap(c),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),c.addEventListener("dispose",o),h.texture):null}}}return c}function r(c){let l=0,f=6;for(let u=0;u<f;u++)c[u]!==void 0&&l++;return l===f}function o(c){let l=c.target;l.removeEventListener("dispose",o);let f=t.get(l);f!==void 0&&(t.delete(l),f.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function f2(s){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Er("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function d2(s,t,n,i){let r={},o=new WeakMap;function a(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete r[d.id];let m=o.get(d);m&&(t.remove(m),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function c(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function l(h){let d=h.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER)}function f(h){let d=[],m=h.index,x=h.attributes.position,y=0;if(m!==null){let M=m.array;y=m.version;for(let v=0,S=M.length;v<S;v+=3){let E=M[v+0],A=M[v+1],D=M[v+2];d.push(E,A,A,D,D,E)}}else if(x!==void 0){let M=x.array;y=x.version;for(let v=0,S=M.length/3-1;v<S;v+=3){let E=v+0,A=v+1,D=v+2;d.push(E,A,A,D,D,E)}}else return;let g=new(Oh(d)?mo:po)(d,1);g.version=y;let p=o.get(h);p&&t.remove(p),o.set(h,g)}function u(h){let d=o.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&f(h)}else f(h);return o.get(h)}return{get:c,update:l,getWireframeAttribute:u}}function p2(s,t,n){let i;function r(d){i=d}let o,a;function c(d){o=d.type,a=d.bytesPerElement}function l(d,m){s.drawElements(i,m,o,d*a),n.update(m,i,1)}function f(d,m,x){x!==0&&(s.drawElementsInstanced(i,m,o,d*a,x),n.update(m,i,x))}function u(d,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,d,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];n.update(g,i,1)}function h(d,m,x,y){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)f(d[p]/a,m[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,o,d,0,y,0,x);let p=0;for(let M=0;M<x;M++)p+=m[M]*y[M];n.update(p,i,1)}}this.setMode=r,this.setIndex=c,this.render=l,this.renderInstances=f,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function m2(s){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,c){switch(n.calls++,a){case s.TRIANGLES:n.triangles+=c*(o/3);break;case s.LINES:n.lines+=c*(o/2);break;case s.LINE_STRIP:n.lines+=c*(o-1);break;case s.LINE_LOOP:n.lines+=c*o;break;case s.POINTS:n.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function g2(s,t,n){let i=new WeakMap,r=new Et;function o(a,c,l){let f=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(c);if(d===void 0||d.count!==h){let b=function(){D.dispose(),i.delete(c),c.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],v=0;m===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let S=c.attributes.position.count*v,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*E*4*h),D=new uo(A,S,E,h);D.type=pi,D.needsUpdate=!0;let T=v*4;for(let _=0;_<h;_++){let R=g[_],O=p[_],H=M[_],k=S*E*4*_;for(let ee=0;ee<R.count;ee++){let oe=ee*T;m===!0&&(r.fromBufferAttribute(R,ee),A[k+oe+0]=r.x,A[k+oe+1]=r.y,A[k+oe+2]=r.z,A[k+oe+3]=0),x===!0&&(r.fromBufferAttribute(O,ee),A[k+oe+4]=r.x,A[k+oe+5]=r.y,A[k+oe+6]=r.z,A[k+oe+7]=0),y===!0&&(r.fromBufferAttribute(H,ee),A[k+oe+8]=r.x,A[k+oe+9]=r.y,A[k+oe+10]=r.z,A[k+oe+11]=H.itemSize===4?r.w:1)}}d={count:h,texture:D,size:new be(S,E)},i.set(c,d),c.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,n);else{let m=0;for(let y=0;y<f.length;y++)m+=f[y];let x=c.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",f)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function x2(s,t,n,i){let r=new WeakMap;function o(l){let f=i.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(n.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function a(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}var Ed=new on,cd=new So(1,1),Ad=new uo,Cd=new Xa,Rd=new xo,ld=[],hd=[],ud=new Float32Array(16),fd=new Float32Array(9),dd=new Float32Array(4);function Vr(s,t,n){let i=s[0];if(i<=0||i>0)return s;let r=t*n,o=ld[r];if(o===void 0&&(o=new Float32Array(r),ld[r]=o),t!==0){i.toArray(o,0);for(let a=1,c=0;a!==t;++a)c+=n,s[a].toArray(o,c)}return o}function Jt(s,t){if(s.length!==t.length)return!1;for(let n=0,i=s.length;n<i;n++)if(s[n]!==t[n])return!1;return!0}function Kt(s,t){for(let n=0,i=t.length;n<i;n++)s[n]=t[n]}function pl(s,t){let n=hd[t];n===void 0&&(n=new Int32Array(t),hd[t]=n);for(let i=0;i!==t;++i)n[i]=s.allocateTextureUnit();return n}function y2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function v2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jt(n,t))return;s.uniform2fv(this.addr,t),Kt(n,t)}}function _2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Jt(n,t))return;s.uniform3fv(this.addr,t),Kt(n,t)}}function M2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jt(n,t))return;s.uniform4fv(this.addr,t),Kt(n,t)}}function S2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;dd.set(i),s.uniformMatrix2fv(this.addr,!1,dd),Kt(n,i)}}function b2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;fd.set(i),s.uniformMatrix3fv(this.addr,!1,fd),Kt(n,i)}}function w2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;ud.set(i),s.uniformMatrix4fv(this.addr,!1,ud),Kt(n,i)}}function T2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function E2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jt(n,t))return;s.uniform2iv(this.addr,t),Kt(n,t)}}function A2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jt(n,t))return;s.uniform3iv(this.addr,t),Kt(n,t)}}function C2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jt(n,t))return;s.uniform4iv(this.addr,t),Kt(n,t)}}function R2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function I2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jt(n,t))return;s.uniform2uiv(this.addr,t),Kt(n,t)}}function P2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jt(n,t))return;s.uniform3uiv(this.addr,t),Kt(n,t)}}function D2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jt(n,t))return;s.uniform4uiv(this.addr,t),Kt(n,t)}}function L2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let o;this.type===s.SAMPLER_2D_SHADOW?(cd.compareFunction=Nh,o=cd):o=Ed,n.setTexture2D(t||o,r)}function U2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Cd,r)}function N2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||Rd,r)}function F2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Ad,r)}function B2(s){switch(s){case 5126:return y2;case 35664:return v2;case 35665:return _2;case 35666:return M2;case 35674:return S2;case 35675:return b2;case 35676:return w2;case 5124:case 35670:return T2;case 35667:case 35671:return E2;case 35668:case 35672:return A2;case 35669:case 35673:return C2;case 5125:return R2;case 36294:return I2;case 36295:return P2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return F2}}function O2(s,t){s.uniform1fv(this.addr,t)}function z2(s,t){let n=Vr(t,this.size,2);s.uniform2fv(this.addr,n)}function G2(s,t){let n=Vr(t,this.size,3);s.uniform3fv(this.addr,n)}function k2(s,t){let n=Vr(t,this.size,4);s.uniform4fv(this.addr,n)}function V2(s,t){let n=Vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function H2(s,t){let n=Vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function W2(s,t){let n=Vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function X2(s,t){s.uniform1iv(this.addr,t)}function q2(s,t){s.uniform2iv(this.addr,t)}function Y2(s,t){s.uniform3iv(this.addr,t)}function Z2(s,t){s.uniform4iv(this.addr,t)}function $2(s,t){s.uniform1uiv(this.addr,t)}function J2(s,t){s.uniform2uiv(this.addr,t)}function K2(s,t){s.uniform3uiv(this.addr,t)}function j2(s,t){s.uniform4uiv(this.addr,t)}function Q2(s,t,n){let i=this.cache,r=t.length,o=pl(n,r);Jt(i,o)||(s.uniform1iv(this.addr,o),Kt(i,o));for(let a=0;a!==r;++a)n.setTexture2D(t[a]||Ed,o[a])}function e3(s,t,n){let i=this.cache,r=t.length,o=pl(n,r);Jt(i,o)||(s.uniform1iv(this.addr,o),Kt(i,o));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||Cd,o[a])}function t3(s,t,n){let i=this.cache,r=t.length,o=pl(n,r);Jt(i,o)||(s.uniform1iv(this.addr,o),Kt(i,o));for(let a=0;a!==r;++a)n.setTextureCube(t[a]||Rd,o[a])}function n3(s,t,n){let i=this.cache,r=t.length,o=pl(n,r);Jt(i,o)||(s.uniform1iv(this.addr,o),Kt(i,o));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||Ad,o[a])}function i3(s){switch(s){case 5126:return O2;case 35664:return z2;case 35665:return G2;case 35666:return k2;case 35674:return V2;case 35675:return H2;case 35676:return W2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return $2;case 36294:return J2;case 36295:return K2;case 36296:return j2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return e3;case 35680:case 36300:case 36308:case 36293:return t3;case 36289:case 36303:case 36311:case 36292:return n3}}var Jh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=B2(n.type)}},Kh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=i3(n.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let c=r[o];c.setValue(t,n[c.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function pd(s,t){s.seq.push(t),s.map[t.id]=t}function s3(s,t,n){let i=s.name,r=i.length;for($h.lastIndex=0;;){let o=$h.exec(i),a=$h.lastIndex,c=o[1],l=o[2]==="]",f=o[3];if(l&&(c=c|0),f===void 0||f==="["&&a+2===r){pd(n,f===void 0?new Jh(c,s,t):new Kh(c,s,t));break}else{let h=n.map[c];h===void 0&&(h=new jh(c),pd(n,h)),n=h}}}var kr=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),a=t.getUniformLocation(n,o.name);s3(o,a,this)}}setValue(t,n,i,r){let o=this.map[n];o!==void 0&&o.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let o=0,a=n.length;o!==a;++o){let c=n[o],l=i[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];a.id in n&&i.push(a)}return i}};function md(s,t,n){let i=s.createShader(t);return s.shaderSource(i,n),s.compileShader(i),i}var r3=37297,o3=0;function a3(s,t){let n=s.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=r;a<o;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${n[a]}`)}return i.join(`
`)}var gd=new lt;function c3(s){pt._getMatrix(gd,pt.workingColorSpace,s);let t=`mat3( ${gd.elements.map(n=>n.toFixed(4))} )`;switch(pt.getTransfer(s)){case lo:return[t,"LinearTransferOETF"];case _t:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xd(s,t,n){let i=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+a3(s.getShaderSource(t),c)}else return o}function l3(s,t){let n=c3(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function h3(s,t){let n;switch(t){case Rf:n="Linear";break;case If:n="Reinhard";break;case Pf:n="Cineon";break;case wc:n="ACESFilmic";break;case Lf:n="AgX";break;case Uf:n="Neutral";break;case Df:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var fl=new W;function u3(){pt.getLuminanceCoefficients(fl);let s=fl.x.toFixed(4),t=fl.y.toFixed(4),n=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function d3(s){let t=[];for(let n in s){let i=s[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function p3(s,t){let n={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=s.getActiveAttrib(t,r),a=o.name,c=1;o.type===s.FLOAT_MAT2&&(c=2),o.type===s.FLOAT_MAT3&&(c=3),o.type===s.FLOAT_MAT4&&(c=4),n[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:c}}return n}function Ho(s){return s!==""}function yd(s,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(s){return s.replace(m3,x3)}var g3=new Map;function x3(s,t){let n=ct[t];if(n===void 0){let i=g3.get(t);if(i!==void 0)n=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qh(n)}var y3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(s){return s.replace(y3,v3)}function v3(s,t,n,i){let r="";for(let o=parseInt(t);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Md(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function _3(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function M3(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S3(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function b3(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Th:t="ENVMAP_BLENDING_MULTIPLY";break;case Af:t="ENVMAP_BLENDING_MIX";break;case Cf:t="ENVMAP_BLENDING_ADD";break}return t}function w3(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function T3(s,t,n,i){let r=s.getContext(),o=n.defines,a=n.vertexShader,c=n.fragmentShader,l=_3(n),f=M3(n),u=S3(n),h=b3(n),d=w3(n),m=f3(n),x=d3(o),y=r.createProgram(),g,p,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Ho).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(g=[Md(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[Md(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ji?"#define TONE_MAPPING":"",n.toneMapping!==ji?ct.tonemapping_pars_fragment:"",n.toneMapping!==ji?h3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,l3("linearToOutputTexel",n.outputColorSpace),u3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ho).join(`
`)),a=Qh(a),a=yd(a,n),a=vd(a,n),c=Qh(c),c=yd(c,n),c=vd(c,n),a=_d(a),c=_d(c),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+g+a,S=M+p+c,E=md(r,r.VERTEX_SHADER,v),A=md(r,r.FRAGMENT_SHADER,S);r.attachShader(y,E),r.attachShader(y,A),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function D(R){if(s.debug.checkShaderErrors){let O=r.getProgramInfoLog(y)||"",H=r.getShaderInfoLog(E)||"",k=r.getShaderInfoLog(A)||"",ee=O.trim(),oe=H.trim(),ye=k.trim(),ie=!0,Ae=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(ie=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,y,E,A);else{let $=xd(r,E,"vertex"),J=xd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+ee+`
`+$+`
`+J)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(oe===""||ye==="")&&(Ae=!1);Ae&&(R.diagnostics={runnable:ie,programLog:ee,vertexShader:{log:oe,prefix:g},fragmentShader:{log:ye,prefix:p}})}r.deleteShader(E),r.deleteShader(A),T=new kr(r,y),b=p3(r,y)}let T;this.getUniforms=function(){return T===void 0&&D(this),T};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,r3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o3++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=A,this}var E3=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new tu(t),n.set(t,i)),i}},tu=class{constructor(t){this.id=E3++,this.code=t,this.usedTimes=0}};function A3(s,t,n,i,r,o,a){let c=new fo,l=new eu,f=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return f.add(b),b===0?"uv":`uv${b}`}function g(b,_,R,O,H){let k=O.fog,ee=H.geometry,oe=b.isMeshStandardMaterial?O.environment:null,ye=(b.isMeshStandardMaterial?n:t).get(b.envMap||oe),ie=ye&&ye.mapping===Bo?ye.image.height:null,Ae=x[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let $=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,J=$!==void 0?$.length:0,K=0;ee.morphAttributes.position!==void 0&&(K=1),ee.morphAttributes.normal!==void 0&&(K=2),ee.morphAttributes.color!==void 0&&(K=3);let ge,L,X,U;if(Ae){let xt=Ei[Ae];ge=xt.vertexShader,L=xt.fragmentShader}else ge=b.vertexShader,L=b.fragmentShader,l.update(b),X=l.getVertexShaderID(b),U=l.getFragmentShaderID(b);let q=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),pe=H.isInstancedMesh===!0,ce=H.isBatchedMesh===!0,Pe=!!b.map,De=!!b.matcap,P=!!ye,he=!!b.aoMap,ae=!!b.lightMap,Z=!!b.bumpMap,ne=!!b.normalMap,ve=!!b.displacementMap,Me=!!b.emissiveMap,Te=!!b.metalnessMap,Ze=!!b.roughnessMap,Je=b.anisotropy>0,N=b.clearcoat>0,w=b.dispersion>0,j=b.iridescence>0,C=b.sheen>0,G=b.transmission>0,F=Je&&!!b.anisotropyMap,re=N&&!!b.clearcoatMap,le=N&&!!b.clearcoatNormalMap,Re=N&&!!b.clearcoatRoughnessMap,B=j&&!!b.iridescenceMap,V=j&&!!b.iridescenceThicknessMap,Y=C&&!!b.sheenColorMap,ue=C&&!!b.sheenRoughnessMap,_e=!!b.specularMap,se=!!b.specularColorMap,Be=!!b.specularIntensityMap,z=G&&!!b.transmissionMap,xe=G&&!!b.thicknessMap,Ie=!!b.gradientMap,Ce=!!b.alphaMap,Ee=b.alphaTest>0,Se=!!b.alphaHash,We=!!b.extensions,it=ji;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(it=s.toneMapping);let gt={shaderID:Ae,shaderType:b.type,shaderName:b.name,vertexShader:ge,fragmentShader:L,defines:b.defines,customVertexShaderID:X,customFragmentShaderID:U,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:ce,batchingColor:ce&&H._colorsTexture!==null,instancing:pe,instancingColor:pe&&H.instanceColor!==null,instancingMorph:pe&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Gs,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:De,envMap:P,envMapMode:P&&ye.mapping,envMapCubeUVHeight:ie,aoMap:he,lightMap:ae,bumpMap:Z,normalMap:ne,displacementMap:d&&ve,emissiveMap:Me,normalMapObjectSpace:ne&&b.normalMapType===Of,normalMapTangentSpace:ne&&b.normalMapType===Uh,metalnessMap:Te,roughnessMap:Ze,anisotropy:Je,anisotropyMap:F,clearcoat:N,clearcoatMap:re,clearcoatNormalMap:le,clearcoatRoughnessMap:Re,dispersion:w,iridescence:j,iridescenceMap:B,iridescenceThicknessMap:V,sheen:C,sheenColorMap:Y,sheenRoughnessMap:ue,specularMap:_e,specularColorMap:se,specularIntensityMap:Be,transmission:G,transmissionMap:z,thicknessMap:xe,gradientMap:Ie,opaque:b.transparent===!1&&b.blending===Os&&b.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ee,alphaHash:Se,combine:b.combine,mapUv:Pe&&y(b.map.channel),aoMapUv:he&&y(b.aoMap.channel),lightMapUv:ae&&y(b.lightMap.channel),bumpMapUv:Z&&y(b.bumpMap.channel),normalMapUv:ne&&y(b.normalMap.channel),displacementMapUv:ve&&y(b.displacementMap.channel),emissiveMapUv:Me&&y(b.emissiveMap.channel),metalnessMapUv:Te&&y(b.metalnessMap.channel),roughnessMapUv:Ze&&y(b.roughnessMap.channel),anisotropyMapUv:F&&y(b.anisotropyMap.channel),clearcoatMapUv:re&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:V&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:ue&&y(b.sheenRoughnessMap.channel),specularMapUv:_e&&y(b.specularMap.channel),specularColorMapUv:se&&y(b.specularColorMap.channel),specularIntensityMapUv:Be&&y(b.specularIntensityMap.channel),transmissionMapUv:z&&y(b.transmissionMap.channel),thicknessMapUv:xe&&y(b.thicknessMap.channel),alphaMapUv:Ce&&y(b.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(ne||Je),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ee.attributes.uv&&(Pe||Ce),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:H.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:Me&&b.emissiveMap.isVideoTexture===!0&&pt.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ut,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gt.vertexUv1s=f.has(1),gt.vertexUv2s=f.has(2),gt.vertexUv3s=f.has(3),f.clear(),gt}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(_,b),v(_,b),_.push(s.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function v(b,_){c.disableAll(),_.supportsVertexTextures&&c.enable(0),_.instancing&&c.enable(1),_.instancingColor&&c.enable(2),_.instancingMorph&&c.enable(3),_.matcap&&c.enable(4),_.envMap&&c.enable(5),_.normalMapObjectSpace&&c.enable(6),_.normalMapTangentSpace&&c.enable(7),_.clearcoat&&c.enable(8),_.iridescence&&c.enable(9),_.alphaTest&&c.enable(10),_.vertexColors&&c.enable(11),_.vertexAlphas&&c.enable(12),_.vertexUv1s&&c.enable(13),_.vertexUv2s&&c.enable(14),_.vertexUv3s&&c.enable(15),_.vertexTangents&&c.enable(16),_.anisotropy&&c.enable(17),_.alphaHash&&c.enable(18),_.batching&&c.enable(19),_.dispersion&&c.enable(20),_.batchingColor&&c.enable(21),_.gradientMap&&c.enable(22),b.push(c.mask),c.disableAll(),_.fog&&c.enable(0),_.useFog&&c.enable(1),_.flatShading&&c.enable(2),_.logarithmicDepthBuffer&&c.enable(3),_.reversedDepthBuffer&&c.enable(4),_.skinning&&c.enable(5),_.morphTargets&&c.enable(6),_.morphNormals&&c.enable(7),_.morphColors&&c.enable(8),_.premultipliedAlpha&&c.enable(9),_.shadowMapEnabled&&c.enable(10),_.doubleSided&&c.enable(11),_.flipSided&&c.enable(12),_.useDepthPacking&&c.enable(13),_.dithering&&c.enable(14),_.transmission&&c.enable(15),_.sheen&&c.enable(16),_.opaque&&c.enable(17),_.pointsUvs&&c.enable(18),_.decodeVideoTexture&&c.enable(19),_.decodeVideoTextureEmissive&&c.enable(20),_.alphaToCoverage&&c.enable(21),b.push(c.mask)}function S(b){let _=x[b.type],R;if(_){let O=Ei[_];R=$f.clone(O.uniforms)}else R=b.uniforms;return R}function E(b,_){let R;for(let O=0,H=u.length;O<H;O++){let k=u[O];if(k.cacheKey===_){R=k,++R.usedTimes;break}}return R===void 0&&(R=new T3(s,_,b,o),u.push(R)),R}function A(b){if(--b.usedTimes===0){let _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),b.destroy()}}function D(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:D,programs:u,dispose:T}}function C3(){let s=new WeakMap;function t(a){return s.has(a)}function n(a){let c=s.get(a);return c===void 0&&(c={},s.set(a,c)),c}function i(a){s.delete(a)}function r(a,c,l){s.get(a)[c]=l}function o(){s=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:o}}function R3(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Sd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bd(){let s=[],t=0,n=[],i=[],r=[];function o(){t=0,n.length=0,i.length=0,r.length=0}function a(h,d,m,x,y,g){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:m,groupOrder:x,renderOrder:h.renderOrder,z:y,group:g},s[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=m,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=y,p.group=g),t++,p}function c(h,d,m,x,y,g){let p=a(h,d,m,x,y,g);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):n.push(p)}function l(h,d,m,x,y,g){let p=a(h,d,m,x,y,g);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):n.unshift(p)}function f(h,d){n.length>1&&n.sort(h||R3),i.length>1&&i.sort(d||Sd),r.length>1&&r.sort(d||Sd)}function u(){for(let h=t,d=s.length;h<d;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:c,unshift:l,finish:u,sort:f}}function I3(){let s=new WeakMap;function t(i,r){let o=s.get(i),a;return o===void 0?(a=new bd,s.set(i,[a])):r>=o.length?(a=new bd,o.push(a)):a=o[r],a}function n(){s=new WeakMap}return{get:t,dispose:n}}function P3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new W,color:new ze};break;case"SpotLight":n={position:new W,direction:new W,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":n={color:new ze,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=n,n}}}function D3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}var L3=0;function U3(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function N3(s){let t=new P3,n=D3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new W);let r=new W,o=new nt,a=new nt;function c(f){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,x=0,y=0,g=0,p=0,M=0,v=0,S=0,E=0,A=0,D=0;f.sort(U3);for(let b=0,_=f.length;b<_;b++){let R=f[b],O=R.color,H=R.intensity,k=R.distance,ee=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=O.r*H,h+=O.g*H,d+=O.b*H;else if(R.isLightProbe){for(let oe=0;oe<9;oe++)i.probe[oe].addScaledVector(R.sh.coefficients[oe],H);D++}else if(R.isDirectionalLight){let oe=t.get(R);if(oe.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ye=R.shadow,ie=n.get(R);ie.shadowIntensity=ye.intensity,ie.shadowBias=ye.bias,ie.shadowNormalBias=ye.normalBias,ie.shadowRadius=ye.radius,ie.shadowMapSize=ye.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=ee,i.directionalShadowMatrix[m]=R.shadow.matrix,M++}i.directional[m]=oe,m++}else if(R.isSpotLight){let oe=t.get(R);oe.position.setFromMatrixPosition(R.matrixWorld),oe.color.copy(O).multiplyScalar(H),oe.distance=k,oe.coneCos=Math.cos(R.angle),oe.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),oe.decay=R.decay,i.spot[y]=oe;let ye=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,ye.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[y]=ye.matrix,R.castShadow){let ie=n.get(R);ie.shadowIntensity=ye.intensity,ie.shadowBias=ye.bias,ie.shadowNormalBias=ye.normalBias,ie.shadowRadius=ye.radius,ie.shadowMapSize=ye.mapSize,i.spotShadow[y]=ie,i.spotShadowMap[y]=ee,S++}y++}else if(R.isRectAreaLight){let oe=t.get(R);oe.color.copy(O).multiplyScalar(H),oe.halfWidth.set(R.width*.5,0,0),oe.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=oe,g++}else if(R.isPointLight){let oe=t.get(R);if(oe.color.copy(R.color).multiplyScalar(R.intensity),oe.distance=R.distance,oe.decay=R.decay,R.castShadow){let ye=R.shadow,ie=n.get(R);ie.shadowIntensity=ye.intensity,ie.shadowBias=ye.bias,ie.shadowNormalBias=ye.normalBias,ie.shadowRadius=ye.radius,ie.shadowMapSize=ye.mapSize,ie.shadowCameraNear=ye.camera.near,ie.shadowCameraFar=ye.camera.far,i.pointShadow[x]=ie,i.pointShadowMap[x]=ee,i.pointShadowMatrix[x]=R.shadow.matrix,v++}i.point[x]=oe,x++}else if(R.isHemisphereLight){let oe=t.get(R);oe.skyColor.copy(R.color).multiplyScalar(H),oe.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[p]=oe,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==m||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==M||T.numPointShadows!==v||T.numSpotShadows!==S||T.numSpotMaps!==E||T.numLightProbes!==D)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=S+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=D,T.directionalLength=m,T.pointLength=x,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=M,T.numPointShadows=v,T.numSpotShadows=S,T.numSpotMaps=E,T.numLightProbes=D,i.version=L3++)}function l(f,u){let h=0,d=0,m=0,x=0,y=0,g=u.matrixWorldInverse;for(let p=0,M=f.length;p<M;p++){let v=f[p];if(v.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),h++}else if(v.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),a.identity(),o.copy(v.matrixWorld),o.premultiply(g),a.extractRotation(o),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let S=i.hemi[y];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),y++}}}return{setup:c,setupView:l,state:i}}function wd(s){let t=new N3(s),n=[],i=[];function r(u){f.camera=u,n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(){t.setup(n)}function l(u){t.setupView(n,u)}let f={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function F3(s){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new wd(s),t.set(r,[c])):o>=a.length?(c=new wd(s),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var B3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O3=`uniform sampler2D shadow_pass;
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
}`;function z3(s,t,n){let i=new ys,r=new be,o=new be,a=new Et,c=new sc({depthPacking:Bf}),l=new rc,f={},u=n.maxTextureSize,h={[Wi]:$t,[$t]:Wi,[ut]:ut},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:B3,fragmentShader:O3}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new rt;x.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(A,D,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let b=s.getRenderTarget(),_=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==Ti&&this.type===Ti,k=p===Ti&&this.type!==Ti;for(let ee=0,oe=A.length;ee<oe;ee++){let ye=A[ee],ie=ye.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",ye,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;r.copy(ie.mapSize);let Ae=ie.getFrameExtents();if(r.multiply(Ae),o.copy(ie.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/Ae.x),r.x=o.x*Ae.x,ie.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/Ae.y),r.y=o.y*Ae.y,ie.mapSize.y=o.y)),ie.map===null||H===!0||k===!0){let J=this.type!==Ti?{minFilter:dn,magFilter:dn}:{};ie.map!==null&&ie.map.dispose(),ie.map=new qn(r.x,r.y,J),ie.map.texture.name=ye.name+".shadowMap",ie.camera.updateProjectionMatrix()}s.setRenderTarget(ie.map),s.clear();let $=ie.getViewportCount();for(let J=0;J<$;J++){let K=ie.getViewport(J);a.set(o.x*K.x,o.y*K.y,o.x*K.z,o.y*K.w),O.viewport(a),ie.updateMatrices(ye,J),i=ie.getFrustum(),S(D,T,ie.camera,ye,this.type)}ie.isPointLightShadow!==!0&&this.type===Ti&&M(ie,T),ie.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,_,R)};function M(A,D){let T=t.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(D,null,T,d,y,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(D,null,T,m,y,null)}function v(A,D,T,b){let _=null,R=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)_=R;else if(_=T.isPointLight===!0?l:c,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let O=_.uuid,H=D.uuid,k=f[O];k===void 0&&(k={},f[O]=k);let ee=k[H];ee===void 0&&(ee=_.clone(),k[H]=ee,D.addEventListener("dispose",E)),_=ee}if(_.visible=D.visible,_.wireframe=D.wireframe,b===Ti?_.side=D.shadowSide!==null?D.shadowSide:D.side:_.side=D.shadowSide!==null?D.shadowSide:h[D.side],_.alphaMap=D.alphaMap,_.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,_.map=D.map,_.clipShadows=D.clipShadows,_.clippingPlanes=D.clippingPlanes,_.clipIntersection=D.clipIntersection,_.displacementMap=D.displacementMap,_.displacementScale=D.displacementScale,_.displacementBias=D.displacementBias,_.wireframeLinewidth=D.wireframeLinewidth,_.linewidth=D.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=s.properties.get(_);O.light=T}return _}function S(A,D,T,b,_){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Ti)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let H=t.update(A),k=A.material;if(Array.isArray(k)){let ee=H.groups;for(let oe=0,ye=ee.length;oe<ye;oe++){let ie=ee[oe],Ae=k[ie.materialIndex];if(Ae&&Ae.visible){let $=v(A,Ae,b,_);A.onBeforeShadow(s,A,D,T,H,$,ie),s.renderBufferDirect(T,null,H,$,A,ie),A.onAfterShadow(s,A,D,T,H,$,ie)}}}else if(k.visible){let ee=v(A,k,b,_);A.onBeforeShadow(s,A,D,T,H,ee,null),s.renderBufferDirect(T,null,H,ee,A,null),A.onAfterShadow(s,A,D,T,H,ee,null)}}let O=A.children;for(let H=0,k=O.length;H<k;H++)S(O[H],D,T,b,_)}function E(A){A.target.removeEventListener("dispose",E);for(let T in f){let b=f[T],_=A.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var G3={[xc]:yc,[vc]:Sc,[_c]:bc,[zs]:Mc,[yc]:xc,[Sc]:vc,[bc]:_c,[Mc]:zs};function k3(s,t){function n(){let z=!1,xe=new Et,Ie=null,Ce=new Et(0,0,0,0);return{setMask:function(Ee){Ie!==Ee&&!z&&(s.colorMask(Ee,Ee,Ee,Ee),Ie=Ee)},setLocked:function(Ee){z=Ee},setClear:function(Ee,Se,We,it,gt){gt===!0&&(Ee*=it,Se*=it,We*=it),xe.set(Ee,Se,We,it),Ce.equals(xe)===!1&&(s.clearColor(Ee,Se,We,it),Ce.copy(xe))},reset:function(){z=!1,Ie=null,Ce.set(-1,0,0,0)}}}function i(){let z=!1,xe=!1,Ie=null,Ce=null,Ee=null;return{setReversed:function(Se){if(xe!==Se){let We=t.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),xe=Se;let it=Ee;Ee=null,this.setClear(it)}},getReversed:function(){return xe},setTest:function(Se){Se?q(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(Se){Ie!==Se&&!z&&(s.depthMask(Se),Ie=Se)},setFunc:function(Se){if(xe&&(Se=G3[Se]),Ce!==Se){switch(Se){case xc:s.depthFunc(s.NEVER);break;case yc:s.depthFunc(s.ALWAYS);break;case vc:s.depthFunc(s.LESS);break;case zs:s.depthFunc(s.LEQUAL);break;case _c:s.depthFunc(s.EQUAL);break;case Mc:s.depthFunc(s.GEQUAL);break;case Sc:s.depthFunc(s.GREATER);break;case bc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=Se}},setLocked:function(Se){z=Se},setClear:function(Se){Ee!==Se&&(xe&&(Se=1-Se),s.clearDepth(Se),Ee=Se)},reset:function(){z=!1,Ie=null,Ce=null,Ee=null,xe=!1}}}function r(){let z=!1,xe=null,Ie=null,Ce=null,Ee=null,Se=null,We=null,it=null,gt=null;return{setTest:function(xt){z||(xt?q(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(xt){xe!==xt&&!z&&(s.stencilMask(xt),xe=xt)},setFunc:function(xt,Ni,yi){(Ie!==xt||Ce!==Ni||Ee!==yi)&&(s.stencilFunc(xt,Ni,yi),Ie=xt,Ce=Ni,Ee=yi)},setOp:function(xt,Ni,yi){(Se!==xt||We!==Ni||it!==yi)&&(s.stencilOp(xt,Ni,yi),Se=xt,We=Ni,it=yi)},setLocked:function(xt){z=xt},setClear:function(xt){gt!==xt&&(s.clearStencil(xt),gt=xt)},reset:function(){z=!1,xe=null,Ie=null,Ce=null,Ee=null,Se=null,We=null,it=null,gt=null}}}let o=new n,a=new i,c=new r,l=new WeakMap,f=new WeakMap,u={},h={},d=new WeakMap,m=[],x=null,y=!1,g=null,p=null,M=null,v=null,S=null,E=null,A=null,D=new ze(0,0,0),T=0,b=!1,_=null,R=null,O=null,H=null,k=null,ee=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,ye=0,ie=s.getParameter(s.VERSION);ie.indexOf("WebGL")!==-1?(ye=parseFloat(/^WebGL (\d)/.exec(ie)[1]),oe=ye>=1):ie.indexOf("OpenGL ES")!==-1&&(ye=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),oe=ye>=2);let Ae=null,$={},J=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),ge=new Et().fromArray(J),L=new Et().fromArray(K);function X(z,xe,Ie,Ce){let Ee=new Uint8Array(4),Se=s.createTexture();s.bindTexture(z,Se),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let We=0;We<Ie;We++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(xe,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(xe+We,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Se}let U={};U[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),U[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),U[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),q(s.DEPTH_TEST),a.setFunc(zs),Z(!1),ne(Mh),q(s.CULL_FACE),he(Ji);function q(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function fe(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function pe(z,xe){return h[z]!==xe?(s.bindFramebuffer(z,xe),h[z]=xe,z===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=xe),z===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=xe),!0):!1}function ce(z,xe){let Ie=m,Ce=!1;if(z){Ie=d.get(xe),Ie===void 0&&(Ie=[],d.set(xe,Ie));let Ee=z.textures;if(Ie.length!==Ee.length||Ie[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,We=Ee.length;Se<We;Se++)Ie[Se]=s.COLOR_ATTACHMENT0+Se;Ie.length=Ee.length,Ce=!0}}else Ie[0]!==s.BACK&&(Ie[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(Ie)}function Pe(z){return x!==z?(s.useProgram(z),x=z,!0):!1}let De={[ms]:s.FUNC_ADD,[hf]:s.FUNC_SUBTRACT,[uf]:s.FUNC_REVERSE_SUBTRACT};De[ff]=s.MIN,De[df]=s.MAX;let P={[pf]:s.ZERO,[mf]:s.ONE,[gf]:s.SRC_COLOR,[Ba]:s.SRC_ALPHA,[Sf]:s.SRC_ALPHA_SATURATE,[_f]:s.DST_COLOR,[yf]:s.DST_ALPHA,[xf]:s.ONE_MINUS_SRC_COLOR,[Oa]:s.ONE_MINUS_SRC_ALPHA,[Mf]:s.ONE_MINUS_DST_COLOR,[vf]:s.ONE_MINUS_DST_ALPHA,[bf]:s.CONSTANT_COLOR,[wf]:s.ONE_MINUS_CONSTANT_COLOR,[Tf]:s.CONSTANT_ALPHA,[Ef]:s.ONE_MINUS_CONSTANT_ALPHA};function he(z,xe,Ie,Ce,Ee,Se,We,it,gt,xt){if(z===Ji){y===!0&&(fe(s.BLEND),y=!1);return}if(y===!1&&(q(s.BLEND),y=!0),z!==lf){if(z!==g||xt!==b){if((p!==ms||S!==ms)&&(s.blendEquation(s.FUNC_ADD),p=ms,S=ms),xt)switch(z){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ki:s.blendFunc(s.ONE,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,v=null,E=null,A=null,D.set(0,0,0),T=0,g=z,b=xt}return}Ee=Ee||xe,Se=Se||Ie,We=We||Ce,(xe!==p||Ee!==S)&&(s.blendEquationSeparate(De[xe],De[Ee]),p=xe,S=Ee),(Ie!==M||Ce!==v||Se!==E||We!==A)&&(s.blendFuncSeparate(P[Ie],P[Ce],P[Se],P[We]),M=Ie,v=Ce,E=Se,A=We),(it.equals(D)===!1||gt!==T)&&(s.blendColor(it.r,it.g,it.b,gt),D.copy(it),T=gt),g=z,b=!1}function ae(z,xe){z.side===ut?fe(s.CULL_FACE):q(s.CULL_FACE);let Ie=z.side===$t;xe&&(Ie=!Ie),Z(Ie),z.blending===Os&&z.transparent===!1?he(Ji):he(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),o.setMask(z.colorWrite);let Ce=z.stencilWrite;c.setTest(Ce),Ce&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Me(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(z){_!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),_=z)}function ne(z){z!==af?(q(s.CULL_FACE),z!==R&&(z===Mh?s.cullFace(s.BACK):z===cf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),R=z}function ve(z){z!==O&&(oe&&s.lineWidth(z),O=z)}function Me(z,xe,Ie){z?(q(s.POLYGON_OFFSET_FILL),(H!==xe||k!==Ie)&&(s.polygonOffset(xe,Ie),H=xe,k=Ie)):fe(s.POLYGON_OFFSET_FILL)}function Te(z){z?q(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function Ze(z){z===void 0&&(z=s.TEXTURE0+ee-1),Ae!==z&&(s.activeTexture(z),Ae=z)}function Je(z,xe,Ie){Ie===void 0&&(Ae===null?Ie=s.TEXTURE0+ee-1:Ie=Ae);let Ce=$[Ie];Ce===void 0&&(Ce={type:void 0,texture:void 0},$[Ie]=Ce),(Ce.type!==z||Ce.texture!==xe)&&(Ae!==Ie&&(s.activeTexture(Ie),Ae=Ie),s.bindTexture(z,xe||U[z]),Ce.type=z,Ce.texture=xe)}function N(){let z=$[Ae];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function C(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function F(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function B(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(z){ge.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),ge.copy(z))}function ue(z){L.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),L.copy(z))}function _e(z,xe){let Ie=f.get(xe);Ie===void 0&&(Ie=new WeakMap,f.set(xe,Ie));let Ce=Ie.get(z);Ce===void 0&&(Ce=s.getUniformBlockIndex(xe,z.name),Ie.set(z,Ce))}function se(z,xe){let Ce=f.get(xe).get(z);l.get(xe)!==Ce&&(s.uniformBlockBinding(xe,Ce,z.__bindingPointIndex),l.set(xe,Ce))}function Be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Ae=null,$={},h={},d=new WeakMap,m=[],x=null,y=!1,g=null,p=null,M=null,v=null,S=null,E=null,A=null,D=new ze(0,0,0),T=0,b=!1,_=null,R=null,O=null,H=null,k=null,ge.set(0,0,s.canvas.width,s.canvas.height),L.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:q,disable:fe,bindFramebuffer:pe,drawBuffers:ce,useProgram:Pe,setBlending:he,setMaterial:ae,setFlipSided:Z,setCullFace:ne,setLineWidth:ve,setPolygonOffset:Me,setScissorTest:Te,activeTexture:Ze,bindTexture:Je,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:j,texImage2D:B,texImage3D:V,updateUBOMapping:_e,uniformBlockBinding:se,texStorage2D:le,texStorage3D:Re,texSubImage2D:C,texSubImage3D:G,compressedTexSubImage2D:F,compressedTexSubImage3D:re,scissor:Y,viewport:ue,reset:Be}}function V3(s,t,n,i,r,o,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new be,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return m?new OffscreenCanvas(N,w):Tr("canvas")}function y(N,w,j){let C=1,G=Je(N);if((G.width>j||G.height>j)&&(C=j/Math.max(G.width,G.height)),C<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let F=Math.floor(C*G.width),re=Math.floor(C*G.height);h===void 0&&(h=x(F,re));let le=w?x(F,re):h;return le.width=F,le.height=re,le.getContext("2d").drawImage(N,0,0,F,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+F+"x"+re+")."),le}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(N,w,j,C,G=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let F=w;if(w===s.RED&&(j===s.FLOAT&&(F=s.R32F),j===s.HALF_FLOAT&&(F=s.R16F),j===s.UNSIGNED_BYTE&&(F=s.R8)),w===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(F=s.R8UI),j===s.UNSIGNED_SHORT&&(F=s.R16UI),j===s.UNSIGNED_INT&&(F=s.R32UI),j===s.BYTE&&(F=s.R8I),j===s.SHORT&&(F=s.R16I),j===s.INT&&(F=s.R32I)),w===s.RG&&(j===s.FLOAT&&(F=s.RG32F),j===s.HALF_FLOAT&&(F=s.RG16F),j===s.UNSIGNED_BYTE&&(F=s.RG8)),w===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(F=s.RG8UI),j===s.UNSIGNED_SHORT&&(F=s.RG16UI),j===s.UNSIGNED_INT&&(F=s.RG32UI),j===s.BYTE&&(F=s.RG8I),j===s.SHORT&&(F=s.RG16I),j===s.INT&&(F=s.RG32I)),w===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(F=s.RGB8UI),j===s.UNSIGNED_SHORT&&(F=s.RGB16UI),j===s.UNSIGNED_INT&&(F=s.RGB32UI),j===s.BYTE&&(F=s.RGB8I),j===s.SHORT&&(F=s.RGB16I),j===s.INT&&(F=s.RGB32I)),w===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(F=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(F=s.RGBA16UI),j===s.UNSIGNED_INT&&(F=s.RGBA32UI),j===s.BYTE&&(F=s.RGBA8I),j===s.SHORT&&(F=s.RGBA16I),j===s.INT&&(F=s.RGBA32I)),w===s.RGB&&(j===s.UNSIGNED_INT_5_9_9_9_REV&&(F=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(F=s.R11F_G11F_B10F)),w===s.RGBA){let re=G?lo:pt.getTransfer(C);j===s.FLOAT&&(F=s.RGBA32F),j===s.HALF_FLOAT&&(F=s.RGBA16F),j===s.UNSIGNED_BYTE&&(F=re===_t?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(F=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(F=s.RGB5_A1)}return(F===s.R16F||F===s.R32F||F===s.RG16F||F===s.RG32F||F===s.RGBA16F||F===s.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function S(N,w){let j;return N?w===null||w===ws||w===Br?j=s.DEPTH24_STENCIL8:w===pi?j=s.DEPTH32F_STENCIL8:w===Nr&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ws||w===Br?j=s.DEPTH_COMPONENT24:w===pi?j=s.DEPTH_COMPONENT32F:w===Nr&&(j=s.DEPTH_COMPONENT16),j}function E(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==dn&&N.minFilter!==hi?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function A(N){let w=N.target;w.removeEventListener("dispose",A),T(w),w.isVideoTexture&&u.delete(w)}function D(N){let w=N.target;w.removeEventListener("dispose",D),_(w)}function T(N){let w=i.get(N);if(w.__webglInit===void 0)return;let j=N.source,C=d.get(j);if(C){let G=C[w.__cacheKey];G.usedTimes--,G.usedTimes===0&&b(N),Object.keys(C).length===0&&d.delete(j)}i.remove(N)}function b(N){let w=i.get(N);s.deleteTexture(w.__webglTexture);let j=N.source,C=d.get(j);delete C[w.__cacheKey],a.memory.textures--}function _(N){let w=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(w.__webglFramebuffer[C]))for(let G=0;G<w.__webglFramebuffer[C].length;G++)s.deleteFramebuffer(w.__webglFramebuffer[C][G]);else s.deleteFramebuffer(w.__webglFramebuffer[C]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[C])}else{if(Array.isArray(w.__webglFramebuffer))for(let C=0;C<w.__webglFramebuffer.length;C++)s.deleteFramebuffer(w.__webglFramebuffer[C]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let C=0;C<w.__webglColorRenderbuffer.length;C++)w.__webglColorRenderbuffer[C]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[C]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let j=N.textures;for(let C=0,G=j.length;C<G;C++){let F=i.get(j[C]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),a.memory.textures--),i.remove(j[C])}i.remove(N)}let R=0;function O(){R=0}function H(){let N=R;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),R+=1,N}function k(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function ee(N,w){let j=i.get(N);if(N.isVideoTexture&&Te(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let C=N.image;if(C===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(C.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(j,N,w);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+w)}function oe(N,w){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){U(j,N,w);return}n.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+w)}function ye(N,w){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){U(j,N,w);return}n.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+w)}function ie(N,w){let j=i.get(N);if(N.version>0&&j.__version!==N.version){q(j,N,w);return}n.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+w)}let Ae={[gs]:s.REPEAT,[ps]:s.CLAMP_TO_EDGE,[za]:s.MIRRORED_REPEAT},$={[dn]:s.NEAREST,[Nf]:s.NEAREST_MIPMAP_NEAREST,[Oo]:s.NEAREST_MIPMAP_LINEAR,[hi]:s.LINEAR,[Ac]:s.LINEAR_MIPMAP_NEAREST,[bs]:s.LINEAR_MIPMAP_LINEAR},J={[zf]:s.NEVER,[Xf]:s.ALWAYS,[Gf]:s.LESS,[Nh]:s.LEQUAL,[kf]:s.EQUAL,[Wf]:s.GEQUAL,[Vf]:s.GREATER,[Hf]:s.NOTEQUAL};function K(N,w){if(w.type===pi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===hi||w.magFilter===Ac||w.magFilter===Oo||w.magFilter===bs||w.minFilter===hi||w.minFilter===Ac||w.minFilter===Oo||w.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,Ae[w.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Ae[w.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Ae[w.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,$[w.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===dn||w.minFilter!==Oo&&w.minFilter!==bs||w.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ge(N,w){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",A));let C=w.source,G=d.get(C);G===void 0&&(G={},d.set(C,G));let F=k(w);if(F!==N.__cacheKey){G[F]===void 0&&(G[F]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),G[F].usedTimes++;let re=G[N.__cacheKey];re!==void 0&&(G[N.__cacheKey].usedTimes--,re.usedTimes===0&&b(w)),N.__cacheKey=F,N.__webglTexture=G[F].texture}return j}function L(N,w,j){return Math.floor(Math.floor(N/j)/w)}function X(N,w,j,C){let F=N.updateRanges;if(F.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,j,C,w.data);else{F.sort((V,Y)=>V.start-Y.start);let re=0;for(let V=1;V<F.length;V++){let Y=F[re],ue=F[V],_e=Y.start+Y.count,se=L(ue.start,w.width,4),Be=L(Y.start,w.width,4);ue.start<=_e+1&&se===Be&&L(ue.start+ue.count-1,w.width,4)===se?Y.count=Math.max(Y.count,ue.start+ue.count-Y.start):(++re,F[re]=ue)}F.length=re+1;let le=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),B=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let V=0,Y=F.length;V<Y;V++){let ue=F[V],_e=Math.floor(ue.start/4),se=Math.ceil(ue.count/4),Be=_e%w.width,z=Math.floor(_e/w.width),xe=se,Ie=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),n.texSubImage2D(s.TEXTURE_2D,0,Be,z,xe,Ie,j,C,w.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,le),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,B)}}function U(N,w,j){let C=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(C=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(C=s.TEXTURE_3D);let G=ge(N,w),F=w.source;n.bindTexture(C,N.__webglTexture,s.TEXTURE0+j);let re=i.get(F);if(F.version!==re.__version||G===!0){n.activeTexture(s.TEXTURE0+j);let le=pt.getPrimaries(pt.workingColorSpace),Re=w.colorSpace===Jn?null:pt.getPrimaries(w.colorSpace),B=w.colorSpace===Jn||le===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let V=y(w.image,!1,r.maxTextureSize);V=Ze(w,V);let Y=o.convert(w.format,w.colorSpace),ue=o.convert(w.type),_e=v(w.internalFormat,Y,ue,w.colorSpace,w.isVideoTexture);K(C,w);let se,Be=w.mipmaps,z=w.isVideoTexture!==!0,xe=re.__version===void 0||G===!0,Ie=F.dataReady,Ce=E(w,V);if(w.isDepthTexture)_e=S(w.format===Or,w.type),xe&&(z?n.texStorage2D(s.TEXTURE_2D,1,_e,V.width,V.height):n.texImage2D(s.TEXTURE_2D,0,_e,V.width,V.height,0,Y,ue,null));else if(w.isDataTexture)if(Be.length>0){z&&xe&&n.texStorage2D(s.TEXTURE_2D,Ce,_e,Be[0].width,Be[0].height);for(let Ee=0,Se=Be.length;Ee<Se;Ee++)se=Be[Ee],z?Ie&&n.texSubImage2D(s.TEXTURE_2D,Ee,0,0,se.width,se.height,Y,ue,se.data):n.texImage2D(s.TEXTURE_2D,Ee,_e,se.width,se.height,0,Y,ue,se.data);w.generateMipmaps=!1}else z?(xe&&n.texStorage2D(s.TEXTURE_2D,Ce,_e,V.width,V.height),Ie&&X(w,V,Y,ue)):n.texImage2D(s.TEXTURE_2D,0,_e,V.width,V.height,0,Y,ue,V.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&xe&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,_e,Be[0].width,Be[0].height,V.depth);for(let Ee=0,Se=Be.length;Ee<Se;Ee++)if(se=Be[Ee],w.format!==$n)if(Y!==null)if(z){if(Ie)if(w.layerUpdates.size>0){let We=Hh(se.width,se.height,w.format,w.type);for(let it of w.layerUpdates){let gt=se.data.subarray(it*We/se.data.BYTES_PER_ELEMENT,(it+1)*We/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,it,se.width,se.height,1,Y,gt)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,se.width,se.height,V.depth,Y,se.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,_e,se.width,se.height,V.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ie&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,se.width,se.height,V.depth,Y,ue,se.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Ee,_e,se.width,se.height,V.depth,0,Y,ue,se.data)}else{z&&xe&&n.texStorage2D(s.TEXTURE_2D,Ce,_e,Be[0].width,Be[0].height);for(let Ee=0,Se=Be.length;Ee<Se;Ee++)se=Be[Ee],w.format!==$n?Y!==null?z?Ie&&n.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,se.width,se.height,Y,se.data):n.compressedTexImage2D(s.TEXTURE_2D,Ee,_e,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ie&&n.texSubImage2D(s.TEXTURE_2D,Ee,0,0,se.width,se.height,Y,ue,se.data):n.texImage2D(s.TEXTURE_2D,Ee,_e,se.width,se.height,0,Y,ue,se.data)}else if(w.isDataArrayTexture)if(z){if(xe&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,_e,V.width,V.height,V.depth),Ie)if(w.layerUpdates.size>0){let Ee=Hh(V.width,V.height,w.format,w.type);for(let Se of w.layerUpdates){let We=V.data.subarray(Se*Ee/V.data.BYTES_PER_ELEMENT,(Se+1)*Ee/V.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Se,V.width,V.height,1,Y,ue,We)}w.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,Y,ue,V.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,_e,V.width,V.height,V.depth,0,Y,ue,V.data);else if(w.isData3DTexture)z?(xe&&n.texStorage3D(s.TEXTURE_3D,Ce,_e,V.width,V.height,V.depth),Ie&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,Y,ue,V.data)):n.texImage3D(s.TEXTURE_3D,0,_e,V.width,V.height,V.depth,0,Y,ue,V.data);else if(w.isFramebufferTexture){if(xe)if(z)n.texStorage2D(s.TEXTURE_2D,Ce,_e,V.width,V.height);else{let Ee=V.width,Se=V.height;for(let We=0;We<Ce;We++)n.texImage2D(s.TEXTURE_2D,We,_e,Ee,Se,0,Y,ue,null),Ee>>=1,Se>>=1}}else if(Be.length>0){if(z&&xe){let Ee=Je(Be[0]);n.texStorage2D(s.TEXTURE_2D,Ce,_e,Ee.width,Ee.height)}for(let Ee=0,Se=Be.length;Ee<Se;Ee++)se=Be[Ee],z?Ie&&n.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Y,ue,se):n.texImage2D(s.TEXTURE_2D,Ee,_e,Y,ue,se);w.generateMipmaps=!1}else if(z){if(xe){let Ee=Je(V);n.texStorage2D(s.TEXTURE_2D,Ce,_e,Ee.width,Ee.height)}Ie&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Y,ue,V)}else n.texImage2D(s.TEXTURE_2D,0,_e,Y,ue,V);g(w)&&p(C),re.__version=F.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function q(N,w,j){if(w.image.length!==6)return;let C=ge(N,w),G=w.source;n.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+j);let F=i.get(G);if(G.version!==F.__version||C===!0){n.activeTexture(s.TEXTURE0+j);let re=pt.getPrimaries(pt.workingColorSpace),le=w.colorSpace===Jn?null:pt.getPrimaries(w.colorSpace),Re=w.colorSpace===Jn||re===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let B=w.isCompressedTexture||w.image[0].isCompressedTexture,V=w.image[0]&&w.image[0].isDataTexture,Y=[];for(let Se=0;Se<6;Se++)!B&&!V?Y[Se]=y(w.image[Se],!0,r.maxCubemapSize):Y[Se]=V?w.image[Se].image:w.image[Se],Y[Se]=Ze(w,Y[Se]);let ue=Y[0],_e=o.convert(w.format,w.colorSpace),se=o.convert(w.type),Be=v(w.internalFormat,_e,se,w.colorSpace),z=w.isVideoTexture!==!0,xe=F.__version===void 0||C===!0,Ie=G.dataReady,Ce=E(w,ue);K(s.TEXTURE_CUBE_MAP,w);let Ee;if(B){z&&xe&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Be,ue.width,ue.height);for(let Se=0;Se<6;Se++){Ee=Y[Se].mipmaps;for(let We=0;We<Ee.length;We++){let it=Ee[We];w.format!==$n?_e!==null?z?Ie&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We,0,0,it.width,it.height,_e,it.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We,Be,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ie&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We,0,0,it.width,it.height,_e,se,it.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We,Be,it.width,it.height,0,_e,se,it.data)}}}else{if(Ee=w.mipmaps,z&&xe){Ee.length>0&&Ce++;let Se=Je(Y[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Be,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(V){z?Ie&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Y[Se].width,Y[Se].height,_e,se,Y[Se].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Be,Y[Se].width,Y[Se].height,0,_e,se,Y[Se].data);for(let We=0;We<Ee.length;We++){let gt=Ee[We].image[Se].image;z?Ie&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We+1,0,0,gt.width,gt.height,_e,se,gt.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We+1,Be,gt.width,gt.height,0,_e,se,gt.data)}}else{z?Ie&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,_e,se,Y[Se]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Be,_e,se,Y[Se]);for(let We=0;We<Ee.length;We++){let it=Ee[We];z?Ie&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We+1,0,0,_e,se,it.image[Se]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We+1,Be,_e,se,it.image[Se])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),F.__version=G.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function fe(N,w,j,C,G,F){let re=o.convert(j.format,j.colorSpace),le=o.convert(j.type),Re=v(j.internalFormat,re,le,j.colorSpace),B=i.get(w),V=i.get(j);if(V.__renderTarget=w,!B.__hasExternalTextures){let Y=Math.max(1,w.width>>F),ue=Math.max(1,w.height>>F);G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?n.texImage3D(G,F,Re,Y,ue,w.depth,0,re,le,null):n.texImage2D(G,F,Re,Y,ue,0,re,le,null)}n.bindFramebuffer(s.FRAMEBUFFER,N),Me(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,C,G,V.__webglTexture,0,ve(w)):(G===s.TEXTURE_2D||G>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,C,G,V.__webglTexture,F),n.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(N,w,j){if(s.bindRenderbuffer(s.RENDERBUFFER,N),w.depthBuffer){let C=w.depthTexture,G=C&&C.isDepthTexture?C.type:null,F=S(w.stencilBuffer,G),re=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=ve(w);Me(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,F,w.width,w.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,F,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,F,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,N)}else{let C=w.textures;for(let G=0;G<C.length;G++){let F=C[G],re=o.convert(F.format,F.colorSpace),le=o.convert(F.type),Re=v(F.internalFormat,re,le,F.colorSpace),B=ve(w);j&&Me(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,B,Re,w.width,w.height):Me(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,B,Re,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Re,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=i.get(w.depthTexture);C.__renderTarget=w,(!C.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ee(w.depthTexture,0);let G=C.__webglTexture,F=ve(w);if(w.depthTexture.format===wr)Me(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,G,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,G,0);else if(w.depthTexture.format===Or)Me(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,G,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Pe(N){let w=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let C=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),C){let G=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,C.removeEventListener("dispose",G)};C.addEventListener("dispose",G),w.__depthDisposeCallback=G}w.__boundDepthTexture=C}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let C=N.texture.mipmaps;C&&C.length>0?ce(w.__webglFramebuffer[0],N):ce(w.__webglFramebuffer,N)}else if(j){w.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(n.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[C]),w.__webglDepthbuffer[C]===void 0)w.__webglDepthbuffer[C]=s.createRenderbuffer(),pe(w.__webglDepthbuffer[C],N,!1);else{let G=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer[C];s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,F)}}else{let C=N.texture.mipmaps;if(C&&C.length>0?n.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),pe(w.__webglDepthbuffer,N,!1);else{let G=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,F)}}n.bindFramebuffer(s.FRAMEBUFFER,null)}function De(N,w,j){let C=i.get(N);w!==void 0&&fe(C.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Pe(N)}function P(N){let w=N.texture,j=i.get(N),C=i.get(w);N.addEventListener("dispose",D);let G=N.textures,F=N.isWebGLCubeRenderTarget===!0,re=G.length>1;if(re||(C.__webglTexture===void 0&&(C.__webglTexture=s.createTexture()),C.__version=w.version,a.memory.textures++),F){j.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[le]=[];for(let Re=0;Re<w.mipmaps.length;Re++)j.__webglFramebuffer[le][Re]=s.createFramebuffer()}else j.__webglFramebuffer[le]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)j.__webglFramebuffer[le]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(re)for(let le=0,Re=G.length;le<Re;le++){let B=i.get(G[le]);B.__webglTexture===void 0&&(B.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&Me(N)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let le=0;le<G.length;le++){let Re=G[le];j.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[le]);let B=o.convert(Re.format,Re.colorSpace),V=o.convert(Re.type),Y=v(Re.internalFormat,B,V,Re.colorSpace,N.isXRRenderTarget===!0),ue=ve(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,Y,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,j.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(j.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){n.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture),K(s.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)fe(j.__webglFramebuffer[le][Re],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re);else fe(j.__webglFramebuffer[le],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(w)&&p(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(re){for(let le=0,Re=G.length;le<Re;le++){let B=G[le],V=i.get(B),Y=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Y,V.__webglTexture),K(Y,B),fe(j.__webglFramebuffer,N,B,s.COLOR_ATTACHMENT0+le,Y,0),g(B)&&p(Y)}n.unbindTexture()}else{let le=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(le=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(le,C.__webglTexture),K(le,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)fe(j.__webglFramebuffer[Re],N,w,s.COLOR_ATTACHMENT0,le,Re);else fe(j.__webglFramebuffer,N,w,s.COLOR_ATTACHMENT0,le,0);g(w)&&p(le),n.unbindTexture()}N.depthBuffer&&Pe(N)}function he(N){let w=N.textures;for(let j=0,C=w.length;j<C;j++){let G=w[j];if(g(G)){let F=M(N),re=i.get(G).__webglTexture;n.bindTexture(F,re),p(F),n.unbindTexture()}}}let ae=[],Z=[];function ne(N){if(N.samples>0){if(Me(N)===!1){let w=N.textures,j=N.width,C=N.height,G=s.COLOR_BUFFER_BIT,F=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=i.get(N),le=w.length>1;if(le)for(let B=0;B<w.length;B++)n.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+B,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+B,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);let Re=N.texture.mipmaps;Re&&Re.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let B=0;B<w.length;B++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(G|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(G|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,re.__webglColorRenderbuffer[B]);let V=i.get(w[B]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,V,0)}s.blitFramebuffer(0,0,j,C,0,0,j,C,G,s.NEAREST),l===!0&&(ae.length=0,Z.length=0,ae.push(s.COLOR_ATTACHMENT0+B),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ae.push(F),Z.push(F),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let B=0;B<w.length;B++){n.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+B,s.RENDERBUFFER,re.__webglColorRenderbuffer[B]);let V=i.get(w[B]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+B,s.TEXTURE_2D,V,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let w=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ve(N){return Math.min(r.maxSamples,N.samples)}function Me(N){let w=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Te(N){let w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function Ze(N,w){let j=N.colorSpace,C=N.format,G=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Gs&&j!==Jn&&(pt.getTransfer(j)===_t?(C!==$n||G!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function Je(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=ee,this.setTexture2DArray=oe,this.setTexture3D=ye,this.setTextureCube=ie,this.rebindTextures=De,this.setupRenderTarget=P,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Me}function H3(s,t){function n(i,r=Jn){let o,a=pt.getTransfer(r);if(i===di)return s.UNSIGNED_BYTE;if(i===Rc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return s.BYTE;if(i===Ch)return s.SHORT;if(i===Nr)return s.UNSIGNED_SHORT;if(i===Cc)return s.INT;if(i===ws)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===Fr)return s.HALF_FLOAT;if(i===Ph)return s.ALPHA;if(i===Dh)return s.RGB;if(i===$n)return s.RGBA;if(i===wr)return s.DEPTH_COMPONENT;if(i===Or)return s.DEPTH_STENCIL;if(i===Pc)return s.RED;if(i===Dc)return s.RED_INTEGER;if(i===Lh)return s.RG;if(i===Lc)return s.RG_INTEGER;if(i===Uc)return s.RGBA_INTEGER;if(i===zo||i===Go||i===ko||i===Vo)if(a===_t)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===zo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===zo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Fc||i===Bc||i===Oc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Nc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Gc||i===kc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===zc||i===Gc)return a===_t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===kc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vc||i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===el||i===tl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Vc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===el)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tl)return a===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nl||i===il||i===sl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===nl)return a===_t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===il)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rl||i===ol||i===cl||i===ll)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===rl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ol)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ll)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:n}}var W3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X3=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new bo(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Ot({vertexShader:W3,fragmentShader:X3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ne(new Mt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Xi{constructor(t,n){super();let i=this,r=null,o=1,a=null,c="local-floor",l=1,f=null,u=null,h=null,d=null,m=null,x=null,y=typeof XRWebGLBinding<"u",g=new nu,p={},M=n.getContextAttributes(),v=null,S=null,E=[],A=[],D=new be,T=null,b=new fn;b.viewport=new Et;let _=new fn;_.viewport=new Et;let R=[b,_],O=new mc,H=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let q=E[U];return q===void 0&&(q=new Rr,E[U]=q),q.getTargetRaySpace()},this.getControllerGrip=function(U){let q=E[U];return q===void 0&&(q=new Rr,E[U]=q),q.getGripSpace()},this.getHand=function(U){let q=E[U];return q===void 0&&(q=new Rr,E[U]=q),q.getHandSpace()};function ee(U){let q=A.indexOf(U.inputSource);if(q===-1)return;let fe=E[q];fe!==void 0&&(fe.update(U.inputSource,U.frame,f||a),fe.dispatchEvent({type:U.type,data:U.inputSource}))}function oe(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",oe),r.removeEventListener("inputsourceschange",ye);for(let U=0;U<E.length;U++){let q=A[U];q!==null&&(A[U]=null,E[U].disconnect(q))}H=null,k=null,g.reset();for(let U in p)delete p[U];t.setRenderTarget(v),m=null,d=null,h=null,r=null,S=null,X.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){o=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){c=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(U){f=U},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",oe),r.addEventListener("inputsourceschange",ye),M.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(D),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,pe=null,ce=null;M.depth&&(ce=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=M.stencil?Or:wr,pe=M.stencil?Br:ws);let Pe={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new qn(d.textureWidth,d.textureHeight,{format:$n,type:di,depthTexture:new So(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(r,n,fe),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new qn(m.framebufferWidth,m.framebufferHeight,{format:$n,type:di,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await r.requestReferenceSpace(c),X.setContext(r),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ye(U){for(let q=0;q<U.removed.length;q++){let fe=U.removed[q],pe=A.indexOf(fe);pe>=0&&(A[pe]=null,E[pe].disconnect(fe))}for(let q=0;q<U.added.length;q++){let fe=U.added[q],pe=A.indexOf(fe);if(pe===-1){for(let Pe=0;Pe<E.length;Pe++)if(Pe>=A.length){A.push(fe),pe=Pe;break}else if(A[Pe]===null){A[Pe]=fe,pe=Pe;break}if(pe===-1)break}let ce=E[pe];ce&&ce.connect(fe)}}let ie=new W,Ae=new W;function $(U,q,fe){ie.setFromMatrixPosition(q.matrixWorld),Ae.setFromMatrixPosition(fe.matrixWorld);let pe=ie.distanceTo(Ae),ce=q.projectionMatrix.elements,Pe=fe.projectionMatrix.elements,De=ce[14]/(ce[10]-1),P=ce[14]/(ce[10]+1),he=(ce[9]+1)/ce[5],ae=(ce[9]-1)/ce[5],Z=(ce[8]-1)/ce[0],ne=(Pe[8]+1)/Pe[0],ve=De*Z,Me=De*ne,Te=pe/(-Z+ne),Ze=Te*-Z;if(q.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ze),U.translateZ(Te),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ce[10]===-1)U.projectionMatrix.copy(q.projectionMatrix),U.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Je=De+Te,N=P+Te,w=ve-Ze,j=Me+(pe-Ze),C=he*P/N*Je,G=ae*P/N*Je;U.projectionMatrix.makePerspective(w,j,C,G,Je,N),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function J(U,q){q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let q=U.near,fe=U.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),O.near=_.near=b.near=q,O.far=_.far=b.far=fe,(H!==O.near||k!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,k=O.far),O.layers.mask=U.layers.mask|6,b.layers.mask=O.layers.mask&3,_.layers.mask=O.layers.mask&5;let pe=U.parent,ce=O.cameras;J(O,pe);for(let Pe=0;Pe<ce.length;Pe++)J(ce[Pe],pe);ce.length===2?$(O,b,_):O.projectionMatrix.copy(b.projectionMatrix),K(U,O,pe)};function K(U,q,fe){fe===null?U.matrix.copy(q.matrixWorld):(U.matrix.copy(fe.matrixWorld),U.matrix.invert(),U.matrix.multiply(q.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(q.projectionMatrix),U.projectionMatrixInverse.copy(q.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Va*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(U){return p[U]};let ge=null;function L(U,q){if(u=q.getViewerPose(f||a),x=q,u!==null){let fe=u.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let pe=!1;fe.length!==O.cameras.length&&(O.cameras.length=0,pe=!0);for(let P=0;P<fe.length;P++){let he=fe[P],ae=null;if(m!==null)ae=m.getViewport(he);else{let ne=h.getViewSubImage(d,he);ae=ne.viewport,P===0&&(t.setRenderTargetTextures(S,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(S))}let Z=R[P];Z===void 0&&(Z=new fn,Z.layers.enable(P),Z.viewport=new Et,R[P]=Z),Z.matrix.fromArray(he.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(he.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(ae.x,ae.y,ae.width,ae.height),P===0&&(O.matrix.copy(Z.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),pe===!0&&O.cameras.push(Z)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let P=h.getDepthInformation(fe[0]);P&&P.isValid&&P.texture&&g.init(P,r.renderState)}if(ce&&ce.includes("camera-access")&&y){t.state.unbindTexture(),h=i.getBinding();for(let P=0;P<fe.length;P++){let he=fe[P].camera;if(he){let ae=p[he];ae||(ae=new bo,p[he]=ae);let Z=h.getCameraImage(he);ae.sourceTexture=Z}}}}for(let fe=0;fe<E.length;fe++){let pe=A[fe],ce=E[fe];pe!==null&&ce!==void 0&&ce.update(pe,q,f||a)}ge&&ge(U,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let X=new Td;X.setAnimationLoop(L),this.setAnimationLoop=function(U){ge=U},this.dispose=function(){}}},Zs=new _n,q3=new nt;function Y3(s,t){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,zh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,M,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),h(g,p)):p.isMeshPhongMaterial?(o(g,p),u(g,p)):p.isMeshStandardMaterial?(o(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,S)):p.isMeshMatcapMaterial?(o(g,p),x(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),y(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&c(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?f(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$t&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$t&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,S=M.envMapRotation;v&&(g.envMap.value=v,Zs.copy(S),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),g.envMapRotation.value.setFromMatrix4(q3.makeRotationFromEuler(Zs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function c(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Z3(s,t,n,i){let r={},o={},a=[],c=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let S=v.program;i.uniformBlockBinding(M,S)}function f(M,v){let S=r[M.id];S===void 0&&(x(M),S=u(M),r[M.id]=S,M.addEventListener("dispose",g));let E=v.program;i.updateUBOMapping(M,E);let A=t.render.frame;o[M.id]!==A&&(d(M),o[M.id]=A)}function u(M){let v=h();M.__bindingPointIndex=v;let S=s.createBuffer(),E=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,S),S}function h(){for(let M=0;M<c;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=r[M.id],S=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,D=S.length;A<D;A++){let T=Array.isArray(S[A])?S[A]:[S[A]];for(let b=0,_=T.length;b<_;b++){let R=T[b];if(m(R,A,b,E)===!0){let O=R.__offset,H=Array.isArray(R.value)?R.value:[R.value],k=0;for(let ee=0;ee<H.length;ee++){let oe=H[ee],ye=y(oe);typeof oe=="number"||typeof oe=="boolean"?(R.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,O+k,R.__data)):oe.isMatrix3?(R.__data[0]=oe.elements[0],R.__data[1]=oe.elements[1],R.__data[2]=oe.elements[2],R.__data[3]=0,R.__data[4]=oe.elements[3],R.__data[5]=oe.elements[4],R.__data[6]=oe.elements[5],R.__data[7]=0,R.__data[8]=oe.elements[6],R.__data[9]=oe.elements[7],R.__data[10]=oe.elements[8],R.__data[11]=0):(oe.toArray(R.__data,k),k+=ye.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(M,v,S,E){let A=M.value,D=v+"_"+S;if(E[D]===void 0)return typeof A=="number"||typeof A=="boolean"?E[D]=A:E[D]=A.clone(),!0;{let T=E[D];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return E[D]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function x(M){let v=M.uniforms,S=0,E=16;for(let D=0,T=v.length;D<T;D++){let b=Array.isArray(v[D])?v[D]:[v[D]];for(let _=0,R=b.length;_<R;_++){let O=b[_],H=Array.isArray(O.value)?O.value:[O.value];for(let k=0,ee=H.length;k<ee;k++){let oe=H[k],ye=y(oe),ie=S%E,Ae=ie%ye.boundary,$=ie+Ae;S+=Ae,$!==0&&E-$<ye.storage&&(S+=E-$),O.__data=new Float32Array(ye.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=ye.storage}}}let A=S%E;return A>0&&(S+=E-A),M.__size=S,M.__cache={},this}function y(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(r[v.id]),delete r[v.id],delete o[v.id]}function p(){for(let M in r)s.deleteBuffer(r[M]);a=[],r={},o={}}return{bind:l,update:f,dispose:p}}var dl=class{constructor(t={}){let{canvas:n=qf(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,M=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,E=!1;this._outputColorSpace=rn;let A=0,D=0,T=null,b=-1,_=null,R=new Et,O=new Et,H=null,k=new ze(0),ee=0,oe=n.width,ye=n.height,ie=1,Ae=null,$=null,J=new Et(0,0,oe,ye),K=new Et(0,0,oe,ye),ge=!1,L=new ys,X=!1,U=!1,q=new nt,fe=new W,pe=new Et,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function De(){return T===null?ie:1}let P=i;function he(I,Q){return n.getContext(I,Q)}try{let I={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",Ie,!1),n.addEventListener("webglcontextrestored",Ce,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),P===null){let Q="webgl2";if(P=he(Q,I),P===null)throw he(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ae,Z,ne,ve,Me,Te,Ze,Je,N,w,j,C,G,F,re,le,Re,B,V,Y,ue,_e,se,Be;function z(){ae=new f2(P),ae.init(),_e=new H3(P,ae),Z=new r2(P,ae,t,_e),ne=new k3(P,ae),Z.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),ve=new m2(P),Me=new C3,Te=new V3(P,ae,ne,Me,Z,_e,ve),Ze=new a2(S),Je=new u2(S),N=new Mp(P),se=new i2(P,N),w=new d2(P,N,ve,se),j=new x2(P,w,N,ve),V=new g2(P,Z,Te),le=new o2(Me),C=new A3(S,Ze,Je,ae,Z,se,le),G=new Y3(S,Me),F=new I3,re=new F3(ae),B=new n2(S,Ze,Je,ne,j,m,l),Re=new z3(S,j,Z),Be=new Z3(P,ve,Z,ne),Y=new s2(P,ae,ve),ue=new p2(P,ae,ve),ve.programs=C.programs,S.capabilities=Z,S.extensions=ae,S.properties=Me,S.renderLists=F,S.shadowMap=Re,S.state=ne,S.info=ve}z();let xe=new iu(S,P);this.xr=xe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=ae.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ae.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(I){I!==void 0&&(ie=I,this.setSize(oe,ye,!1))},this.getSize=function(I){return I.set(oe,ye)},this.setSize=function(I,Q,de=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=I,ye=Q,n.width=Math.floor(I*ie),n.height=Math.floor(Q*ie),de===!0&&(n.style.width=I+"px",n.style.height=Q+"px"),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(oe*ie,ye*ie).floor()},this.setDrawingBufferSize=function(I,Q,de){oe=I,ye=Q,ie=de,n.width=Math.floor(I*de),n.height=Math.floor(Q*de),this.setViewport(0,0,I,Q)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(J)},this.setViewport=function(I,Q,de,me){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,Q,de,me),ne.viewport(R.copy(J).multiplyScalar(ie).round())},this.getScissor=function(I){return I.copy(K)},this.setScissor=function(I,Q,de,me){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,Q,de,me),ne.scissor(O.copy(K).multiplyScalar(ie).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){ne.setScissorTest(ge=I)},this.setOpaqueSort=function(I){Ae=I},this.setTransparentSort=function(I){$=I},this.getClearColor=function(I){return I.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,de=!0){let me=0;if(I){let te=!1;if(T!==null){let Fe=T.texture.format;te=Fe===Uc||Fe===Lc||Fe===Dc}if(te){let Fe=T.texture.type,He=Fe===di||Fe===ws||Fe===Nr||Fe===Br||Fe===Rc||Fe===Ic,Ye=B.getClearColor(),qe=B.getClearAlpha(),tt=Ye.r,st=Ye.g,je=Ye.b;He?(x[0]=tt,x[1]=st,x[2]=je,x[3]=qe,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=tt,y[1]=st,y[2]=je,y[3]=qe,P.clearBufferiv(P.COLOR,0,y))}else me|=P.COLOR_BUFFER_BIT}Q&&(me|=P.DEPTH_BUFFER_BIT),de&&(me|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ie,!1),n.removeEventListener("webglcontextrestored",Ce,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),B.dispose(),F.dispose(),re.dispose(),Me.dispose(),Ze.dispose(),Je.dispose(),j.dispose(),se.dispose(),Be.dispose(),C.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",yi),xe.removeEventListener("sessionend",_u),Ps.stop()};function Ie(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let I=ve.autoReset,Q=Re.enabled,de=Re.autoUpdate,me=Re.needsUpdate,te=Re.type;z(),ve.autoReset=I,Re.enabled=Q,Re.autoUpdate=de,Re.needsUpdate=me,Re.type=te}function Ee(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Se(I){let Q=I.target;Q.removeEventListener("dispose",Se),We(Q)}function We(I){it(I),Me.remove(I)}function it(I){let Q=Me.get(I).programs;Q!==void 0&&(Q.forEach(function(de){C.releaseProgram(de)}),I.isShaderMaterial&&C.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,de,me,te,Fe){Q===null&&(Q=ce);let He=te.isMesh&&te.matrixWorld.determinant()<0,Ye=e0(I,Q,de,me,te);ne.setMaterial(me,He);let qe=de.index,tt=1;if(me.wireframe===!0){if(qe=w.getWireframeAttribute(de),qe===void 0)return;tt=2}let st=de.drawRange,je=de.attributes.position,ft=st.start*tt,St=(st.start+st.count)*tt;Fe!==null&&(ft=Math.max(ft,Fe.start*tt),St=Math.min(St,(Fe.start+Fe.count)*tt)),qe!==null?(ft=Math.max(ft,0),St=Math.min(St,qe.count)):je!=null&&(ft=Math.max(ft,0),St=Math.min(St,je.count));let Gt=St-ft;if(Gt<0||Gt===1/0)return;se.setup(te,me,Ye,de,qe);let Rt,Tt=Y;if(qe!==null&&(Rt=N.get(qe),Tt=ue,Tt.setIndex(Rt)),te.isMesh)me.wireframe===!0?(ne.setLineWidth(me.wireframeLinewidth*De()),Tt.setMode(P.LINES)):Tt.setMode(P.TRIANGLES);else if(te.isLine){let Qe=me.linewidth;Qe===void 0&&(Qe=1),ne.setLineWidth(Qe*De()),te.isLineSegments?Tt.setMode(P.LINES):te.isLineLoop?Tt.setMode(P.LINE_LOOP):Tt.setMode(P.LINE_STRIP)}else te.isPoints?Tt.setMode(P.POINTS):te.isSprite&&Tt.setMode(P.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Tt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Qe=te._multiDrawStarts,Nt=te._multiDrawCounts,mt=te._multiDrawCount,Pn=qe?N.get(qe).bytesPerElement:1,sr=Me.get(me).currentProgram.getUniforms();for(let Dn=0;Dn<mt;Dn++)sr.setValue(P,"_gl_DrawID",Dn),Tt.render(Qe[Dn]/Pn,Nt[Dn])}else if(te.isInstancedMesh)Tt.renderInstances(ft,Gt,te.count);else if(de.isInstancedBufferGeometry){let Qe=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Nt=Math.min(de.instanceCount,Qe);Tt.renderInstances(ft,Gt,Nt)}else Tt.render(ft,Gt)};function gt(I,Q,de){I.transparent===!0&&I.side===ut&&I.forceSinglePass===!1?(I.side=$t,I.needsUpdate=!0,ra(I,Q,de),I.side=Wi,I.needsUpdate=!0,ra(I,Q,de),I.side=ut):ra(I,Q,de)}this.compile=function(I,Q,de=null){de===null&&(de=I),p=re.get(de),p.init(Q),v.push(p),de.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),I!==de&&I.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),p.setupLights();let me=new Set;return I.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Fe=te.material;if(Fe)if(Array.isArray(Fe))for(let He=0;He<Fe.length;He++){let Ye=Fe[He];gt(Ye,de,te),me.add(Ye)}else gt(Fe,de,te),me.add(Fe)}),p=v.pop(),me},this.compileAsync=function(I,Q,de=null){let me=this.compile(I,Q,de);return new Promise(te=>{function Fe(){if(me.forEach(function(He){Me.get(He).currentProgram.isReady()&&me.delete(He)}),me.size===0){te(I);return}setTimeout(Fe,10)}ae.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let xt=null;function Ni(I){xt&&xt(I)}function yi(){Ps.stop()}function _u(){Ps.start()}let Ps=new Td;Ps.setAnimationLoop(Ni),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(I){xt=I,xe.setAnimationLoop(I),I===null?Ps.stop():Ps.start()},xe.addEventListener("sessionstart",yi),xe.addEventListener("sessionend",_u),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(Q),Q=xe.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,Q,T),p=re.get(I,v.length),p.init(Q),v.push(p),q.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),L.setFromProjectionMatrix(q,li,Q.reversedDepth),U=this.localClippingEnabled,X=le.init(this.clippingPlanes,U),g=F.get(I,M.length),g.init(),M.push(g),xe.enabled===!0&&xe.isPresenting===!0){let Fe=S.xr.getDepthSensingMesh();Fe!==null&&Dl(Fe,Q,-1/0,S.sortObjects)}Dl(I,Q,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(Ae,$),Pe=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Pe&&B.addToRenderList(g,I),this.info.render.frame++,X===!0&&le.beginShadows();let de=p.state.shadowsArray;Re.render(de,I,Q),X===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=g.opaque,te=g.transmissive;if(p.setupLights(),Q.isArrayCamera){let Fe=Q.cameras;if(te.length>0)for(let He=0,Ye=Fe.length;He<Ye;He++){let qe=Fe[He];Su(me,te,I,qe)}Pe&&B.render(I);for(let He=0,Ye=Fe.length;He<Ye;He++){let qe=Fe[He];Mu(g,I,qe,qe.viewport)}}else te.length>0&&Su(me,te,I,Q),Pe&&B.render(I),Mu(g,I,Q);T!==null&&D===0&&(Te.updateMultisampleRenderTarget(T),Te.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(S,I,Q),se.resetDefaultState(),b=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],X===!0&&le.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Dl(I,Q,de,me){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)de=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||L.intersectsSprite(I)){me&&pe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(q);let He=j.update(I),Ye=I.material;Ye.visible&&g.push(I,He,Ye,de,pe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||L.intersectsObject(I))){let He=j.update(I),Ye=I.material;if(me&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),pe.copy(I.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),pe.copy(He.boundingSphere.center)),pe.applyMatrix4(I.matrixWorld).applyMatrix4(q)),Array.isArray(Ye)){let qe=He.groups;for(let tt=0,st=qe.length;tt<st;tt++){let je=qe[tt],ft=Ye[je.materialIndex];ft&&ft.visible&&g.push(I,He,ft,de,pe.z,je)}}else Ye.visible&&g.push(I,He,Ye,de,pe.z,null)}}let Fe=I.children;for(let He=0,Ye=Fe.length;He<Ye;He++)Dl(Fe[He],Q,de,me)}function Mu(I,Q,de,me){let te=I.opaque,Fe=I.transmissive,He=I.transparent;p.setupLightsView(de),X===!0&&le.setGlobalState(S.clippingPlanes,de),me&&ne.viewport(R.copy(me)),te.length>0&&sa(te,Q,de),Fe.length>0&&sa(Fe,Q,de),He.length>0&&sa(He,Q,de),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Su(I,Q,de,me){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[me.id]===void 0&&(p.state.transmissionRenderTarget[me.id]=new qn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Fr:di,minFilter:bs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Fe=p.state.transmissionRenderTarget[me.id],He=me.viewport||R;Fe.setSize(He.z*S.transmissionResolutionScale,He.w*S.transmissionResolutionScale);let Ye=S.getRenderTarget(),qe=S.getActiveCubeFace(),tt=S.getActiveMipmapLevel();S.setRenderTarget(Fe),S.getClearColor(k),ee=S.getClearAlpha(),ee<1&&S.setClearColor(16777215,.5),S.clear(),Pe&&B.render(de);let st=S.toneMapping;S.toneMapping=ji;let je=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),p.setupLightsView(me),X===!0&&le.setGlobalState(S.clippingPlanes,me),sa(I,de,me),Te.updateMultisampleRenderTarget(Fe),Te.updateRenderTargetMipmap(Fe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let St=0,Gt=Q.length;St<Gt;St++){let Rt=Q[St],Tt=Rt.object,Qe=Rt.geometry,Nt=Rt.material,mt=Rt.group;if(Nt.side===ut&&Tt.layers.test(me.layers)){let Pn=Nt.side;Nt.side=$t,Nt.needsUpdate=!0,bu(Tt,de,me,Qe,Nt,mt),Nt.side=Pn,Nt.needsUpdate=!0,ft=!0}}ft===!0&&(Te.updateMultisampleRenderTarget(Fe),Te.updateRenderTargetMipmap(Fe))}S.setRenderTarget(Ye,qe,tt),S.setClearColor(k,ee),je!==void 0&&(me.viewport=je),S.toneMapping=st}function sa(I,Q,de){let me=Q.isScene===!0?Q.overrideMaterial:null;for(let te=0,Fe=I.length;te<Fe;te++){let He=I[te],Ye=He.object,qe=He.geometry,tt=He.group,st=He.material;st.allowOverride===!0&&me!==null&&(st=me),Ye.layers.test(de.layers)&&bu(Ye,Q,de,qe,st,tt)}}function bu(I,Q,de,me,te,Fe){I.onBeforeRender(S,Q,de,me,te,Fe),I.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),te.onBeforeRender(S,Q,de,me,I,Fe),te.transparent===!0&&te.side===ut&&te.forceSinglePass===!1?(te.side=$t,te.needsUpdate=!0,S.renderBufferDirect(de,Q,me,te,I,Fe),te.side=Wi,te.needsUpdate=!0,S.renderBufferDirect(de,Q,me,te,I,Fe),te.side=ut):S.renderBufferDirect(de,Q,me,te,I,Fe),I.onAfterRender(S,Q,de,me,te,Fe)}function ra(I,Q,de){Q.isScene!==!0&&(Q=ce);let me=Me.get(I),te=p.state.lights,Fe=p.state.shadowsArray,He=te.state.version,Ye=C.getParameters(I,te.state,Fe,Q,de),qe=C.getProgramCacheKey(Ye),tt=me.programs;me.environment=I.isMeshStandardMaterial?Q.environment:null,me.fog=Q.fog,me.envMap=(I.isMeshStandardMaterial?Je:Ze).get(I.envMap||me.environment),me.envMapRotation=me.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,tt===void 0&&(I.addEventListener("dispose",Se),tt=new Map,me.programs=tt);let st=tt.get(qe);if(st!==void 0){if(me.currentProgram===st&&me.lightsStateVersion===He)return Tu(I,Ye),st}else Ye.uniforms=C.getUniforms(I),I.onBeforeCompile(Ye,S),st=C.acquireProgram(Ye,qe),tt.set(qe,st),me.uniforms=Ye.uniforms;let je=me.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(je.clippingPlanes=le.uniform),Tu(I,Ye),me.needsLights=n0(I),me.lightsStateVersion=He,me.needsLights&&(je.ambientLightColor.value=te.state.ambient,je.lightProbe.value=te.state.probe,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.directionalShadowMap.value=te.state.directionalShadowMap,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotShadowMap.value=te.state.spotShadowMap,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMap.value=te.state.pointShadowMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix),me.currentProgram=st,me.uniformsList=null,st}function wu(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=kr.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Tu(I,Q){let de=Me.get(I);de.outputColorSpace=Q.outputColorSpace,de.batching=Q.batching,de.batchingColor=Q.batchingColor,de.instancing=Q.instancing,de.instancingColor=Q.instancingColor,de.instancingMorph=Q.instancingMorph,de.skinning=Q.skinning,de.morphTargets=Q.morphTargets,de.morphNormals=Q.morphNormals,de.morphColors=Q.morphColors,de.morphTargetsCount=Q.morphTargetsCount,de.numClippingPlanes=Q.numClippingPlanes,de.numIntersection=Q.numClipIntersection,de.vertexAlphas=Q.vertexAlphas,de.vertexTangents=Q.vertexTangents,de.toneMapping=Q.toneMapping}function e0(I,Q,de,me,te){Q.isScene!==!0&&(Q=ce),Te.resetTextureUnits();let Fe=Q.fog,He=me.isMeshStandardMaterial?Q.environment:null,Ye=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Gs,qe=(me.isMeshStandardMaterial?Je:Ze).get(me.envMap||He),tt=me.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,st=!!de.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),je=!!de.morphAttributes.position,ft=!!de.morphAttributes.normal,St=!!de.morphAttributes.color,Gt=ji;me.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Gt=S.toneMapping);let Rt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Tt=Rt!==void 0?Rt.length:0,Qe=Me.get(me),Nt=p.state.lights;if(X===!0&&(U===!0||I!==_)){let yn=I===_&&me.id===b;le.setState(me,I,yn)}let mt=!1;me.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Nt.state.version||Qe.outputColorSpace!==Ye||te.isBatchedMesh&&Qe.batching===!1||!te.isBatchedMesh&&Qe.batching===!0||te.isBatchedMesh&&Qe.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Qe.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Qe.instancing===!1||!te.isInstancedMesh&&Qe.instancing===!0||te.isSkinnedMesh&&Qe.skinning===!1||!te.isSkinnedMesh&&Qe.skinning===!0||te.isInstancedMesh&&Qe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Qe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Qe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Qe.instancingMorph===!1&&te.morphTexture!==null||Qe.envMap!==qe||me.fog===!0&&Qe.fog!==Fe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==le.numPlanes||Qe.numIntersection!==le.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==st||Qe.morphTargets!==je||Qe.morphNormals!==ft||Qe.morphColors!==St||Qe.toneMapping!==Gt||Qe.morphTargetsCount!==Tt)&&(mt=!0):(mt=!0,Qe.__version=me.version);let Pn=Qe.currentProgram;mt===!0&&(Pn=ra(me,Q,te));let sr=!1,Dn=!1,Zr=!1,Ft=Pn.getUniforms(),Hn=Qe.uniforms;if(ne.useProgram(Pn.program)&&(sr=!0,Dn=!0,Zr=!0),me.id!==b&&(b=me.id,Dn=!0),sr||_!==I){ne.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ft.setValue(P,"projectionMatrix",I.projectionMatrix),Ft.setValue(P,"viewMatrix",I.matrixWorldInverse);let bn=Ft.map.cameraPosition;bn!==void 0&&bn.setValue(P,fe.setFromMatrixPosition(I.matrixWorld)),Z.logarithmicDepthBuffer&&Ft.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Ft.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Dn=!0,Zr=!0)}if(te.isSkinnedMesh){Ft.setOptional(P,te,"bindMatrix"),Ft.setOptional(P,te,"bindMatrixInverse");let yn=te.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ft.setValue(P,"boneTexture",yn.boneTexture,Te))}te.isBatchedMesh&&(Ft.setOptional(P,te,"batchingTexture"),Ft.setValue(P,"batchingTexture",te._matricesTexture,Te),Ft.setOptional(P,te,"batchingIdTexture"),Ft.setValue(P,"batchingIdTexture",te._indirectTexture,Te),Ft.setOptional(P,te,"batchingColorTexture"),te._colorsTexture!==null&&Ft.setValue(P,"batchingColorTexture",te._colorsTexture,Te));let Wn=de.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&V.update(te,de,Pn),(Dn||Qe.receiveShadow!==te.receiveShadow)&&(Qe.receiveShadow=te.receiveShadow,Ft.setValue(P,"receiveShadow",te.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(Hn.envMap.value=qe,Hn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&Q.environment!==null&&(Hn.envMapIntensity.value=Q.environmentIntensity),Dn&&(Ft.setValue(P,"toneMappingExposure",S.toneMappingExposure),Qe.needsLights&&t0(Hn,Zr),Fe&&me.fog===!0&&G.refreshFogUniforms(Hn,Fe),G.refreshMaterialUniforms(Hn,me,ie,ye,p.state.transmissionRenderTarget[I.id]),kr.upload(P,wu(Qe),Hn,Te)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(kr.upload(P,wu(Qe),Hn,Te),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Ft.setValue(P,"center",te.center),Ft.setValue(P,"modelViewMatrix",te.modelViewMatrix),Ft.setValue(P,"normalMatrix",te.normalMatrix),Ft.setValue(P,"modelMatrix",te.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let yn=me.uniformsGroups;for(let bn=0,Ll=yn.length;bn<Ll;bn++){let Ds=yn[bn];Be.update(Ds,Pn),Be.bind(Ds,Pn)}}return Pn}function t0(I,Q){I.ambientLightColor.needsUpdate=Q,I.lightProbe.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function n0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,Q,de){let me=Me.get(I);me.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),Me.get(I.texture).__webglTexture=Q,Me.get(I.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:de,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let de=Me.get(I);de.__webglFramebuffer=Q,de.__useDefaultFramebuffer=Q===void 0};let i0=P.createFramebuffer();this.setRenderTarget=function(I,Q=0,de=0){T=I,A=Q,D=de;let me=!0,te=null,Fe=!1,He=!1;if(I){let qe=Me.get(I);if(qe.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(P.FRAMEBUFFER,null),me=!1;else if(qe.__webglFramebuffer===void 0)Te.setupRenderTarget(I);else if(qe.__hasExternalTextures)Te.rebindTextures(I,Me.get(I.texture).__webglTexture,Me.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let je=I.depthTexture;if(qe.__boundDepthTexture!==je){if(je!==null&&Me.has(je)&&(I.width!==je.image.width||I.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(I)}}let tt=I.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(He=!0);let st=Me.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(st[Q])?te=st[Q][de]:te=st[Q],Fe=!0):I.samples>0&&Te.useMultisampledRTT(I)===!1?te=Me.get(I).__webglMultisampledFramebuffer:Array.isArray(st)?te=st[de]:te=st,R.copy(I.viewport),O.copy(I.scissor),H=I.scissorTest}else R.copy(J).multiplyScalar(ie).floor(),O.copy(K).multiplyScalar(ie).floor(),H=ge;if(de!==0&&(te=i0),ne.bindFramebuffer(P.FRAMEBUFFER,te)&&me&&ne.drawBuffers(I,te),ne.viewport(R),ne.scissor(O),ne.setScissorTest(H),Fe){let qe=Me.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Q,qe.__webglTexture,de)}else if(He){let qe=Q;for(let tt=0;tt<I.textures.length;tt++){let st=Me.get(I.textures[tt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+tt,st.__webglTexture,de,qe)}}else if(I!==null&&de!==0){let qe=Me.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qe.__webglTexture,de)}b=-1},this.readRenderTargetPixels=function(I,Q,de,me,te,Fe,He,Ye=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe){ne.bindFramebuffer(P.FRAMEBUFFER,qe);try{let tt=I.textures[Ye],st=tt.format,je=tt.type;if(!Z.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-me&&de>=0&&de<=I.height-te&&(I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ye),P.readPixels(Q,de,me,te,_e.convert(st),_e.convert(je),Fe))}finally{let tt=T!==null?Me.get(T).__webglFramebuffer:null;ne.bindFramebuffer(P.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(I,Q,de,me,te,Fe,He,Ye=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe)if(Q>=0&&Q<=I.width-me&&de>=0&&de<=I.height-te){ne.bindFramebuffer(P.FRAMEBUFFER,qe);let tt=I.textures[Ye],st=tt.format,je=tt.type;if(!Z.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ft),P.bufferData(P.PIXEL_PACK_BUFFER,Fe.byteLength,P.STREAM_READ),I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ye),P.readPixels(Q,de,me,te,_e.convert(st),_e.convert(je),0);let St=T!==null?Me.get(T).__webglFramebuffer:null;ne.bindFramebuffer(P.FRAMEBUFFER,St);let Gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Yf(P,Gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ft),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Fe),P.deleteBuffer(ft),P.deleteSync(Gt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,de=0){let me=Math.pow(2,-de),te=Math.floor(I.image.width*me),Fe=Math.floor(I.image.height*me),He=Q!==null?Q.x:0,Ye=Q!==null?Q.y:0;Te.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,de,0,0,He,Ye,te,Fe),ne.unbindTexture()};let s0=P.createFramebuffer(),r0=P.createFramebuffer();this.copyTextureToTexture=function(I,Q,de=null,me=null,te=0,Fe=null){Fe===null&&(te!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=te,te=0):Fe=0);let He,Ye,qe,tt,st,je,ft,St,Gt,Rt=I.isCompressedTexture?I.mipmaps[Fe]:I.image;if(de!==null)He=de.max.x-de.min.x,Ye=de.max.y-de.min.y,qe=de.isBox3?de.max.z-de.min.z:1,tt=de.min.x,st=de.min.y,je=de.isBox3?de.min.z:0;else{let Wn=Math.pow(2,-te);He=Math.floor(Rt.width*Wn),Ye=Math.floor(Rt.height*Wn),I.isDataArrayTexture?qe=Rt.depth:I.isData3DTexture?qe=Math.floor(Rt.depth*Wn):qe=1,tt=0,st=0,je=0}me!==null?(ft=me.x,St=me.y,Gt=me.z):(ft=0,St=0,Gt=0);let Tt=_e.convert(Q.format),Qe=_e.convert(Q.type),Nt;Q.isData3DTexture?(Te.setTexture3D(Q,0),Nt=P.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Te.setTexture2DArray(Q,0),Nt=P.TEXTURE_2D_ARRAY):(Te.setTexture2D(Q,0),Nt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment);let mt=P.getParameter(P.UNPACK_ROW_LENGTH),Pn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),sr=P.getParameter(P.UNPACK_SKIP_PIXELS),Dn=P.getParameter(P.UNPACK_SKIP_ROWS),Zr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Rt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,tt),P.pixelStorei(P.UNPACK_SKIP_ROWS,st),P.pixelStorei(P.UNPACK_SKIP_IMAGES,je);let Ft=I.isDataArrayTexture||I.isData3DTexture,Hn=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let Wn=Me.get(I),yn=Me.get(Q),bn=Me.get(Wn.__renderTarget),Ll=Me.get(yn.__renderTarget);ne.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ll.__webglFramebuffer);for(let Ds=0;Ds<qe;Ds++)Ft&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(I).__webglTexture,te,je+Ds),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(Q).__webglTexture,Fe,Gt+Ds)),P.blitFramebuffer(tt,st,He,Ye,ft,St,He,Ye,P.DEPTH_BUFFER_BIT,P.NEAREST);ne.bindFramebuffer(P.READ_FRAMEBUFFER,null),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(te!==0||I.isRenderTargetTexture||Me.has(I)){let Wn=Me.get(I),yn=Me.get(Q);ne.bindFramebuffer(P.READ_FRAMEBUFFER,s0),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,r0);for(let bn=0;bn<qe;bn++)Ft?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wn.__webglTexture,te,je+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wn.__webglTexture,te),Hn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yn.__webglTexture,Fe,Gt+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yn.__webglTexture,Fe),te!==0?P.blitFramebuffer(tt,st,He,Ye,ft,St,He,Ye,P.COLOR_BUFFER_BIT,P.NEAREST):Hn?P.copyTexSubImage3D(Nt,Fe,ft,St,Gt+bn,tt,st,He,Ye):P.copyTexSubImage2D(Nt,Fe,ft,St,tt,st,He,Ye);ne.bindFramebuffer(P.READ_FRAMEBUFFER,null),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Hn?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(Nt,Fe,ft,St,Gt,He,Ye,qe,Tt,Qe,Rt.data):Q.isCompressedArrayTexture?P.compressedTexSubImage3D(Nt,Fe,ft,St,Gt,He,Ye,qe,Tt,Rt.data):P.texSubImage3D(Nt,Fe,ft,St,Gt,He,Ye,qe,Tt,Qe,Rt):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Fe,ft,St,He,Ye,Tt,Qe,Rt.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Fe,ft,St,Rt.width,Rt.height,Tt,Rt.data):P.texSubImage2D(P.TEXTURE_2D,Fe,ft,St,He,Ye,Tt,Qe,Rt);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,sr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Dn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zr),Fe===0&&Q.generateMipmaps&&P.generateMipmap(Nt),ne.unbindTexture()},this.initRenderTarget=function(I){Me.get(I).__webglFramebuffer===void 0&&Te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Te.setTextureCube(I,0):I.isData3DTexture?Te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Te.setTexture2DArray(I,0):Te.setTexture2D(I,0),ne.unbindTexture()},this.resetState=function(){A=0,D=0,T=null,ne.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(t),n.unpackColorSpace=pt._getUnpackColorSpace()}};var Xt={};Eu(Xt,{RODA:()=>mi,RUIDO:()=>Ut,V:()=>En,agua:()=>js,arvore:()=>K3,aviao:()=>Kn,bosque:()=>er,caixas:()=>Bn,ceu:()=>Ii,chao:()=>An,clamp:()=>Qi,cortina:()=>Q3,fachada:()=>gi,fatias:()=>xl,fumaca:()=>Es,funde:()=>yl,junta:()=>Wt,luz:()=>Sn,mat:()=>Ks,mergeGeometries:()=>yt,mix:()=>$3,mt:()=>gn,palmeiras:()=>ou,pinta:()=>Ri,pista:()=>Xo,planta:()=>j3,pontos:()=>Qs,predio:()=>Ts,quadras:()=>jn,sm:()=>Wo,sombra:()=>qo,sorte:()=>es,tela:()=>vt});function yt(s,t=!1){let n=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),r=new Set(Object.keys(s[0].morphAttributes)),o={},a={},c=s[0].morphTargetsRelative,l=new rt,f=0;for(let u=0;u<s.length;++u){let h=s[u],d=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m])}if(t){let m;if(n)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,m,u),f+=m}}if(n){let u=0,h=[];for(let d=0;d<s.length;++d){let m=s[d].index;for(let x=0;x<m.count;++x)h.push(m.getX(x)+u);u+=s[d].attributes.position.count}l.setIndex(h)}for(let u in o){let h=Id(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let m=[];for(let y=0;y<a[u].length;++y)m.push(a[u][y][d]);let x=Id(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function Id(s){let t,n,i,r=-1,o=0;for(let f=0;f<s.length;++f){let u=s[f];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*n}let a=new t(o),c=new wt(a,n,i),l=0;for(let f=0;f<s.length;++f){let u=s[f];if(u.isInterleavedBufferAttribute){let h=l/n;for(let d=0,m=u.count;d<m;d++)for(let x=0;x<n;x++){let y=u.getComponent(d,x);c.setComponent(d+h,x,y)}}else a.set(u.array,l);l+=u.count*n}return r!==void 0&&(c.gpuType=r),c}var En=(...s)=>new W(...s),Qi=(s,t=0,n=1)=>Math.min(n,Math.max(t,s)),Wo=(s,t,n)=>(n=Qi((n-s)/(t-s)),n*n*(3-2*n)),$3=(s,t,n)=>s+(t-s)*n,es=s=>()=>((s=Math.imul(s^s>>>15,2246822519)^Math.imul(s^s>>>13,3266489917))>>>0)/4294967296,Ks=(s,t={})=>new ot({color:s,roughness:.7,metalness:0,...t}),vt=(s,t,n)=>{let i=document.createElement("canvas");i.width=s,i.height=t,n(i.getContext("2d"),s,t);let r=new Mo(i);return r.colorSpace=rn,r.anisotropy=8,r},Ut=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;{let s="shadowmap_pars_fragment",t=ct[s],n=t.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),i=t.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",n);n>0&&i>n&&(ct[s]=t.slice(0,n)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,sf=fract(sp),sb=(floor(sp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(tx.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,sb+tx,shadowCoord.z),sf.x),sf.y);
`+t.slice(i))}function Ri(s,t,n){s=s.index?s.toNonIndexed():s,n&&s.applyMatrix4(n),s.deleteAttribute("uv"),s.computeVertexNormals();let i=new ze(t),r=s.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([i.r,i.g,i.b],a*3);return s.setAttribute("color",new wt(o,3)),s}var gn=(s=0,t=0,n=0,i=0,r=0,o=0,a=1)=>new nt().compose(En(s,t,n),new Vt().setFromEuler(new _n(i,r,o)),Array.isArray(a)?En(...a):En(a,a,a)),Wt=(s,t={})=>new Ne(yt(s),new ot({vertexColors:!0,roughness:.75,...t}));function ml(s){let t=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],n=t.length,i=[],r=[];s.forEach(c=>t.forEach(([l,f])=>{let u=l*c.c,h=f*c.e;i.push(...c.v?[c.x+h,c.y,c.z-u]:[c.x,c.y+h,c.z-u])}));for(let c=0;c<s.length-1;c++)for(let l=0;l<n;l++){let f=c*n+l,u=c*n+(l+1)%n;r.push(f,u,f+n,u,u+n,f+n)}let o=(s.length-1)*n;for(let c=1;c<n-1;c++)r.push(o,o+c,o+c+1,0,c+1,c);let a=new rt;return a.setAttribute("position",new ke(i,3)),a.setIndex(r),a.computeVertexNormals(),a}var gl=()=>gl.t??=vt(64,64,s=>{let t=s.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffffffb0"),t.addColorStop(1,"#fff0"),s.fillStyle=t,s.fillRect(0,0,64,64)}),Sn=(s,t=.1)=>{let n=new en(new an({map:gl(),color:s,blending:Ki,transparent:!0,depthWrite:!1}));return n.scale.setScalar(t),n};function Kn({ca:s="#205B5B",cb:t="#E2AE53",nome:n="SAES",q:i=1}={}){let r=new at,o=56,a=2.1,c=.13,l=_=>{let R=Qi(_/.13),O=Qi((1-_)/.3);return c*Math.pow(Math.sin(Math.PI/2*R),.62)*(1-.93*Math.pow(1-O,1.7))},f=[];for(let _=0;_<=o;_++){let R=_/o;f.push(new be(Math.max(8e-4,l(1-R)),-a/2+a*R))}let u=new cn(f,40);u.rotateX(Math.PI/2);let h=u.attributes.position;for(let _=0;_<h.count;_++){let R=(h.getZ(_)+a/2)/a;R<.3&&h.setY(_,h.getY(_)+Math.pow(1-R/.3,1.6)*.085)}u.computeVertexNormals();let d=vt(1024*i,2560*i,(_,R,O)=>{_.scale(i,i),R/=i,O/=i,_.fillStyle="#f7f8f8",_.fillRect(0,0,R,O),_.fillStyle="#c9d2d4",_.fillRect(0,0,R*.09,O),_.fillRect(R*.91,0,R*.09,O);for(let H of[1,-1]){let k=ee=>R*(H>0?ee:1-ee);_.fillStyle=s,_.beginPath(),_.moveTo(k(.15),O*.2),_.lineTo(k(.2),O*.12),_.lineTo(k(.205),O),_.lineTo(k(.1),O),_.fill(),_.fillStyle=t,_.fillRect(Math.min(k(.21),k(.223)),O*.13,R*.013,O),_.fillStyle="#1b2b33";for(let ee=0;ee<44;ee++)ee===13||ee===30||(_.beginPath(),_.roundRect(k(.303)-11,O*(.17+ee*.0148),22,17,7),_.fill());_.strokeStyle="#9aa8ab",_.lineWidth=3;for(let ee of[.125,.36,.61,.83])_.strokeRect(Math.min(k(.24),k(.34)),O*ee,R*.1,O*.022);_.save(),_.translate(k(.375),O*.235),_.rotate(H*Math.PI/2),_.fillStyle=s,_.font='700 118px "Exo 2","Trebuchet MS",sans-serif',_.textAlign=H>0?"left":"right",_.textBaseline="middle",_.fillText(n,0,0),_.restore()}_.fillStyle="#0f1d24";for(let[H,k]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]])_.beginPath(),_.moveTo(R*H,O*.058),_.lineTo(R*k,O*.058),_.lineTo(R*(k+(k>.5?-.006:.006)*0),O*.082),_.lineTo(R*H,O*.082),_.fill()}),m=new Ne(u,new ot({map:d,roughness:.28,metalness:.05}));r.add(m);let x=Ks("#eef1f2",{roughness:.35,metalness:.1}),y=Ks(s,{roughness:.35}),g=Ks(t,{roughness:.35,metalness:.2}),p=Ks("#20282c",{roughness:.6}),M=Ks("#aeb9bd",{roughness:.3,metalness:.6}),v=(_,R,O=r)=>{let H=new Ne(_,R);return O.add(H),H},S=[],E=[];for(let _ of[1,-1]){let R=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*_,y:-.045,z:.13,c:.4,e:.05},{x:1.02*_,y:.03,z:-.27,c:.15,e:.02},{x:1.07*_,y:.045,z:-.31,c:.11,e:.014}];v(ml(_>0?R:R.map(ge=>ge)),x).material.side=ut,v(ml([{x:1.07*_,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*_,y:.17,z:-.4,c:.06,e:.01,v:1}]),g).material.side=ut,v(ml([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*_,y:.13,z:-.95,c:.1,e:.012}]),x);let O=new at;O.position.set(.34*_,-.045,-.25),O.rotation.y=.3*_;let H=v(new we(.52,.012,.1),x,O);H.position.z=-.05,r.add(O),S.push(O);let k=new at;k.position.set(.4*_,-.015,-.12),k.rotation.y=.32*_;let ee=v(new we(.3,.008,.07),M,k);ee.position.z=-.035,r.add(k),E.push(k);let oe=new at;oe.position.set(.36*_,-.135,.2),r.add(oe);let ye=[[0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(ge=>new be(...ge)),ie=new cn(ye,28);ie.rotateX(Math.PI/2),v(ie,y,oe).material.side=ut;let Ae=v(new Zt(.066,.009,10,28),M,oe);Ae.position.z=.147;let $=new at;$.position.z=.12;for(let ge=0;ge<14;ge++){let L=v(new we(.012,.052,.004),M,$);L.position.set(-Math.sin(ge*.4488)*.03,Math.cos(ge*.4488)*.03,0),L.rotation.z=ge*.4488,L.rotateY(.6)}v(new Ht(.018,.04,12).rotateX(Math.PI/2),g,$);let J=v(new bi(.058,24),p,oe);J.position.z=.105,oe.add($),(r.userData.fans??=[]).push($),v(new we(.012,.075,.26),x,oe).position.set(0,.085,-.04)}for(let[_,R,O]of[[0,.3,y],[.3,.42,g]]){let H=k=>({x:0,y:.09+k,z:-.6-k*.72,c:.32-k*.36,e:.03-k*.03,v:1});v(ml([H(_),H(R)]),O).material.side=ut}let A=new at;r.add(A);let D=(_,R,O,H)=>{let k=v(new Ue(H,H,.026,18).rotateZ(Math.PI/2),p,A);k.position.set(_,R,O),v(new Ue(H*.5,H*.5,.028,12).rotateZ(Math.PI/2),M,A).position.copy(k.position)};for(let _ of[1,-1]){v(new Ue(.012,.012,.15,8),M,A).position.set(.17*_,-.145,-.1);for(let H of[-.022,.022])for(let k of[-.055,-.145])D(.17*_+H,-.212,k,.032);v(new we(.05,.012,.1),M,A).position.set(.17*_,-.212,-.1)}v(new Ue(.009,.009,.13,8),M,A).position.set(0,-.16,.7),D(-.018,-.218,.7,.026),D(.018,-.218,.7,.026);let T=[Sn("#ff4038",.12),Sn("#35e07a",.12),Sn("#fff",.2),Sn("#ff3b30",.13),Sn("#fff3d0",.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((_,R)=>{T[R].position.set(..._),r.add(T[R])}),r.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),r.userData.estado=(_,{gear:R=0,flap:O=0,spoil:H=0,farol:k=0}={})=>{A.visible=R>.02,A.scale.set(1,Math.max(.02,R),1),A.position.y=(1-R)*-.05,S.forEach(ee=>ee.rotation.x=-O*.55),E.forEach(ee=>ee.rotation.x=H*.95),r.userData.fans.forEach(ee=>ee.rotation.z=_*23),T[2].visible=_*1.1%1<.09,T[3].visible=(_+.4)*1.1%1<.1,T[4].visible=k>.1};let b=new at;return b.add(r),b.userData=r.userData,b}var mi=.244;function Ii(s,t,n,i,r){let o=new Ot({side:$t,depthWrite:!1,uniforms:{a:{value:new ze(s)},b:{value:new ze(t)},c:{value:new ze(n)},s:{value:i},k:{value:new ze(r)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ut+`varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new Ne(new et(900,40,24),o);return a.frustumCulled=!1,a.renderOrder=5,a}function js(s,t,n,i,r,o){let a=new Ot({uniforms:{t:{value:0},f:{value:new ze(s)},r:{value:new ze(t)},s:{value:n},k:{value:new ze(i)},n:{value:new ze(r)},l:{value:o}},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Ut+`varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);q+=k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12;q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return new Ne(new Mt(1800,1800).rotateX(-Math.PI/2),a)}function An(s,t,n,i,r=0){let o=new zt(new Zi(s.map(f=>new be(f[0],-f[1]))).getPoints(s.length*7)),a=new tn(o,{depth:t,bevelEnabled:!0,bevelSize:1.1,bevelThickness:t*.6,bevelSegments:2,curveSegments:4});a.rotateX(-Math.PI/2),a.translate(0,r-t*1.6,0);let c=Ks(n,{roughness:1});c.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xyz;`),f.uniforms.ld={value:new ze(i)},f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;uniform vec3 ld;`+Ut).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep(`+(r-t*.42).toFixed(3)+","+(r-t*.03).toFixed(3)+",wq.y));")},c.customProgramCacheKey=()=>"chao"+t+"_"+r;let l=new Ne(a,c);return l.receiveShadow=!0,l}function Pd(){return Pd.t??=vt(2048,512,s=>{let t=[["CAF\xC9","#1f4a3a","#f4ead2"],["BOOKS","#6b1f24","#f6e2b0"],["FASHION","#17181a","#ffffff"],["DELI","#c23a1e","#fff6dd"],["FLOWERS","#3d6b3a","#ffe9f0"],["PIZZA","#a81c22","#fff"],["ELECTRONICS","#123a6b","#dff0ff"],["BAKERY","#8a5a2a","#fff3da"]],n=es(21);t.forEach(([i,r,o],a)=>{let c=a*256;s.save(),s.beginPath(),s.rect(c,0,256,512),s.clip(),s.fillStyle=r,s.fillRect(c,0,256,120),s.fillStyle="#0003",s.fillRect(c,104,256,16),s.fillStyle=o,s.font="700 62px Georgia,serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,c+128,56,224);let l=s.createLinearGradient(0,120,0,512);l.addColorStop(0,"#f6dfae"),l.addColorStop(.5,"#c99f66"),l.addColorStop(1,"#6b4c2e"),s.fillStyle=a===6?"#1b2a3a":a===2?"#d9d3c8":l,s.fillRect(c,120,256,392),s.fillStyle="#fff4cf";for(let u=0;u<5;u++)s.beginPath(),s.arc(c+28+u*50,146,8,0,7),s.fill(),s.fillRect(c+27+u*50,120,2,22);let f=(u,h,d,m)=>{s.fillStyle=m,s.beginPath(),s.roundRect(u-d*.13,h-d*.8,d*.26,d*.8,d*.1),s.fill(),s.fillStyle="#8a5c42",s.beginPath(),s.arc(u,h-d*.9,d*.1,0,7),s.fill()};if(a===1||a===6||a===7||a===3)for(let u=0;u<3;u++){let h=236+u*82;s.fillStyle=a===6?"#0c141c":"#5a3c22",s.fillRect(c+10,h,236,8);for(let d=0;d<14;d++){let m=22+n()*34,x=11+n()*4;if(a===6){if(d%3)continue;s.fillStyle=["#58c4ff","#ff7a5c","#8affc1","#ffd86b"][d/3&3],s.fillRect(c+14+d*16.6,h-46,42,34),s.fillStyle="#fff6",s.fillRect(c+18+d*16.6,h-42,16,8)}else a===7?(s.fillStyle=["#d99a4e","#b9742c","#eec27f"][d%3],s.beginPath(),s.ellipse(c+22+d*16.4,h-9,10,9,0,0,7),s.fill()):(s.fillStyle=`hsl(${n()*360|0} ${a===3?70:42}% ${36+n()*26}%)`,s.fillRect(c+14+d*16.4,h-m,x,m))}}if(a===2)for(let u=0;u<4;u++){let h=c+40+u*58;s.fillStyle=["#7b2f2b","#20406e","#e0b04a","#205B5B"][u],s.beginPath(),s.moveTo(h-20,300),s.lineTo(h+20,300),s.lineTo(h+15,372),s.lineTo(h+25,440),s.lineTo(h-25,440),s.lineTo(h-15,372),s.fill(),s.fillStyle="#b9b2a6",s.fillRect(h-4,276,8,26),s.beginPath(),s.arc(h,266,13,0,7),s.fill(),s.fillRect(h-3,440,6,46)}if(a===4)for(let u=0;u<70;u++)s.fillStyle=["#e24a68","#ffd23f","#f6f1ff","#c13fd0","#ff8a3d"][u%5],s.beginPath(),s.arc(c+14+n()*228,330+n()*130,6+n()*9,0,7),s.fill(),u%4===0&&(s.fillStyle="#3f7a35",s.fillRect(c+14+n()*228,360+n()*100,5,40));if(a===0||a===5){for(let u=0;u<3;u++)s.fillStyle="#4a2f1c",s.fillRect(c+26+u*80,402,48,7),s.fillRect(c+47+u*80,408,6,74);for(let u=0;u<5;u++)f(c+30+u*49,470+u%2*14,150,["#2f4a6b","#7b2f2b","#51603e","#23282d","#c9b48c"][u])}else for(let u=0;u<2;u++)f(c+70+u*110,500,170,["#2a2e35","#6b3c34"][u]);s.fillStyle="#0004",s.fillRect(c,488,256,24),s.restore()})})}function gi(s={value:.3},{esc:t=1,sol:n=En(-.7,.4,-.5),tinta:i="#ffc987",loja:r=0}={}){let o=new ot({roughness:.86,metalness:0});return o.onBeforeCompile=a=>{a.uniforms.uL=s,a.uniforms.uT={value:new ze(i)},a.uniforms.uS={value:n.clone().normalize()},a.uniforms.uE={value:t},a.uniforms.uJ={value:r},r&&(a.uniforms.uV={value:Pd()}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${r?"uniform sampler2D uV;":""}${Ut}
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
totalEmissiveRadiance+=cAce*ace*1.15;`).replace("#include <aomap_fragment>","{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}")},o.customProgramCacheKey=()=>"fachada"+(r?1:0),o}function Bn(s,t){let n=new pn(new we(1,1,1),t,s.length),i=new At,r=new ze;return s.forEach((o,a)=>{i.position.set(o.x,o.y+o.h/2,o.z),i.rotation.set(0,o.r||0,0),i.scale.set(o.w,o.h,o.d),i.updateMatrix(),n.setMatrixAt(a,i.matrix),n.setColorAt(a,r.set(o.c))}),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n}function xl(s,t,n,i=r=>r.z){let r=new at,o=new Map;return s.forEach(a=>{let c=Math.floor(i(a)/t);o.has(c)||o.set(c,[]),o.get(c).push(a)}),[...o.keys()].sort((a,c)=>a-c).forEach(a=>{let c=n(o.get(a).sort((l,f)=>i(l)-i(f)));for(let l of[].concat(c))l.computeBoundingSphere?.(),l.frustumCulled=!0,r.add(l)}),r}var J3=new Zn({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2}),jn=(s,t,n=10,i=!0)=>xl(s,n,r=>{let o=Bn(r,t);if(!i)return o;let a=new pn(o.geometry,J3,r.length);return a.instanceMatrix=o.instanceMatrix,a.renderOrder=-1,[o,a]});function Ts(s,t,n,i,r,o,a,c,l,f=0,u=1,h=0){let d=h,m=o,x=a,y=Math.cos(f),g=Math.sin(f),p=(b,_)=>[i+b*y+_*g,r-b*g+_*y],M=(b,_,R,O,H,k,ee)=>{let[oe,ye]=p(b,_);t.push({x:oe,y:R,z:ye,w:O,d:H,h:k,c:ee,r:f})},v=new ze(l),S=v.b>v.r+.012,E=S?c>9*u&&n()>.6?2:1:c>9*u?3:c>5*u?2:1,A=S?"#59656a":"#"+v.clone().lerp(new ze("#e8e0d0"),.45).getHexString();for(let b=0;b<E;b++){let _=E===1?c:c*[.56,.28,.16][b]/(E===2?.84:1);s.push({x:i,y:d,z:r,w:m,d:x,h:_,c:l,r:f}),d+=_,S||(M(0,0,d-.1*u,m+.15*u,x+.15*u,.07*u,A),M(0,0,d-.03*u,m+.23*u,x+.23*u,.05*u,A));for(let R of[1,-1])M(R*(m/2-.03*u),0,d,.06*u,x,.16*u,A),M(0,R*(x/2-.03*u),d,m,.06*u,.16*u,A);b<E-1&&(m*=.78,x*=.78)}let D=t.length,T=n();M(m*.12,-x*.1,d,m*.4,x*.36,(.3+T*.35)*u,"#8d8a83");for(let b=0;b<3;b++)M((n()-.5)*m*.7,(n()-.5)*x*.7,d,(.16+n()*.2)*u,(.14+n()*.16)*u,(.1+n()*.14)*u,n()>.5?"#a7adac":"#767c7d");T>.6&&M(-m*.22,x*.2,d,m*.18,x*.18,.36*u,"#6d7a7c"),c>8*u&&T>.35&&(M(0,0,d,.05*u,.05*u,c*.15,"#c5cccd"),M(0,0,d,.12*u,.12*u,c*.05,"#aab2b3"));for(let b=D+1;b<t.length;b++)t[b].mi=1;return d}var Es=()=>Es.t??=vt(128,128,s=>{let t=s.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"#fffc"),t.addColorStop(.5,"#fff5"),t.addColorStop(1,"#fff0"),s.fillStyle=t,s.fillRect(0,0,128,128)});function yl(s){s.updateMatrixWorld(!0);let t=s.matrixWorld.clone().invert(),n=new Map,i=[];s.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){let a=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(t.clone().multiply(o.matrixWorld));for(let f of Object.keys(a.attributes))["position","normal","uv","color"].includes(f)||a.deleteAttribute(f);let c=o.material,l=c.map?c.uuid:[c.color?.getHex(),c.roughness,c.metalness,c.side,c.vertexColors,c.emissive?.getHex(),!!a.attributes.uv].join();n.has(l)||n.set(l,{m:c,l:[]}),n.get(l).l.push(a)}else o.isSprite&&i.push(o)});let r=new at;for(let{m:o,l:a}of n.values()){let c=new Ne(yt(a),o);c.castShadow=c.receiveShadow=!0,r.add(c)}for(let o of i){let a=new en(o.material);o.getWorldPosition(a.position).applyMatrix4(t),a.scale.copy(o.scale),r.add(a)}return r.position.copy(s.position),r.quaternion.copy(s.quaternion),r.scale.copy(s.scale),r}function ou(s){let t=vt(256,64,(l,f,u)=>{let h=es(4);l.strokeStyle="#cfd6a8",l.lineWidth=3,l.beginPath(),l.moveTo(0,u/2),l.lineTo(f-6,u/2),l.stroke();for(let d=0;d<60;d++){let m=d/60,x=(u/2-2)*Math.sin(Math.PI*Math.min(1,.12+m*.92))**.6,y=150+h()*90|0;l.strokeStyle=`rgb(${y},${y},${y})`,l.lineWidth=2.6;for(let g of[1,-1])l.beginPath(),l.moveTo(m*f,u/2),l.quadraticCurveTo(m*f+9,u/2+g*x*.5,m*f+20,u/2+g*x),l.stroke()}}),n=[],i=[],r=[],o=es(5);for(let l=0;l<24;l++){let f=l*2.399,u=.95-1.55*(l/24)+o()*.12,h=[];for(let d=0;d<=5;d++){let m=d/5,x=1.12*m;h.push(En(x*Math.cos(u*(1-m*.6)),x*Math.sin(u)*.75-.7*m*m*m,0))}for(let d=0;d<5;d++)for(let m of[1,-1]){let x=h[d],y=h[d+1],g=.115,p=(S,E,A)=>{let D=En(S.x,S.y-Math.abs(A)*.42,A*g).applyAxisAngle(En(0,1,0),f);n.push(D.x+.02,D.y+2.02,D.z);let T=En(-.25,1,A*.5).applyAxisAngle(En(0,1,0),f).normalize();i.push(T.x,T.y,T.z),r.push(E,.5+A*.5)},M=d/5,v=(d+1)/5;p(x,M,0),p(y,v,0),p(y,v,m),p(x,M,0),p(y,v,m),p(x,M,m)}}let a=new rt;a.setAttribute("position",new ke(n,3)),a.setAttribute("normal",new ke(i,3)),a.setAttribute("uv",new ke(r,2));let c=[];for(let l=0;l<9;l++){let f=l*.225,u=.058-.0022*l+.012*(l===0);c.push(Ri(new Ue(u*.9,u*1.06,.225,8),l%2?"#8f7a5c":"#9b8767",gn(.02*Math.sin(f),f+.112,0)))}for(let l=0;l<6;l++)c.push(Ri(new et(.05,6,5),"#7a5a2c",gn(Math.cos(l)*.07,1.95,Math.sin(l)*.07)));return xl(s,24,l=>[[a,new ot({map:t,alphaTest:.4,side:ut,roughness:.8,color:"#a6c574"})],[yt(c),new ot({vertexColors:!0,roughness:.95})]].map(([f,u])=>{let h=new pn(f,u,l.length),d=new At;return l.forEach(([m,x,y,g],p)=>{d.position.set(m,x,y),d.rotation.set(.04*Math.sin(p*3),p*2.4,.05*Math.cos(p*5)),d.scale.setScalar(g),d.updateMatrix(),h.setMatrixAt(p,d.matrix)}),h.castShadow=!0,h}),l=>l[2])}function K3(){return yt([Ri(new Ue(.05,.08,.6,6),"#6b5238",gn(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([s,t,n,i],r)=>Ri(new _s(i,1),["#3d6b35","#4b7c3c","#457438","#568744"][r],gn(s,t,n,r,r*2,0,[1,.86,1])))])}function j3(s,t){let n=new pn(s,new ot({vertexColors:!0,roughness:.95,side:ut}),t.length),i=new At;return t.forEach(([r,o,a,c],l)=>{i.position.set(r,o,a),i.rotation.y=l*2.4,i.scale.setScalar(c),i.updateMatrix(),n.setMatrixAt(l,i.matrix)}),n.castShadow=!0,n.frustumCulled=!1,n}function Xo(s,t,n){let i=new at,r=new ot({roughness:.8});r.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float bor,pin;${Ut}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(s/2).toFixed(1)}-abs(wq.y),W=${(t/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));`)},r.customProgramCacheKey=()=>"pista"+s+"_"+t;let o=new Ne(new Mt(t,s).rotateX(-Math.PI/2),r);o.receiveShadow=!0,i.add(o),n.forEach((h,d)=>{let m=vt(256,512,(y,g,p)=>{y.fillStyle="#d6d4cc",y.font="700 300px Arial,sans-serif",y.textAlign="center",y.save(),y.translate(g/2,p*.82),y.scale(.72,1.75),y.fillText(h,0,0),y.restore();let M=es(d+4);y.globalCompositeOperation="destination-out";for(let v=0;v<900;v++)y.fillStyle=`rgba(0,0,0,${M()*.35})`,y.fillRect(M()*g,M()*p,2+M()*5,4+M()*26)}),x=new Ne(new Mt(1.9,3.6).rotateX(-Math.PI/2),new ot({map:m,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));x.position.set(0,.004,(d?1:-1)*(s/2-8.4)),x.rotation.y=d?0:Math.PI,x.receiveShadow=!0,i.add(x)});let a=[],c=[],l=new ze,f=[];for(let h=-s/2;h<=s/2;h+=3.4)for(let d of[1,-1]){let m=d*(t/2+.16);f.push(Ri(new Ue(.018,.026,.07,8),"#d8a024",gn(m,.035,h))),a.push(m,.085,h),l.set(h>s*.36?"#ffb347":"#ffe9bf"),c.push(l.r,l.g,l.b)}for(let h=0;h<9;h++)for(let[d,m]of[[-s/2-.3,"#3dff8f"],[s/2+.3,"#ff4438"]])a.push((h-4)*t/8,.07,d),l.set(m),c.push(l.r,l.g,l.b);i.add(Wt(f));let u=new rt;return u.setAttribute("position",new ke(a,3)),u.setAttribute("color",new ke(c,3)),i.add(new vs(u,new Yi({size:.17,map:gl(),vertexColors:!0,transparent:!0,blending:Ki,depthWrite:!1}))),i}var Qs=(s,t)=>{let n=new rt;n.setAttribute("position",new ke(new Float32Array(s*3),3)),n.setAttribute("color",new ke(new Float32Array(s*3),3));let i=new vs(n,new Yi({size:t,map:gl(),vertexColors:!0,transparent:!0,blending:Ki,depthWrite:!1}));return i.frustumCulled=!1,i};function Q3(){let s=new Ot({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new ze("#eef4f5")}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ut+`varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));
#include <colorspace_fragment>
}`}),t=new Qt;return t.add(new Ne(new Mt(2,2),s)),t.children[0].frustumCulled=!1,{s:t,m:s}}function qo(s,t,n,i,r=2048){let o=new wi(t,n);o.castShadow=!0,o.shadow.mapSize.set(r,r);let a=o.shadow.camera;return a.left=a.bottom=-34,a.right=a.top=34,a.near=1,a.far=160,o.shadow.bias=-6e-4,o.shadow.normalBias=.05,o.userData.dir=i.clone(),o.userData.segue=c=>{o.target.position.copy(c),o.position.copy(c).addScaledVector(o.userData.dir,80),o.target.updateMatrixWorld()},o}function er({cores:s=["#b5541c","#d08a1f","#c9a227","#8a9a34","#5e7f33","#a83c1a","#4c7030"],longeZ:t=164,fatia:n=8}={}){let i=vt(256,256,(y,g)=>{let p=es(77);for(let M=0;M<95;M++){let v=Math.sqrt(p())*104,S=p()*6.3,E=135+p()*85|0;y.save(),y.translate(128+Math.cos(S)*v,128+Math.sin(S)*v),y.rotate(p()*6.3),y.fillStyle=`rgb(${E},${E},${E})`,y.beginPath(),y.moveTo(-23,0),y.quadraticCurveTo(0,-19,24,0),y.quadraticCurveTo(0,19,-23,0),y.fill(),y.restore()}}),r=[],o=[],a=[],c=[],l=es(19),f=[];for(let y=0;y<9;y++){let g=y*2.4,p=y?.24+.09*(y%3):0;f.push([Math.cos(g)*p,.68+y%4*.13,Math.sin(g)*p,.21+.06*(y*7%4)/3])}for(let y=0;y<117;y++){let g=f[y%9],p=l()*2-1,M=l()*6.3,v=Math.sqrt(1-p*p),S=En(v*Math.cos(M),p*.8,v*Math.sin(M)).normalize(),E=En(g[0],g[1],g[2]).addScaledVector(S,g[3]*(.72+l()*.35)),A=En(l()-.5,l()-.5,l()-.5).normalize(),D=A.clone().cross(S).normalize(),T=S.clone().cross(D).addScaledVector(S,(l()-.5)*1.2).normalize(),b=.135+l()*.05,_=Qi(.55+(E.y-.55)*.75,.45,1),R=E.clone().sub(En(0,.72,0)).normalize().lerp(S,.45).normalize();for(let[O,H]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let k=E.clone().addScaledVector(D,O*b).addScaledVector(T,H*b);r.push(k.x,k.y,k.z),o.push(R.x,R.y,R.z),a.push((O+1)/2,(H+1)/2),c.push(_,_,_)}}let u=new rt;u.setAttribute("position",new ke(r,3)),u.setAttribute("normal",new ke(o,3)),u.setAttribute("uv",new ke(a,2)),u.setAttribute("color",new ke(c,3));let h=new rt;{let y=r.length/3,g=[];for(let p=0;p<y;p+=18)for(let M=0;M<6;M++)g.push(p+M);for(let[p,M,v]of[["position",r,3],["normal",o,3],["uv",a,2],["color",c,3]]){let S=[];for(let E=0;E<g.length;E+=6){let A=[0,1,2].map(D=>(M[g[E]*v+D]+M[g[E+2]*v+D])/2);for(let D=0;D<6;D++)for(let T=0;T<v;T++){let b=M[g[E+D]*v+T];S.push(p==="position"?A[T]+(b-A[T])*1.4:b)}}h.setAttribute(p,new ke(S,v))}}let d=yt(f.map((y,g)=>Ri(new _s(y[3]*.56,1),"#5f5f5f",gn(y[0],y[1],y[2],g,g*2)))),m=yt([Ri(new Ue(.02,.042,.62,7),"#54412f",gn(0,.31,0)),Ri(new Ue(.01,.02,.36,5),"#54412f",gn(.09,.6,0,0,0,-.6)),Ri(new Ue(.01,.02,.36,5),"#54412f",gn(-.08,.62,.04,.3,0,.6))]),x=[1,2,0].map(y=>{let g=new ot({vertexColors:!0,roughness:.95,...y===1?{map:i,alphaTest:.42,side:ut}:{}});return y===1&&(g.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.24;
#include <opaque_fragment>`)}),g});return y=>xl(y,n,g=>{let p=[],M=new At,v=new ze;return[[u,1],[d,2],[m,0]].forEach(([S,E],A)=>{if(E===2&&Math.abs(g[0][2]-148)<10)return;let D=new pn(E===1&&g[0][2]>t?h:S,x[A],g.length);g.forEach((T,b)=>{M.position.set(T[0],T[1],T[2]),M.rotation.y=b*2.4,M.scale.set(T[3],T[3]*(.9+b%5*.07),T[3]),M.updateMatrix(),D.setMatrixAt(b,M.matrix),E&&D.setColorAt(b,v.set(s[T[4]??(b*7+(b>>3))%7]).multiplyScalar(.75+b%4*.1))}),D.castShadow=D.receiveShadow=!0,p.push(D)}),p},g=>g[2])}var{V:eg,mt:xn,pinta:tg,mat:vl,mix:dx}=Xt,au=(s,t)=>{let n=atob(s),i=new Uint8Array(n.length);for(let r=0;r<n.length;r++)i[r]=n.charCodeAt(r);return new t(i.buffer)},_l=Ut+"float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n3(vec3 p){p+=57.;vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}";function ng(){let s=new ot({color:"#fff",roughness:.72,metalness:.18,envMapIntensity:.7});return s.defines={PATINA:1},s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float oc;varying float vO;varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=oc;oP=position;oN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform mat3 normalMatrix;varying float vO;varying vec3 oP,oN;`+_l+"float esc,rel;").replace("#include <color_fragment>",`
 {float g=n3(oP*2.3),f=n3(oP*vec3(9.,2.2,9.)),k=n3(oP*31.);esc=smoothstep(.50,.72,n3(oP*vec3(13.,.9,13.)+3.)*.75+f*.28);float ex=clamp(oN.y*.5+.5,0.,1.);
 vec3 a=vec3(.335,.560,.480),b=vec3(.505,.705,.615),c=vec3(.150,.285,.250),d=vec3(.215,.130,.075);vec3 p=mix(a,b,smoothstep(.3,.72,g*.6+ex*.45));p=mix(p,c,esc*.62*(1.-ex*.55));p*=.86+.28*k;
 p=mix(d*.75,p,smoothstep(.10,.50,vO+.12*(k-.5)));float ch=min(abs(fract(oP.y*2.1+.13*sin(atan(oP.x,oP.z)*2.))-.5),.5);p*=1.-.10*(1.-smoothstep(0.,.018,abs(ch-.49)));diffuseColor.rgb=p*mix(.34,1.,vO);rel=k;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float e=.014;vec3 gr=vec3(n3((oP+vec3(e,0,0))*24.),n3((oP+vec3(0,e,0))*24.),n3((oP+vec3(0,0,e))*24.))-n3(oP*24.);normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*.32);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.86,.52,vO*(1.-esc*.5));`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.35,1.,vO);reflectedLight.indirectSpecular*=vO;")},s}var ig=s=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let t=s.attributes.position.count,n=new Float32Array(t).fill(.92);return s.setAttribute("oc",new wt(n,1)),s};function Hr(s,t=[.62,.34],n=1){let i=vl(s,{roughness:.95});return i.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`+_l).replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 A=abs(oN);float u=A.x>A.z?oP.z:oP.x;vec2 B=vec2(${t[0]},${t[1]}),p=vec2(u,oP.y)/B;p.x+=.5*mod(floor(p.y),2.);vec2 g=fract(p),fw=fwidth(p)+1e-4;float j=A.y>.6?0.:max(1.-smoothstep(.035,.035+fw.y*1.5,min(g.y,1.-g.y)),1.-smoothstep(.02,.02+fw.x*1.5,min(g.x,1.-g.x)));j*=1.-smoothstep(.3,.9,max(fw.x,fw.y));
 float h=h2(floor(p)+2.);diffuseColor.rgb*=(.80+.24*h)*(.84+.3*n3(oP*6.))*(1.-.42*j)*(.9+.16*n3(oP*38.));diffuseColor.rgb*=1.-.30*smoothstep(.45,.8,n3(oP*vec3(5.,.7,5.)));}`)},i.customProgramCacheKey=()=>"pedra"+t,i}function Ml(){let s=new at,t=window.ESTATUA,n=ng(),i=new at;i.position.y=8.05,s.add(i);let r=(g,p,M=i)=>{let v=new Ne(g,p);return v.castShadow=v.receiveShadow=!0,M.add(v),v};{let g=au(t.p,Int16Array),p=au(t.n,Int8Array),M=g.length/3,v=new Float32Array(M*3),S=new Float32Array(M*3),E=new Float32Array(M);for(let D=0;D<M;D++){for(let T=0;T<3;T++)v[D*3+T]=g[D*3+T]/4e3,S[D*3+T]=p[D*4+T]/127;E[D]=p[D*4+3]/127}let A=new rt;A.setAttribute("position",new wt(v,3)),A.setAttribute("normal",new wt(S,3)),A.setAttribute("oc",new wt(E,1)),A.setIndex(new wt(au(t.i,Uint16Array),1)),r(A,n)}let o=[],a=(g,p)=>{g=ig(g),p&&g.applyMatrix4(p),o.push(g)};{let g=[[.268,0],[.3,.008],[.303,.03],[.29,.04],[.3,.105],[.318,.115],[.322,.14],[.302,.15],[.272,.145],[.268,0]].map(M=>new be(...M)),p=xn(0,5.155,-.035,-.13);a(new cn(g,56,-2,4),p);for(let M=0;M<7;M++){let v=(M-3)*.4,S=new Ht(.036,.7,4,1);S.scale(1,1,.55),S.translate(0,.35,0),a(S,p.clone().multiply(xn(Math.sin(v*1.1)*.27,.09+Math.cos(v)*.03,.03+.21*Math.cos(v*1.1),.38*Math.cos(v),0,-v*1.02)))}}{let g=[[0,-.42],[.022,-.4],[.05,-.36],[.03,-.31],[.044,-.27],[.05,-.05],[.058,.08],[.046,.14],[.075,.2],[.12,.27],[.17,.3],[.205,.31],[.212,.34],[.175,.352],[.12,.355],[.12,.47],[.14,.49],[.14,.515],[0,.52]].map(T=>new be(...T)),p=new cn(g,40),M=p.attributes.position;for(let T=0;T<M.count;T++){let b=M.getY(T);if(b>-.28&&b<.09){let _=Math.atan2(M.getZ(T),M.getX(T)),R=1+.1*Math.cos(_*12);M.setX(T,M.getX(T)*R),M.setZ(T,M.getZ(T)*R)}}p.computeVertexNormals();let v=xn(-.872,5.8,.125,.07,0,.05);a(p,v),a(new Zt(.2,.0075,6,40).rotateX(Math.PI/2),v.clone().multiply(xn(0,.43,0)));for(let T=0;T<26;T++)a(new Ue(.0045,.0045,.09,5),v.clone().multiply(xn(Math.cos(T*.2417)*.2,.385,Math.sin(T*.2417)*.2)));let S=new et(1,44,40),E=S.attributes.position;for(let T=0;T<E.count;T++){let b=eg().fromBufferAttribute(E,T),_=(b.y+1)/2,R=Math.atan2(b.z,b.x),O=Math.sin(Math.PI*Math.pow(_,.62))*.145*(1+.2*Math.sin(R*5+_*7)*(.3+_)),H=.05*_*_;E.setXYZ(T,Math.cos(R+_*1.1)*O+H,_*.52*(1+.1*Math.sin(R*3+1)*_),Math.sin(R+_*1.1)*O)}S.computeVertexNormals(),S.applyMatrix4(v.clone().multiply(xn(0,.5,0)));let A=r(S,new ot({color:"#ffbf45",metalness:1,roughness:.24,emissive:"#ff9a1f",emissiveIntensity:.55,envMapIntensity:1.6})),D=Sn("#ffb54a",1.25);D.material.opacity=.5,D.position.set(-.88,6.52,.15),i.add(D),s.userData.chama=D}{let g=vt(420,640,(S,E,A)=>{S.fillStyle="#808080",S.fillRect(0,0,E,A),S.strokeStyle="#5a5a5a",S.lineWidth=10,S.strokeRect(22,22,E-44,A-44),S.fillStyle="#3c3c3c",S.textAlign="center",S.font='700 74px Georgia,"Times New Roman",serif',["JULY","IV","MDCC","LXXVI"].forEach((D,T)=>S.fillText(D,E/2,170+T*116))});g.colorSpace=Jn;let p=new ot({color:"#7fb09d",roughness:.75,metalness:.15,map:g.clone(),bumpMap:g,bumpScale:-3});p.map.colorSpace=Jn,p.color.multiplyScalar(1.75);let M=vl("#79ab99",{roughness:.8}),v=r(new we(.56,.86,.085),[M,M,M,M,p,M]);v.position.set(.6,3.52,.7),v.rotation.set(-.24,.3,-.1)}let c=r(yt(o.map(g=>{for(let p of Object.keys(g.attributes))["position","normal","oc"].includes(p)||g.deleteAttribute(p);return g})),n),l=Hr("#cdbb9d",[.52,.27]),f=Hr("#ddceb2",[1.1,.5]),u=vl("#3b332a",{roughness:1}),h=(g,p,M,v=l,S=g)=>{let E=new we(g,p,S);return E.translate(0,M+p/2,0),r(E,v,s)};{let g=new Ue(2.29068,2.828,3,4,6);g.rotateY(Math.PI/4);let p=g.toNonIndexed();p.computeVertexNormals(),p.translate(0,1.5+1.5,0),r(p,l,s)}h(4.5,.34,1.2,f),h(4.1,.22,1.54,f),h(3.55,.2,4.5,f),h(3.2,.28,4.7,f),h(2.62,1.75,4.98),h(3.35,.16,6.73,f),h(3.55,.2,6.89,f),h(2.7,.42,7.09,f),h(2.15,.34,7.51,f),h(1.95,.2,7.85,f);let d=[],m=[],x=[];for(let g=0;g<4;g++){let p=new nt().makeRotationY(g*Math.PI/2),M=(v,S,E)=>{let A=tg(v,E,p.clone().multiply(S));m.push(A)};for(let v=0;v<4;v++)M(new Ue(.115,.135,1.62,14),xn(-1.02+v*.68,5.86,1.42),"#d9caae");for(let v=0;v<4;v++)M(new we(.34,.1,.34),xn(-1.02+v*.68,6.69,1.42),"#e2d4ba"),M(new we(.36,.1,.36),xn(-1.02+v*.68,5.03,1.42),"#e2d4ba");for(let v=0;v<3;v++)M(new we(.4,1.4,.08),xn(-.68+v*.68,5.8,1.29),"#2b2620");M(new we(.62,1.15,.14),xn(0,3.4,1.8,-.13),"#2b2620"),M(new Ue(.31,.31,.14,20,1,!1,0,Math.PI).rotateX(-Math.PI/2).rotateZ(Math.PI/2),xn(0,3.97,1.725,-.13),"#2b2620");for(let v of[-1,1])M(new we(.14,1.3,.2),xn(v*.4,3.42,1.82,-.13),"#e0d2b8");for(let v=0;v<9;v++)M(new Ue(.075,.075,.05,12).rotateX(Math.PI/2),xn(-1.28+v*.32,4.6,1.79),"#b9a888");for(let v=0;v<15;v++)M(new Ue(.03,.045,.3,8),xn(-1.6+v*.2285,7.24,1.66),"#d9caae");M(new we(3.5,.07,.14),xn(0,7.42,1.66),"#e4d7be")}let y=Wt(m,{roughness:.92});y.castShadow=y.receiveShadow=!0,s.add(y);{let g=(M,v)=>{let S=[];for(let E=0;E<22;E++){let A=E%2?M:v,D=E/22*6.2832;S.push(new be(Math.cos(D)*A,Math.sin(D)*A))}return new zt(S)},p=(M,v,S,E,A)=>{let D=new tn(g(M,v),{depth:S,bevelEnabled:!1});D.rotateX(-Math.PI/2),D.translate(0,E,0);let T=D.index?D.toNonIndexed():D;return T.computeVertexNormals(),r(T,A,s)};p(4.35,5.9,.95,0,Hr("#a89679",[.7,.24])),p(4.45,6.02,.12,.95,f),p(4.05,5.5,.05,1.03,vl("#6f8a4e",{roughness:1})),h(5.4,.2,1.02,f)}return s}var{V:Oe,mt:Le,pinta:sg,mat:Dd,mix:mx,clamp:Sl}=Xt,Ld=(s,t,n)=>{let i=s.attributes.position.count,r=new Float32Array(i*2);for(let o=0;o<i;o++)r.set([t,n],o*2);return s.setAttribute("pt",new wt(r,2)),s},dt=(s,t,n,i=0,r=0)=>Ld(sg(s,t,n),i,r),Xe=(s,t,n,i=0,r=0)=>{s=s.index?s.toNonIndexed():s,n&&s.applyMatrix4(n);for(let l of Object.keys(s.attributes))["position","normal"].includes(l)||s.deleteAttribute(l);let o=new ze(t),a=s.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c.set([o.r,o.g,o.b],l*3);return s.setAttribute("color",new wt(c,3)),Ld(s,i,r)},Ct=(s,t,n,i,r=6,o=0,a=n)=>{let c=t.clone().sub(s);return Xe(new Ue(a,n,c.length(),r),i,new nt().compose(s.clone().add(t).multiplyScalar(.5),new Vt().setFromUnitVectors(Oe(0,1,0),c.normalize()),Oe(1,1,1)),o)};function Cn(s,t=!0){let n=s[0].p.length,i=[],r=[];s.forEach(u=>u.p.forEach(([h,d])=>i.push(h,d,u.z)));for(let u=0;u<s.length-1;u++)for(let h=0;h<n;h++){let d=u*n+h,m=u*n+(h+1)%n;r.push(d,d+n,m,m,d+n,m+n)}if(t)for(let[u,h]of[[0,1],[(s.length-1)*n,0]])for(let d=1;d<n-1;d++)h?r.push(u,u+d,u+d+1):r.push(u,u+d+1,u+d);let o=new rt;o.setAttribute("position",new ke(i,3)),o.setIndex(r),o.computeVertexNormals();let a=o.attributes.position,c=o.attributes.normal,l=0,f=Oe();for(let u=0;u<a.count;u++)f.add(Oe().fromBufferAttribute(a,u));f.divideScalar(a.count);for(let u=0;u<a.count;u++)l+=(a.getX(u)-f.x)*c.getX(u)+(a.getY(u)-f.y)*c.getY(u);if(l<0){let u=o.index.array;for(let h=0;h<u.length;h+=3){let d=u[h];u[h]=u[h+1],u[h+1]=d}o.computeVertexNormals()}return o}var Ud=(s,t,n,i=.012,r=.24)=>{let o=n-t;return[[-s*.86,t],[-s,t+o*.22],[-s*1.01,t+o*.62],[-s*.97,n-o*r*.55],[-s*.86,n],[-s*.4,n+i*.8],[0,n+i],[s*.4,n+i*.8],[s*.86,n],[s*.97,n-o*r*.55],[s*1.01,t+o*.62],[s,t+o*.22],[s*.86,t]]},Zo=(s,t)=>dt(new bi(.5,18).rotateX(-Math.PI/2),"#0b0c0e",Le(0,.0035,0,0,0,0,[s*1.22,1,t*1.16]),1),On="#ffffff",Di="#0c1318",Wr="#c3cbce",ts="#121517";function bl(s){let t=[Zo(.145,.32)],n=s==="suv",i=n?.06:.057,r=n?.066:.054,o=n?.108:.087,a=.14,c=(m,x,y,g=0,p=0)=>t.push(dt(m,x,y,g,p)),l=(m,x,y,g,p,M,v,S=0,E=0,A=0,D=0)=>c(new we(m,x,y),g,Le(p,M,v,A,D,0),S,E),f=[[-a,.8,.034,r-.014],[-a+.006,.93,.026,r-.004],[-a*.8,1,.02,r],[-.075,1,.018,r+.003],[0,1,.018,r+.003],[.062,1,.018,r+.001],[.095,1,.019,r-.005],[.12,.97,.022,r-.012],[.133,.9,.026,r-.02],[a,.74,.032,r-.028]];t.push(Xe(Cn(f.map(([m,x,y,g])=>({z:m,p:Ud(i*x,y,g,.004)}))),On));let u=n?[[-.132,.86,r,r+.004],[-.118,.83,r,o-.01],[-.104,.8,r,o-.002],[-.03,.8,r,o],[.024,.79,r,o-.005],[.046,.84,r,r+.022],[.068,.9,r,r+.003]]:[[-.112,.86,r,r+.003],[-.09,.82,r,r+.016],[-.062,.76,r,o-.004],[-.02,.76,r,o],[.02,.76,r,o-.004],[.046,.83,r,r+.018],[.074,.9,r,r+.002]];t.push(Xe(Cn(u.map(([m,x,y,g])=>{let p=i*x,M=p*(1-.16*Sl((g-r)/(o-r)));return{z:m,p:[[-p,y],[-(p+M)/2-.001,(y+g)/2],[-M,g-.003],[-M*.82,g],[0,g+.0015],[M*.82,g],[M,g-.003],[(p+M)/2+.001,(y+g)/2],[p,y]]}})),Di));let h=n?[[-.112,o-.003],[-.1,o+.001],[-.03,o+.003],[.018,o+5e-4],[.028,o-.006]]:[[-.064,o-.004],[-.052,o+5e-4],[-.02,o+.003],[.012,o+.001],[.024,o-.005]],d=i*(n?.68:.645);t.push(Xe(Cn(h.map(([m,x])=>({z:m,p:[[-d,x-.004],[-d*.98,x],[-d*.6,x+.0022],[0,x+.003],[d*.6,x+.0022],[d*.98,x],[d,x-.004]]}))),On));for(let m of[1,-1]){let x=(y,g,p)=>Oe(m*i*p,g,y);t.push(Ct(x(.07,r+.001,.9),x(.023,o-.004,.67),.0026,On,5),Ct(x(n?-.126:-.106,r+.002,.86),x(n?-.11:-.062,o-.004,.67),.0034,On,5),Ct(x(-.016,r+.001,.95),x(-.016,o-.003,.67),.0028,Di,5)),n&&t.push(Ct(x(-.075,r+.001,.92),x(-.075,o-.003,.68),.003,On,5),Ct(Oe(m*i*.62,o+.007,-.1),Oe(m*i*.62,o+.007,.012),.0018,Wr,5));for(let y of[.058,-.016,-.078])l(.0012,r*.62,.0012,"#0a0b0c",m*i*1.012,r*.62,y,1);l(.0016,.0016,.16,"#0a0b0c",m*i*1.01,r-.002,-.01,1);for(let y of[-.004,-.066])l(.003,.0026,.012,Wr,m*i*1.016,r-.01,y);l(.004,.006,.2,ts,m*i*.97,.021,0,1),t.push(Xe(new et(.0085,8,6),On,Le(m*(i+.01),r+.008,.046,0,0,0,[.9,.75,.6]))),l(.008,.002,.003,ts,m*(i+.003),r+.005,.047,1),t.push(Xe(new et(.01,8,6),"#fff4d8",Le(m*i*.66,r-.021,.1335,0,m*.35,0,[1.15,.55,.5]),0,2.4),Xe(new et(.011,8,6),"#ff2a18",Le(m*i*.76,r-.012,-.1375,0,0,0,[1,.52,.42]),0,1.5)),l(.016,.0022,.002,"#ffffff",m*i*.7,r-.0285,.1385,0,1.2),t.push(Xe(new Ue(.0035,.0035,.012,8).rotateX(Math.PI/2),"#8b9295",Le(m*i*.55,.026,-.14)));for(let y of[.088,-.086]){let p=m*(i-.004);t.push(Xe(new Zt(.0225-.006,.0066,7,20).rotateY(Math.PI/2),"#0d0e10",Le(p,.0225,y),1),Xe(new Ue(.0225*.68,.0225*.68,.006,18).rotateZ(Math.PI/2),"#3a4044",Le(p+m*.001,.0225,y),.4),Xe(new Zt(.0225+.0035,.0032,6,18,Math.PI).rotateY(Math.PI/2),"#08090a",Le(m*i*1,.0225+.001,y),1),Xe(new Ue(.0045,.0045,.009,8).rotateZ(Math.PI/2),Wr,Le(p+m*.002,.0225,y)));for(let M=0;M<5;M++)l(.0045,.0225*1.18,.0036,Wr,p+m*.0035,.0225,y,0,0,M*Math.PI/5);t.push(Xe(new Ue(.0225+.002,.0225+.002,.02,16).rotateZ(Math.PI/2),"#050607",Le(m*(i-.016),.0225+.002,y),1))}}l(i*1.02,.011,.003,ts,0,r-.026,.1395,.5);for(let m=0;m<3;m++)l(i*1,.0012,.0036,Wr,0,r-.03+m*.0036,.1398);l(i*1.35,.01,.004,ts,0,.029,.137,1),l(i*1.3,.01,.004,ts,0,.03,-.139,1),l(.03,.011,.002,"#e8dfb8",0,.036,-.1412),l(.028,.009,.002,"#e8dfb8",0,.033,.1412);for(let m of[1,-1])t.push(Ct(Oe(m*.004,r+.0045,.071),Oe(m*.004+.026*(m>0?1:.7),r+.01,.063),8e-4,ts,4,1));if(s==="taxi"){l(.04,.013,.016,"#fff3cf",0,o+.0105,-.018,0,.9),l(.044,.004,.02,ts,0,o+.004,-.018,1);for(let m of[1,-1]){for(let x=0;x<20;x++)l(.001,.0048,.0048,x%2?"#0b0c0e":"#f7f4e8",m*i*1.017,r*.6+(x%2?.0024:-.0024),-.062+(x>>1)*.0096+(x%2,0),.5);c(new we(.0012,.013,.034),"#0b0c0e",Le(m*i*1.0165,r*.8,-.04),.5)}}return yt(t)}function wl(s){let t=[Zo(.14,.31)],n=s==="suv",i=n?.064:.053,r=n?.108:.088,o=(a,c,l)=>t.push(dt(Cn(a.map(([f,u,h,d=1])=>({z:f,p:[[-c*d,u],[-c*d,h],[c*d,h],[c*d,u]]}))),l));o([[-.139,.026,i-.01,.95],[-.12,.02,i],[.06,.02,i],[.125,.022,i-.013],[.139,.03,i-.024,.85]],.057,On),o(n?[[-.126,i,i+.004,.9],[-.108,i,r],[.022,i,r],[.062,i,i+.002,.95]]:[[-.108,i,i+.002,.9],[-.058,i,r],[.018,i,r],[.07,i,i+.002,.95]],.046,Di),t.push(dt(new we(.078,.004,n?.12:.074),On,Le(0,r+.001,n?-.044:-.02)));for(let a of[1,-1]){for(let c of[.088,-.086])t.push(dt(new Ue(.022,.022,.012,7).rotateZ(Math.PI/2),"#0c0d0f",Le(a*.054,.022,c),1));t.push(dt(new we(.022,.009,.004),"#fff2cf",Le(a*.04,i-.019,.139),0,2.4),dt(new we(.022,.009,.004),"#ff2a18",Le(a*.043,i-.013,-.1405),0,1.5))}return s==="taxi"&&t.push(dt(new we(.04,.013,.016),"#fff3cf",Le(0,r+.01,-.018),0,.9)),yt(t)}function $o(s){let t=(n,i,r,o,a,c,l=0)=>dt(new we(n,i,r),o,Le(0,a,c),0,l);return yt(s==="onibus"?[t(.15,.155,.73,On,.1,0),t(.153,.055,.66,Di,.118,0)]:[t(.112,.038,.276,On,.038,0),t(.094,.03,.15,Di,.068,-.02),t(.08,.006,.085,On,.086,-.022),t(.09,.008,.004,"#ff2a18",.045,-.139,1.2),t(.09,.008,.004,"#fff2cf",.036,.139,1.6)])}function Nd(){let s=(t,n,i,r,o)=>dt(new we(t,n,i),r,Le(0,o,0));return yt([s(.018,.05,.012,Yo,.025),s(.034,.042,.018,ns,.07),s(.014,.018,.015,As,.1015)])}function cu(s){let t=[Zo(.18,.78)],n=(r,o,a,c,l,f,u,h=0,d=0)=>t.push(dt(new we(r,o,a),c,Le(l,f,u),h,d)),i=.075;if(s){t.push(Xe(Cn([[-.365,.9,.03,.168],[-.355,1,.024,.178],[0,1,.022,.18],[.345,1,.024,.18],[.362,.95,.028,.172]].map(([r,o,a,c])=>({z:r,p:Ud(i*o,a,c,.004,.1)}))),On));for(let r of[1,-1]){n(.002,.062,.655,Di,r*(i+.0012),.118,-.01);for(let o=0;o<9;o++)n(.0035,.064,.006,"#d9dee0",r*(i+.001),.118,-.33+o*.08);n(.0025,.02,.7,"#1f5fa8",r*(i+.0012),.066,0),n(.0028,.004,.7,"#f3f5f5",r*(i+.0014),.078,0),n(.003,.004,.7,"#0b0c0e",r*(i+8e-4),.148,0,1);for(let o of[.215,-.2])t.push(Xe(new Zt(.018,.0085,7,18).rotateY(Math.PI/2),"#0d0e10",Le(r*(i-.006),.0265,o),1),Xe(new Ue(.016,.016,.01,12).rotateZ(Math.PI/2),"#a9b0b3",Le(r*(i-.004),.0265,o)),Xe(new Zt(.031,.004,6,16,Math.PI).rotateY(Math.PI/2),"#08090a",Le(r*(i-0),.026,o),1));t.push(Ct(Oe(r*i,.15,.358),Oe(r*(i+.02),.128,.375),.0018,ts,5,1)),n(.01,.022,.004,ts,r*(i+.02),.12,.375,1)}for(let r of[.29,-.05])n(.003,.115,.056,"#0a1015",-(i+.002),.09,r),n(.0035,.115,.002,Wr,-(i+.0025),.09,r);n(.126,.075,.004,Di,0,.112,.3625),n(.11,.016,.005,"#170d04",0,.163,.361);for(let r=0;r<9;r++)n(.007,.009,.002,"#ffab33",-.042+r*.0105,.163,.3645,0,2);n(.09,.028,.24,"#dfe4e5",0,.19,-.08),n(.07,.018,.12,"#cdd4d6",0,.189,.18),n(.118,.05,.004,Di,0,.125,-.3655),n(.1,.03,.004,"#8d969a",0,.055,-.366,1)}else{n(.15,.155,.73,On,0,.1,0);for(let r of[1,-1]){n(.002,.062,.65,Di,r*.0757,.118,0),n(.002,.018,.7,"#1f5fa8",r*.0757,.066,0);for(let o of[.215,-.2])t.push(dt(new Ue(.026,.026,.016,7).rotateZ(Math.PI/2),"#0c0d0f",Le(r*.069,.026,o),1))}n(.126,.075,.004,Di,0,.112,.3665),n(.09,.014,.005,"#ffab33",0,.162,.3665,0,1.6)}for(let r of[1,-1])n(.022,.01,.005,"#fff2cf",r*.055,.05,.366,0,2.4),n(.016,.02,.005,"#ff2a18",r*.06,.06,-.368,0,1.5);return yt(t)}var As="#c68f6c",Yo="#ffff00",ns="#ffffff";function lu(s,t=!0){let n=[],i=t?8:4,r=(a,c,l)=>new Ue(a,c,l,i),o=(a,c,l,f=0)=>n.push(Xe(new et(a,t?10:5,t?8:4),l,c,f));n.push(Zo(.034,.034));for(let a of[1,-1])n.push(Xe(r(.0075,.0058,.028),Yo,Le(a*.0078,.04,0),a),Xe(r(.0058,.0046,.026),Yo,Le(a*.0078,.0165,0),a),dt(new we(.0085,.006,.019),"#1a1512",Le(a*.0078,.0035,.004),a)),n.push(Xe(r(.0052,.0044,.022),ns,Le(a*.0178,.0725,0,0,0,a*.13),-a*2),Xe(r(.0044,.0036,.022),ns,Le(a*.0197,.0525,.001,-.12,0,a*.05),-a*2)),o(.0043,Le(a*.0203,.0405,.003),As,-a*2),t&&o(.0062,Le(a*.016,.0835,0),ns);return n.push(Xe(r(.0142,.012,.036),ns,Le(0,.066,0,0,0,0,[1,1,.66]))),o(.0142,Le(0,.0835,0,0,0,0,[1,.42,.66]),ns),n.push(Xe(r(.004,.0046,.01),As,Le(0,.092,0))),o(.0086,Le(0,.1025,.0012,0,0,0,[.88,1.15,1]),As),n.push(Xe(new et(.0093,t?10:5,t?7:4,0,6.3,0,1.8),s?"#2a1a12":"#4a3524",Le(0,.1043,-.0012,-.3,0,0,[.95,1.06,1.04]))),s?(n.push(dt(new we(.006,.016,.02),"#7a3b26",Le(.0235,.047,.002)),Xe(r(.0142,.0195,.026),ns,Le(0,.04,0,0,0,0,[1,1,.74]))),t&&(o(.0072,Le(0,.1005,-.0085,0,0,0,[1,1.5,.7]),"#2a1a12"),n.push(Ct(Oe(.0235,.055,.002),Oe(.012,.086,0),9e-4,"#7a3b26",4)))):t&&n.push(dt(new we(.018,.024,.009),"#2c3b34",Le(0,.069,-.013))),yt(n)}function hu(s=!0){let t=[Zo(.03,.12)],n="#b3262b",i=.0195,r=s?22:10;for(let c of[.0335,-.0335])if(t.push(Xe(new Zt(i,.0017,5,r).rotateY(Math.PI/2),"#101214",Le(0,i+.001,c))),s)for(let l=0;l<6;l++)t.push(dt(new we(6e-4,i*2,6e-4),"#c9cfd1",Le(0,i+.001,c,l*Math.PI/6)));let o=(c,l)=>Oe(0,c,l),a=(c,l,f=.0014)=>t.push(Ct(c,l,f,"#ffffff",5));a(o(.0205,-.0335),o(.0215,-.004)),a(o(.0205,-.0335),o(.046,-.013)),a(o(.0215,-.004),o(.05,-.0145)),a(o(.0215,-.004),o(.047,.0215)),a(o(.046,-.013),o(.049,.0205)),a(o(.0205,.0335),o(.055,.0195)),t.push(dt(new we(.008,.003,.016),"#15181a",Le(0,.0515,-.0155)),Ct(Oe(-.0135,.0575,.0185),Oe(.0135,.0575,.0185),.0013,"#15181a",5));for(let c of[1,-1])t.push(Ct(Oe(c*.006,.056,-.012),Oe(c*.0065,.04,.007),.0066,Yo,6,c,.0054),Ct(Oe(c*.0065,.04,.007),Oe(c*.0065,.019,-.001),.005,Yo,6,c,.004),dt(new we(.007,.004,.015),"#f1f1ee",Le(c*.0065,.0165,.002),c),Ct(Oe(c*.0135,.084,0),Oe(c*.013,.0595,.0165),.0048,ns,6,0,.0036),Xe(new et(.004,6,5),As,Le(c*.013,.0585,.0178)));return t.push(Ct(Oe(0,.055,-.013),Oe(0,.086,-.001),.0118,ns,8,0,.0135),Xe(new et(.0084,9,7),As,Le(0,.1005,.005,0,0,0,[.88,1.12,1])),Xe(new et(.0098,9,6,0,6.3,0,1.6),n,Le(0,.103,.003,-.12,0,0,[.92,.95,1.18]))),yt(t)}var Pi=s=>{let t=[],{ca:n="#7b2f2b",cc:i="#2a3442",cab:r="#2f2018",pe:o=As,sent:a=0,saia:c=0,incl:l=0,joelho:f=0,bE:u=Oe(.03,.05,.02),bD:h=Oe(-.03,.05,.02),cabI:d=0}=s,m=a?.022:f?.03:.05,x=8,y=(v,S,E,A,D)=>t.push(Ct(v,S,E,A,x,0,D)),g=Oe(0,m,0),p=Oe(Math.sin(l)*.034,m+.034,0);for(let v of[1,-1]){let S=Oe(v*.0075,m,0);if(a){let E=Oe(v*.0085,m+.002,.026);y(S,E,.007,i,.0058),y(E,Oe(v*.0085,.004,.03),.0055,i,.0044),t.push(dt(new we(.008,.005,.017),"#1a1512",Le(v*.0085,.003,.034)))}else if(f){let E=v>0?Oe(.009,.028,.022):Oe(-.0085,.004,-.002);y(S,E,.007,i,.0056),y(E,v>0?Oe(.009,.003,.022):Oe(-.0085,.005,-.026),.0054,i,.0044)}else y(S,Oe(v*.0078,.026,.001),.0072,i,.0058),y(Oe(v*.0078,.026,.001),Oe(v*.0078,.005,0),.0056,i,.0045),t.push(dt(new we(.0085,.006,.018),"#1a1512",Le(v*.0078,.003,.004)))}y(g,p,.0122,n,.0142),t.push(Xe(new et(.0142,9,7),n,Le(p.x,p.y,p.z,0,0,0,[1,.42,.68]))),c&&t.push(Xe(new Ue(.0125,.021,.032,x),n,Le(0,m-.01,0)));for(let[v,S]of[[1,u],[-1,h]]){let E=p.clone().add(Oe(v*.0155,-.002,0)),A=E.clone().lerp(S,.5).add(Oe(v*.004,-.004,-.003));y(E,A,.0052,n,.0046),y(A,S,.0044,n,.0036),t.push(Xe(new et(.0042,6,5),o,Le(S.x,S.y,S.z)))}let M=p.clone().add(Oe(Math.sin(d+l)*.017,.0195,.001));return y(p,M,.0044,o),t.push(Xe(new et(.0088,10,8),o,Le(M.x,M.y,M.z,0,0,0,[.88,1.14,1])),Xe(new et(.0095,10,7,0,6.3,0,1.85),r,Le(M.x,M.y+.0018,M.z-.0014,-.3,0,-d,[.96,1.05,1.05]))),c&&t.push(Xe(new et(.0085,8,6),r,Le(M.x,M.y-.007,M.z-.0055,0,0,0,[1,1.6,.6]))),yt(t)},uu={banco(){return[Pi({sent:1,ca:"#2f4a6b",bE:Oe(.03,.052,-.004),bD:Oe(-.012,.03,.02),cabI:.18}).applyMatrix4(Le(-.017,.022,0)),Pi({sent:1,saia:1,ca:"#c9403a",cc:"#c68f6c",cab:"#5a3216",incl:-.16,cabI:-.35,bE:Oe(.012,.03,.02),bD:Oe(-.018,.04,.016)}).applyMatrix4(Le(.017,.022,0))]},abraco(){return[Pi({ca:"#51603e",bE:Oe(.012,.066,.03),bD:Oe(-.012,.06,.03)}).applyMatrix4(Le(0,0,-.013)),Pi({saia:1,ca:"#e0b04a",cc:"#c68f6c",cab:"#2a1a12",bE:Oe(.013,.084,.028),bD:Oe(-.013,.084,.028)}).applyMatrix4(Le(0,0,.013,0,Math.PI,0,.94))]},pedido(){let s=(t,n,i)=>{let r=new zt;return r.moveTo(0,-.022),r.bezierCurveTo(-.034,.004,-.02,.026,0,.01),r.bezierCurveTo(.02,.026,.034,.004,0,-.022),[Xe(new tn(r,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:3,curveSegments:10}),i,Le(t,n,-.004)),Ct(Oe(t,n-.022,0),Oe(.008,.058,.034),5e-4,"#eee",3)]};return[Pi({joelho:1,ca:"#23282d",cc:"#23282d",bE:Oe(.006,.058,.032),bD:Oe(-.006,.054,.03)}).applyMatrix4(Le(0,0,-.03)),Pi({saia:1,ca:"#f2f0ea",cc:"#c68f6c",cab:"#7a4a20",bE:Oe(.008,.088,.018),bD:Oe(-.008,.088,.018)}).applyMatrix4(Le(0,0,.03,0,Math.PI,0,.95)),...s(.03,.15,"#e0202c"),...s(-.012,.172,"#e85a70")]},piquenique(){let s=[];for(let t=0;t<7;t++)for(let n=0;n<6;n++)s.push(dt(new we(.022,.002,.022),(t+n)%2?"#f4efe4":"#c22f2f",Le((t-3)*.022,.003,(n-2.5)*.022)));return s.push(dt(new we(.026,.016,.018),"#9c6b36",Le(.045,.012,.02)),Ct(Oe(.034,.02,.02),Oe(.056,.02,.02),.001,"#7a5128",4),Xe(new et(.005,8,6),"#d22b2b",Le(.01,.009,.01)),Xe(new et(.005,8,6),"#7fae3a",Le(-.002,.009,.018)),Xe(new Ue(.003,.004,.018,7),"#2f5a3a",Le(.022,.012,-.012))),s.push(Pi({sent:1,ca:"#d9d4c8",cc:"#33506e",bE:Oe(.018,.032,.024),bD:Oe(-.018,.032,.024)}).applyMatrix4(Le(-.045,-.014,-.01,0,.9,0)),Pi({sent:1,saia:1,ca:"#7a4f9a",cc:"#c68f6c",cab:"#c79a4b",bE:Oe(.014,.034,.024),bD:Oe(-.02,.028,.01)}).applyMatrix4(Le(.02,-.014,-.045,0,-.3,0))),s},barco(){let s=[Xe(Cn([[-.12,.55,.018],[-.1,.85,.008],[-.03,1,.004],[.05,.95,.004],[.1,.55,.01],[.13,.08,.024]].map(([t,n,i])=>({z:t,p:[[-.04*n,.04],[-.034*n,i+.008],[0,i],[.034*n,i+.008],[.04*n,.04]]}))),"#8c5a30")];for(let t of[-.05,.035])s.push(dt(new we(.066,.004,.018),"#b98a55",Le(0,.03,t)));s.push(Pi({sent:1,ca:"#e8e4da",cc:"#2d4560",bE:Oe(.03,.046,.03),bD:Oe(-.03,.046,.03)}).applyMatrix4(Le(0,.008,-.052)),Pi({sent:1,saia:1,ca:"#d1495b",cc:"#c68f6c",cab:"#3a2416",bE:Oe(.012,.03,.018),bD:Oe(-.012,.03,.018)}).applyMatrix4(Le(0,.008,.042,0,Math.PI,0)));for(let t of[1,-1])s.push(Ct(Oe(t*.03,.054,-.022),Oe(t*.11,.012,-.03),.0016,"#c99c62",5),dt(new we(.022,.002,.01),"#c99c62",Le(t*.112,.011,-.03)));return s}},Xr=s=>{let t=new Ne(yt(s.map(n=>{n=n.index?n.toNonIndexed():n;for(let i of Object.keys(n.attributes))["position","normal","color"].includes(i)||n.deleteAttribute(i);return n})),new ot({vertexColors:!0,roughness:.75}));return t.castShadow=t.receiveShadow=!0,t};function Fd(){let s=new at,t=[];for(let d=0;d<=40;d++){let m=d/40*Math.PI,x=Math.sin(m)*(1+.16*Math.cos(m))+0,y=-Math.cos(m)*.92+.16*Math.exp(-Math.pow(x/.34,2))*(m<1.57?1:-2.1);t.push(new be(Math.max(0,x),y))}let n=new cn(t,48),i=n.attributes.position;for(let d=0;d<i.count;d++){let m=i.getX(d),x=i.getY(d),y=i.getZ(d),g=Math.atan2(y,m),p=1+.03*Math.cos(g*5)*(1-(x+1)/2*.7);i.setXYZ(d,m*p,x-.05*Math.cos(g*5)*Sl(-x),y*p)}n.computeVertexNormals();let r=new Po({color:"#c4101c",roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3});r.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Ut).replace("#include <color_fragment>",`#include <color_fragment>
{float a=atan(oP.z,oP.x),r=length(oP.xz);float f=n2(vec2(a*9.,oP.y*1.4))*.6+n2(vec2(a*26.,oP.y*2.))*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.42,.06),smoothstep(.55,.85,f)*.34);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.50,.08),(1.-smoothstep(.10,.42,r))*step(.3,oP.y)*.8);}`)};let o=new Ne(n,r);o.scale.setScalar(.4),o.position.y=.6,o.castShadow=!0,s.add(o);let a=[],c=new wn([Oe(0,.86,0),Oe(.012,.96,0),Oe(.05,1.06,.01)]);a.push(Xe(new Tn(c,8,.017,7),"#4a3018"));let l=new zt;l.moveTo(0,0),l.quadraticCurveTo(.1,.1,.26,.02),l.quadraticCurveTo(.13,-.09,0,0);let f=new tn(l,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});a.push(Xe(f,"#4d8b2c",Le(.022,.98,0,-.35,-.2,.42)));for(let[d,m,x,y]of[[.5,.05,0,"#b9b2a4"],[.42,.05,.05,"#cdc6b8"],[.33,.14,.1,"#5b5f61"],[.36,.025,.235,"#cdc6b8"]])a.push(Xe(new Ue(d,d,m,40),y,Le(0,x+m/2,0)));s.add(Xr(a));let u=vt(1024,150,(d,m,x)=>{d.fillStyle="#4a4e50",d.fillRect(0,0,m,x),d.fillStyle="#f0c669",d.font='700 92px "Exo 2",Georgia,serif',d.textAlign="center",d.textBaseline="middle",d.fillText("THE BIG APPLE",m/2,x/2-8,m*.8),d.font='600 26px "Exo 2",Georgia,serif',d.fillText("NEW YORK CITY",m/2,x-22)}),h=new Ne(new Ue(.332,.332,.135,40,1,!0,-1.15,2.3),new ot({map:u,roughness:.45,metalness:.3}));return h.position.y=.17,s.add(h),s}function Bd(s,t){let n=new at,i=new at;n.add(i);let r=[],o="#E2AE53",a="#205B5B",c="#f5f4ef",l=(T,b,_,R=0)=>({z:T,p:Array.from({length:12},(O,H)=>{let k=H/12*6.2832;return[Math.cos(k)*b,R+Math.sin(k)*_]})});r.push(Xe(Cn([l(.62,.05,.055),l(.58,.095,.1),l(.4,.115,.125),l(.24,.12,.13,.01),l(.05,.12,.15,.03),l(-.18,.105,.13,.025),l(-.55,.055,.075,.03),l(-.92,.018,.035,.045)]),c)),r.push(Xe(Cn([l(.18,.1,.02,.15),l(.1,.105,.09,.155),l(-.05,.105,.1,.155),l(-.2,.095,.05,.145),l(-.27,.07,.01,.12)]),"#16262e"));let f=(T,b,_,R,O)=>{let H=new Nn(.5,1,4,14).rotateZ(Math.PI/2);H.scale(T/2,_,b),r.push(Xe(H,O,R))};f(2.35,.34,.04,Le(0,.262,.02),o),f(.86,.2,.022,Le(0,.065,-.86),o);{let T=new zt;T.moveTo(0,0),T.lineTo(.26,0),T.lineTo(.02,.3),T.lineTo(-.1,.3),T.quadraticCurveTo(-.1,.1,-.06,0),r.push(Xe(new tn(T,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),a,Le(.01,.07,-.9,0,-Math.PI/2)))}for(let T of[1,-1])r.push(Ct(Oe(T*.1,-.05,.08),Oe(T*.68,.245,.04),.01,c,6),Ct(Oe(T*.08,-.09,.1),Oe(T*.26,-.27,.12),.013,c,6),Xe(new Zt(.045,.022,7,16).rotateY(Math.PI/2),"#15181a",Le(T*.275,-.28,.12)),dt(new we(.004,.035,.8),a,Le(T*.114,0,.02,0,T*-.04))),r.push(dt(new we(.42,.006,.05),a,Le(T*.85,.283,.02)));r.push(Ct(Oe(0,-.07,.5),Oe(0,-.26,.52),.012,c,6),Xe(new Zt(.036,.018,7,14).rotateY(Math.PI/2),"#15181a",Le(0,-.27,.52)),Xe(new Ht(.045,.11,14).rotateX(Math.PI/2),a,Le(0,0,.675)));let u=Xr(r);u.material.roughness=.35,i.add(u);let h=new at;h.position.z=.655;for(let T of[0,Math.PI]){let b=new Ne(new we(.045,.36,.012),Dd("#23282a"));b.position.set(-Math.sin(T)*.18,Math.cos(T)*.18,0),b.rotation.z=T,b.rotateY(.5),h.add(b)}let d=new Ne(new bi(.37,32),new Zn({color:"#dfe6e8",transparent:!0,opacity:.2,side:ut,depthWrite:!1}));d.position.z=.67,i.add(h,d);let m=2,x=8.8,y=1.22,g=vt(4096,568,(T,b,_)=>{T.fillStyle="#fdfcf7",T.fillRect(0,0,b,_),T.fillStyle=a,T.fillRect(0,0,b,26),T.fillRect(0,_-26,b,26),T.fillStyle=o,T.fillRect(0,26,b,9),T.fillRect(0,_-35,b,9),T.textBaseline="middle",T.textAlign="center",T.fillStyle=a,T.font='800 262px "Exo 2","Trebuchet MS",sans-serif',T.fillText(s,b/2,_*.345,b*.95),T.fillStyle="#b3701a",T.font='700 196px "Exo 2","Trebuchet MS",sans-serif',T.fillText(t,b/2,_*.725,b*.9)});g.anisotropy=16;let p=new Mt(x,y,72,6),M=new Ne(p,new ot({map:g,side:ut,roughness:.8,emissive:"#fff",emissiveMap:g,emissiveIntensity:.16}));M.rotation.y=Math.PI/2,M.position.z=-(.95+m+x/2),n.add(M);let v=new Zn({color:"#39444a"}),S=(T,b)=>{let _=b.clone().sub(T),R=new Ne(new Ue(.006,.006,_.length(),4),v);R.position.copy(T).add(b).multiplyScalar(.5),R.quaternion.setFromUnitVectors(Oe(0,1,0),_.normalize()),n.add(R)};S(Oe(0,.03,-.92),Oe(0,0,-.95-m+.5)),S(Oe(0,0,-.95-m+.5),Oe(0,y/2,-.95-m)),S(Oe(0,0,-.95-m+.5),Oe(0,-y/2,-.95-m));let E=new Ne(new Ue(.018,.018,y+.12,8),Dd("#8a9498"));E.position.z=-.95-m,n.add(E);let A=p.attributes.position,D=A.array.slice();return n.userData={av:i,passo(T){h.rotation.z=T*41,i.rotation.z=Math.sin(T*1.3)*.05,i.position.y=Math.sin(T*1.9)*.03;for(let b=0;b<A.count;b++){let _=(D[b*3]+x/2)/x,R=.25+.75*(1-_);A.setZ(b,Math.sin(_*13+T*4.6)*.085*(1.2-_)+Math.sin(_*27+T*7+D[b*3+1])*.022),A.setY(b,D[b*3+1]+Math.sin(_*8+T*3.1)*.05*(1.1-_)-.1*(1-_)*(1-_))}A.needsUpdate=!0,p.computeVertexNormals()}},n}function is(s="#f6f7f5",t="#205B5B",n=1){let i=new at,r=new at,o=[],a=[[-.5,.9,.02],[-.46,1,-.03],[-.2,1,-.07],[.1,.94,-.07],[.32,.68,-.03],[.46,.36,.04],[.56,.03,.13]],c=(x,y,g)=>[[-.19*x,g],[-.175*x,(y+g)/2+.02],[-.1*x,y+.03],[0,y],[.1*x,y+.03],[.175*x,(y+g)/2+.02],[.19*x,g]];o.push(Xe(Cn(a.map(([x,y,g])=>({z:x,p:c(y,g,.115+.05*Sl((x+.1)/.6))}))),s)),o.push(Xe(Cn(a.map(([x,y])=>{let g=.115+.05*Sl((x+.1)/.6),p=.194*y;return{z:x*1.004,p:[[-p,g-.03],[-p*1.02,g],[-p*.94,g+.006],[p*.94,g+.006],[p*1.02,g],[p,g-.03]]}})),t)),o.push(dt(new we(.27,.03,.36),"#d9c7a5",Le(0,.105,-.24))),o.push(Xe(Cn([[.02,.86,.13],[.12,.8,.155],[.3,.5,.172],[.44,.2,.17]].map(([x,y,g])=>({z:x,p:[[-.17*y,.12],[-.15*y,g],[0,g+.018],[.15*y,g],[.17*y,.12]]}))),s));let l=[];for(let x of[1,-1])o.push(Ct(Oe(x*.135,.14,.05),Oe(x*.105,.215,-.02),.004,"#cfd6d8",5));o.push(Xe(Cn([[-.03,.98,.215],[.055,1.18,.145]].map(([x,y,g])=>({z:x,p:[[-.105*y,g],[-.05*y,g+.004],[0,g+.006],[.05*y,g+.004],[.105*y,g],[.105*y,g-.006],[-.105*y,g-.006]]}))),"#16303a"));for(let x of[-.07,.07])o.push(dt(new we(.085,.05,.08),"#f3efe6",Le(x,.14,-.12)),dt(new we(.085,.075,.02),"#b8322a",Le(x,.18,-.165)));o.push(dt(new we(.24,.05,.09),"#f3efe6",Le(0,.14,-.36)),dt(new we(.24,.07,.02),"#b8322a",Le(0,.17,-.41)),Xe(new Nn(.045,.05,4,10),"#23282b",Le(0,.17,-.54)),dt(new we(.035,.18,.05),"#23282b",Le(0,.05,-.55))),o.push(Ct(Oe(.14,.12,-.46),Oe(.14,.34,-.48),.004,"#d9dee0",5));for(let x=0;x<5;x++)o.push(dt(new we(.003,.012,.1),x%2?"#fff":"#B22234",Le(.14,.285+x*.012,-.535)));o.push(dt(new we(.0035,.032,.045),"#2f3266",Le(.14,.319,-.508)));for(let[x,y,g,p]of[[.07,-.12,"#e0b04a","#2a1a12"],[-.07,-.12,"#1f5e5e","#6b4423"],[.05,-.34,"#c9403a","#1f1510"]])o.push(Xe(new Nn(.03,.05,4,8),g,Le(x,.205,y)),Xe(new et(.021,9,7),As,Le(x,.275,y)),Xe(new et(.0225,9,6,0,6.3,0,1.7),p,Le(x,.279,y-.004,-.3)));let f=Xr(o);f.material.roughness=.28,r.add(f),i.add(r);let u={t:{value:0},f:{value:1}},h=new Ne(new Mt(1,1,1,24).rotateX(-Math.PI/2),new Ot({transparent:!0,depthWrite:!1,uniforms:u,vertexShader:"varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);vec3 p=vec3(position.x*(.42+k*k*2.4+k*1.5),.0,-.36-k*6.2);v.y=1.-k;v.y=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,p.y,-.36-(position.z+.5)*6.2,1.);v.y=position.z+.5;}",fragmentShader:Ut+`varying vec2 v;uniform float t,f;void main(){float k=v.y,x=abs(v.x);float n=fbm(vec2(v.x*5.,k*13.+t*3.4)),m=n2(vec2(v.x*21.,k*52.+t*13.));float c=(1.-smoothstep(.10+.16*k,.32+.22*k,x))*(1.-k*.55)*smoothstep(.28,.62,n+.22*(1.-k));float b=smoothstep(.70,.86,x)*(1.-smoothstep(.93,1.,x))*smoothstep(.25,.6,n+.12);float a=(c*.95+b*.85*(1.-k))*(1.-smoothstep(.55,1.,k))*(.72+.4*m);gl_FragColor=vec4(vec3(.93,.96,.97),clamp(a*f,0.,.95));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));{let x=h.geometry,y=x.attributes.position;h.material.vertexShader="varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*(.36+k*2.3),0.,-.30-k*6.4,1.);}"}h.position.y=.02,i.add(h);let d=Es(),m=[];for(let x=0;x<14;x++){let y=new en(new an({map:d,color:"#f4fafb",transparent:!0,depthWrite:!1}));i.add(y),m.push(y)}return i.scale.setScalar(n),i.userData.passo=x=>{u.t.value=x,r.rotation.x=-.09+Math.sin(x*7.3)*.022,r.position.y=.03+Math.sin(x*7.3+.8)*.016,m.forEach((y,g)=>{let p=(x*2.1+g*.37)%1,M=g%2?1:-1;y.position.set(M*(.13+p*.34),.03+.24*p*(1-p)*2.4,.14-p*.75-g%3*.1),y.scale.setScalar(.07+p*.24),y.material.opacity=.62*(1-p)})},i}var{V:ln,sm:Qn,mix:Rn,clamp:yx,mat:Li,sorte:og}=Xt;function Od(s){let t=new Qt,n=ln(-.55,.62,-.3).normalize(),i="#cfe3ea",r=new ze("#7fb2cf"),o=new ze("#06151b"),a=["#2f7fc4","#8cc4e6",i].map(K=>new ze(K));t.fog=new qi(i,120,520);let c=Ii("#2f7fc4","#8cc4e6",i,n,"#ffe9bd");t.add(c);let l=js("#0b5a6e","#a5d3e6",n,"#fff1cf",i,330);l.position.y=-.9,t.add(l);let f=new Ai(s);{let K=new Qt;K.add(Ii("#2f7fc4","#8cc4e6","#7fa3a0",n,"#ffe9bd")),t.environment=f.fromScene(K,0,.1,2e3).texture,t.environmentIntensity=.55}t.add(new fi("#d6edf8","#5a6b4a",.9));let u=qo(n,"#fff0d2",3.1,n);t.add(u,u.target);let h=og(11);t.add(An([[-15,-75],[9,-78],[15,-40],[15,30],[13,92],[2,112],[-12,108],[-17,60],[-16,0]],.8,"#7f9a55","#b9a987",0)),t.add(An([[34,-90],[70,-120],[150,-130],[230,-60],[240,80],[190,170],[120,190],[98,120],[60,96],[70,60],[48,30],[36,-20]],1.2,"#5f8a4a","#ead9b0",.25)),t.add(An([[58,54],[74,46],[96,52],[108,76],[96,104],[72,106],[58,84]],1,"#4f7d42","#c9b893",.1));let d=Xo(170,4.4,["20","02"]);d.position.set(0,.03,15),t.add(d);let m=Li("#5b6165",{roughness:.95}),x=new Ne(new Mt(2.4,120).rotateX(-Math.PI/2),m);x.position.set(8,.02,5),x.receiveShadow=!0,t.add(x);let y=K=>{let ge=new ot({color:"#fff",roughness:.95,envMapIntensity:.35});return ge.onBeforeCompile=L=>{L.uniforms.uH={value:K},L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
uniform float uH;uniform mat3 normalMatrix;varying vec3 oP,oN;`+_l+"float ve;").replace("#include <color_fragment>",`{float s=normalize(oN).y,y=oP.y/uH,a=n3(oP*.42),b=n3(oP*1.9),e=n3(oP*vec3(1.5,.09,1.5)+4.),f=n3(oP*7.);float bs=1.-smoothstep(.10,.30,y);ve=smoothstep(.50,.62,s*.72+a*.34+b*.16+bs*.55);
 vec3 r=mix(vec3(.36,.32,.28),vec3(.52,.47,.41),a);r=mix(r,vec3(.17,.155,.15),smoothstep(.48,.72,e)*.75);r=mix(r,vec3(.60,.50,.38),smoothstep(.60,.78,n3(oP*vec3(.9,.25,.9)+9.))*.45);r*=.78+.44*f;r*=1.-.22*smoothstep(.02,.0,abs(fract(oP.y*.21+a*.8)-.5)-.0);
 vec3 g=mix(vec3(.055,.115,.030),vec3(.155,.235,.065),b*.7+f*.4);g*=.62+.75*n3(oP*3.4);diffuseColor.rgb=mix(r,g,ve);}`).replace("#include <normal_fragment_maps>","{float k=mix(1.6,2.9,ve),e=.12;vec3 p=oP*k;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*mix(3.4,6.,ve));}")},ge.customProgramCacheKey=()=>"rocha",ge},g=(K,ge,L,X,U,q,fe=1)=>{let pe=new et(1,72,44,0,7,0,Math.PI/2),ce=pe.attributes.position,Pe=[],De=ln(),P=new ze,he=new ze("#8f8a80"),ae=new ze("#6e6a66"),Z=new ze("#3f6e38"),ne=new ze("#5a8747");for(let Me=0;Me<ce.count;Me++){De.fromBufferAttribute(ce,Me);let Te=Math.atan2(De.z,De.x),Ze=De.y,Je=Math.hypot(De.x,De.z),N=.5*Math.sin(Te*3+q)+.3*Math.sin(Te*7+q*2+Ze*4)+.2*Math.sin(Te*13-Ze*9+q),w=Math.pow(Je,U)*(1+.07*N*(1-Ze*.6));ce.setXYZ(Me,Math.cos(Te)*w*L*fe,(Ze+.02*Math.sin(Te*5+Ze*14)*Je)*X,Math.sin(Te)*w*L)}pe.computeVertexNormals();let ve=new Ne(pe,y(X));return ve.receiveShadow=!0,ve.position.set(K,0,ge),t.add(ve),ve};g(84,78,15,38,.72,1),g(64,66,11,15,.8,3,1.2),g(190,120,34,58,.95,2),g(160,40,30,30,1,5),g(220,20,42,44,1,7),g(150,160,30,34,.95,4),g(120,-120,36,26,1,8),t.add(An([[110,176],[150,158],[196,176],[206,220],[186,256],[140,262],[104,230]],1.2,"#4f7d42","#c9b893",.05));{g(150,215,34,66,1.55,9);let K=[],ge="#e9e4d8";K.push(Xe(Cn([[0,.62,.5],[1.5,.5,.42],[3.2,.46,.38],[4.6,.52,.4],[5.4,.4,.34],[5.75,.16,.16]].map(([U,q,fe])=>({z:U,p:Array.from({length:12},(pe,ce)=>{let Pe=ce/12*6.2832;return[Math.cos(Pe)*q,Math.sin(Pe)*fe]})}))).rotateX(-Math.PI/2),ge),Xe(new et(.34,14,10),ge,gn(0,6.15,.04,0,0,0,[.86,1.15,.95])),Ct(ln(0,5,0),ln(3.2,5.05,0),.42,ge,8,0,.17),Ct(ln(0,5,0),ln(-3.2,5.05,0),.42,ge,8,0,.17),Xe(new et(.2,8,6),ge,gn(3.35,5.05,0,0,0,0,[1.4,.8,.6])),Xe(new et(.2,8,6),ge,gn(-3.35,5.05,0,0,0,0,[1.4,.8,.6])));for(let U of[-1,1])K.push(Xe(new Ht(.5,2.2,8),ge,gn(U*1,4.2,0,Math.PI,0,U*.42,[1,1,.45])));K.push(Xe(new Ue(1,1.3,1.4,8),"#cfc8b8",gn(0,-.6,0)));let L=yt(K),X=new Ne(L,new ot({vertexColors:!0,roughness:.8,emissive:"#fff",emissiveIntensity:.06}));X.position.set(150,67,215),X.rotation.y=Math.PI+.55,X.scale.setScalar(1.5),t.add(X)}let p=ln(64,15.4,66),M=ln(82,38.2,77),v=new wn([p,p.clone().lerp(M,.5).add(ln(0,-1.7,0)),M]),S=Li("#30383b");t.add(new Ne(new Tn(v,30,.05,5),S));let E=new at;E.add(new Ne(new Nn(.42,.9,6,14).rotateZ(Math.PI/2),Li("#E2AE53",{roughness:.3})));let A=new Ne(new we(1.5,.3,.88),Li("#17323a",{roughness:.15,metalness:.5}));E.add(A),E.children.forEach(K=>K.position.y=-.9),E.scale.setScalar(1.25),t.add(E);for(let[K,ge]of[[p,1.2],[M,1.3]]){let L=new Ne(new we(2.4,ge,1.8),Li("#e9e6dc"));L.position.copy(K).add(ln(0,-.3,0)),t.add(L)}let D=[],T=[],b=["#f1eadc","#e6d6bd","#f6f3ec","#dcc3a2","#cfdad6","#e9c9a8"];for(let K=0;K<230;K++){let ge=h(),L=Rn(-86,30,ge)+h()*3,X=44+Math.abs(L+28)*.16+h()*52,U=2.2+h()*5.5*(1-(X-44)/90);X<48||Ts(D,T,h,X,L,2.2+h()*1.4,2.2+h()*1.6,U,b[h()*6|0],h()*.2)}let _={value:.05};for(let K of[jn(D,gi(_,{sol:n}),30),jn(T.filter(ge=>!ge.mi),Li("#fff"),30,!1)])K.traverse(ge=>ge.castShadow=!1),t.add(K);let R=[],O=[];R.push({x:12.6,y:0,z:-22,w:3,d:26,h:1.7,c:"#dfe8e6"}),O.push({x:12.2,y:1.7,z:-22,w:4.4,d:27,h:.16,c:"#205B5B"},{x:12.8,y:0,z:4,w:3.2,d:6,h:2,c:"#e8e4d8"},{x:11.17,y:0,z:4,w:.06,d:4.8,h:1.55,c:"#2b3a40"},...[-2,-1,0,1,2].map(K=>({x:11.13,y:0,z:4+K*.95,w:.05,d:.05,h:1.55,c:"#c9d2d4"})),{x:11.14,y:1.6,z:4,w:.05,d:5.2,h:.1,c:"#205B5B"},{x:12.8,y:2,z:4,w:3.5,d:6.3,h:.18,c:"#E2AE53"},{x:13,y:0,z:-38,w:.9,d:.9,h:4.4,c:"#efeee8"},{x:13,y:5.3,z:-38,w:2,d:2,h:.14,c:"#205B5B"}),t.add(Bn(R,gi({value:.1},{sol:n})),Bn(O,Li("#fff")));let H=new Ne(new Ue(1,.75,.9,10),Li("#1d3a42",{roughness:.12,metalness:.6}));H.position.set(13,4.85,-38),t.add(H);let k=[],ee=[];for(let K=0;K<26;K++)k.push([10.8+h()*.6+K%2*2.6,0,14+K*2.6+h(),.8+h()*.35]);for(let K=0;K<34;K++)k.push([-9.4-h()*4.5,0,-55+K*4.6+h()*2,.8+h()*.4]);for(let K=0;K<60;K++)k.push([37+Math.abs(-28-(-86+K*1.9))*.09+h()*3,.2,-86+K*1.9,1+h()*.5]);for(let K=0;K<260;K++)ee.push([Rn(62,104,h()),0,Rn(52,104,h()),1+h()*1.6]);for(let K=0;K<150;K++)ee.push([Rn(-14,-10,h()),0,Rn(-60,100,h()),.6+h()*.5]);t.add(ou(k),er({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:26})(ee.filter(K=>K[0]<0||Math.hypot(K[0]-84,K[2]-78)>13).map(K=>[K[0],K[1],K[2],K[3]*1.5]))),t.children.at(-1).traverse(K=>{K.isInstancedMesh&&K.material.map||(K.castShadow=!1)});let oe=[];for(let K=0;K<11;K++){let ge=new at,L=new Ne(new et(.5,14,8,0,7,Math.PI/2,Math.PI/2).scale(.5,.5,1.7),Li("#f7f7f4")),X=new zt([new be(0,0),new be(1,0),new be(0,2.7)]),U=new Ne(new Vs(X).rotateY(Math.PI/2),Li(K%3?"#fff":"#E2AE53",{side:ut}));U.position.y=.2,ge.add(L,U),ge.position.set(20+h()*28,-.75,-20+K*13+h()*6),ge.rotation.y=h()*3,t.add(ge),oe.push(ge)}let ye=[],ie=Es();for(let K=0;K<34;K++){let ge=new en(new an({map:ie,color:K%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));ge.visible=!1,ge.position.set((h()-.5)*150,14+h()*34,60+h()*170),ge.scale.set(16+h()*30,6+h()*10,1),ge.userData.o=.35+h()*.4,t.add(ge),ye.push(ge)}let Ae=is("#f6f7f5","#205B5B",1.5);Ae.traverse(K=>K.castShadow=!1),t.add(Ae);let $=Kn();t.add($);let J=K=>{let ge=-34+4*K+8.6*K*K,L=K-1.75,X=L>0?6.2*(Math.sqrt(L*L+.12)-.346):0,U=Math.max(0,K-2.35);return ln(0,mi+.03+X+9*U*U*U+5*U*U,ge)};return{S:t,aviao:$,quadro(K,ge,L,X){let U=J(K);$.position.copy(U),$.rotation.set(-(Qn(1.5,2.05,K)*.17+Qn(1.9,2.8,K)*.07+Qn(2.6,3.5,K)*.1),0,Math.sin(K*2)*.02*Qn(1.9,2.4,K)),$.userData.estado(L,{gear:1-Qn(2.35,3,K),flap:.5*(1-Qn(2.6,3.4,K)),farol:1});let q=ln(-5.6,1.15,U.z+6.4-K*2.2),fe=U.clone().add(ln(-7.2,2.2,-9.5)),pe=Qn(1.1,2.9,K);al=ln(Rn(U.x+1.2,U.x+5.5,pe),Rn(1.35,U.y+2.6,pe),Rn(U.z+.6,U.z+13,pe)),su=Qn(2.55,3.75,K),e=X?.85:1,X&&(q.set(-5.5,1.4,U.z+5-K*1.6),fe.copy(U).add(ln(-5.6,2.4,-9.5)),al.set(Rn(0,U.x+1.4,pe),Rn(1.9,U.y+1,pe),Rn(U.z+.15,U.z+5,pe))),ge.position.copy(q).lerp(fe,pe).lerp(U.clone().add(ln(1.45,5.27,-8).divideScalar(e)),su),al.lerp(U.clone().add(ln(0,-.9,1.8).divideScalar(e)),su),ge.up.set(0,1,0),ge.lookAt(al);{let Pe=Qn(2.7,4.3,K),De=Qn(2.5,4,K),P=c.material.uniforms;[P.a,P.b,P.c].forEach((he,ae)=>he.value.copy(a[ae]).lerp(o,Pe*[1,.9,.6][ae])),t.fog.color.copy(a[2]).lerp(r,De),l.material.uniforms.n.value.copy(t.fog.color),t.fog.near=Rn(120,30,De),t.fog.far=Rn(520,170,De),l.material.uniforms.l.value=Rn(330,70,De),ye.forEach(he=>{let ae=he.userData.o*Qn(2.4,3.1,K)*Qn(7,20,ge.position.distanceTo(he.position));he.visible=ae>.01,he.material.opacity=ae})}let ce=.5-.5*Math.cos(L*.35);v.getPoint(ce,E.position),oe.forEach((Pe,De)=>{Pe.position.z+=.004,Pe.rotation.z=Math.sin(L*1.1+De)*.05}),l.material.uniforms.t.value=L,c.position.copy(ge.position),Ae.position.set(24+1.5*Math.sin(L*.6),-.8,-8+15*L),Ae.rotation.y=.08*Math.cos(L*.6),Ae.userData.passo(L),u.userData.segue(U)}}}var Jo={us:[[-7471,4500,-7443,4500,-7401,4500,-7360,4500,-7318,4500,-7277,4501,-7235,4501,-7193,4501,-7152,4501,-7142,4520,-7133,4529,-7120,4526,-7106,4531,-7093,4529,-7080,4540,-7071,4550,-7059,4564,-7047,4571,-7033,4587,-7030,4606,-7025,4625,-7007,4644,-7004,4657,-7001,4671,-6987,4684,-6972,4699,-6963,4708,-6947,4724,-6936,4735,-6924,4746,-6905,4743,-6905,4727,-6894,4721,-6867,4725,-6848,4729,-6836,4734,-6824,4735,-6810,4728,-6793,4717,-6781,4708,-6780,4694,-6780,4678,-6780,4662,-6779,4634,-6779,4621,-6779,4604,-6778,4589,-6780,4577,-6770,4567,-6753,4561,-6741,4557,-6750,4547,-6744,4534,-6740,4521,-6727,4519,-6712,4517,-6708,4499,-6701,4487,-6719,4467,-6737,4470,-6756,4465,-6765,4456,-6779,4459,-6791,4445,-6801,4440,-6812,4449,-6824,4452,-6837,4445,-6852,4438,-6853,4426,-6872,4434,-6879,4445,-6876,4457,-6885,4449,-6896,4443,-6906,4417,-6914,4404,-6935,4400,-6948,4391,-6962,4388,-6976,4386,-6993,4380,-7006,4383,-7018,4377,-7027,4367,-7036,4348,-7052,4335,-7064,4314,-7078,4294,-7083,4283,-7074,4267,-7061,4265,-7075,4257,-7087,4250,-7104,4233,-7082,4227,-7062,4204,-7055,4194,-7052,4180,-7030,4173,-7013,4177,-7e3,4183,-7009,4198,-7023,4207,-7011,4208,-6998,4196,-6994,4181,-6995,4168,-7040,4163,-7066,4153,-7067,4171,-7097,4155,-7117,4149,-7120,4164,-7131,4172,-7143,4163,-7144,4145,-7177,4133,-7193,4134,-7207,4133,-7227,4129,-7248,4128,-7285,4127,-7302,4122,-7318,4118,-7358,4102,-7378,4088,-7391,4082,-7387,4106,-7392,4122,-7391,4100,-7403,4076,-7415,4067,-7426,4053,-7405,4043,-7396,4033,-7400,4017,-7405,3992,-7408,3979,-7407,3999,-7418,3973,-7426,3961,-7441,3955,-7443,3939,-7458,3932,-7464,3921,-7480,3900,-7492,3894,-7490,3915,-7505,3921,-7523,3928,-7535,3934,-7552,3949,-7547,3971,-7535,3983,-7515,3987,-7507,3998,-7517,3989,-7532,3986,-7547,3978,-7559,3964,-7557,3948,-7541,3928,-7539,3909,-7531,3897,-7518,3882,-7508,3872,-7519,3859,-7504,3850,-7505,3838,-7514,3830,-7529,3813,-7560,3763,-7570,3752,-7581,3743,-7585,3730,-7593,3715,-7600,3726,-7597,3740,-7589,3762,-7579,3776,-7566,3795,-7585,3797,-7580,3809,-7593,3817,-7588,3832,-7601,3832,-7621,3836,-7629,3849,-7620,3862,-7600,3860,-7617,3871,-7628,3877,-7617,3885,-7633,3891,-7624,3901,-7614,3908,-7624,3919,-7615,3932,-7598,3937,-7587,3951,-7601,3957,-7608,3947,-7621,3938,-7635,3939,-7640,3925,-7657,3927,-7649,3916,-7647,3903,-7652,3890,-7654,3874,-7650,3853,-7642,3842,-7657,3844,-7665,3854,-7641,3827,-7633,3814,-7646,3817,-7659,3823,-7677,3826,-7687,3839,-7700,3844,-7715,3840,-7724,3849,-7714,3865,-7702,3878,-7716,3868,-7726,3860,-7731,3840,-7711,3837,-7691,3820,-7665,3813,-7647,3801,-7635,3796,-7626,3785,-7630,3772,-7644,3767,-7679,3794,-7694,3810,-7707,3817,-7692,3803,-7671,3781,-7655,3767,-7630,3757,-7625,3743,-7640,3739,-7645,3727,-7676,3751,-7661,3732,-7650,3725,-7633,3715,-7634,3701,-7646,3703,-7660,3714,-7670,3722,-7701,3732,-7725,3733,-7700,3727,-7677,3718,-7663,3705,-7651,3696,-7640,3689,-7624,3695,-7600,3691,-7594,3677,-7589,3666,-7576,3623,-7556,3588,-7573,3610,-7581,3627,-7589,3657,-7599,3647,-7587,3627,-7582,3611,-7595,3621,-7615,3628,-7615,3615,-7627,3619,-7638,3613,-7648,3603,-7668,3607,-7673,3623,-7672,3603,-7661,3594,-7636,3595,-7621,3599,-7607,3597,-7607,3579,-7598,3590,-7585,3596,-7576,3584,-7578,3565,-7597,3551,-7610,3538,-7628,3537,-7644,3541,-7653,3551,-7674,3543,-7689,3546,-7704,3553,-7660,3533,-7661,3515,-7678,3499,-7707,3515,-7697,3502,-7674,3494,-7646,3499,-7644,3484,-7662,3477,-7673,3471,-7689,3470,-7705,3470,-7725,3461,-7738,3469,-7740,3455,-7752,3445,-7765,3436,-7775,3428,-7786,3415,-7793,3394,-7792,3407,-7801,3391,-7841,3392,-7858,3387,-7884,3372,-7914,3341,-7920,3324,-7923,3336,-7923,3318,-7942,3304,-7959,3300,-7974,3282,-7993,3281,-7994,3267,-8012,3259,-8027,3254,-8046,3252,-8064,3251,-8047,3242,-8058,3229,-8065,3240,-8080,3245,-8077,3230,-8076,3214,-8088,3207,-8092,3194,-8105,3189,-8110,3175,-8119,3167,-8126,3154,-8129,3137,-8137,3117,-8145,3109,-8150,3091,-8150,3073,-8138,3027,-8134,3014,-8125,2979,-8110,2946,-8090,2905,-8056,2856,-8057,2843,-8059,2827,-8053,2807,-8046,2790,-8061,2818,-8062,2832,-8061,2852,-8066,2838,-8073,2852,-8077,2863,-8081,2876,-8082,2864,-8075,2838,-8069,2827,-8023,2721,-8012,2708,-8005,2681,-8004,2657,-8011,2613,-8013,2583,-8022,2574,-8030,2562,-8033,2543,-8048,2523,-8074,2516,-8086,2518,-8101,2513,-8117,2523,-8097,2522,-8106,2534,-8123,2558,-8134,2573,-8157,2589,-8172,2598,-8181,2615,-8187,2643,-8190,2660,-8201,2654,-8208,2670,-8207,2689,-8218,2694,-8229,2687,-8244,2706,-8262,2740,-8272,2750,-8252,2768,-8243,2777,-8245,2790,-8258,2796,-8261,2778,-8274,2771,-8284,2785,-8275,2824,-8266,2849,-8265,2877,-8277,2905,-8329,2945,-8370,2993,-8404,3010,-8431,3006,-8436,2993,-8455,2990,-8480,2977,-8497,2975,-8519,2971,-8532,2968,-8541,2977,-8536,2988,-8550,2998,-8568,3012,-8564,3024,-8575,3017,-8618,3033,-8645,3040,-8624,3043,-8637,3048,-8653,3047,-8668,3040,-8697,3037,-8720,3034,-8699,3043,-8700,3057,-8712,3054,-8725,3040,-8748,3029,-8762,3026,-8800,3023,-8779,3029,-8786,3041,-8792,3056,-8801,3069,-8808,3057,-8812,3042,-8825,3036,-8869,3035,-8882,3041,-8905,3037,-8923,3033,-8944,3022,-8959,3017,-8996,3027,-9005,3035,-9023,3038,-9033,3028,-9041,3014,-9028,3006,-9e3,3006,-8989,3013,-8977,3014,-8982,3001,-8963,2990,-8956,3e3,-8940,3005,-8936,2992,-8946,2979,-8959,2972,-8969,2965,-8958,2949,-8925,2933,-8912,2925,-8902,2914,-8914,2905,-8933,2900,-8939,2910,-8952,2925,-8967,2932,-8979,2933,-8988,2946,-9016,2954,-9005,2943,-9007,2930,-9014,2914,-9030,2926,-9050,2930,-9068,2915,-9100,2919,-9129,2929,-9115,2932,-9124,2946,-9151,2956,-9167,2975,-9182,2975,-9202,2980,-9213,2970,-9226,2956,-9267,2960,-9279,2963,-9295,2971,-9317,2978,-9339,2978,-9370,2977,-9383,2972,-9381,2985,-9379,2998,-9394,2981,-9389,2969,-9410,2967,-9457,2948,-9476,2938,-9453,2955,-9473,2954,-9473,2966,-9483,2975,-9493,2968,-9499,2953,-9489,2937,-9502,2926,-9514,2917,-9527,2896,-9539,2890,-9565,2875,-9585,2864,-9602,2859,-9618,2850,-9601,2863,-9627,2866,-9645,2859,-9656,2868,-9653,2849,-9656,2837,-9677,2842,-9681,2822,-9693,2822,-9709,2816,-9707,2799,-9717,2788,-9738,2787,-9729,2767,-9738,2742,-9748,2732,-9768,2739,-9748,2724,-9752,2705,-9753,2691,-9749,2676,-9744,2649,-9721,2607,-9715,2596,-9728,2594,-9744,2589,-9759,2598,-9780,2604,-9808,2606,-9828,2611,-9838,2618,-9860,2624,-9877,2634,-9901,2640,-9917,2656,-9923,2676,-9930,2688,-9944,2704,-9944,2717,-9950,2729,-9949,2747,-9960,2764,-9976,2773,-9989,2787,-1e4,2805,-10011,2817,-10022,2824,-10033,2843,-10040,2861,-10055,2882,-10064,2897,-10076,2918,-10093,2931,-10102,2940,-10130,2963,-10138,2974,-10151,2977,-10175,2978,-10199,2980,-10216,2983,-10234,2987,-10248,2977,-10261,2975,-10273,2964,-10283,2944,-10288,2931,-10296,2919,-10309,2904,-10326,2900,-10342,2907,-10366,2921,-10385,2929,-10399,2932,-10411,2939,-10422,2948,-10440,2957,-10450,2968,-10462,2985,-10468,2999,-10468,3013,-10483,3045,-10492,3058,-10510,3072,-10527,3081,-10552,3098,-10581,3124,-10602,3140,-10615,3145,-10626,3154,-10635,3168,-10644,3176,-10667,3177,-10689,3177,-10711,3177,-10733,3177,-10755,3178,-10777,3178,-10799,3178,-10821,3178,-10821,3155,-10822,3133,-10857,3133,-10892,3133,-10927,3133,-10963,3133,-10998,3133,-11034,3133,-11069,3133,-11104,3133,-11152,3147,-11199,3162,-11246,3177,-11294,3192,-11341,3206,-11389,3221,-11436,3236,-11484,3251,-11472,3272,-11512,3268,-11541,3266,-11570,3264,-11598,3262,-11627,3260,-11656,3258,-11684,3255,-11713,3253,-11718,3269,-11727,3281,-11726,3294,-11732,3310,-11747,3330,-11779,3354,-11795,3362,-11808,3372,-11826,3376,-11841,3374,-11851,3402,-11883,3402,-11914,3411,-11927,3426,-11941,3434,-11961,3442,-11985,3441,-12005,3447,-12040,3446,-12056,3454,-12063,3467,-12062,3481,-12066,3495,-12063,3508,-12086,3521,-12086,3536,-12102,3548,-12114,3561,-12128,3568,-12134,3579,-12146,3593,-12167,3615,-12188,3633,-12192,3657,-12179,3673,-12188,3694,-12217,3699,-12240,3721,-12241,3737,-12250,3754,-12251,3777,-12239,3779,-12237,3766,-12223,3756,-12212,3748,-12216,3763,-12222,3773,-12233,3790,-12222,3804,-12209,3805,-12172,3803,-12157,3805,-12175,3808,-12188,3807,-12199,3812,-12215,3807,-12234,3814,-12248,3811,-12250,3795,-12252,3783,-12268,3790,-12287,3803,-12300,3799,-12298,3823,-12288,3812,-12299,3828,-12312,3845,-12329,3854,-12343,3868,-12370,3891,-12372,3911,-12382,3937,-12378,3952,-12383,3978,-12411,4010,-12433,4025,-12436,4037,-12437,4049,-12428,4071,-12420,4082,-12413,4097,-12414,4116,-12407,4138,-12412,4162,-12425,4179,-12421,4198,-12435,4212,-12441,4230,-12440,4258,-12454,4281,-12450,4294,-12435,4334,-12420,4342,-12424,4354,-12419,4365,-12413,4406,-12410,4433,-12407,4452,-12404,4465,-12406,4478,-12395,4540,-12393,4558,-12396,4584,-12395,4614,-12367,4618,-12352,4622,-12340,4616,-12322,4615,-12340,4622,-12365,4627,-12390,4627,-12407,4628,-12405,4649,-12391,4653,-12389,4666,-12407,4674,-12411,4686,-12384,4696,-12399,4698,-12411,4704,-12420,4721,-12431,4740,-12438,4766,-12446,4778,-12462,4790,-12470,4815,-12468,4829,-12443,4830,-12417,4824,-12398,4817,-12330,4812,-12316,4815,-12303,4808,-12286,4809,-12274,4801,-12266,4788,-12278,4774,-12305,4755,-12313,4744,-12303,4736,-12292,4742,-12307,4740,-12298,4756,-12281,4766,-12272,4776,-12261,4784,-12262,4771,-12259,4753,-12255,4741,-12260,4728,-12277,4722,-12281,4733,-12296,4724,-12303,4714,-12281,4715,-12263,4714,-12254,4728,-12242,4731,-12237,4753,-12241,4765,-12240,4778,-12233,4790,-12224,4801,-12235,4811,-12249,4813,-12247,4826,-12254,4841,-12266,4845,-12254,4849,-12251,4867,-12258,4878,-12272,4885,-12279,4899,-12226,4899,-12183,4899,-12141,4899,-12098,4899,-12056,4899,-12013,4899,-11970,4899,-11927,4899,-11885,4899,-11842,4899,-11800,4899,-11757,4899,-11714,4899,-11672,4899,-11629,4899,-11587,4899,-11544,4899,-11501,4899,-11458,4899,-11416,4899,-11373,4899,-11331,4899,-11288,4899,-11245,4899,-11203,4899,-11160,4899,-11117,4899,-11075,4899,-11032,4899,-10990,4899,-10947,4899,-10904,4899,-10861,4899,-10819,4899,-10776,4899,-10734,4899,-10691,4899,-10648,4899,-10606,4899,-10563,4899,-10521,4899,-10478,4899,-10435,4899,-10392,4899,-10350,4899,-10307,4899,-10265,4899,-10222,4899,-10179,4899,-10137,4899,-10094,4899,-10051,4899,-10009,4899,-9966,4899,-9924,4899,-9881,4899,-9838,4899,-9796,4899,-9753,4899,-9710,4899,-9668,4899,-9625,4899,-9582,4899,-9540,4899,-9516,4899,-9516,4920,-9515,4937,-9494,4935,-9486,4926,-9484,4912,-9481,4900,-9471,4886,-9462,4874,-9441,4870,-9406,4866,-9385,4861,-9371,4853,-9356,4854,-9338,4862,-9326,4863,-9305,4862,-9284,4857,-9258,4846,-9246,4837,-9235,4828,-9217,4834,-9200,4830,-9186,4820,-9165,4811,-9152,4806,-9139,4806,-9122,4811,-9104,4819,-9092,4821,-9080,4813,-9061,4811,-9032,4810,-9009,4812,-8999,4802,-8978,4802,-8955,4800,-8927,4802,-8906,4809,-8890,4816,-8861,4826,-8838,4830,-8816,4823,-8799,4816,-8775,4806,-8749,4796,-8721,4785,-8692,4774,-8667,4764,-8650,4757,-8623,4746,-8604,4738,-8584,4730,-8565,4722,-8546,4714,-8527,4706,-8507,4698,-8488,4690,-8483,4677,-8478,4664,-8467,4654,-8456,4646,-8444,4650,-8419,4655,-8412,4637,-8409,4623,-8398,4608,-8376,4611,-8362,4612,-8348,4602,-8359,4582,-8340,4573,-8318,4563,-8292,4552,-8276,4545,-8255,4535,-8251,4520,-8249,4508,-8245,4492,-8241,4474,-8237,4457,-8233,4439,-8228,4419,-8224,4402,-8220,4382,-8214,4357,-8231,4326,-8241,4307,-8249,4274,-8255,4262,-8275,4249,-8287,4239,-8300,4233,-8311,4225,-8314,4198,-8303,4183,-8287,4175,-8269,4168,-8244,4168,-8221,4178,-8197,4189,-8176,4199,-8151,4210,-8128,4221,-8103,4225,-8068,4230,-8025,4237,-8003,4244,-7976,4254,-7945,4265,-7917,4275,-7904,4280,-7891,4291,-7901,4300,-7907,4311,-7906,4328,-7917,4347,-7900,4353,-7885,4358,-7872,4362,-7846,4363,-7822,4363,-7788,4363,-7760,4363,-7727,4363,-7707,4363,-7682,4363,-7670,4378,-7659,4392,-7646,4406,-7625,4421,-7615,4430,-7602,4436,-7588,4442,-7540,4477,-7518,4490,-7500,4497,-7486,4500,-7471,4500,-7471,4500],[-7251,4099,-7229,4102,-7215,4105,-7200,4104,-7234,4089,-7256,4083,-7268,4079,-7319,4065,-7362,4060,-7377,4059,-7390,4057,-7380,4064,-7393,4060,-7396,4073,-7376,4083,-7364,4088,-7349,4092,-7328,4092,-7311,4096,-7283,4097,-7263,4099,-7237,4112,-7251,4099,-7251,4099],[-6819,4433,-6831,4432,-6830,4446,-6819,4436,-6819,4433],[-7554,3524,-7568,3521,-7554,3528,-7549,3548,-7551,3574,-7545,3556,-7551,3528,-7554,3524],[-11835,3339,-11847,3336,-11856,3344,-11839,3342,-11835,3339],[-12278,4867,-12290,4866,-12278,4867,-12278,4867],[-12257,4816,-12253,4803,-12237,4799,-12249,4798,-12260,4805,-12269,4817,-12267,4835,-12254,4832,-12269,4824,-12257,4816,-12257,4816]],br:[[-6688,122,-6662,99,-6643,82,-6619,76,-6600,81,-6581,94,-6564,97,-6552,84,-6555,69,-6541,79,-6526,93,-6510,111,-6491,122,-6473,125,-6458,137,-6441,145,-6420,153,-6407,177,-6401,193,-6384,198,-6368,205,-6346,214,-6337,234,-6359,243,-6392,245,-6403,258,-6404,280,-6414,301,-6422,321,-6423,349,-6428,366,-6457,390,-6467,401,-6482,423,-6467,424,-6453,414,-6426,414,-6412,407,-6402,393,-6375,393,-6360,392,-6338,394,-6314,376,-6297,359,-6276,367,-6274,394,-6261,404,-6247,414,-6215,410,-6182,420,-6156,429,-6137,443,-6121,451,-6104,452,-6091,469,-6074,477,-6063,489,-6063,508,-6074,520,-6058,519,-6041,521,-6024,526,-6010,519,-5999,508,-6001,491,-6003,474,-6013,460,-5996,450,-5974,442,-5974,423,-5962,402,-5960,382,-5973,367,-5983,346,-5987,328,-5995,309,-6e3,277,-5996,259,-5989,236,-5976,227,-5974,212,-5975,196,-5967,180,-5954,170,-5938,153,-5923,138,-5897,130,-5882,120,-5869,128,-5851,129,-5851,144,-5838,153,-5823,156,-5803,152,-5795,165,-5780,170,-5760,170,-5741,191,-5719,198,-5704,194,-5684,188,-5662,192,-5645,193,-5623,189,-5602,184,-5592,198,-5602,216,-5614,226,-5602,239,-5594,252,-5573,241,-5538,244,-5519,255,-5501,259,-5488,245,-5472,244,-5462,233,-5443,221,-5423,215,-5394,223,-5379,235,-5356,226,-5337,232,-5323,221,-5301,218,-5287,227,-5270,236,-5258,253,-5245,286,-5236,305,-5227,324,-5216,337,-5200,365,-5188,383,-5177,399,-5156,423,-5133,422,-5122,409,-5108,367,-5105,328,-5099,308,-5083,265,-5079,248,-5068,221,-5058,200,-5046,183,-5031,180,-5005,173,-4988,142,-4991,127,-4994,112,-5007,101,-5029,84,-5046,64,-5058,42,-5076,22,-5091,16,-5110,-3,-5128,-8,-5140,-39,-5155,-55,-5170,-76,-5172,-102,-5192,-118,-5198,-137,-5223,-136,-5256,-151,-5231,-156,-5195,-159,-5165,-140,-5130,-122,-5103,-103,-5090,-94,-5092,-112,-5083,-131,-5079,-149,-5068,-164,-5064,-182,-5040,-201,-5026,-192,-5012,-186,-4990,-187,-4972,-193,-4932,-173,-4940,-197,-4946,-219,-4955,-252,-4964,-266,-4946,-250,-4941,-234,-4921,-192,-4899,-183,-4871,-149,-4853,-157,-4835,-148,-4848,-132,-4845,-115,-4831,-104,-4820,-83,-4807,-71,-4788,-69,-4773,-71,-4756,-67,-4742,-77,-4727,-65,-4713,-75,-4694,-74,-4677,-84,-4662,-97,-4642,-103,-4622,-103,-4605,-110,-4578,-125,-4564,-135,-4546,-136,-4535,-157,-4533,-172,-4518,-151,-4503,-151,-4483,-167,-4472,-179,-4455,-195,-4458,-211,-4471,-224,-4452,-219,-4439,-227,-4452,-241,-4459,-257,-4464,-276,-4472,-314,-4444,-294,-4438,-274,-4431,-254,-4411,-249,-4419,-270,-4401,-264,-4386,-259,-4373,-252,-4345,-250,-4323,-239,-4294,-246,-4268,-259,-4225,-279,-4200,-281,-4172,-281,-4148,-292,-4132,-294,-4088,-287,-4047,-280,-4024,-281,-3997,-286,-3977,-299,-3961,-306,-3935,-320,-3902,-339,-3890,-350,-3869,-365,-3848,-372,-3836,-388,-3805,-422,-3779,-440,-3763,-459,-3730,-471,-3718,-491,-3696,-494,-3675,-505,-3659,-510,-3639,-508,-3616,-509,-3598,-505,-3555,-513,-3539,-525,-3524,-557,-3514,-592,-3509,-618,-3499,-639,-3493,-679,-3488,-700,-3481,-729,-3486,-753,-3487,-769,-3484,-787,-3489,-809,-3497,-841,-3516,-893,-3534,-923,-3560,-954,-3576,-970,-3589,-985,-3606,-1008,-3622,-1022,-3640,-1048,-3664,-1059,-3677,-1067,-3694,-1082,-3709,-1105,-3718,-1119,-3732,-1138,-3732,-1122,-3744,-1139,-3747,-1165,-3769,-1210,-3796,-1248,-3824,-1284,-3840,-1297,-3853,-1276,-3866,-1264,-3879,-1278,-3883,-1303,-3896,-1327,-3907,-1348,-3899,-1361,-3904,-1376,-3903,-1399,-3906,-1465,-3901,-1494,-3900,-1525,-3894,-1556,-3889,-1584,-3896,-1619,-3906,-1650,-3912,-1676,-3916,-1704,-3922,-1732,-3917,-1764,-3928,-1785,-3941,-1792,-3965,-1825,-3974,-1864,-3974,-1885,-3970,-1928,-3973,-1945,-3984,-1965,-4e3,-1974,-4014,-1997,-4020,-2021,-4032,-2043,-4039,-2057,-4060,-2078,-4079,-2091,-4096,-2124,-4105,-2150,-4099,-2192,-4112,-2208,-4158,-2224,-4198,-2258,-4199,-2274,-4204,-2295,-4258,-2294,-4283,-2297,-4302,-2294,-4307,-2277,-4323,-2275,-4320,-2294,-4337,-2300,-4353,-2305,-4374,-2307,-4390,-2310,-4368,-2301,-4386,-2291,-4405,-2294,-4437,-2300,-4464,-2306,-4467,-2321,-4495,-2338,-4521,-2358,-4542,-2369,-4553,-2381,-4584,-2376,-4663,-2411,-4687,-2424,-4714,-2449,-4759,-2478,-4783,-2495,-4799,-2504,-4802,-2524,-4820,-2542,-4840,-2527,-4848,-2544,-4865,-2544,-4851,-2552,-4854,-2582,-4862,-2618,-4875,-2627,-4865,-2641,-4868,-2661,-4862,-2688,-4860,-2706,-4860,-2726,-4864,-2756,-4861,-2783,-4862,-2808,-4869,-2831,-4880,-2844,-4902,-2870,-4927,-2887,-4950,-2908,-4975,-2936,-5004,-2980,-5030,-3043,-5062,-3090,-5075,-3107,-5092,-3126,-5115,-3148,-5146,-3170,-5180,-3190,-5192,-3199,-5204,-3212,-5206,-3191,-5189,-3187,-5168,-3178,-5145,-3156,-5127,-3148,-5117,-3134,-5116,-3112,-5098,-3109,-5094,-3090,-5077,-3081,-5072,-3043,-5055,-3032,-5093,-3037,-5104,-3026,-5123,-3012,-5116,-3036,-5129,-3059,-5128,-3075,-5146,-3091,-5151,-3111,-5172,-3124,-5193,-3134,-5199,-3149,-5212,-3170,-5220,-3189,-5217,-3209,-5227,-3232,-5251,-3288,-5265,-3314,-5276,-3327,-5292,-3340,-5337,-3374,-5352,-3368,-5353,-3350,-5353,-3317,-5339,-3301,-5321,-3282,-5316,-3268,-5336,-3258,-5349,-3250,-5365,-3230,-5375,-3210,-5388,-3199,-5410,-3190,-5437,-3175,-5448,-3162,-5459,-3149,-5490,-3139,-5504,-3128,-5526,-3122,-5535,-3109,-5545,-3096,-5560,-3085,-5576,-3099,-5595,-3108,-5600,-3084,-5610,-3071,-5641,-3045,-5672,-3019,-5694,-3010,-5712,-3015,-5721,-3028,-5738,-3028,-5755,-3026,-5740,-3003,-5730,-2986,-5709,-2972,-5694,-2959,-5677,-2942,-5667,-2929,-5657,-2914,-5639,-2900,-5632,-2885,-5610,-2865,-5602,-2853,-5591,-2840,-5573,-2839,-5573,-2820,-5558,-2812,-5541,-2804,-5524,-2790,-5506,-2784,-5491,-2771,-5483,-2755,-5466,-2753,-5448,-2746,-5433,-2742,-5420,-2729,-5404,-2724,-5384,-2712,-5376,-2698,-5373,-2681,-5372,-2644,-5367,-2629,-5375,-2608,-5387,-2575,-5401,-2558,-5415,-2552,-5433,-2557,-5450,-2561,-5461,-2543,-5447,-2522,-5445,-2507,-5441,-2487,-5431,-2453,-5428,-2431,-5432,-2413,-5437,-2397,-5453,-2385,-5472,-2385,-5493,-2395,-5508,-2400,-5529,-2400,-5544,-2387,-5546,-2369,-5554,-2352,-5553,-2336,-5556,-2315,-5562,-2296,-5563,-2274,-5571,-2259,-5575,-2241,-5591,-2231,-5607,-2228,-5625,-2227,-5640,-2209,-5655,-2214,-5670,-2223,-5694,-2227,-5714,-2222,-5733,-2222,-5757,-2218,-5772,-2210,-5788,-2214,-5798,-2201,-5795,-2185,-5792,-2170,-5794,-2155,-5787,-2136,-5783,-2113,-5786,-2092,-5789,-2075,-5799,-2059,-5803,-2042,-5812,-2029,-5807,-2011,-5789,-2002,-5803,-1983,-5807,-1962,-5797,-1942,-5788,-1923,-5780,-1908,-5773,-1892,-5772,-1873,-5764,-1848,-5757,-1828,-5759,-1812,-5766,-1795,-5778,-1767,-5783,-1751,-5799,-1751,-5821,-1736,-5835,-1728,-5842,-1708,-5846,-1691,-5848,-1670,-5835,-1649,-5834,-1634,-5850,-1633,-5896,-1631,-5943,-1630,-5983,-1628,-6018,-1627,-6021,-1590,-6022,-1574,-6024,-1548,-6038,-1532,-6053,-1514,-6027,-1509,-6030,-1462,-6037,-1442,-6046,-1426,-6043,-1410,-6042,-1394,-6051,-1379,-6072,-1367,-6091,-1356,-6108,-1349,-6141,-1353,-6158,-1352,-6179,-1353,-6194,-1341,-6210,-1324,-6226,-1314,-6253,-1306,-6269,-1300,-6284,-1295,-6296,-1285,-6307,-1267,-6325,-1271,-6347,-1260,-6369,-1248,-6394,-1253,-6426,-1248,-6442,-1244,-6451,-1225,-6469,-1215,-6483,-1203,-6499,-1198,-6504,-1183,-6518,-1175,-6521,-1158,-6532,-1144,-6537,-1129,-6537,-1111,-6534,-1089,-6540,-1071,-6545,-1051,-6531,-1025,-6532,-1003,-6531,-987,-6540,-971,-6556,-980,-6571,-977,-6593,-979,-6626,-983,-6648,-989,-6673,-998,-6711,-1027,-6728,-1032,-6742,-1039,-6758,-1051,-6772,-1068,-6799,-1067,-6816,-1079,-6827,-1093,-6840,-1102,-6862,-1111,-6878,-1104,-6900,-1099,-6923,-1096,-6946,-1095,-6967,-1095,-6984,-1093,-7007,-1098,-7022,-1105,-7039,-1106,-7053,-1095,-7064,-1084,-7064,-1059,-7064,-1036,-7064,-1018,-7064,-997,-7059,-977,-7059,-954,-7076,-957,-7088,-967,-7104,-982,-7124,-997,-7161,-1001,-7189,-1001,-7214,-1001,-7217,-984,-7227,-969,-7238,-951,-7260,-945,-7281,-941,-7301,-941,-7321,-941,-7309,-927,-7297,-912,-7307,-888,-7320,-872,-7336,-857,-7344,-843,-7355,-830,-7361,-814,-7372,-798,-7372,-783,-7390,-766,-7396,-751,-7385,-735,-7372,-726,-7381,-708,-7376,-691,-7350,-668,-7332,-658,-7318,-653,-7314,-634,-7320,-616,-7316,-593,-7307,-579,-7298,-563,-7292,-530,-7289,-512,-7270,-507,-7247,-490,-7235,-479,-7208,-464,-7194,-455,-7167,-449,-7144,-444,-7124,-439,-7097,-435,-7086,-423,-7072,-416,-7053,-417,-7034,-419,-7018,-430,-7e3,-433,-6991,-400,-6985,-366,-6980,-336,-6973,-302,-6967,-267,-6960,-231,-6955,-202,-6951,-178,-6948,-162,-6944,-142,-6942,-125,-6945,-109,-6952,-95,-6958,-80,-6959,-64,-6967,-48,-6983,-38,-7004,-20,-7007,2,-7007,19,-7006,45,-6999,59,-6981,61,-6964,66,-6947,73,-6933,66,-6917,64,-6917,80,-6922,96,-6936,106,-6952,106,-6972,106,-6985,131,-6985,154,-6985,171,-6965,174,-6947,176,-6932,172,-6912,172,-6891,172,-6868,172,-6844,172,-6824,172,-6824,190,-6808,186,-6793,175,-6771,192,-6761,204,-6746,212,-6732,203,-6721,184,-6712,170,-6709,140,-6709,121,-6688,122,-6688,122],[-4963,-23,-4940,-21,-4921,-16,-4879,-22,-4859,-23,-4839,-30,-4847,-53,-4852,-69,-4855,-85,-4862,-99,-4873,-113,-4883,-128,-4893,-148,-4909,-150,-4923,-160,-4941,-155,-4959,-171,-4975,-176,-4991,-176,-5007,-170,-5034,-176,-5051,-179,-5062,-164,-5072,-137,-5073,-113,-5058,-110,-5078,-101,-5078,-69,-5070,-53,-5069,-36,-5046,-16,-5025,-12,-4963,-23,-4963,-23],[-4974,27,-4984,1,-5e3,-3,-5029,3,-5027,23,-4988,30,-4974,27],[-5043,14,-5063,5,-5061,21,-5045,33,-5042,56,-5034,38,-5043,14,-5043,14],[-5183,-143,-5180,-120,-5168,-109,-5168,-86,-5155,-65,-5126,-54,-5116,-67,-5128,-102,-5146,-121,-5164,-134,-5183,-143,-5183,-143]],st:[[-11472,3272,-11452,3303,-11470,3336,-11453,3369,-11444,3403,-11413,3426,-11447,3471,-11461,3508,-11467,3545,-11471,3581,-11457,3615,-11424,3601,-11404,3639,-11405,3700,-11333,3700,-11254,3700,-11141,3700,-11049,3700,-10963,3700,-10904,3700,-10904,3555,-10904,3452,-10905,3400,-10905,3133,-10905,3133],[-8561,3498,-8547,3433,-8536,3375,-8519,3287,-8501,3252,-8506,3214,-8512,3173,-8509,3136,-8500,3100,-8438,3069,-8344,3064,-8270,3060,-8221,3057,-8195,3083,-8160,3073,-8144,3071],[-8840,3037,-8842,3087,-8844,3123,-8847,3189,-8837,3275,-8823,3389,-8814,3458,-8820,3500,-8766,3500,-8686,3499,-8640,3499,-8583,3499,-8547,3498,-8498,3499,-8432,3499,-8362,3499,-8311,3500,-8335,3474,-8300,3447,-8274,3421,-8246,3388,-8220,3363,-8192,3337,-8165,3309,-8143,3277,-8120,3247,-8111,3211,-8089,3203],[-8682,4176,-8579,4176,-8512,4176,-8480,4149,-8480,4030,-8481,3993,-8481,3955,-8482,3911,-8495,3878,-8535,3873,-8561,3844,-8591,3816,-8627,3806,-8659,3792,-8701,3792,-8738,3794,-8783,3788,-8798,3820,-8774,3848,-8749,3874,-8763,3910,-8753,3965,-8753,4e3,-8753,4046,-8753,4149,-8752,4171],[-10205,4e3,-10113,4e3,-10076,4e3,-9981,4e3,-9883,4e3,-9825,4e3,-9725,4e3,-9630,4e3,-9579,4e3,-9531,4e3,-9493,3989,-9511,3957,-9489,3929,-9461,3874,-9461,3804,-9462,3732,-9551,3700,-9622,3700,-9682,3700,-9761,3700,-9835,3700,-9928,3700,-9965,3700,-10020,3700,-10074,3700,-10149,3700,-10204,3699,-10204,3699],[-7070,4306,-7096,4333,-7099,4384,-7103,4466,-7108,4531,-7108,4531],[-7122,4171,-7180,4201,-7253,4203,-7301,4204,-7343,4205,-7339,4243,-7246,4273,-7174,4271,-7129,4270,-7090,4289,-7082,4287],[-9201,4671,-9229,4607,-9264,4593,-9289,4562,-9276,4529,-9275,4494,-9257,4460,-9223,4445,-9190,4427,-9158,4403,-9128,4384,-9195,4350,-9275,4350,-9317,4350,-9397,4350,-9462,4350,-9574,4350,-9645,4350,-9645,4454,-9645,4530,-9677,4552,-9658,4583,-9660,4622,-9675,4658,-9676,4693,-9684,4729,-9690,4769,-9707,4805,-9714,4840,-9715,4875,-9723,4900],[-7551,3969,-7513,3990,-7482,4013,-7506,4042,-7517,4078,-7497,4109,-7470,4136,-7391,4100,-7405,4069],[-8432,3499,-8402,3530,-8377,3556,-8337,3564,-8299,3577,-8263,3607,-8225,3613,-8191,3630,-8168,3659,-8118,3657,-8070,3656,-8029,3654,-7951,3654,-7851,3654,-7730,3654,-7692,3654,-7638,3655,-7587,3655,-7587,3655],[-7854,3385,-7887,3413,-7925,3445,-7967,3480,-8016,3481,-8080,3482,-8106,3506,-8162,3517,-8229,3520,-8266,3512,-8311,3500,-8311,3500],[-9656,4594,-9732,4593,-9799,4594,-9841,4594,-9932,4594,-10001,4594,-10065,4594,-10156,4594,-10200,4594,-10305,4595,-10367,4595,-10404,4595,-10404,4837,-10405,4900,-10405,4900],[-9462,3700,-9462,3650,-9455,3610,-9449,3573,-9444,3512,-9445,3469,-9447,3419,-9449,3364,-9483,3374,-9513,3394,-9554,3388,-9594,3389,-9630,3376,-9668,3391,-9704,3384,-9744,3382,-9784,3386,-9812,3408,-9849,3406,-9886,3416,-9921,3434,-9958,3442,-9993,3458,-1e4,3650,-10044,3650,-10108,3650,-10162,3650,-10225,3650,-10300,3650,-10300,3700,-10300,3700],[-7976,4227,-7887,4200,-7800,4200,-7713,4200,-7675,4200,-7635,4200,-7574,4200,-7536,4200,-7505,4175,-7490,4144,-7470,4136],[-7542,3980,-7579,3972,-7657,3972,-7699,3972,-7753,3972,-7838,3972,-7948,3972,-8008,3972,-8052,3972,-8052,4064,-8052,4198,-8052,4198],[-9645,4350,-9644,4312,-9659,4279,-9695,4272,-9731,4287,-9768,4284,-9813,4282,-9847,4295,-9890,4300,-9957,4300,-10012,4300,-10089,4300,-10163,4300,-10249,4300,-10300,4300,-10405,4300,-10406,4487,-10404,4575,-10404,4595],[-9449,3364,-9412,3355,-9404,3302,-9404,3199,-9380,3170,-9366,3136,-9352,3102,-9363,3068,-9377,3033,-9382,2992,-9384,2969],[-10653,3178,-10543,3200,-10453,3200,-10372,3200,-10307,3200,-10307,3304,-10305,3375,-10304,3525,-10304,3562,-10304,3632,-10300,3650],[-10405,4300,-10405,4100,-10405,4100],[-10905,4100,-10818,4100,-10763,4100,-10645,4100,-10572,4100,-10486,4100,-10405,4100,-10304,4100,-10256,4100,-10205,4100,-10205,4e3,-10205,3930,-10205,3805,-10204,3699,-10270,3700,-10373,3700,-10434,3699,-10500,3699,-10620,3699,-10687,3699,-10742,3700,-10825,3700,-10904,3700,-10904,3750,-10904,3816,-10906,3872,-10905,4050,-10905,4100,-10954,4100,-11005,4100,-11071,4100,-11105,4138,-11105,4200,-11105,4258,-11104,4366,-11105,4412,-11105,4462,-11105,4500,-11040,4499,-10980,4500,-10910,4501,-10827,4500,-10714,4500,-10657,4499,-10593,4499,-10537,4500,-10447,4500,-10406,4500,-10406,4500],[-7180,4201,-7179,4160,-7186,4132],[-7366,4098,-7354,4143,-7349,4205,-7349,4205],[-9531,4e3,-9556,4026,-9576,4059,-9517,4058,-9459,4057,-9403,4057,-9357,4058,-9264,4059,-9209,4060,-9173,4061,-9142,4038,-9149,4004,-9128,3967,-9101,3943,-9071,3916,-9041,3896,-9018,3864,-9037,3834,-9013,3806,-8980,3788,-8952,3764,-8952,3729,-8929,3699,-8916,3667,-8945,3646,-8960,3612,-9038,3600,-9011,3627,-9140,3650,-9256,3650,-9307,3650,-9387,3650,-9462,3650,-9462,3650],[-7948,3972,-7949,3921,-7914,3941,-7878,3962,-7842,3955,-7804,3964,-7775,3942,-7811,3931,-7846,3911,-7880,3887,-7909,3866,-7948,3846,-7981,3831,-8001,3799,-8025,3773,-8047,3742,-8086,3743,-8122,3724,-8168,3720,-8199,3745,-8229,3767,-8246,3798,-8257,3831,-8229,3858,-8214,3890,-8178,3892,-8168,3927,-8127,3939,-8094,3961,-8076,3995,-8060,4032,-8052,4064],[-9142,4038,-9112,4067,-9094,4101,-9107,4137,-9065,4147,-9034,4165,-9017,4196,-9043,4228,-8967,4251,-8879,4249,-8809,4250,-8780,4249],[-8803,3780,-8826,3746,-8842,3715,-8880,3719,-8917,3707,-8913,3698],[-8973,3600,-8996,3572,-9017,3542,-9021,3503,-9045,3474,-9066,3438,-9095,3414,-9103,3376,-9123,3344,-9112,3305,-9195,3301,-9251,3301,-9307,3302,-9404,3302,-9404,3302],[-12421,4200,-12366,4200,-12315,4201,-12263,4200,-12216,4201,-12145,4200,-12104,4199,-12033,4199,-12e3,4075,-12e3,4007,-12e3,3933,-11991,3893,-11949,3865,-11908,3836,-11850,3795,-11805,3763,-11738,3713,-11625,3628,-11541,3563,-11463,3500,-11463,3500],[-7505,3845,-7543,3845,-7579,3965,-7579,3972],[-9122,4350,-9115,4315,-9106,4274,-9071,4263,-9064,4251],[-9576,4059,-9583,4098,-9595,4134,-9612,4168,-9622,4203,-9641,4234,-9645,4249],[-8482,3911,-8444,3911,-8423,3883,-8385,3875,-8347,3868,-8305,3870,-8272,3856,-8260,3842],[-8197,3754,-8235,3727,-8272,3712,-8297,3686,-8331,3671,-8368,3660,-8427,3659,-8484,3661,-8529,3663,-8583,3662,-8633,3665,-8711,3664,-8785,3663,-8855,3650,-8900,3650,-8942,3650,-8942,3650],[-7524,3803,-7562,3799,-7567,3795],[-7712,3893,-7746,3908,-7772,3932,-7772,3932],[-8345,4173,-8436,4171,-8481,4170,-8481,4170],[-8500,3100,-8550,3100,-8589,3099,-8652,3099,-8700,3100,-8760,3100,-8740,3067,-8749,3032,-8752,3028],[-8759,4510,-8785,4534,-8781,4571,-8810,4592,-8850,4600,-8909,4614,-9012,4634,-9042,4657,-9042,4657],[-9031,3500,-8949,3499,-8893,3499,-8820,3500,-8820,3500],[-8953,3018,-8972,3049,-8977,3090,-9034,3100,-9083,3100,-9164,3100,-9155,3135,-9140,3171,-9116,3198,-9098,3230,-9103,3265,-9113,3298,-9117,3300],[-11105,4447,-11132,4472,-11170,4456,-11211,4452,-11247,4448,-11284,4442,-11313,4477,-11350,4495,-11369,4525,-11381,4560,-11420,4554,-11457,4564,-11441,4598,-11442,4639,-11464,4667,-11495,4686,-11520,4714,-11553,4730,-11573,4764,-11605,4798,-11605,4900,-11605,4900],[-7246,4273,-7243,4308,-7238,4348,-7218,4381,-7203,4413,-7180,4440,-7163,4475,-7150,4501],[-7334,4501,-7337,4466,-7331,4427,-7341,4393,-7340,4357,-7328,4290,-7326,4275],[-12355,4626,-12317,4619,-12281,4596,-12264,4561,-12227,4554,-12191,4565,-12153,4573,-12118,4561,-12069,4572,-12028,4572,-11980,4585,-11926,4594,-11840,4600,-11750,4600,-11692,4600,-11659,4578,-11668,4531,-11686,4498,-11710,4467,-11722,4429,-11693,4402,-11703,4200,-11762,4200,-11860,4199,-11921,4199,-12e3,4200,-12e3,4200],[-8368,3660,-8328,3660,-8270,3659,-8193,3659,-8168,3659],[-11405,3700,-11405,3776,-11405,3815,-11405,3868,-11405,4010,-11404,4077,-11404,4199,-11288,4200,-11219,4200,-11147,4200,-11105,4200,-11105,4200],[-11703,4900,-11703,4837,-11704,4752,-11704,4641,-11692,4600,-11692,4600],[-11404,4199,-11447,4200,-11503,4200,-11637,4200,-11703,4200,-11703,4200]],fr:[[4032,-1032,3952,-1090,3843,-1129,3783,-1127,3747,-1157,3678,-1160,3531,-1144,3456,-1152,3428,-1016,3394,-969,3276,-923,3219,-893,3156,-876,3116,-859,3074,-834,3020,-708,2962,-652,2942,-594,2952,-542,2934,-450,2975,-445,3012,-409,3050,-357,3074,-303,3047,-241,3081,-170,3042,-114,3187,-103,3390,-95,3770,-310,3777,-368,3920,-468,3920,-468],[-1702,2142,-1475,2150,-1422,2231,-1389,2369,-1250,2477,-1203,2603,-1139,2688,-1055,2699,-974,2686,-879,2712,-882,2766,-869,2588,-1197,2593,-1194,2337,-1288,2329,-1312,2277,-1293,2133,-1685,2133,-1706,2100],[-13054,5480,-12998,5528,-13001,5592,-13171,5655,-13273,5769,-13335,5841,-13427,5886,-13495,5927,-13547,5979,-13648,5946,-13745,5891,-13834,5956,-13904,6e3,-14001,6028,-14100,6031,-14099,6600,-14099,6971,-14099,6971],[-6714,4514,-6779,4570,-6779,4707,-6823,4735,-6891,4719,-6924,4745,-7e3,4669,-7030,4591,-7066,4546,-7108,4531,-7151,4501,-7335,4501,-7487,4500,-7532,4482,-7638,4410,-7682,4363,-7774,4363,-7872,4362,-7917,4347,-7892,4296,-8025,4237,-8128,4221,-8244,4167,-8303,4183,-8290,4243,-8243,4298,-8214,4357,-8234,4444,-8255,4535,-8359,4582,-8389,4612,-8414,4651,-8461,4644,-8488,4690,-8565,4722,-8646,4755,-8744,4794,-8838,4830,-8927,4802,-9083,4827,-9164,4814,-9261,4845,-9363,4861,-9433,4867,-9482,4939,-9516,4900,-9723,4900,-10065,4900,-10405,4900,-10705,4900,-11005,4900,-11300,4900,-11605,4900,-11703,4900,-12e3,4900,-12284,4900,-12284,4900],[-9714,2587,-9824,2606,-9902,2637,-9930,2684,-9952,2754,-10011,2811,-10046,2870,-10096,2938,-10166,2978,-10248,2976,-10311,2897,-10394,2927,-10446,2957,-10471,3012,-10504,3064,-10563,3108,-10614,3140,-10651,3175,-10824,3175,-10824,3134,-10904,3134,-11102,3133,-11331,3204,-11481,3252,-11599,3261,-11713,3253,-11713,3253],[4910,4640,4859,4656,4870,4708,4806,4774,4731,4772,4647,4839,4704,4915,4755,5045,4858,4988,4870,5060,5077,5169,5233,5172,5453,5103,5572,5062,5678,5104,5836,5106,5964,5055,5993,5084,6134,5080,6159,5127,5997,5196,6093,5245,6170,5298,6098,5366,6144,5401,6518,5435,6567,5460,6817,5497,6907,5538,7086,5517,7118,5413,7223,5438,7351,5404,7342,5349,7439,5355,7689,5449,7652,5418,7780,5340,8003,5087,8057,5139,8195,5081,8338,5107,8394,5089,8442,5031,8511,5012,8554,4969,8683,4983,8736,4922,8660,4855,8577,4846,8572,4745,8516,4700,8318,4733,8246,4554,8195,4532,7997,4492,8087,4318,8018,4292,8026,4235,7965,4250,7914,4286,7766,4296,7600,4299,7421,4330,7364,4309,7349,4250,7184,4285,7119,4270,7096,4227,7039,4208,6907,4138,6863,4067,6798,4114,6671,4117,6651,4199,6602,4199,6610,4300,6490,4373,6319,4365,6201,4350,6106,4441,6024,4478,5869,4550,5593,4500,5597,4131,5546,4126,5475,4204,5408,4232,5294,4212,5250,4178,5250,4178],[7096,4227,7042,4152,7116,4114,7187,4139,7305,4087,7178,4015,7101,4024,7060,4022,7067,4096,6933,4073,6901,4009,6854,3953,6770,3958,6744,3914,6818,3890,6839,3816,6783,3715,6707,3736,6652,3736,6654,3797,6522,3840,6417,3889,6352,3936,6238,4005,6188,4108,6046,4122,6008,4143,5997,4222,5863,4275,5779,4217,5693,4183,5709,4132,5597,4131,5597,4131],[14103,-912,14102,-586,14100,-260,14100,-260],[12497,-889,12509,-939,12509,-939],[10966,201,10983,134,11052,77,11116,98,11180,90,11238,141,11286,150,11381,122,11462,143,11513,282,11552,317,11587,431,11701,431,11788,414,11788,414],[-6696,-5490,-6756,-5487,-6863,-5487,-6863,-5264,-6863,-5264],[-6857,-5230,-6950,-5214,-7192,-5201,-7233,-5143,-7231,-5068,-7297,-5074,-7333,-5038,-7341,-4932,-7265,-4888,-7233,-4824,-7245,-4774,-7192,-4688,-7155,-4556,-7166,-4497,-7122,-4478,-7179,-4421,-7146,-4379,-7192,-4341,-7215,-4225,-7175,-4205,-7192,-4083,-7168,-3981,-7141,-3892,-7081,-3855,-7112,-3758,-7112,-3666,-7036,-3601,-7039,-3517,-6982,-3419,-6981,-3327,-7053,-3136,-6992,-3034,-7002,-2937,-6966,-2846,-6900,-2752,-6829,-2690,-6859,-2651,-6842,-2452,-6733,-2403,-6698,-2299,-6627,-2183,-6496,-2208,-6438,-2280,-6399,-2199,-6285,-2203,-6085,-2388,-6003,-2403,-5881,-2477,-5778,-2516,-5763,-2560,-5862,-2712,-5761,-2740,-5649,-2755,-5569,-2739,-5479,-2662,-5463,-2574,-5413,-2555,-5363,-2612,-5365,-2692,-5449,-2747,-5516,-2788,-5629,-2885,-5762,-3022,-5788,-3102,-5814,-3204,-5813,-3304,-5843,-3391,-5843,-3391],[-7037,-1835,-6986,-1809,-6959,-1758,-6910,-1826,-6897,-1898,-6844,-1940,-6876,-2037,-6822,-2149,-6783,-2287,-6711,-2274,-6711,-2274],[3074,-834,3035,-824,2900,-841,2845,-916,2867,-961,2850,-1079,2837,-1179,2934,-1236,2970,-1326,2894,-1325,2852,-1270,2815,-1227,2739,-1213,2716,-1161,2655,-1193,2575,-1178,2542,-1133,2478,-1124,2431,-1126,2391,-1093,2346,-1087,2284,-1102,2240,-1099,2221,-989,2188,-952,2180,-891,2195,-831,2175,-792,2173,-729,2051,-730,2009,-694,1942,-716,1917,-774,1846,-785,1747,-807,1709,-754,1657,-662,1633,-588,1338,-586,1274,-597,1232,-610,1232,-610],[1218,-579,1247,-525,1299,-478,1360,-450,1415,-451,1458,-497,1517,-434,1575,-386,1601,-354,1597,-271,1641,-174,1686,-123,1752,-74,1766,-6,1778,86,1790,174,1810,237,1839,290,1845,350,1854,420,1893,471,1947,503,2029,469,2093,432,2166,422,2240,403,2270,463,2330,461,2441,511,2481,490,2528,517,2640,515,2705,513,2798,441,2843,429,2916,439,2972,460,2995,417,3083,351,3077,234,3117,220,3085,185,3047,158,3009,106,2987,60,2982,-21,2959,-59,2958,-134,2929,-162,2926,-221,2903,-284,2928,-329,2934,-450,2934,-450],[4159,-168,4099,-86,4098,278,4186,392,4213,423,4277,425,4366,496,4496,500,4779,800,4849,884,4894,945,4894,997,4894,1098,4894,1139,4895,1141],[3390,-95,3389,11,3418,52,3467,118,3504,191,3459,305,3448,355,3400,425,3462,485,3530,551,3582,534,3582,478,3616,445,3686,445,3812,360,3867,362,3956,342,3985,384,4077,426,4117,392,4186,392,4186,392],[3841,1800,3790,1743,3717,1726,3685,1696,3675,1629,3632,1482,3643,1442,3627,1356,3587,1258,3526,1208,3483,1132,3473,1091,3426,1063,3396,958,3398,869,3396,946,3384,998,3321,1072,3309,1144,3321,1218,3274,1225,3207,1197,3240,1108,3185,1053,3135,981,3084,971,3e3,1029,2962,1008,2900,960,2797,940,2711,964,2648,955,2596,1014,2507,1027,2480,981,2454,892,2389,862,2457,823,2381,867,2346,895,2356,968,2355,1009,2298,1071,2287,1114,2251,1168,2250,1226,2229,1265,2230,1337,2218,1379,2251,1409,2257,1494,2302,1568,2389,1561,2384,1958,2385,2e3,2500,2e3,2500,2200,2902,2200,3290,2200,3687,2200,3687,2200],[2287,1114,2223,1097,2172,1057,2100,948,2006,901,1909,907,1891,863,1839,828,1797,789,1671,751,1629,775,1528,742,1512,838,1498,880,1455,897,1396,955,1417,1002,1463,992,1547,998,1492,1089,1496,1156,1490,1222,1450,1286,1460,1333,1396,1335,1396,1400,1354,1437,1397,1568,1525,1663,1530,1793,1569,1996,1590,2039,1549,2073,1510,2131,1485,2286,1586,2341,1985,2149,2384,1958,2384,1958],[-7171,1971,-7162,1917,-7194,1862,-7171,1804,-7171,1804],[2127,5519,2231,5502,2276,5486,2273,5433,2089,5431,1966,5443,1966,5443],[13078,4222,13063,4290,13114,4293,13129,4411,13103,4497,13188,4532,13310,4514,13377,4612,13411,4721,13450,4758,13502,4848,13337,4818,13251,4779,13099,4779,13058,4873,12940,4944,12766,4976,12729,5074,12694,5135,12656,5178,12595,5279,12507,5316,12357,5346,12224,5343,12100,5325,12018,5275,12073,5252,12074,5196,12018,5164,11928,5058,11929,5014,11788,4951,11668,4989,11549,4981,11496,5014,11436,5025,11290,4954,11158,4938,11066,4913,10940,4929,10847,4928,10787,4979,10689,5027,10589,5041,10462,5027,10368,5009,10226,5051,10207,5126,10089,5152,9998,5163,9886,5205,9783,5101,9823,5042,9726,4973,9581,4998,9482,5001,9415,5048,9311,5049,9223,5080,9071,5033,8880,4947,8775,4930,8736,4922,8736,4922],[4858,4181,4799,4141,4737,4122,4669,4183,4578,4209,4547,4250,4454,4271,4393,4255,4240,4322,4092,4338,4008,4355,3995,4344],[3822,4710,3826,4755,3877,4783,3974,4790,3967,4878,4008,4931,3859,4993,3801,4992,3739,5038,3662,5023,3536,5058,3502,5121,3422,5126,3439,5177,3375,5233,3272,5224,3216,5206,3154,5274,3130,5307,3230,5313,3269,5335,3173,5379,3138,5416,3076,5481,3088,5555,2990,5579,2937,5567,2818,5617,2786,5676,2777,5724,2729,5747,2772,5779,2742,5872,2813,5930,2798,5948],[2807,6050,3021,6178,3114,6236,3152,6287,3004,6355,3044,6420,2954,6495,3022,6581,2905,6694,2998,6770,2845,6836,2859,6907,2940,6916,3110,6956,3110,6956],[3344,4597,3441,4600,3486,4577,3501,4574],[2859,6907,2901,6977,2773,7016,2618,6983,2569,6909,2473,6865,2366,6889,2236,6884,2125,6937,2064,6911,2003,6907,1988,6841,1799,6857,1773,6801,1677,6801,1611,6730,1511,6619,1356,6479,1392,6444,1357,6405,1258,6407,1193,6313,1199,6180,1263,6129,1230,6012,1147,5943,1103,5886,1103,5886],[1635,-2858,1682,-2808,1722,-2836,1739,-2878,1784,-2886,1847,-2905,1900,-2897,1990,-2846,1990,-2477,2076,-2587,2067,-2648,2089,-2683,2161,-2673,2211,-2628,2258,-2598,2283,-2550,2331,-2527,2373,-2539,2421,-2567,2503,-2572,2567,-2549,2594,-2470,2649,-2462,2679,-2424,2712,-2358,2802,-2283,2943,-2209,2984,-2210,3032,-2227,3119,-2225,3167,-2366,3193,-2437,3175,-2548,3133,-2566,3095,-2602,3068,-2640,3128,-2729,3187,-2718,3207,-2673,3283,-2674,3283,-2674],[2898,-2896,2854,-2865,2807,-2885,2753,-2924,2700,-2988,2775,-3064,2829,-3023,2885,-3007,2932,-2926,2898,-2896,2898,-2896],[-8830,1850,-8885,1788,-9007,1782,-9100,1782,-9100,1725,-9145,1725,-9108,1692,-9071,1669,-9046,1607,-9175,1607,-9223,1525,-9220,1483,-9223,1454],[-5762,-3022,-5698,-3011,-5597,-3088,-5457,-3149,-5379,-3205,-5321,-3273,-5365,-3320,-5337,-3377,-5337,-3377],[-5463,-2574,-5443,-2516,-5429,-2457,-5429,-2402,-5465,-2384,-5503,-2400,-5552,-2357,-5561,-2266,-5647,-2209,-5688,-2228,-5794,-2209,-5787,-2073,-5817,-2018,-5795,-1940,-5767,-1896,-5750,-1817,-5774,-1755,-5828,-1727,-5839,-1688,-5824,-1630,-6016,-1626,-6054,-1509,-6026,-1465,-6050,-1378,-6108,-1348,-6171,-1349,-6213,-1320,-6280,-1300,-6320,-1263,-6432,-1246,-6540,-1157,-6532,-1090,-6544,-1051,-6534,-976,-6665,-993,-6717,-1031,-6805,-1071,-6879,-1104,-6953,-1095,-7009,-1112,-7055,-1101,-7048,-949,-7130,-1008,-7219,-1005,-7256,-952,-7323,-946,-7301,-903,-7357,-842,-7399,-752,-7372,-692,-7312,-663,-7322,-609,-7296,-574,-7289,-528,-7175,-459,-7093,-440,-6989,-430,-6944,-156,-6942,-112,-6958,-55,-7002,-19,-7002,54,-6945,71,-6980,109,-6982,172,-6787,169,-6754,204,-6726,172,-6706,113,-6633,72,-6555,79,-6461,133,-6420,149,-6408,192,-6337,220,-6427,250,-6441,313,-6437,380,-6482,406,-6389,402,-6309,377,-6208,416,-6097,454,-6060,492,-6021,524,-6011,458,-5954,396,-5982,361,-5997,276,-5972,225,-5965,179,-5903,132,-5854,127,-5811,151,-5766,168,-5734,195,-5678,186,-5600,182,-5607,222,-5557,242,-5510,252,-5452,231,-5409,211,-5378,238,-5342,205,-5294,212,-5256,250,-5225,324,-5166,416,-5166,416],[-5817,-2018,-5911,-1936,-6004,-1934,-6179,-1963,-6226,-2051,-6229,-2105,-6269,-2225,-6269,-2225],[-6959,-1758,-6896,-1650,-6939,-1566,-6916,-1532,-6934,-1495,-6895,-1445,-6893,-1360,-6888,-1290,-6867,-1256,-6953,-1095,-6953,-1095],[-8030,-340,-8019,-382,-8044,-443,-8003,-435,-7962,-445,-7921,-496,-7864,-455,-7845,-387,-7784,-300,-7664,-261,-7554,-156,-7524,-91,-7537,-15,-7444,-53,-7412,-100,-7366,-126,-7307,-231,-7233,-244,-7178,-217,-7141,-234,-7081,-226,-7005,-272,-7069,-374,-6989,-430,-6989,-430],[-7537,-15,-7580,9,-7629,42,-7742,39,-7767,83,-7886,138,-7886,138],[-7788,722,-7775,771,-7724,794,-7747,852,-7735,867],[-7133,1178,-7197,1161,-7223,1111,-7261,1082,-7291,1045,-7303,974,-7331,915,-7279,908,-7266,863,-7236,800,-7245,742,-7196,699,-7067,709,-7009,696,-6939,610,-6899,621,-6827,615,-6770,627,-6752,556,-6774,522,-6782,450,-6762,384,-6734,354,-6781,282,-6745,260,-6718,225,-6688,125,-6688,125],[-8296,822,-8283,863,-8293,907,-8293,948,-8255,957],[-8571,1109,-8490,1095,-8435,1100,-8389,1073,-8366,1094],[-8732,1298,-8688,1326,-8676,1375,-8631,1377,-8580,1384,-8516,1436,-8492,1479,-8445,1462,-8398,1475,-8349,1502,-8315,1500],[-8779,1338,-8772,1378,-8851,1385,-8884,1414,-8935,1442,-8923,1487,-8868,1535,-8822,1573,-8822,1573],[-9010,1374,-8972,1413,-8935,1442,-8935,1442],[-8914,1781,-8915,1702,-8923,1589,-8893,1589],[-5976,837,-6055,778,-6030,704,-6116,670,-6114,623,-6073,520,-6073,520],[-5715,597,-5731,507,-5792,481,-5805,406,-5760,333,-5715,277,-5654,190,-5654,190],[-5396,576,-5448,490,-5440,421,-5401,362,-5418,319,-5427,273,-5452,231,-5452,231],[251,5115,312,5078,359,5038,429,4991,480,4999,568,4953,619,4946,666,4920,810,4902,759,4833,747,4762,674,4754,604,4673,602,4627,650,4643,684,4599,710,4533,675,4503,701,4425,755,4413,744,4369,744,4369],[299,4247,183,4234,70,4280,34,4258,-150,4303,-190,4342,-190,4342],[2943,-2209,2879,-2164,2802,-2149,2773,-2085,2730,-2039,2616,-1929,2585,-1871,2526,-1774,2638,-1785,2705,-1794,2760,-1729,2847,-1647,2895,-1604,2952,-1565,3027,-1551,3117,-1586,3164,-1607,3233,-1639,3285,-1671,3285,-1798,3265,-1867,3261,-1942,3266,-2031,3224,-2112,3119,-2225,3119,-2225],[1990,-2477,1990,-2185,2088,-2181,2091,-1825,2166,-1822,2320,-1787,2358,-1828,2422,-1789,2508,-1766,2526,-1774],[1173,-1730,1222,-1711,1281,-1694,1346,-1697,1406,-1742,1826,-1731,1896,-1779,2138,-1793,2321,-1752,2404,-1730,2468,-1735,2508,-1758,2508,-1766],[-1646,1614,-1612,1646,-1562,1637,-1514,1659,-1458,1660,-1410,1630,-1344,1604,-1283,1530,-1217,1462,-1212,1399,-1193,1342,-1155,1314,-1151,1244,-1220,1247,-1322,1258,-1370,1259,-1555,1263,-1615,1255,-1668,1239,-1668,1239],[-1684,1315,-1593,1313,-1551,1328,-1514,1351,-1471,1330,-1428,1328,-1384,1351,-1438,1363,-1508,1388,-1563,1362,-1671,1360,-1671,1360],[-1217,1462,-1167,1539,-1065,1513,-1009,1533,-955,1549,-554,1550,-532,1620,-597,2064,-645,2496,-492,2497,-155,2279,182,2061,206,2014,268,1986,315,1969,316,1906,427,1916,427,1685,372,1618,364,1557,275,1541,138,1532,102,1497,38,1493,-26,1492,-107,1497,-200,1456,-297,1380,-352,1334,-401,1347,-443,1254,-522,1171,-547,1095,-541,1037,-582,1022,-620,1052,-667,1043,-762,1015,-803,1021,-834,1049,-841,1091,-838,1139,-879,1181,-913,1231,-957,1219,-1016,1184,-1059,1192,-1104,1221,-1146,1208,-1151,1244],[-869,2740,-492,2497,-492,2497],[187,614,162,683,167,913,142,983,108,1018,77,1047,90,1100,145,1155,194,1164,249,1223,361,1166,380,1073,360,1033,322,944,291,914,272,851,275,787,269,626,269,626],[1450,1286,1418,1248,1332,1356,1230,1304,1153,1333,1099,1339,1011,1328,952,1285,902,1283,780,1334,733,1310,682,1311,645,1349,544,1387,437,1375,397,1296,368,1255,361,1166,361,1166],[215,1194,218,1263,102,1285,99,1334,43,1399,30,1444,38,1493,38,1493],[427,1916,568,1960,857,2157,1200,2347,1358,2304,1414,2249,1485,2286,1485,2286],[1418,1248,1458,1209,1442,1157,1357,1080,1331,1016,1317,964,1275,872,1222,831,1207,780,1184,740,1175,698,1106,664,1050,706,952,645,876,548,850,477,850,477],[1528,742,1478,641,1446,545,1456,503,1495,421,1541,333,1586,301,1591,256,1594,173,1515,196,1434,223,1308,227,1236,219,1175,233,1128,226,965,228,965,228],[106,593,84,628,57,691,49,741,71,831,46,868,37,947,37,1019,-5,1071,90,1100,90,1100],[-286,500,-325,625,-298,738,-256,822,-283,964,-296,1039,-294,1096,-120,1101,-76,1094,2,1102,2,1102],[-541,1037,-496,1015,-433,961,-398,986,-351,990,-283,964,-283,964],[-771,436,-763,519,-757,571,-799,613,-860,647,-839,691,-849,740,-822,812,-783,858,-808,938,-831,979,-803,1021,-803,1021],[-844,769,-893,731,-941,753,-934,793,-975,854,-1023,841,-1050,872,-1062,927,-1084,969,-1112,1005,-1192,1005,-1243,984,-1271,934,-1325,890,-1325,890],[-1513,1104,-1469,1153,-1412,1168,-1374,1181,-1372,1225,-1370,1259],[-1144,679,-1115,740,-1069,794,-1023,841,-1023,841],[1845,350,1781,356,1713,373,1654,320,1601,227,1601,227],[2457,823,2512,783,2580,698,2621,655,2647,595,2721,555,2737,523],[1299,-478,1262,-444,1191,-504,1191,-504],[1109,-398,1186,-343,1148,-277,1182,-251,1249,-239,1258,-195,1311,-243,1399,-247,1430,-200,1443,-133,1432,-55,1384,4,1428,120,1328,131,1300,183,1308,227,1308,227],[949,101,1128,106,1128,226,1128,226],[3276,-923,3323,-968,3349,-1053,3311,-1161,3331,-1244,3299,-1278,3269,-1371,3322,-1397,3018,-1480,3027,-1551,3027,-1551],[2321,-1752,2256,-1690,2189,-1608,2193,-1290,2402,-1291,2408,-1219,2390,-1172,2402,-1124,2391,-1093],[3456,-1152,3428,-1228,3456,-1358,3527,-1389,3569,-1461,3577,-1590,3534,-1611,3503,-1680,3438,-1618,3431,-1548,3452,-1501,3446,-1461,3407,-1436,3322,-1397,3322,-1397],[3207,-2673,3198,-2629,3184,-2584,3184,-2584],[2903,-284,2963,-292,2994,-235,3047,-241,3047,-241],[3513,3309,3555,3326,3584,3287,3554,3239,3498,3187,3493,3135,3540,3149,3492,2950,3427,3122,3427,3122],[3600,3465,3645,3459,3661,3420,3607,3382,3582,3328,3582,3328],[3554,3239,3554,3178,3540,3149],[1149,3314,1143,3237,1095,3208,1064,3176,995,3138,1006,3096,997,3054,948,3031,906,3210,844,3251,761,3334,753,3410,814,3466,838,3548,822,3643,842,3695,842,3695],[-867,2766,-867,2884,-706,2958,-606,2973,-524,3e3,-486,3050,-369,3090,-365,3164,-307,3172,-262,3209,-131,3226,-113,3265,-173,3392,-179,3453,-217,3517,-217,3517],[948,3031,980,2942,986,2896,968,2814,976,2769,963,2714,971,2651,932,2609,991,2537,995,2494,1031,2438,1077,2456,1156,2410,1200,2347,1200,2347],[3572,3271,3683,3231,3879,3338,3920,3216,3700,3151,3800,3051,3750,3e3,3674,2987,3650,2951,3607,2920,3495,2936,3495,2936],[5607,2606,5626,2571],[5640,2493,5589,2492,5580,2427,5553,2393,5553,2353,5523,2311,5521,2271,5200,2300,5162,2401,5158,2424],[5139,2463,5081,2475,5081,2475],[4842,2855,4771,2853,4746,2900,4657,2910,4730,3006,4798,2998,4798,2998],[3879,3338,4101,3442,4138,3563,4129,3636,4184,3661,4235,3723,4278,3739,4394,3726,4429,3700,4477,3717,4542,3598,4608,3568,4615,3509,4565,3475,4542,3397,4611,3302,4734,3247,4785,3171,4768,3098,4802,3045,4857,2993,4857,2993],[4657,2910,4471,2918,4189,3119,4040,3189,3920,3216,3920,3216],[5311,1665,5278,1735,5200,1900,5500,2e3,5567,2200,5521,2271,5521,2271],[10258,1219,10235,1339,10299,1423,10428,1442,10522,1427,10604,1388,10650,1457,10738,1420,10761,1354,10749,1234,10581,1157,10625,1096,10520,1089,10433,1049,10433,1049],[10214,622,10181,581,10116,569,10108,621,10026,664,10009,646],[9855,993,9904,1096,9959,1189,9920,1280,9921,1327,9910,1383,9843,1462,9819,1512,9890,1618,9850,1684,9786,1757,9738,1845,9780,1863,9825,1971,9896,1975,9954,2019,10012,2042,10055,2011,10060,1951,10128,1946,10104,1841,10106,1751,10211,1811,10300,1796,10320,1831,10396,1824,10472,1743,10478,1644,10559,1557,10554,1472,10522,1427,10522,1427],[10012,2042,10033,2079,10118,2144,10180,2117,10165,2232,10217,2246,10275,2168,10320,2077,10444,2076,10482,1989,10418,1962,10390,1927,10509,1867,10593,1748,10656,1660,10731,1591,10756,1520,10738,1420,10738,1420],[9237,2067,9230,2148,9267,2204,9317,2228,9306,2270,9329,2304,9333,2408,9411,2385,9455,2467,9460,2516,9515,2600,9513,2657,9642,2726,9713,2708,9705,2770,9733,2826,9791,2834,9825,2775,9868,2751,9871,2674,9867,2592,9772,2508,9761,2390,9866,2406,9890,2314,9953,2295,9924,2212,9998,2174,10042,2156,10115,2185,10118,2144,10118,2144],[10217,2246,10271,2271,10350,2270,10448,2282,10533,2335,10581,2298,10672,2279,10657,2222,10704,2181,10805,2155,10805,2155],[12835,3861,12778,3830,12707,3826,12668,3781,12624,3784,12618,3775],[12426,3993,12508,4057,12618,4111,12687,4182,12734,4150,12821,4147,12805,4199,12960,4242,13e3,4298,13064,4240,13064,4240],[11668,4989,11619,4913,11548,4814,11574,4773,11631,4785,11729,4770,11806,4807,11887,4775,11977,4705,11887,4680,11742,4667,11672,4639,11598,4573,11446,4534,11346,4481,11243,4501,11187,4510,11135,4446,11167,4407,11113,4341,11041,4287,10924,4252,10774,4248,10613,4214,10496,4160,10452,4191,10331,4191,10183,4251,10085,4266,9952,4252,9745,4275,9635,4273,9576,4332,9531,4424,9469,4435,9348,4498,9213,4512,9095,4529,9059,4572,9097,4689,9028,4769,8885,4807,8802,4860,8775,4930,8775,4930],[9267,2204,9214,2363,9171,2299,9116,2350,9147,2407,9191,2413,9238,2498,9180,2515,9087,2513,8992,2527,8983,2596,8935,2602,8856,2645,8821,2577,8893,2524,8831,2487,8808,2450,8870,2423,8853,2363,8888,2288,8903,2206,8903,2206],[6818,2369,6884,2436,7104,2436,7084,2521,7028,2572,7017,2649,6951,2694,7062,2799,7178,2791,7282,2896,7345,2998,7442,3098,7441,3169,7526,3227,7445,3277,7410,3344,7375,3432,7424,3475,7576,3451,7687,3465,7784,3549,7891,3432,7881,3351,7921,3299,7918,3248,7846,3262,7874,3152,7972,3088,8111,3018,8048,2973,8009,2879,8106,2842,8200,2793,8330,2736,8467,2724,8525,2673,8602,2663,8723,2640,8806,2641,8817,2681,8804,2745,8812,2788,8873,2809,8881,2730,8974,2672,9037,2688,9122,2681,9203,2684,9211,2745,9170,2777,9250,2790,9341,2864,9457,2928,9541,2903,9612,2945,9659,2883,9625,2841,9733,2826,9733,2826],[8881,2730,8948,2804,9002,2830,9073,2806,9126,2804,9170,2777,9170,2777],[8111,3018,8152,3042,8233,3011,8334,2946,8390,2932,8424,2884,8501,2864,8582,2820,8695,2797,8812,2788,8812,2788],[6150,2508,6188,2624,6332,2676,6323,2722,6275,2738,6273,2826,6177,2870,6137,2930,6087,2983,6255,2932,6355,2947,6415,2934,6505,2947,6635,2989,6638,3074,6694,3130,6768,3130,6856,3171,6932,3190,6926,3250,6969,3311,7032,3336,6993,3402,7088,3399,7116,3435,7161,3515,7150,3565,7126,3607,7185,3651,7292,3672,7407,3684,7458,3702,7516,3713,7590,3667,7619,3590,7784,3549,7784,3549],[6783,3715,6886,3734,6952,3761,7012,3759,7038,3814,7081,3849,7135,3826,7154,3791,7145,3707,7184,3674,7219,3695,7264,3705,7326,3750,7395,3742,7498,3742,7516,3713],[6087,2983,6178,3074,6170,3138,6094,3155,6086,3218,6054,3298,6096,3353,6053,3368,6080,3440,6121,3565,6223,3527,6298,3540,6319,3586,6398,3601,6455,3631,6474,3711,6559,3730,6622,3739,6652,3736],[7101,4024,7065,3994,6956,4010,6946,3953,7055,3960,7178,3928,7368,3943,7393,3851,7486,3838,7498,3742,7498,3742],[8026,4235,7854,4158,7819,4119,7691,4107,7653,4043,7547,4056,7478,4037,7382,3989,7368,3943,7368,3943],[6121,3565,6112,3649,6038,3653,5923,3741,5844,3752,5733,3803,5662,3812,5618,3794,5551,3796,5480,3739,5392,3720,5392,3720],[4477,3717,4422,3797,4411,3943,4479,3971,4495,3934,4546,3887,4614,3874,4768,3951,4835,3929,4801,3879,4863,3827,4888,3832],[3615,3582,3669,3626,3674,3682,3817,3690,3870,3671,3952,3672,4068,3709,4121,3707,4235,3723,4235,3723],[4614,3874,4574,3932,4530,3947,4479,3971,4440,4e3,4366,4025,4375,4074,4497,4125,4556,4081,4589,4022,4561,3990,4604,3963,4648,3946,4651,3877,4651,3877],[2064,6911,2198,6862,2354,6794,2357,6640,2390,6601,2390,6601],[3179,5210,3093,5204,3056,5132,3016,5142,2926,5137,2862,5143,2824,5157,2746,5159,2634,5183,2533,5191,2455,5189,2401,5162,2353,5158,2351,5202,2320,5249,2380,5269,2353,5347,2348,5391,2445,5391,2554,5428,2577,5485,2659,5517,2649,5561,2710,5578,2818,5617,2818,5617],[2960,4529,2915,4546,2868,4530,2823,4549,2866,4594,2894,4626,2976,4635,2956,4693,2941,4735,2912,4785,2867,4812,2826,4816,2752,4847,2686,4837,2620,4822,2521,4789,2440,4798,2376,4799,2314,4810,2271,4788,2208,4842,2228,4883,2278,4903,2252,4948,2343,5031,2392,5043,2353,5158,2353,5158],[2256,4909,2161,4947,2089,4933,2042,4943,1982,4922,1932,4957,1891,4944,1839,4999,1765,5005,1687,5047,1618,5042,1549,5078,1502,5111,1461,5175,1444,5263,1407,5298,1412,5376,1412,5376],[2273,5433,2324,5422,2348,5391],[2271,4788,2210,4767,2163,4699,2102,4632,2022,4613,1960,4617,1883,4591,1846,4576,1763,4595,1688,4638,1637,4684,1620,4685],[1698,4812,1690,4772,1634,4771,1620,4685,1514,4666,1463,4643,1381,4651,1238,4677,1215,4711,1117,4694,1044,4689,993,4692,948,4710,960,4752,1040,4730,1142,4752,1214,4770,1262,4767,1303,4764,1288,4829,1360,4888,1434,4856,1490,4896,1603,4873,1650,4879,1696,4860,1698,4812,1749,4787,1870,4788,1918,4811,1966,4827,2024,4833,2080,4862,2187,4832,2208,4842],[2823,4549,2805,4595,2816,4637,2813,4681,2755,4741,2723,4783,2692,4812,2662,4822],[2856,4371,2797,4381,2724,4418,2607,4394,2557,4369,2410,4374,2333,4390,2266,4424,2246,4470,2156,4477,2148,4518,2087,4542,2022,4613,2022,4613],[2105,5603,2220,5634,2388,5627,2486,5637,2553,5610,2649,5561,2649,5561],[2431,5779,2517,5797,2560,5785,2646,5748,2729,5747,2729,5747],[1502,5111,1457,5100,1406,5093,1334,5073,1297,5048,1224,5027,1252,4955,1303,4931,1360,4888,1360,4888],[960,4752,852,4783,747,4762,747,4762],[619,4946,624,4990,616,5080,599,5185,659,5185,684,5223,709,5314,691,5348],[853,5496,928,5483,992,5498,992,5498],[2800,4201,2714,4214,2612,4183,2611,4133,2520,4123,2449,4158,2369,4131,2295,4134,2288,4200,2238,4232,2261,4290,2298,4321,2250,4364,2266,4424,2266,4424],[2612,4183,2660,4156,2629,4094,2606,4082],[2015,3963,2062,4011,2100,4058,2167,4093,2206,4115,2260,4113,2295,4134,2295,4134],[4155,4154,4262,4158,4358,4109,4358,4109],[1937,4188,1974,4269,2028,4232,2059,4186,2060,4109,2102,4084,2102,4084],[1883,4591,1907,4552,1939,4524,1901,4486,1855,4508,1786,4507,1700,4523,1653,4521,1596,4523,1575,4482,1624,4435,1691,4367,1730,4345,1767,4303,1856,4265,1845,4248],[1371,4550,1441,4547,1493,4547,1532,4573,1577,4624,1657,4650,1657,4650],[1044,4689,1036,4648,992,4631,918,4644,897,4604,849,4600,776,4582,727,4578,684,4599,684,4599],[568,4953,578,5009,604,5013],[331,5135,405,5127,497,5147,561,5104,616,5080,616,5080],[-903,4188,-867,4214,-826,4228,-801,4179,-742,4179,-667,4188,-639,4138,-685,4111,-686,4033,-707,3971,-750,3963,-710,3903,-737,3837,-703,3808,-754,3743,-745,3710],[-757,5513,-737,5460,-757,5406,-695,5407,-620,5387,-620,5387],[1381,4651,1370,4602,1394,4559,1394,4559],[4497,4125,4596,4112,4650,4106,4615,4172,4641,4186],[11421,453,11466,401,11487,435,11535,432,11540,495,11545,545,11545,545],[1696,4860,1754,4880,1791,4900,1840,4931,1885,4950,1885,4950],[4308,1270,4235,1254,4201,1287,4160,1345,4115,1377,4090,1412,4003,1452,3934,1453,3851,1451,3791,1496,3759,1421,3643,1442,3643,1442],[4278,1635,4322,1667,4312,1709,4338,1758,4379,1732,4522,1743,4637,1723,4700,1695,4747,1712,4818,1817,4912,1862,5200,1900,5200,1900],[3398,3506,3353,3504,3292,3509,3273,3514],[2500,2200,2500,2568,2500,2924,2470,3004,2496,3066,2480,3109,2517,3157,2517,3157],[3530,551,3471,659,3425,683,3408,723,3357,771,3295,778,3329,836,3382,838,3398,869],[4235,1254,4200,1210,4166,1163,4176,1105,4231,1103,4278,1093,4256,1057,4293,1002,4330,954,4368,918,4695,800,4779,800,4779,800],[4314,1146,4278,1093,4278,1093],[3042,-114,2982,-144,2958,-134],[3083,351,3125,378,3188,356,3269,379,3339,379,3400,425,3400,425],[1901,4486,1912,4442,1960,4404,1945,4357,1903,4343,1856,4265,1856,4265],[2059,4186,2135,4221,2192,4230,2238,4232,2238,4232],[2158,4225,2177,4268,2127,4291,2081,4327,2050,4288,1996,4311,1949,4335,1922,4352],[2026,4281,2007,4259]]};var{V:tr,sm:Pt,mix:qr,clamp:mu,mat:fu}=Xt,zn=(s,t,n=1)=>{let i=s*Math.PI/180,r=t*Math.PI/180;return tr(Math.cos(i)*Math.sin(r),Math.sin(i),Math.cos(i)*Math.cos(r)).multiplyScalar(n)},Tl=(s,t,n)=>{let i=s.angleTo(t);return i<1e-4?s.clone():s.clone().multiplyScalar(Math.sin((1-n)*i)/Math.sin(i)).addScaledVector(t,Math.sin(n*i)/Math.sin(i))},zd=(s,t,n)=>{class i extends Mn{getPoint(o){return o=mu(o),Tl(s,t,o).multiplyScalar(1.012+n*Math.pow(Math.sin(Math.PI*o),1.2))}}return new i};function du(s,t,n,i){let r=vt(512,320,a=>{a.fillStyle=i,a.beginPath(),a.roundRect(12,12,488,232,70),a.fill(),a.beginPath(),a.moveTo(120,230),a.lineTo(96,308),a.lineTo(214,236),a.fill(),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle",a.font='700 124px "Exo 2","Trebuchet MS",sans-serif',a.fillText(s,256,112),a.font="500 40px Poppins,sans-serif",a.fillText(t,256,198)}),o=new en(new an({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.userData.k=[.24,.15],o}function pu(s){let t=new at,n=vt(640,140,o=>{o.font='600 62px "Exo 2",sans-serif';let a=o.measureText(s).width+80;o.fillStyle="#133838e8",o.beginPath(),o.roundRect(320-a/2,16,a,100,50),o.fill(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.fillText(s,320,68)}),i=new en(new an({map:n,transparent:!0,depthWrite:!1,toneMapped:!1})),r=new en(Sn("#ffc45c").material);return t.add(r,i),t.userData={s:i,p:r},t}var ag=()=>{let s="#1b4d4d",t="#E2AE53",{pinta:n,mt:i}=Xt;return Wt([n(new Ue(.42,.36,.32,24),s,i(0,-.2)),n(new we(1.15,.07,1.15),s,i(0,0,0,0,.785)),n(new Ue(.015,.015,.5,6),t,i(.62,-.25)),n(new Ht(.07,.2,10),t,i(.62,-.55)),n(new et(.05,10,8),t,i(0,.05)),n(new we(.62,.015,.02),t,i(.31,.045))])},cg=()=>{let s=[],{pinta:t,mt:n}=Xt;for(let i of[1,-1]){let r=(o,a,c=0)=>n(0,0,0,0,0,.22*i).multiply(n(o*i,a,c));s.push(t(new we(.62,.05,.85),"#E2AE53",r(.3,-.05)),t(new we(.56,.09,.77),"#fbfaf5",r(.29,.01)));for(let o=0;o<5;o++)s.push(t(new we(.38,.006,.03),"#5a8f88",r(.3,.06,-.27+o*.13)))}return Wt(s)},lg=()=>{let{pinta:s,mt:t}=Xt;return Wt([s(new we(1,.62,.36),"#f3f4f2"),s(new we(1.01,.22,.37),"#205B5B",t(0,-.05)),s(new Ue(.23,.25,.24,28),"#1b2a2e",t(0,0,.26,1.571)),s(new Zt(.2,.035,8,28),"#E2AE53",t(0,0,.38)),s(new Ue(.15,.15,.03,24),"#4d8ea6",t(0,0,.37,1.571)),s(new we(.3,.14,.22),"#1b2a2e",t(0,.36))])},hg=()=>{let s=vt(360,500,r=>{r.fillStyle="#143f52",r.fillRect(0,0,360,500),r.strokeStyle=r.fillStyle="#E2AE53",r.lineWidth=7,r.beginPath(),r.arc(180,235,78,0,7),r.stroke(),r.beginPath(),r.ellipse(180,235,33,78,0,0,7),r.stroke(),r.beginPath(),r.moveTo(102,235),r.lineTo(258,235),r.stroke(),r.textAlign="center",r.font="600 42px Poppins,sans-serif",r.fillText("PASSPORT",180,415)}),t=fu("#fff",{map:s,roughness:.6}),n=fu("#143f52"),i=fu("#f3f0e6");return new Ne(new we(.72,1,.09),[n,i,i,i,t,t])};function Gd(s,[t,n,i,r],o){let c=Math.round(1400*(r-i)/(n-t)*1.18),l=p=>(p-t)/(n-t)*1400,f=p=>(r-p)/(r-i)*c,u=vt(1400,c,p=>{let M=()=>{p.beginPath();for(let v of s){for(let S=0;S<v.length;S+=2)S?p.lineTo(l(v[S]/100),f(v[S+1]/100)):p.moveTo(l(v[0]/100),f(v[1]/100));p.closePath()}};p.save(),M(),p.clip(),o(p,1400,c),p.restore(),M(),p.lineJoin="round",p.strokeStyle="#ffe2a0",p.lineWidth=7,p.stroke()}),h=44,d=30,m=[],x=[],y=[];for(let p=0;p<=d;p++)for(let M=0;M<=h;M++){let v=zn(qr(i,r,p/d),qr(t,n,M/h),1.0035);if(m.push(v.x,v.y,v.z),x.push(M/h,p/d),M<h&&p<d){let S=p*(h+1)+M;y.push(S,S+1,S+h+1,S+1,S+h+2,S+h+1)}}let g=new rt;return g.setAttribute("position",new ke(m,3)),g.setAttribute("uv",new ke(x,2)),g.setIndex(y),g.computeVertexNormals(),new Ne(g,new ot({map:u,transparent:!0,opacity:0,depthWrite:!1,roughness:1,emissive:"#fff",emissiveMap:u,emissiveIntensity:.32}))}var ug=(s,t,n)=>{for(let o=0;o<13;o++)s.fillStyle=o%2?"#fff":"#B22234",s.fillRect(0,o*n/13,t,n/13+1);let i=t*.42,r=n*7/13;s.fillStyle="#2f3266",s.fillRect(0,0,i,r),s.fillStyle="#fff";for(let o=0;o<9;o++)for(let a=0;a<(o%2?5:6);a++){let c=i*(a*2+1+o%2)/12,l=r*(o+1)/10;s.beginPath();for(let f=0;f<10;f++){let u=-1.5708+f*.6283,h=f%2?6.5:16;s.lineTo(c+Math.cos(u)*h,l+Math.sin(u)*h)}s.fill()}},fg=(s,t,n)=>{s.fillStyle="#0a9a48",s.fillRect(0,0,t,n),s.fillStyle="#ffdf22",s.beginPath(),s.moveTo(t*.5,n*.1),s.lineTo(t*.93,n*.48),s.lineTo(t*.5,n*.86),s.lineTo(t*.07,n*.48),s.fill(),s.fillStyle="#123a86",s.beginPath(),s.arc(t*.5,n*.48,n*.17,0,7),s.fill(),s.strokeStyle="#fff",s.lineWidth=n*.028,s.save(),s.clip(),s.beginPath(),s.arc(t*.42,n*.86,n*.4,-2.2,-.6),s.stroke(),s.restore()};function kd(s,t){let n=new Qt;n.background=new ze("#06151b"),n.add(new fi("#e8f3f6","#23404a",1.5));let i=new wi("#fff3dc",2.6),r=tr(-.75,.42,.55).normalize();i.position.copy(r).multiplyScalar(5),n.add(i);{let L=[],X=[],U=es(7);for(let fe=0;fe<1500;fe++){let pe=tr(U()-.5,U()-.5,U()-.5).normalize().multiplyScalar(26+U()*8);L.push(pe.x,pe.y,pe.z);let ce=.25+U()**4*.75;X.push(ce,ce,ce*1.05)}let q=new rt;q.setAttribute("position",new ke(L,3)),q.setAttribute("color",new ke(X,3)),n.add(new vs(q,new Yi({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let o=new wi("#ffffff",1.7);n.add(o,o.target);let a=new nt,c=new at;n.add(c);let l={d:{value:t.dia},w:{value:t.agua},n:{value:t.nuvens},s:{value:r},g:{value:0},pt:{value:0}},f=new Ne(new et(1,128,80),new Ot({uniforms:l,vertexShader:"varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Ut+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;void main(){vec3 c=texture2D(d,u).rgb;float a=smoothstep(.35,.75,texture2D(w,u).r);vec3 V=normalize(cameraPosition-W),M=normalize(N);
  c=pow(c,vec3(.8))*1.75;float ruga=fbm(u*vec2(900.,450.))*.6+fbm(u*vec2(2600.,1300.))*.4;c*=mix(1.,.72+.56*ruga,(1.-a)*pt*.75);c=mix(c,vec3(.018,.12,.2)+c*vec3(.42,.72,.86),a*.88);
  float dn=dot(M,s),l=smoothstep(-.25,.75,dn);vec3 o=c*(.2+.98*l);o*=1.-.34*texture2D(n,u+vec2(-.0016,.001)).r*g;vec3 H=normalize(s+V);o+=vec3(1.,.9,.7)*a*pow(max(dot(M,H),0.),400.)*.0;
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.rotation.y=-Math.PI/2,c.add(f);let u=new Ne(new et(1.011,96,60),new ot({color:"#fff",alphaMap:t.nuvens,transparent:!0,depthWrite:!1,roughness:1}));u.rotation.y=-Math.PI/2,c.add(u),c.add(new Ne(new et(1.14,64,40),new Ot({transparent:!0,side:$t,depthWrite:!1,blending:Ki,uniforms:{s:{value:r}},vertexShader:"varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}"})));let h=(L,X,U)=>{let q=[];for(let ce of L)for(let Pe=0;Pe<ce.length-2;Pe+=2){let De=zn(ce[Pe+1]/100,ce[Pe]/100,U),P=zn(ce[Pe+3]/100,ce[Pe+2]/100,U);q.push(De.x,De.y,De.z,P.x,P.y,P.z)}let fe=new rt;fe.setAttribute("position",new ke(q,3));let pe=new vo(fe,new Pr({color:X,transparent:!0,opacity:.4,depthWrite:!1}));return c.add(pe),pe},d=h(Jo.fr,"#fff3d6",1.0025),m=h(Jo.st,"#fff",1.0045),x=Gd(Jo.us,[-125.5,-66,24,50],ug),y=Gd(Jo.br,[-74.5,-34,-34.2,5.6],fg);c.add(x,y);let g=zn(-22.9,-43.2),p=zn(40.7,-73.9),M=zd(g,p,.13),v=280,S=new Tn(M,v,.0032,8),E=new Ne(S,new Zn({color:"#ffc65e",toneMapped:!1}));c.add(E);let A={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]},D=[[-23.5,-46.6,"S\xE3o Paulo","BOS"],[4.7,-74,"Bogot\xE1","MIA"],[38.7,-9.1,"Lisboa","BOS"],[-8.8,13.2,"Luanda","NY"],[19.4,-99.1,"Ciudad de M\xE9xico","HOU"],[40.4,-3.7,"Madrid","MIA"],[-12,-77,"Lima","HOU"],[6.5,3.4,"Lagos","NY"],[51.5,-.1,"London","CHI"],[-34.6,-58.4,"Buenos Aires","MIA"],[14.7,-17.4,"Dakar","NY"],[48.9,2.3,"Paris","NY"],[10.5,-66.9,"Caracas","MIA"],[-1.3,36.8,"Nairobi","BOS"],[-33.4,-70.6,"Santiago","LA"],[41.9,12.5,"Roma","CHI"],[18.5,-69.9,"Santo Domingo","NY"],[33.6,-7.6,"Casablanca","BOS"],[-16.5,-68.1,"La Paz","HOU"],[52.5,13.4,"Berlin","NY"],[-33.9,18.4,"Cape Town","MIA"],[30,31.2,"Cairo","NY"]],T=.85,b=D.length*T,{pinta:_,mt:R}=Xt,O=(L,X)=>{let U=[];for(let fe of[1,-1])for(let pe of fe>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])U.push(L[pe][0]*fe,L[pe][1],L[pe][2]);let q=new rt;return q.setAttribute("position",new ke(U,3)),q.setAttribute("uv",new ke(new Float32Array(U.length/3*2),2)),_(q,X)},H=Wt([_(new Nn(.14,1.75,6,14).rotateX(Math.PI/2),"#ffffff"),O([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],"#eef2f2"),O([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],"#eef2f2"),_(new we(.03,.42,.26),"#E2AE53",R(0,.28,-.93,-.5)),_(new Ue(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",R(.36,-.12,.12)),_(new Ue(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",R(-.36,-.12,.12))],{side:ut,roughness:.4,emissive:"#ffffff",emissiveIntensity:.12}),k=D.map(([L,X,U,q],fe)=>{let pe=zn(L,X),ce=zn(...A[q]),Pe=pe.angleTo(ce),De=zd(pe,ce,.05+Pe*.2),P=fe%3===1?"#a9f0dc":fe%3===2?"#ffffff":"#ffc65e",he=new Ne(new Tn(De,80,.0042,6),new Ot({transparent:!0,depthWrite:!1,uniforms:{h:{value:0},o:{value:0},c:{value:new ze(P)}},vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));
#include <colorspace_fragment>
}`})),ae=new Ne(H.geometry,H.material),Z=pu(U);return Z.position.copy(pe).multiplyScalar(1.006),c.add(he,ae,Z),{c:De,m:he,av:ae,et:Z,dur:3.6+Pe*2.6}});function ee(L,X){k.forEach((U,q)=>{let fe=L-q*T,pe=fe<0?-1:fe%b,ce=pe>=0&&pe<U.dur+1.6;if(U.m.visible=U.av.visible=U.et.visible=ce,!ce)return;let Pe=Pt(0,1,pe/U.dur)*.5+mu(pe/U.dur)*.5,De=U.c.getPoint(Pe),P=U.c.getPoint(Math.min(1,Pe+.01)).sub(U.c.getPoint(Math.max(0,Pe-.01))).normalize(),he=De.clone().normalize(),ae=he.clone().addScaledVector(P,-he.dot(P)).normalize(),Z=P.clone().cross(ae);U.m.material.uniforms.h.value=Pe,U.m.material.uniforms.o.value=1-Pt(U.dur,U.dur+1.6,pe),U.av.position.copy(De),a.makeBasis(Z.negate(),ae,P),U.av.quaternion.setFromRotationMatrix(a),U.av.scale.setScalar(.058*Pt(0,.5,pe)*(1-Pt(U.dur-.25,U.dur+.15,pe))+1e-4);let ne=U.et.position.clone().normalize(),ve=Pt(.12,.4,ne.dot(X.position.clone().normalize())),Me=Pt(0,.35,pe)*(1-Pt(1.9,2.6,pe))*ve,Te=X.position.distanceTo(U.et.position);U.et.visible=Me>.01,U.et.userData.s.scale.set(.215*Te,.047*Te,1),U.et.userData.s.position.copy(ne).multiplyScalar(.036*Te),U.et.userData.s.material.opacity=Me,U.et.userData.p.scale.setScalar(.06*Te*Me)})}let oe=pu("Rio de Janeiro"),ye=pu("Nova York");oe.position.copy(g).multiplyScalar(1.006),ye.position.copy(p).multiplyScalar(1.006),c.add(oe,ye);let ie=Kn();c.add(ie);let Ae=(L,X,U)=>{let q=M.getPoint(L),fe=M.getPoint(Math.min(1,L+.01)).sub(q).normalize(),pe=q.clone().normalize(),ce=fe.clone().cross(pe).normalize();return q.addScaledVector(ce,X).addScaledVector(pe,U)},$=()=>innerWidth/innerHeight<.8,J=[[du("Ol\xE1","portugu\xEAs","#fff","#205B5B"),.24,-.17,.07,1],[hg(),.3,.17,.02,.1],[du("Hola","espa\xF1ol","#133838","#E2AE53"),.42,.19,.07,1],[cg(),.48,-.17,.02,.1],[lg(),.57,.17,.01,.09],[du("Hello","English","#133838","#fff"),.66,-.19,.07,1],[ag(),.73,.16,.03,.1]].map(([L,X,U,q,fe])=>{c.add(L);let pe=ce=>L.position.copy(Ae(X,U*ce,q));return pe(1),{m:L,t:X,e:fe,poe:pe,q:new Vt().setFromUnitVectors(tr(0,1,0),L.position.clone().normalize())}}),K=L=>{let X=M.getPoint(L),U=M.getPoint(Math.min(1,L+.004)).sub(M.getPoint(Math.max(0,L-.004))).normalize(),q=X.clone().normalize(),fe=q.clone().addScaledVector(U,-q.dot(U)).normalize();return{p:X,f:U,r:q,up:fe,s:U.clone().cross(fe).normalize()}},ge=zn(39.5,-90,1);return{S:n,aviao:ie,tamanho(){J.forEach(L=>L.poe($()?.31:1))},quadro(L,X,U,q=0,fe=0,pe=0,ce=0){let Pe=.05+.93*(Pt(0,5.7,L)*.45+mu(L/5.7)*.55),{p:De,f:P,r:he,up:ae,s:Z}=K(Pe);S.setDrawRange(0,Math.floor(v*Pe)*48),ie.visible=q<.02&&ce<.6,E.visible=ce<.75,ie.position.copy(De),a.makeBasis(Z.clone().negate(),ae,P),ie.quaternion.setFromRotationMatrix(a),ie.rotateZ(Math.sin(L*1.2)*.12),ie.scale.setScalar(.055*(1-Pt(.15,.6,ce))*($()?.85:1)),ie.userData.estado(U,{});for(let F of J){let re=Pt(F.t-.17,F.t-.08,Pe)*(1-Pt(F.t+.015,F.t+.07,Pe))*(1-q),le=Math.max(1e-4,($()?.5:1)*re);F.m.isSprite?F.m.scale.set(F.m.userData.k[0]*le,F.m.userData.k[1]*le,1):(F.m.scale.setScalar(F.e*le),F.m.quaternion.copy(F.q),F.m.rotateY(U*.7+F.t*9),F.m.rotateX(.35)),F.m.visible=re>.001}let ne=De.clone().addScaledVector(P,-.44).addScaledVector(he,.29).addScaledVector(Z,-.08),ve=$()?zn(27,-82,2.15):zn(24,-81,1.62),Me=Pt(3.5,5.6,L),Te=ne.lerp(ve,Me),Ze=innerWidth/innerHeight,Je=-49-29*Math.cos((fe-2)*2*Math.PI/(b*2)+.55)-pe*30,N=zn(17+3*Math.sin(fe*.12),Je,Ze>1.1?4.05:Ze>.7?4.5:5.1),w=Pt(0,1,q),j=De.clone().addScaledVector(P,.1).addScaledVector(he,-.05).lerp(Tl(p,ge.clone().normalize(),$()?.12:.55),Me),C=he.clone().lerp(tr(0,1,0),Math.max(w,Me)).normalize();if(w>0){let F=Te.length();Te=Tl(Te.clone().normalize(),N.clone().normalize(),w).multiplyScalar(qr(F,N.length(),w)),j.lerp(tr(0,0,0),w)}if(ce>0){let F=zn(39.6,-73.4),re=Math.exp(qr(Math.log(Te.length()-1),Math.log(.085),ce));Te=Tl(Te.clone().normalize(),F,Pt(0,.8,ce)).multiplyScalar(1+re),j.lerp(zn(41.6,-74.2),Pt(0,.8,ce)),C.lerp(tr(0,1,0),ce).normalize()}Te.length()<1.05&&Te.setLength(1.05),o.position.copy(Te),o.target.position.copy(j),o.intensity=1.7*(1-w),X.up.copy(C),X.position.copy(Te),X.lookAt(j);let G=Te.length()-1;ee(fe,X),E.material.opacity=(1-Pt(2.5,4.5,fe))*(1-Pt(.1,.7,ce)),E.material.transparent=!0,y.material.opacity=.8*(1-Pt(1.1,2.6,L))*(1-q),x.material.opacity=Math.max(.92*Pt(2.7,4.3,L)*(1-q),.55*q)*(1-Pt(.1,.75,ce)),m.material.opacity=.55*Math.max(Pt(3.2,4.6,L)*(1-q),0),d.material.opacity=qr(.42,.2,q),l.pt.value=1-Pt(.5,1.6,G),l.g.value=u.material.opacity=qr(.3,.85,Pt(.25,2,G)),u.rotation.y=-Math.PI/2+U*.004;for(let[F,re]of[[oe,1-Pt(1.2,2.2,L)],[ye,Pt(3.4,4.4,L)]]){let le=F===ye?Math.max(re*(1-q),0):re*(1-q),Re=X.position.distanceTo(F.position);F.visible=le*(1-ce)>.01,F.userData.s.scale.set(.2*Re,.044*Re,1),F.userData.s.position.copy(F.position).normalize().multiplyScalar(.045*Re),F.userData.s.material.opacity=le*(1-ce),F.userData.p.scale.setScalar((.055+.02*Math.sin(U*5))*Re)}return w}}}var{V:Ko,mat:jo,mt:ss,pinta:rs}=Xt;function El(s){let t=new at,n=[],i=[],r=0,o="#d6cab4",a=[];for(let[u,h,d]of[[7.4,5.6,3.6],[6.2,4.8,4.4],[4.9,3.9,15],[4,3.3,3.6],[3.1,2.7,2.2]]){n.push({x:0,y:r,z:0,w:u,d:h,h:d,c:o});for(let m of[1,-1]){let x=Math.round(u/.62),y=Math.round(h/.62);for(let g=0;g<=x;g++)i.push({x:-u/2+u*g/x,y:r,z:m*(h/2+.03),w:.12,d:.1,h:d+.1,c:"#e6dcc8"});for(let g=0;g<=y;g++)i.push({x:m*(u/2+.03),y:r,z:-h/2+h*g/y,w:.1,d:.12,h:d+.1,c:"#e6dcc8"})}r+=d,i.push({x:0,y:r-.05,z:0,w:u+.2,d:h+.2,h:.16,c:"#e6ddcb"})}for(let[u,h,d]of[[2.1,.7,"#b9c2c4"],[1.7,.8,"#cfd6d7"]])i.push({x:0,y:r,z:0,w:u,d:u*.88,h,c:d}),r+=h;let c=[[.82,0],[.8,.5],[.62,.7],[.6,2.1],[.66,2.2],[.5,2.5],[.3,3],[.16,3.2],[.13,4.2],[.07,4.3],[.05,7.6],[0,7.7]].map(u=>new be(...u)),l=new Ne(new cn(c,16),jo("#c3cbcd",{metalness:.75,roughness:.32}));l.position.y=r,l.castShadow=!0,t.add(l);for(let u=0;u<4;u++)i.push({x:Math.cos(u*1.571)*.62,y:r,z:Math.sin(u*1.571)*.62,w:.16,d:.16,h:2.2,c:"#e8edee"});let f=Sn("#ffd9a0",2.2);return f.material.opacity=.45,f.position.y=r+1.4,t.add(f),t.add(Bn(n,s),Bn(i,jo("#fff",{roughness:.75}))),{G:t,h:r+7.7}}function Al(s){let t=new at,n=[],i=[],r=0;for(let[f,u,h]of[[5.4,5.2,4.6],[4.4,4.2,3.4],[3.7,3.5,10.4]]){n.push({x:0,y:r,z:0,w:f,d:u,h,c:"#d4d2ca"}),r+=h,i.push({x:0,y:r-.05,z:0,w:f+.16,d:u+.16,h:.14,c:"#ece8dd"});for(let d of[1,-1])for(let m of[1,-1])i.push({x:d*f/2,y:r-h,z:m*u/2,w:.34,d:.34,h:h+.1,c:"#e9e6dc"})}let o=new ot({color:"#dfe5e6",metalness:.95,roughness:.2,vertexColors:!0,envMapIntensity:1.25}),a=[],c=[];for(let f of[1,-1])for(let u of[1,-1])a.push(rs(new Ht(.12,.7,6),"#e8eced",ss(f*2.05,r-.1,u*1.95,u*1.1,0,-f*1.1)));for(let f=0;f<6;f++){let u=3.45*Math.pow(.735,f),h=r+[0,1.05,2,2.82,3.52,4.1][f],d=u*.62;for(let m=0;m<2;m++){let x=new zt;x.moveTo(-u/2,0),x.lineTo(-u/2,d*.35),x.absellipse(0,d*.35,u/2,d*1.25,Math.PI,0,!0),x.lineTo(u/2,0);let y=new tn(x,{depth:u*.94,bevelEnabled:!1,curveSegments:16});y.translate(0,0,-u*.47),a.push(rs(y,f%2?"#cfd6d8":"#f2f5f5",ss(0,h,0,0,m*Math.PI/2)))}for(let m=0;m<4;m++)for(let x=0;x<5;x++){let y=(x-2)*.52;c.push(rs(new Ht(u*.052,u*.19,3).scale(1,1,.3),"#ffe2a6",new nt().makeRotationY(m*Math.PI/2).multiply(ss(Math.sin(y)*u*.36,h+d*.35+Math.cos(y)*d*.92,u*.475,0,0,-y))))}}a.push(rs(new Ue(.03,.32,4.2,8),"#f4f6f6",ss(0,r+6.6,0)));let l=new Ne(yt(a),o);return l.castShadow=!0,t.add(l,new Ne(yt(c),new ot({color:"#403420",emissive:"#ffd98a",emissiveIntensity:1.5}))),t.add(Bn(n,s),Bn(i,jo("#fff",{roughness:.7}))),{G:t,h:r+8.7}}function Cl(){let s=new at,t=2.9,n=26,i=[],r=[],o=[],a=(...x)=>{let y=Ko(...x[1]).sub(Ko(...x[0])).cross(Ko(...x[2]).sub(Ko(...x[0]))).normalize();y.dot(Ko(x[0][0]+x[1][0]+x[2][0],0,x[0][2]+x[1][2]+x[2][2]))<0&&(x.reverse(),y.negate()),x.forEach(g=>{i.push(...g),r.push(y.x,y.y,y.z)})},c=[[-t,0,-t],[t,0,-t],[t,0,t],[-t,0,t]],l=t*.72*1.414,f=[[0,n,-l],[l,n,0],[0,n,l],[-l,n,0]];for(let x=0;x<4;x++){let y=(x+1)%4;a(c[x],f[x],c[y]),a(c[y],f[x],f[y])}let u=new rt;u.setAttribute("position",new ke(i,3)),u.setAttribute("normal",new ke(r,3));let h=jo("#8fb2c2",{metalness:.9,roughness:.1,envMapIntensity:1.35,side:ut});h.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Ut).replace("#include <color_fragment>",`#include <color_fragment>
float fy=oP.y/.36,wy=fwidth(fy);diffuseColor.rgb*=mix(1.,.62,(1.-smoothstep(.1,.1+wy*1.5,min(fract(fy),1.-fract(fy))))*(1.-smoothstep(.3,.9,wy)));float hx=(abs(oP.x)+abs(oP.z)*1.37)/.3;vec2 pa=floor(vec2(hx,fy));diffuseColor.rgb*=.86+.26*h2(pa);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+(vec3(h2(pa),h2(pa+3.),h2(pa+7.))-.5)*.03);`)};let d=new Ne(u,h);d.castShadow=!0;let m=[{x:0,y:n,z:0,w:2.5,d:2.5,h:.5,c:"#dfe5e6",r:.785},{x:0,y:n+.5,z:0,w:.5,d:.5,h:1,c:"#c9d2d4"},{x:0,y:n+1.5,z:0,w:.16,d:.16,h:6,c:"#e8edee"},{x:0,y:0,z:0,w:6.2,d:6.2,h:1.6,c:"#aebfc6"}];return s.add(d,Bn(m,jo("#fff",{metalness:.3,roughness:.4}))),{G:s,h:n+7.5}}var Rl=()=>{let s=[rs(new Ue(.33,.35,.62,14),"#7f5c40",ss(0,.86,0)),rs(new Ht(.4,.3,14),"#5a4636",ss(0,1.32,0)),rs(new Ue(.36,.36,.04,12),"#4b4f50",ss(0,.54,0))];for(let t of[.68,.86,1.04])s.push(rs(new Ue(.352,.356,.022,14),"#3f3a36",ss(0,t,0)));for(let t=0;t<4;t++)s.push(rs(new we(.04,.56,.04),"#4b4f50",ss(Math.cos(t*1.571+.785)*.27,.27,Math.sin(t*1.571+.785)*.27)));return yt(s)};var{V:nn,mix:Qo,mat:Gn,mt:kt,pinta:Dt,sorte:dg}=Xt,gu=(s,t,n="",i="")=>(s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;float mo;`+Ut+n).replace("#include <color_fragment>",t).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+i)},s.customProgramCacheKey=()=>t+i,s),ea=(s,t,n,i,r,o=.02)=>{let a=new Ne(new Mt(s,t).rotateX(-Math.PI/2),r);return a.position.set(n,o,i),a.receiveShadow=!0,a};function xi(s,t,n=.034){let i=new wn(s.map(l=>nn(l[0],0,l[1])),!1,"catmullrom",.35),r=s.length*14,o=[],a=[];for(let l=0;l<=r;l++){let f=i.getPoint(l/r),u=i.getTangent(l/r);if(o.push(f.x-u.z*t,n,f.z+u.x*t,f.x+u.z*t,n,f.z-u.x*t),l<r){let h=l*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}}let c=new rt;return c.setAttribute("position",new ke(o,3)),c.setIndex(a),c}function Vd(s,t,n){let i=Xo(150,4.4,["22","04"]);i.position.set(0,.03,49),s.add(i);let r=gu(Gn("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.19,.19,.185)*(.8+.4*fbm(wq*1.1));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.35*(1.-smoothstep(0.,.012,abs(fbm(wq*.7+8.)-.5)))*(1.-smoothstep(.02,.08,f));mo=0.;float s=-26.-wq.y;if(s>0.&&abs(wq.x)<2.2){float k=abs(fract((s-abs(wq.x)*.9)/1.5)-.5)*1.5;c=mix(c,vec3(.70,.47,.05),(1.-smoothstep(.13-f*.5,.13+f*.5,k))*.85);}diffuseColor.rgb=c;}");s.add(ea(6,156.5,0,48.6,r,.021));let o=gu(Gn("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.150,.152,.155)*(.8+.4*fbm(wq*.9+4.));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.28*exp(-pow((abs(wq.x-7.4)-.2)/.12,2.))*n2(vec2(wq.x*20.,wq.y*.4));mo=0.;diffuseColor.rgb=c;}");s.add(ea(2.5,122,7.4,52,o,.022));for(let c of[10,40,72])s.add(ea(5.4,2.5,4.4,c,o,.0225));let a=gu(Gn("#fff"),"{float f=length(fwidth(wq));vec2 p=wq/1.15,g=fract(p),w=fwidth(p);float j=max(1.-smoothstep(.012,.012+w.x*1.2,min(g.x,1.-g.x)),1.-smoothstep(.012,.012+w.y*1.2,min(g.y,1.-g.y)))*(1.-smoothstep(.2,.7,max(w.x,w.y)));vec3 c=vec3(.40,.395,.375)*(.84+.18*h2(floor(p)))*(.80+.36*fbm(wq*1.4));c*=1.+.22*(n2(wq*55.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.5*j;float o=smoothstep(.60,.80,fbm(wq*1.9+11.));c*=1.-.45*o;mo=o;c*=1.-.25*smoothstep(.45,.75,n2(wq*vec2(1.1,8.)))*n2(wq*.6);diffuseColor.rgb=c;}","","roughnessFactor=mix(.88,.45,mo);");s.add(ea(6.6,50,11.7,37,a,.024));{let c=[],l=[],f=[];c.push(xi([[7.4,-8],[7.4,20],[7.4,60],[7.4,112]],.028),xi([[0,4],[1,7],[4,10],[6.4,11],[7.4,14]],.024),xi([[0,34],[1,37],[4,40],[6.4,41],[7.4,44]],.024),xi([[0,66],[1,69],[4,72],[6.4,73],[7.4,76]],.024));for(let h of[-1,1])c.push(xi([[7.4+h*1.12,-8],[7.4+h*1.12,50],[7.4+h*1.12,112]],.016));let u=[20,28,36,44,52];for(let h of u)c.push(xi([[7.4,h-3],[7.8,h-1],[9.4,h],[12.4,h]],.022));for(let h of[2.85,2.95,3.12,3.22])for(let d of[10,40,72])c.push(xi([[h,d-1.2],[h,d],[h,d+1.2]],.018));for(let h of[24,32,40,48])for(let d=0;d<9;d++)f.push(xi([[9.3+d*.5,h],[9.5+d*.5,h],[9.6+d*.5,h]],.014));l.push(xi([[13.55,13],[13.55,37],[13.55,61]],.014),xi([[13.95,13],[13.95,37],[13.95,61]],.014));for(let h=13;h<61;h+=.7)l.push(xi([[13.75,h],[13.75,h+.15],[13.75,h+.3]],.009));for(let[h,d]of[[c,"#d9a21b"],[l,"#e9e8e2"],[f,"#b8352a"]]){let m=yt(h);m.computeVertexNormals();let x=new Ne(m,Gn(d,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ut}));x.receiveShadow=!0,s.add(x)}}{let m=[],x=[],y=[],g=(L,X)=>{let U=(L-13.55)/4.6;return 1.34+.42*Math.sin(U*2.5+.25)+.17*Math.cos((X-13)/48*Math.PI*16)*(1-U*.55)};for(let L=0;L<=96;L++)for(let X=0;X<=14;X++){let U=Qo(12.4,61.6,L/96),q=Qo(13.45,18.2,X/14);m.push(q,g(q,U),U),x.push(L/96*24,X/14)}for(let L=0;L<96;L++)for(let X=0;X<14;X++){let U=L*15+X;y.push(U,U+14+1,U+1,U+1,U+14+1,U+14+2)}let p=new rt;p.setAttribute("position",new ke(m,3)),p.setAttribute("uv",new ke(x,2)),p.setIndex(y),p.computeVertexNormals();let M=vt(256,512,(L,X,U)=>{L.fillStyle="#eef0ee",L.fillRect(0,0,X,U),L.fillStyle="#d3d8d8";for(let q=0;q<8;q++)L.fillRect(q*32,0,2,U);L.fillStyle="#8fa9b3",L.fillRect(100,U*.1,56,U*.62),L.fillStyle="#e8ecec";for(let q=0;q<12;q++)L.fillRect(100,U*(.1+q*.055),56,3);L.fillStyle="#E2AE53",L.fillRect(0,0,X,12)});M.wrapS=gs;let v=new Ne(p,new ot({map:M,roughness:.38,metalness:.25,side:ut}));v.castShadow=v.receiveShadow=!0,s.add(v);let S=p.clone();S.translate(0,.055,0);let E=new Ne(S,v.material);E.castShadow=!0,s.add(E);let A=L=>vt(4096,256,(X,U,q)=>{let fe=dg(12);X.fillStyle=L?"#000":"#26343a",X.fillRect(0,0,U,q);let pe=X.createLinearGradient(0,0,0,q);L?(pe.addColorStop(0,"#5a3c1c"),pe.addColorStop(.4,"#8a5f30"),pe.addColorStop(1,"#4a3018")):(pe.addColorStop(0,"#4b555a"),pe.addColorStop(1,"#39424a")),X.fillStyle=pe,X.fillRect(0,0,U,q);for(let ce=0;ce<64;ce++){let Pe=ce*64;X.fillStyle=L?"#ffdca0":"#fff";for(let De=0;De<4;De++)X.fillRect(Pe+10+De*2,14+De*15,44-De*6,3);X.fillStyle=L?"#3a2814":"#c9c4b8",X.fillRect(Pe+28,60,7,q)}for(let ce=0;ce<26;ce++){let Pe=fe()*U,De=["#205B5B","#8c1d2c","#1f4f8f","#E2AE53"][ce%4];X.fillStyle=De,X.fillRect(Pe,96,90,20),X.fillStyle=L?"#ffe9c4":"#fff",X.fillRect(Pe+8,102,60,7),X.fillStyle=L?"#1a4a6a":"#0d2836",X.fillRect(Pe+110,92,44,28),X.fillStyle="#7fd0ff";for(let P=0;P<4;P++)X.fillRect(Pe+114,96+P*6,20+fe()*14,2)}for(let ce=0;ce<420;ce++){let Pe=fe()*U,De=30+fe()*9,P=q-14-fe()*26;X.fillStyle=L?"#120c06":["#2a2e35","#6b3c34","#3c506b","#9a8a6d","#51603e"][ce%5],X.beginPath(),X.roundRect(Pe,P-De,9,De,4),X.fill(),X.beginPath(),X.arc(Pe+4.5,P-De-4,4,0,7),X.fill()}X.fillStyle=L?"#2a1c0e":"#5b5f60",X.fillRect(0,q-13,U,13)}),D=new ot({map:A(0),emissiveMap:A(1),emissive:"#fff",emissiveIntensity:1.15,roughness:.1,metalness:.35,envMapIntensity:.9}),T=[],b=[],_=[];for(let L=0;L<=96;L++){let X=Qo(13,61,L/96),U=g(14.3,X);if(T.push(14.3,0,X,14.3+-.22,U,X),b.push(L/96,0,L/96,1),L<96){let q=L*2;_.push(q,q+2,q+1,q+1,q+2,q+3)}}let R=new rt;if(R.setAttribute("position",new ke(T,3)),R.setAttribute("uv",new ke(b,2)),R.setIndex(_),R.computeVertexNormals(),R.attributes.normal.getX(0)>0){for(let X=0;X<_.length;X+=3){let U=_[X];_[X]=_[X+1],_[X+1]=U}R.setIndex(_),R.computeVertexNormals()}let O=new Ne(R,D);O.receiveShadow=!0,s.add(O),n.push(L=>D.emissiveIntensity=.55+L*1.5);let H=[],k=(L,X,U,q,fe,pe,ce,Pe=0,De=0)=>H.push(Dt(new we(L,X,U),q,kt(fe,pe,ce,De,0,Pe)));for(let L=0;L<=96;L++){let X=Qo(13,61,L/96),U=g(14.3,X);k(.03,U,.018,"#e6eaea",14.3-.115,U/2,X,.11+.05)}for(let L of[.3,.62,.94])k(.02,.018,48,"#dfe4e4",14.3-L*.155,L,74/2);for(let L=0;L<=16;L++){let X=Qo(13.4,60.6,L/16),U=g(13.75,X);H.push(Dt(new Ue(.035,.045,.75,10),"#f2f3f1",kt(13.98,.375,X)));for(let q of[1,-1]){let fe=nn(13.98,.73,X),pe=nn(13.72,U,X+q*.75),ce=pe.clone().sub(fe);H.push(Dt(new Ue(.018,.03,ce.length(),8),"#f2f3f1",new nt().compose(fe.add(pe).multiplyScalar(.5),new Vt().setFromUnitVectors(nn(0,1,0),ce.normalize()),nn(1,1,1))))}}k(3.4,1,.06,"#dfe3e1",16,.5,13),k(3.4,1,.06,"#dfe3e1",16,.5,61),k(.05,1.2,48,"#cfd5d5",17.7,.6,74/2),k(.25,.34,48,"#8d9698",14.3-.03,.05,74/2);let ee=[["#1d3f73","#c9d6e6","AURORA"],["#205B5B","#E2AE53","SAES"],["#8c1d2c","#e8c07a","LUMEN"],["#c65d1e","#20323c","NORTE"],["#205B5B","#E2AE53","SAES"]];[20,28,36,44,52].forEach((L,X)=>{let q=(P,he,ae,Z,ne)=>{let ve=he.clone().sub(P),Me=new nt().makeRotationFromEuler(new _n(0,-Math.atan2(ve.z,ve.x),0)).setPosition(P.add(he).multiplyScalar(.5));H.push(Dt(new we(ve.length(),Z,ae),ne,Me))};H.push(Dt(new Ue(.24,.24,.32,18),"#d9dedd",kt(13.85,.34,L-1.6)),Dt(new Ue(.06,.06,.3,10),"#8b9395",kt(13.85,.12,L-1.6)),Dt(new Ue(.27,.27,.03,18),"#205B5B",kt(13.85,.34+.17,L-1.6))),k(.5,.2,.2,"#cfd5d4",14.05,.34,L-1.6);let fe=nn(13.85,.34,L-1.6),pe=nn(12.95,.34,L-.98),ce=nn(12.12,.34-.01,L-.4);q(fe.clone(),pe.clone(),.21,.2,"#e9ecea"),q(pe.clone().lerp(fe,.1),ce.clone(),.17,.165,"#cdd4d4"),q(fe.clone().add(nn(0,.03,0)),pe.clone().add(nn(0,.03,0)),.214,.055,"#2b3d45"),q(pe.clone().add(nn(0,.03,0)),ce.clone().add(nn(0,.03,0)),.174,.045,"#2b3d45"),q(pe.clone().add(nn(0,.103,0)),ce.clone().add(nn(0,.085,0)),.12,.012,"#205B5B");for(let P=0;P<4;P++)k(.05,.2,.2,P%2?"#3a4042":"#565d60",12.08,.34,L-.36+P*.045);k(.03,.32,.03,"#99a1a3",12.55,.17,L-.7),k(.03,.32,.03,"#99a1a3",12.45,.17,L-.62),k(.14,.03,.05,"#d79a16",12.5,.06,L-.66);for(let P of[-.06,.06])H.push(Dt(new Ue(.035,.035,.03,12).rotateX(Math.PI/2),"#15181a",kt(12.5+P,.036,L-.66)));let Pe=(P,he,ae=.022)=>{for(let Z of[1,-1])H.push(Dt(new Ue(ae,ae,.016,10).rotateX(Math.PI/2),"#121416",kt(P,ae,he+Z*.05)))};k(.2,.05,.12,"#e2a91c",12.72,.055,L),k(.07,.05,.1,"#22292c",12.74,.1,L),Pe(12.66,L),Pe(12.78,L),k(.24,.01,.01,"#c0392b",12.52,.06,L);for(let P=0;P<4;P++){let he=11.95-P*.19,ae=L+.62;k(.15,.012,.1,"#5d6467",he,.045,ae),Pe(he-.045,ae,.016),Pe(he+.045,ae,.016),k(.005,.1,.1,"#c9cfd0",he+.07,.1,ae);for(let Z=0;Z<4;Z++)k(.05,.032,.04,["#7a2f2a","#2a4a6e","#3a3a3a","#8a7a4a"][(Z+P)%4],he-.035+Z%2*.06,.068+(Z>1?.033:0),ae-.02+Z%2*.03)}if(k(.13,.05,.09,"#e8ecea",12.16,.055,L+.62),k(.05,.05,.085,"#205B5B",12.15,.095,L+.62),Pe(12.12,L+.62,.018),Pe(12.2,L+.62,.018),k(.34,.018,.07,"#3a4144",11.62,.13,L+.3,0,.35),k(.22,.04,.08,"#e2a91c",11.62,.045,L+.42),Pe(11.56,L+.42,.018),Pe(11.68,L+.42,.018),X%2){k(.16,.15,.36,"#f2f3f0",11.25,.27,L-.62),k(.163,.03,.37,"#205B5B",11.25,.25,L-.62),k(.15,.03,.4,"#4a5154",11.25,.06,L-.62),k(.13,.09,.09,"#e8ecea",11.25,.11,L-.86);for(let P of[1,-1])k(.012,.2,.012,"#7d8588",11.25+P*.05,.14,L-.6+P*.05,0,.6)}else H.push(Dt(new Ue(.065,.065,.46,16).rotateX(Math.PI/2),"#e9ecec",kt(10.75,.135,L+.95))),k(.12,.03,.62,"#c0392b",10.75,.055,L+.9),k(.12,.1,.11,"#c0392b",10.75,.1,L+.62);for(let P=0;P<6;P++)H.push(Dt(new Ht(.016,.045,8),"#ff6a1a",kt([10,10,10.9,10.9,12.55,12.9][P],.045,L+[1.12,-1.12,.42,-.42,.25,-.25][P])));for(let P=0;P<5;P++){let he=11.4+t()*1.3,ae=L+(t()-.5)*1.7;H.push(Dt(new Ue(.011,.013,.05,6),P%2?"#ff7a1a":"#d7e021",kt(he,.066,ae)),Dt(new Ue(.009,.009,.045,6),"#1f2a38",kt(he,.022,ae)),Dt(new et(.0095,7,6),"#e8e4da",kt(he,.102,ae)))}let De=Kn({ca:ee[X][0],cb:ee[X][1],nome:ee[X][2],q:.5});De.position.set(11.3,mi,L),De.rotation.y=Math.PI/2,De.userData.estado(.3+X*.17,{gear:1}),s.add(yl(De))});let oe=vt(2048,160,(L,X,U)=>{L.clearRect(0,0,X,U),L.fillStyle="#fff",L.font='700 128px "Exo 2",Arial,sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText("WELCOME TO NEW YORK",X/2,U/2)}),ye=new ot({map:oe,emissiveMap:oe,emissive:"#fff",emissiveIntensity:.35,transparent:!0,alphaTest:.3,color:"#fff",side:ut,roughness:.5}),ie=new Ne(new Mt(10.5,.82),ye);ie.position.set(13.75,2.24,33),ie.rotation.y=-Math.PI/2,s.add(ie),k(.03,.03,10.6,"#8b9395",13.79,1.84,33),k(.03,.03,10.6,"#8b9395",13.79,2.05,33);for(let L=0;L<15;L++)k(.02,.62,.02,"#8b9395",13.8,1.86,27.8+L*.745);n.push(L=>ye.emissiveIntensity=.25+L*1.1);for(let L=0;L<11;L++){let X=15+L*4.3;k(.5,.22,.8,"#b5bcbd",16.6,1.72,X),k(.3,.16,.4,"#8f989a",16.6,1.86,X+.1)}for(let L of[16,24,32,40,48,56]){H.push(Dt(new Ue(.022,.045,3,10),"#aab2b4",kt(13.2,1.5,L))),k(.06,.05,.55,"#7e878a",13.2,3,L);for(let U=0;U<5;U++)k(.05,.07,.075,"#fff3d2",13.15,2.98,L-.2+U*.1,.5);let X=Sn("#ffe8bd",.9);X.position.set(13.1,2.98,L),s.add(X),n.push(U=>X.material.opacity=.15+U*.8)}let Ae=(L,X,U={})=>{let q=new Ne(new cn(L.map(fe=>new be(...fe)),28),Gn(X,{roughness:.6,...U}));return q.position.set(16.2,0,66),q.castShadow=q.receiveShadow=!0,s.add(q),q};Ae([[0,0],[.95,0],[.95,.55],[.52,.6],[.4,1.6],[.36,4.6],[.52,5.3],[.86,5.75],[.92,5.8],[.92,5.95],[.8,5.96]],"#eceae3"),Ae([[.8,5.98],[1.04,6.62]],"#1d3a44",{roughness:.06,metalness:.75,side:ut,emissive:"#ffb860",emissiveIntensity:.1,envMapIntensity:1.5}),Ae([[1.1,6.62],[1.13,6.68],[1.08,6.8],[.5,6.92],[0,6.94]],"#f3f2ed"),Ae([[1.12,6.66],[1.145,6.7],[1.12,6.74]],"#E2AE53");for(let L=0;L<14;L++){let X=L*.4488,U=nn(16.2+Math.cos(X)*.81,5.98,66+Math.sin(X)*.81),q=nn(16.2+Math.cos(X)*1.05,6.62,66+Math.sin(X)*1.05),fe=q.clone().sub(U);H.push(Dt(new Ue(.012,.012,fe.length(),5),"#e8ebea",new nt().compose(U.clone().add(q).multiplyScalar(.5),new Vt().setFromUnitVectors(nn(0,1,0),fe.normalize()),nn(1,1,1))),Dt(new Ue(.006,.006,.12,5),"#c9cfd0",kt(16.2+Math.cos(X)*1,5.98,66+Math.sin(X)*1)))}H.push(Dt(new Zt(1,.007,6,40).rotateX(Math.PI/2),"#c9cfd0",kt(16.2,6.04,66)),Dt(new Ue(1,.86,.05,28),"#d9d8d1",kt(16.2,5.95,66)),Dt(new et(.24,18,14),"#f6f6f3",kt(16.5,7.12,65.8)),Dt(new Ue(.012,.02,1.5,6),"#d5dada",kt(15.9,7.6,66.2)),Dt(new Ue(.008,.012,1,6),"#c0392b",kt(16.1,7.4,66.5)));for(let L=0;L<9;L++)k(.02,.16,.1,"#22343c",15.83-0,1.4+L*.38,66);{let X=new zt;X.moveTo(-2.6,0),X.lineTo(-2.6,.9),X.quadraticCurveTo(0,2.5,2.6,.9),X.lineTo(2.6,0);let U=new $i;U.moveTo(-2.1,0),U.lineTo(-2.1,.85),U.quadraticCurveTo(0,1.75,2.1,.85),U.lineTo(2.1,0);let q=new Ne(new tn(X,{depth:3.2,bevelEnabled:!1,curveSegments:20}),Gn("#d8dedd",{roughness:.5,metalness:.3}));q.rotation.y=-Math.PI/2,q.position.set(17.2,.02,78),q.scale.z=1,q.castShadow=!0,s.add(q);let fe=new Ne(new Vs(new zt(U.getPoints(20))),Gn("#161c1f"));fe.rotation.y=-Math.PI/2,fe.position.set(13.985,.03,78),s.add(fe);let pe=new Ne(new Mt(4.6,.1),Gn("#205B5B"));pe.rotation.y=-Math.PI/2,pe.position.set(13.98,.98,78),s.add(pe);let ce=Kn({q:.5});ce.scale.setScalar(.9),ce.position.set(12.9,mi*.9,78+.1),ce.rotation.y=-Math.PI/2,ce.userData.estado(.7,{gear:1}),s.add(yl(ce)),s.add(ea(6,6.4,11.6,78,a,.0235))}let $=(L,X,U,q,fe,pe)=>{let ce=vt(256,96,(P,he,ae)=>{P.fillStyle=X,P.fillRect(0,0,he,ae),P.fillStyle=U,P.font="700 76px Arial",P.textAlign="center",P.textBaseline="middle",P.fillText(L,he/2,ae/2+5,he-20)}),Pe=new ot({map:ce,emissiveMap:ce,emissive:"#fff",emissiveIntensity:.45}),De=new Ne(new we(pe,.2,.04),[Gn("#222"),Gn("#222"),Gn("#222"),Gn("#222"),Pe,Pe]);De.position.set(q,.17,fe),De.rotation.y=-Math.PI/2-.35,De.castShadow=!0,s.add(De);for(let P of[1,-1])k(.02,.08,.02,"#777",q,.04,fe+P*pe*.3)};$("A","#15181a","#ffd23a",3.4,12,.26),$("22-04","#b3221c","#fff",3.4,8.1,.5),$("A 2","#15181a","#ffd23a",3.4,42.2,.4),$("22-04","#b3221c","#fff",3.4,37.9,.5),$("B \u2192","#ffd23a","#15181a",5.8,26,.4);for(let L=0;L<4;L++){k(.24,.13,.18,"#e07a1f",-3.5-L*.5,.12,-8),k(.02,.08,.02,"#777",-3.5-L*.5,.04,-8);let X=Sn(L<2?"#fff":"#ff4438",.55);X.position.set(-3.5-L*.5,.14,-8.12),s.add(X)}{H.push(Dt(new Ue(.015,.02,.95,8),"#d9dddd",kt(4.9,.475,21)));for(let L=0;L<5;L++)H.push(Dt(new Ue(.095-L*.013,.108-L*.013,.17,14,1,!0).rotateZ(Math.PI/2),L%2?"#f7f5ef":"#ff6a1a",kt(4.9-.12-L*.168,.93-L*.018,21,0,0,.1)))}for(let L=0;L<13;L++)k(.03,.26,.03,L%2?"#e9e6df":"#c0392b",(L-6)*.24,.13,126.5),k(.12,.02,.25,"#c0392b",(L-6)*.24,.26,126.5);H.push(Dt(new Ue(.03,.04,1.7,6),"#c0392b",kt(-4.4,.85,20)));for(let L=0;L<4;L++)k(.05,.1,.35,"#f3f1ea",-4.4,.7+L*.28,20);k(.4,.3,.5,"#c0392b",-4.9,.15,20.4);let J=Wt(H,{roughness:.55,metalness:.08});J.castShadow=J.receiveShadow=!0,s.add(J);let K=Qs(120,.16),ge=K.geometry.attributes;for(let L=0;L<120;L++){let X=L%2?1:-1;ge.position.setXYZ(L,7.4+X*1.3,.07,-7+(L>>1)*2),ge.color.setXYZ(L,.12,.3,1)}s.add(K)}}function Hd(s,t,n){let i=new Zi([...s,s[0]].map(l=>new be(...l))),r=620,o=new pn(new _s(.5,0),Gn("#fff",{roughness:1,flatShading:!0}),r),a=new At,c=new ze;for(let l=0;l<r;l++){let f=i.getPoint(l/r),u=.45+n()*.75;a.position.set(f.x+(n()-.5)*1.2,t+(n()-.5)*.3,f.y+(n()-.5)*1.2),a.rotation.set(n()*6,n()*6,n()*6),a.scale.set(u,u*.7,u*.9),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,c.set(["#8b8175","#6f675e","#a0968a","#5d5750"][l%4]))}return o.receiveShadow=!0,o.frustumCulled=!1,o}var{V:In,sm:kn,mix:ei,clamp:Rx,mat:Il,sorte:pg,mt:Cs,pinta:Ui}=Xt,ta=4.4;function mg(){let s=vt(1140,600,l=>{for(let f=0;f<13;f++)l.fillStyle=f%2?"#fff":"#B22234",l.fillRect(0,f*600/13,1140,47);l.fillStyle="#2f3266",l.fillRect(0,0,456,323),l.fillStyle="#fff";for(let f=0;f<9;f++)for(let u=0;u<(f%2?5:6);u++){let h=38+(f%2?38:0)+u*76,d=32.3+f*32.3;l.beginPath();for(let m=0;m<10;m++){let x=-1.5708+m*.6283,y=m%2?6.5:16;l.lineTo(h+Math.cos(x)*y,d+Math.sin(x)*y)}l.fill()}}),t=new Mt(5.4,2.84,36,10);t.translate(2.7,0,0);let n=new Ne(t,new ot({map:s,side:ut,roughness:.85}));n.castShadow=!0;let i=new at,r=new Ne(new Ue(.05,.08,10,10),Il("#e8ecec",{metalness:.5,roughness:.3})),o=new Ne(new et(.13,12,10),Il("#E2AE53",{metalness:.7,roughness:.25}));r.position.y=5,o.position.y=10.05,n.position.set(.06,8.4,0),i.add(r,o,n);let a=t.attributes.position,c=a.array.slice();return i.userData.vento=l=>{for(let f=0;f<a.count;f++){let u=c[f*3],h=u/5.4;a.setZ(f,Math.sin(u*1.9-l*5.2)*.34*h+Math.sin(u*3.7-l*7+c[f*3+1])*.09*h),a.setY(f,c[f*3+1]-h*h*.25+Math.sin(u*1.4-l*4)*.06*h)}a.needsUpdate=!0,t.computeVertexNormals()},i}function Wd(s){let t=new Qt,n=In(-.72,.3,-.42).normalize(),i="#edc7a8";t.fog=new qi(i,95,430);let r=["#2c62a8","#a8b6cc",i,n,"#ffcf8c"],o=Ii(...r);t.add(o);let a=js("#123f55","#a9b7c6",n,"#ffd9a0",i,300);a.position.y=-.9,t.add(a);{let $=new Qt;$.add(Ii("#2c62a8","#a8b6cc","#8a7466",n,"#ffd08a")),t.environment=new Ai(s).fromScene($,0,.1,2e3).texture,t.environmentIntensity=.75}t.add(new fi("#bcd3ee","#6b5a4a",.75));let c=qo(n,"#ffc98a",3.6,n);t.add(c,c.target);let l=pg(29);t.add(An([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],.8,"#74844a","#8d8371",0)),t.add(An([[56,-96],[66,-112],[92,-104],[118,-60],[126,30],[128,140],[112,190],[80,176],[64,110],[57,40],[52,-40]],1.3,"#6f7466","#8b8175",.3)),t.add(An([[25,-46],[33,-52],[42,-48],[45,-39],[38,-31],[28,-34]],.9,"#5f8147","#a39681",.05));let f=[];Vd(t,l,f),t.add(Hd([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],-.62,l));{let $=Qs(66,.5),J=$.geometry.attributes;for(let ge=0;ge<66;ge++){let L=ge/6|0,X=ge%6;J.position.setXYZ(ge,(X-2.5)*.55,.15,-28-L*3.4),J.color.setXYZ(ge,1,.95,.8)}t.add($);let K=[];for(let ge=0;ge<11;ge++)K.push({x:0,y:-.06,z:-28-ge*3.4,w:3.1,d:.22,h:.1,c:"#8b8f8c"},{x:-1.1,y:-1.2,z:-28-ge*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"},{x:1.1,y:-1.2,z:-28-ge*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"});t.add(Bn(K,Il("#fff")))}let u=Ml();u.position.set(35,.05,-41),u.rotation.y=-2.2,u.scale.setScalar(.95),t.add(u);let h=[],d=[],m=["#b9a48a","#cbb79a","#8f7563","#a4aaa9","#d8cdb8","#7f8f95","#a36f56","#94a7ae"],x=$=>Math.exp(-(($+42)**2)/900)*17+Math.exp(-(($-62)**2)/2300)*19,y=[[78,58],[74,26],[73,-44]],g=($,J)=>$>58+Math.max(0,(J-60)*.09)+Math.max(0,-(J+70)*.25)&&$<118&&J>-98&&J<172;for(let $=-98;$<172;$+=5.1)for(let J=58;J<118;J+=5.6){if(!g(J,$)||y.some(L=>Math.hypot(L[0]-J,L[1]-$)<5.2)||$>92&&$<128&&J>74&&J<90)continue;let K=(J-58)/60,ge=(2.6+l()*3+x($)*(.28+l()*.85))*(1-.35*K)*(J<63?.62:1);Ts(h,d,l,J+l()*.7,$+l()*.6,3.3+l()*1.1,3+l()*1.1,ge,m[l()*8|0])}let p={value:.2},M=gi(p,{sol:n,loja:0});{let $=(J,K,ge,L)=>{J.G.position.set(K,.3,ge),J.G.scale.setScalar(L),t.add(J.G)};$(El(M),78,58,1),$(Al(M),74,26,1),$(Cl(),73,-44,1)}for(let $ of[jn(h,M,30),jn(d,Il("#fff",{roughness:.8}),30,!1)])$.traverse(J=>J.castShadow=!1),t.add($);{let $=h.filter((ge,L)=>ge.h<7&&L%7===0).slice(0,46),J=new pn(Rl(),new ot({vertexColors:!0}),$.length),K=new nt;$.forEach((ge,L)=>J.setMatrixAt(L,K.makeTranslation(ge.x-.7,ge.y+ge.h,ge.z+.6))),J.frustumCulled=!1,t.add(J)}{let $="#a88e70",J=[],X=[44,20],U=new at,q=ce=>{for(let Pe of[-1.7,0,1.7])J.push(Ui(new we(1.5,11,.8),$,Cs(ce,4.6,Pe)));J.push(Ui(new we(1.7,1.4,4.6),$,Cs(ce,10.6,0)),Ui(new we(2,.4,5),"#c3ab8a",Cs(ce,11.4,0)),Ui(new we(1.7,.7,4.6),$,Cs(ce,3.6,0)))};q(-13),q(13),J.push(Ui(new we(72,.34,3.7),"#5c6063",Cs(0,3.4,0)));let fe=(ce,Pe,De,P,he,ae)=>{let Z=[];for(let ne=0;ne<=22;ne++){let ve=ne/22;Z.push(In(ei(ce,De,ve),ei(Pe,P,ve)-he*4*ve*(1-ve),ae))}J.push(Ui(new Tn(new wn(Z),22,.075,5),"#3d4446"));for(let ne=1;ne<22;ne++){let ve=Z[ne];ve.y>3.7&&J.push(Ui(new we(.035,ve.y-3.5,.035),"#4c5356",Cs(ve.x,(ve.y+3.5)/2,ae)))}};for(let ce of[-1.7,1.7])fe(-13,11.4,13,11.4,7,ce),fe(-36,3.6,-13,11.4,1.6,ce),fe(13,11.4,36,3.6,1.6,ce);let pe=Wt(J);pe.castShadow=!0,U.add(pe),U.position.set(30,-.2,138),U.rotation.y=.12,t.add(U),t.userData.ponte=U}{let $=[];for(let J=0;J<120;J++)$.push([ei(75,89,l()),.3,ei(93,127,l()),1.1+l()*.9]);for(let J=0;J<60;J++)$.push([ei(28,41,l()),.05,ei(-47,-36,l()),.8+l()*.5]);for(let J=0;J<150;J++)$.push([56.6+l()*1.6+Math.max(0,(J/150*230-90-60)*.09),.3,-60+J/150*210,.8+l()*.5]);for(let J=0;J<50;J++)$.push([-10-l()*4,0,-10+J*2.4,.7+l()*.5]);t.add(er({cores:["#5e7f33","#c9a227","#4c7030","#b5541c","#6f8a3a","#d08a1f","#557a34"],longeZ:-999,fatia:26})($.filter(J=>!(J[1]===.05&&Math.hypot(J[0]-35,J[2]+41)<6.6))))}let v=mg();v.position.set(9.4,0,17),v.scale.setScalar(.82),v.rotation.y=2.75,t.add(v);let S=150,E=Qs(S,.62),A=Qs(26,1.5),D=h.filter($=>$.y+$.h>19).slice(0,26),T=[];for(let $=0;$<7;$++){let J=[Ui(new we(1.2,.5,3.4),$%2?"#d9772f":"#e9ecea"),Ui(new we(.95,.5,2.3),"#f7f5ee",Cs(0,.5,-.1)),Ui(new we(.7,.3,1),"#205B5B",Cs(0,.9,.4))],K=Wt(J);K.position.set(25+l()*24,-.6,-50+$*26),t.add(K),T.push(K)}t.add(E,A);let b=[[is("#f6f7f5","#205B5B",1.25),23.5,-74,13,0],[is("#16323c","#E2AE53",1.1),30,40,-9,Math.PI]];for(let[$]of b)$.traverse(J=>J.castShadow=!1),t.add($);let _=Kn();t.add(_);let R=[],O=In(-.02,.5,-.8).normalize(),H=new ze("#ffd7a2"),k=new ze("#ffc98a"),ee=new ze("#dccdbd"),oe=new ze(i),ye=vt(128,128,$=>{let J=$.createRadialGradient(64,64,4,64,64,64);J.addColorStop(0,"#fffc"),J.addColorStop(.5,"#fff5"),J.addColorStop(1,"#fff0"),$.fillStyle=J,$.fillRect(0,0,128,128)});for(let $=0;$<26;$++){let J=new en(new an({map:ye,color:"#e9e2d8",transparent:!0,depthWrite:!1}));J.visible=!1,t.add(J),R.push({s:J,l:$%2?1:-1,a:l(),b:l(),d:$/26*.42})}let ie=34,Ae=$=>{let J=ta-$;if(J>0)return[In(Math.sin(J*.9)*J*J*.16,mi+.03+3.1*(Math.sqrt(J*J+.5)-.7071),-ie*J),J];let K=-J;return[In(0,mi+.03,K<2.6?ie*K-5*K*K:ie*2.6-33.8+8*(K-2.6)),J]};return{S:t,aviao:_,quadro($,J,K,ge){{let Z=kn(.2,2.6,$);c.userData.dir.copy(O).lerp(n,Z).normalize(),c.color.copy(H).lerp(k,Z),c.intensity=ei(4,3.6,Z)}b.forEach(([Z,ne,ve,Me,Te])=>{Z.position.set(ne+Math.sin($*.7+ve)*1.1,-.82,ve+Me*$),Z.rotation.y=Te+Math.cos($*.7+ve)*.06,Z.userData.passo(K)});let[L,X]=Ae($);_.position.copy(L);let U=X>0?ei(.05,.115,kn(1.1,.12,X)):.115*(1-kn(.28,1.15,-X)),q=.115*kn(0,.25,-X)*0;_.rotation.set(-U,X>0?-Math.cos(X*.9)*X*.012:0,X>0?Math.sin(X*1.7)*.05*kn(.2,1.2,X):0),X<=0&&(_.position.y+=.1*Math.sin(U)-mi*(1-Math.cos(U))-.1*Math.sin(U)*0,_.position.y=mi*Math.cos(U)+.03-.1*Math.sin(U)),_.userData.estado(K,{gear:1,flap:1,spoil:kn(.05,.3,-X),farol:1}),R.forEach(Z=>{let ne=(-X-Z.d)/1.15;if(Z.s.visible=ne>0&&ne<1,Z.s.visible){let ve=ie*Z.d-5*Z.d*Z.d;Z.s.position.set(.17*Z.l+(Z.a-.5)*.5*ne,.09+ne*.55*Z.b,ve-.1+ne*(1.4+Z.a*2)),Z.s.scale.setScalar(.22+ne*1.25),Z.s.material.opacity=.62*(1-ne)*(1-Z.d*1.2)}});let fe=L.clone().add(In(-4.4,2.5,-9.6)),pe=In(-5.9,1.05,L.z+3.1),ce=kn(ta-1.55,ta-.25,$),Pe=kn(ta+1.25,ta+2.5,$);J.position.copy(fe).lerp(pe,ce);let De=L.clone().add(In(9,1.4,15)).lerp(In(L.x+2.2,ge?2.45:1.5,L.z-.4),ce);J.position.lerp(In(-7.5,3.2,L.z-5),Pe),De.lerp(ge?In(L.x+3.2,2.9,L.z+2.4):In(13,6.4,L.z+9),Pe),ge&&ce>0&&(J.position.x+=.7*ce);{let Z=kn(5.7,7.7,$),ne=74*Z*Z;J.position.y+=ne,J.position.z-=10*Z,De.lerp(In(L.x+10*Z,Math.max(.5,De.y*(1-Z)),L.z+4+22*Z),kn(0,.5,Z))}J.up.set(0,1,0),J.lookAt(De),X<0&&X>-.4&&(J.position.y+=Math.sin(X*70)*.018*(1+X/.4));{let Z=kn(.2,4.8,$);p.value=ei(.06,.24,Z),f.forEach(ne=>ne(Z))}{let Z=kn(-.7,2.7,$)*(1-kn(6.1,7.4,$));t.fog.near=ei(10,95,Z),t.fog.far=ei(74,430,Z),a.material.uniforms.l.value=ei(62,300,Z),t.fog.color.copy(ee).lerp(oe,Z),o.material.uniforms.c.value.copy(t.fog.color),a.material.uniforms.n.value.copy(t.fog.color)}v.userData.vento(K),a.material.uniforms.t.value=K,o.position.copy(J.position),c.userData.segue(L),T.forEach((Z,ne)=>{Z.position.z+=ne%2?.012:-.01});let P=E.geometry.attributes,he=t.userData.ponte;for(let Z=0;Z<S;Z++){let ne=Z%2?1:-1,ve=((Z*.0731+K*.028*ne)%1+1)%1;if(Z<100){let Me=-70+ve*230;P.position.setXYZ(Z,55.6+(ne>0?.5:0)+Math.max(0,(Me-60)*.09),.75,Me)}else{let Me=In(-36+ve*72,3.85,ne*.8).applyMatrix4(he.matrixWorld);P.position.setXYZ(Z,Me.x,Me.y,Me.z)}ne>0?P.color.setXYZ(Z,1,.24,.14):P.color.setXYZ(Z,1,.9,.66)}P.position.needsUpdate=P.color.needsUpdate=!0;let ae=A.geometry.attributes;D.forEach((Z,ne)=>{let ve=(K*.7+ne*.37)%1<.45?1:.05;ae.position.setXYZ(ne,Z.x,Z.y+Z.h+.5,Z.z),ae.color.setXYZ(ne,ve,ve*.16,ve*.1)}),ae.position.needsUpdate=ae.color.needsUpdate=!0}}}var{V:Ge,sm:na,mix:ir,clamp:Xd,mat:Yr,sorte:gg,mt:Ke,pinta:$e}=Xt,Yd=20.6,ti=.55,nr=153.1,sn=68,Lt=141,ni=212,as=9,ii=5.2,xg=s=>sn+Math.round((s-sn)/ii)*ii;var Zd=1.5,os=s=>Zd*(1-na(54,67,s)),Lx=`float deck(float z){return ${Zd.toFixed(2)}*(1.-smoothstep(54.,67.,z));}`,yg="float cam1(float z){return -6.+2.6*sin(z*.16);}float cam2(float z){return 8.6+2.2*sin(z*.13+1.);}",yu=s=>-6+2.6*Math.sin(s*.16),vu=s=>8.6+2.2*Math.sin(s*.13+1),qd=(s,t)=>{let n=(s-1.6)/5.4,i=(t-172)/12;return Math.hypot(n,i)-1-.18*Math.sin(Math.atan2(i,n)*3+1)-.08*Math.sin(Math.atan2(i,n)*7)},Rs={p:{value:new Et(0,99,-99,0)},r:{value:new Et(0,99,-99,0)},s:{value:null},l:{value:Ge(0,1,0)}},vg=()=>vt(256,256,(s,t)=>{s.fillStyle="#000",s.fillRect(0,0,t,t),s.filter="blur(1.6px)",s.fillStyle="#fff",s.translate(128,128),s.beginPath(),s.ellipse(0,0,8.5,98,0,0,7),s.fill();for(let n of[1,-1])s.beginPath(),s.moveTo(0,-26),s.lineTo(n*100,22),s.lineTo(n*102,34),s.lineTo(n*26,24),s.lineTo(0,30),s.fill(),s.beginPath(),s.moveTo(0,76),s.lineTo(n*37,92),s.lineTo(n*37,99),s.lineTo(0,96),s.fill(),s.beginPath(),s.ellipse(n*34,-12,6.5,14,0,0,7),s.fill()}),$d=`uniform vec4 avP,avR;uniform sampler2D avS;uniform vec3 avL;float silh(vec2 d,float a,float e){float c=cos(a),s=sin(a);vec2 q=vec2(d.x*c-d.y*s,-(d.x*s+d.y*c))/e+.5;return any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))?0.:texture2D(avS,vec2(q.x,1.-q.y)).r;}
float sombraAv(vec3 w){return silh(w.xz+avL.xz*((avP.y-w.y)/avL.y)-avP.xz,avP.w,3.3);}float reflAv(vec3 w,vec3 R){return R.y<.02?0.:silh(w.xz+R.xz*((avR.y-w.y)/R.y)-avR.xz,avR.w,3.1);}`,Jd=s=>{s.uniforms.avP=Rs.p,s.uniforms.avR=Rs.r,s.uniforms.avS=Rs.s,s.uniforms.avL=Rs.l};function xu(s,t,{tipo:n=0,mata:i={},perto:r=6,meio:o=17,longe:a=70,raio:c=.2}={}){let l={value:0},f=new ot({vertexColors:!0,roughness:.6,...i}),u=t.length,h=new ze,d=new at;t.forEach(x=>{h.set(x.c),x.cr=[h.r,h.g,h.b],x.sa=Math.sin(x.a||0),x.ca=Math.cos(x.a||0),x.l??=1,x.f??=0,x.v??=0,x.s??=1,x.k??=0}),f.onBeforeCompile=x=>{Jd(x),x.uniforms.uT=l,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA,iB,iK;attribute vec2 pt;uniform float uT;varying float vLuz,vFo;varying vec3 vW;`).replace("#include <beginnormal_vertex>","float gc=cos(iA.w),gs=sin(iA.w);mat2 gir=mat2(gc,-gs,gs,gc);vec3 objectNormal=normal;objectNormal.xz=gir*objectNormal.xz;").replace("#include <begin_vertex>",`vec3 transformed=position;vLuz=pt.y;vFo=${n?"1.":"pt.x"};
 ${n===1?"{float fa=uT*9.*iB.y+iB.x*40.,ab=abs(pt.x),pv=ab>1.5?.082:.052,sg=pt.x>0.?1.:-1.;if(ab>.5){float am=ab>1.5?-.55:.62,an=sin(fa)*sg*am*(iB.y>.5?1.:.05),dy=transformed.y-pv;float dob=ab<1.5&&transformed.y<.027?max(0.,sin(fa+1.2*sg))*.5*iB.y:0.;transformed.z+=-dy*sin(an)-dob*(.027-transformed.y);transformed.y=pv+dy*cos(an);}transformed.y+=abs(cos(fa))*.0022*iB.y;}":n===2?"if(abs(pt.x)>.5){float fa=uT*8.+iB.x*40.+(pt.x>0.?0.:3.1416),w=clamp((.056-transformed.y)/.037,0.,1.);transformed.z+=sin(fa)*.0085*w;transformed.y+=cos(fa)*.0085*w;}":""}
 transformed*=iB.z;transformed.xz=gir*transformed.xz;transformed+=iA.xyz;vW=transformed;`).replace("#include <color_vertex>",`vColor=color.rgb;if(color.r>.98&&color.b>.98)vColor.rgb=iK.rgb;${n?"else if(color.r>.98&&color.g>.98)vColor.rgb=fract(iK.rgb*3.7+iK.w)*vec3(.30,.30,.36)+.02;":""}`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vLuz,vFo;varying vec3 vW;`+$d).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.88,vFo);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-vFo;`).replace("#include <aomap_fragment>",`{float sb=1.-.92*sombraAv(vW);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;${n?"":"vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float rf=reflAv(vW,rw)*(1.-vFo);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.80,.84,.85),rf*.62);"}}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor*vLuz;`)},f.customProgramCacheKey=()=>"traf"+n;let m=s.map(x=>{let y=new Fo;for(let E in x.attributes)y.setAttribute(E,x.attributes[E]);x.index&&y.setIndex(x.index);let g=E=>{let A=new xs(new Float32Array(u*4),4);return A.setUsage(Fh),y.setAttribute(E,A),A},p=g("iA"),M=g("iB"),v=g("iK"),S=new Ne(y,f);return S.frustumCulled=!1,S.receiveShadow=!0,d.add(S),{g:y,A:p,B:M,Q:v,o:S,n:0}});return d.userData.passo=(x,y,g,p)=>{l.value=x;for(let T of m)T.n=0;let M=y.position.x,v=y.position.y,S=y.position.z,E=a*a,A=r*r,D=o*o;for(let T=0;T<u;T++){let b=t[T];if(p<1&&T*.618034%1>p)continue;let _=(b.f+b.v*x)%b.l,R=b.x+b.sa*_,O=b.z+b.ca*_,H=b.y||0,k=b.a||0;if(b.tp===1)H=os(O);else if(b.tp>1){let X=b.tp===2?yu:vu,U=X(O+.1)-X(O);R+=X(O),k=Math.atan2(U*b.ca,.1*b.ca)}let ee=R-M,oe=H-v,ye=O-S,ie=ee*ee+oe*oe+ye*ye;if(ie>E)continue;let Ae=!0;for(let X=0;X<5;X++){let U=g[X];if(U.normal.x*R+U.normal.y*(H+.05)+U.normal.z*O+U.constant<-c){Ae=!1;break}}if(!Ae)continue;let $=m[ie>D?m.length-1:ie>A?1:0],J=$.n++*4,K=$.A.array,ge=$.B.array,L=$.Q.array;K[J]=R,K[J+1]=H,K[J+2]=O,K[J+3]=k,ge[J]=b.f,ge[J+1]=b.v>.001?1:0,ge[J+2]=b.s,ge[J+3]=0,L[J]=b.cr[0],L[J+1]=b.cr[1],L[J+2]=b.cr[2],L[J+3]=b.k}for(let T of m)if(T.g.instanceCount=T.n,T.o.visible=T.n>0,T.n)for(let b of[T.A,T.B,T.Q])b.clearUpdateRanges(),b.addUpdateRange(0,T.n*4),b.needsUpdate=!0},d}function _g(){let s=Yr("#fff",{roughness:.9});s.onBeforeCompile=n=>{Jd(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float molh;${$d}${Ut}float fx(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 fw=fwidth(wq)+1e-5;float u=mod(wq.x+${as/2},${as}.)-${as/2},v=mod(wq.y-${sn}.+${ii/2},${ii})-${ii/2},f=max(fw.x,fw.y);bool cp=wq.y>${Lt}.&&wq.y<${ni}.&&abs(wq.x)<17.;if(cp)v=9.;
 float av=1.-smoothstep(.95-f,.95+f,abs(u)),ru=1.-smoothstep(.30-f,.30+f,abs(v)),as=max(av,ru);float det=1.-smoothstep(.004,.03,f);
 vec3 a=vec3(.150,.150,.150)*(.80+.45*fbm(wq*1.7))*(1.+.35*(n2(wq*95.)-.5)*det);float rem=step(.80,n2(floor(wq*vec2(1.1,.45))+7.));a*=1.-.22*rem*step(.2,n2(wq*.7));a*=1.-.18*smoothstep(.42,.58,n2(wq*vec2(9.,.35)));
 molh=as*smoothstep(.52,.74,fbm(wq*.9+4.));
 float cz=av*ru,fa=0.;float gst=smoothstep(.25,.7,n2(wq*13.))*.5+.5;fa=max(fa,fx(abs(u)-.47,.011,fw.x)*step(.5,fract(wq.y*2.4))*step(.62,abs(v)));fa=max(fa,fx(abs(v)-.45,.085,fw.y)*step(.5,fract(wq.x*7.2))*av);fa=max(fa,fx(abs(u)-1.13,.10,fw.x)*step(.5,fract(wq.y*7.2))*ru);fa=max(fa,fx(abs(v)-.60,.016,fw.y)*av);
 vec3 c=mix(a,vec3(.70,.70,.67),fa*gst*as);float am=max(fx(abs(u)-.016,.006,fw.x),0.)*step(.62,abs(v))*av;c=mix(c,vec3(.72,.50,.06),am*gst);
 float bu=length(vec2(u-.29,mod(wq.y+1.1,2.6)-1.3));c=mix(c,vec3(.05)*(1.+step(.5,fract(bu*90.))),(1.-smoothstep(.028,.030+f,bu))*av);
 vec2 l=wq/.088,lw=fwidth(l),lg=fract(l);float ju=max(1.-smoothstep(.02,.03+lw.x,min(lg.x,1.-lg.x)),1.-smoothstep(.02,.03+lw.y,min(lg.y,1.-lg.y)))*(1.-smoothstep(.3,.8,max(lw.x,lw.y)));vec3 cal=vec3(.40,.385,.36)*(.80+.28*h2(floor(l*.5))*det+.24*fbm(wq*2.))*(1.-.35*ju);cal*=1.-.35*smoothstep(.72,.8,n2(wq*31.))*det;
 float mf=max(fx(abs(u)-.965,.016,fw.x)*step(.30,abs(v)),fx(abs(v)-.312,.014,fw.y)*step(.95,abs(u)));cal=mix(cal,vec3(.56,.55,.52),mf);c=mix(cal,c,as);c*=1.-.45*fx(abs(u)-.94,.02,fw.x)*step(.3,abs(v));diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.92,.16,molh);`).replace("#include <aomap_fragment>","{vec3 w3=vec3(wq.x,0.,wq.y);float sb=1.-.94*sombraAv(w3);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;reflectedLight.indirectDiffuse*=mix(.72,1.,sb);}")};let t=new Ne(new Mt(96,176).rotateX(-Math.PI/2),s);return t.position.set(0,0,sn-1.4+88),t.receiveShadow=!0,t}function Mg(){let s=Yr("#fff",{roughness:1});s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float ag;${Ut}${yg}float lago(vec2 p){vec2 q=(p-vec2(1.6,172.))/vec2(5.4,12.);float a=atan(q.y,q.x);return length(q)-1.-.18*sin(a*3.+1.)-.08*sin(a*7.);}`).replace("#include <color_fragment>",`{float f=length(fwidth(wq));float g=fbm(wq*.55),h=n2(wq*26.);vec3 c=mix(vec3(.105,.170,.040),vec3(.235,.285,.075),g);c=mix(c,vec3(.36,.27,.09),smoothstep(.50,.78,fbm(wq*.8+9.))*.55);c*=.78+.44*h;c*=.94+.1*step(.5,fract((wq.x+wq.y*.6)*.55));float fo=step(.93,h2(floor(wq*22.)))*(1.-smoothstep(.01,.05,f));c=mix(c,vec3(.62,.30,.07),fo*.8);
 float d=min(abs(wq.x-cam1(wq.y))-.20,abs(wq.x-cam2(wq.y))-.20);d=min(d,abs(wq.y-155.-1.2*sin(wq.x*.35))-.16);d=min(d,abs(wq.y-191.-1.4*sin(wq.x*.3+2.))-.17);d=min(d,abs(length((wq-vec2(1.2,154.5))/vec2(1.,.8))-1.4)-.22);d=min(d,length(wq-vec2(1.2,154.5))-.62);d=min(d,max(abs(wq.x-.55)-.27,max(142.4-wq.y,wq.y-154.)));d=min(d,length(wq-vec2(1.57,149.))-.60);d=min(d,min(abs(abs(wq.x)-16.3)-.16,abs(wq.y-142.4)-.2));
 vec3 ca=vec3(.47,.43,.36)*(.85+.25*n2(wq*9.))*(1.-.12*step(.94,fract(wq.y*7.)));float cm=1.-smoothstep(-f,f+.01,d);c=mix(c,mix(vec3(.17,.12,.06),ca,cm),max(cm,1.-smoothstep(.02,.10,d)));
 float L=lago(wq);c=mix(c,vec3(.30,.25,.17)*(.7+.6*h),1.-smoothstep(.0,.035,L));ag=1.-smoothstep(-.004-f*.05,.004,L);c=mix(c,vec3(.022,.050,.046)+vec3(.03,.035,.02)*smoothstep(-.18,0.,L),ag);diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,.07,ag);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(ag>.0){vec2 e=vec2(n2(wq*7.)-.5,n2(wq*7.+9.)-.5)*.035;normal=normalize(mix(normal,normalize(normal+(viewMatrix*vec4(e.x,0.,e.y,0.)).xyz),ag));}`)};let t=new Ne(new Mt(34,ni-Lt).rotateX(-Math.PI/2),s);return t.position.set(0,.012,(Lt+ni)/2),t.receiveShadow=!0,t}function Sg(){let s=new at,t=Hr("#b59b7c",[.34,.17]),n=[],i=[],r=22,o=46,a=1.3,c=new zt([[-1.75,-1.6],[1.75,-1.6],[1.62,6.6],[-1.62,6.6]].map(g=>new be(...g)));for(let g of[-.66,.66]){let p=new $i,M=.5;p.moveTo(g-M,.95),p.lineTo(g+M,.95),p.lineTo(g+M,4.05),p.quadraticCurveTo(g+M*.95,4.75,g,5.25),p.quadraticCurveTo(g-M*.95,4.75,g-M,4.05),p.lineTo(g-M,.95),c.holes.push(p)}for(let g of[r,o]){let p=new tn(c,{depth:.95,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:10}),M=new Ne(p,t);M.position.set(0,0,g-.475),M.castShadow=M.receiveShadow=!0,s.add(M);for(let[v,S,E,A]of[[3.7,.16,1.35,6.6],[3.95,.14,1.55,6.76],[3.5,.3,1.2,6.9],[4,.5,1.5,.45],[4.5,1.1,2,-1.2]]){let D=new Ne(new we(v,S,E),t);D.position.set(0,A+S/2,g),D.castShadow=D.receiveShadow=!0,s.add(D)}for(let v of[-1.55,0,1.55])for(let S of[1,-1]){let E=new Ne(new we(.24,5.9,.18),t);E.position.set(v*.98,3.55,g+S*.53),E.castShadow=!0,s.add(E)}}let l=(g,p,M,v,S)=>{for(let E of[-a,a]){let A=[];for(let D=0;D<=30;D++){let T=D/30;A.push(Ge(E,ir(p,v,T)-S*4*T*(1-T),ir(g,M,T)))}i.push($e(new Tn(new wn(A),40,.038,7),"#5d544c"));for(let D=1;D<60;D++){let T=ir(g,M,D/60),b=D/60,_=ir(p,v,b)-S*4*b*(1-b),R=os(T)+.05;_>R+.06&&i.push($e(new we(.009,_-R,.009),"#6a625a",Ke(E,(_+R)/2,T)))}}};l(r,6.7,o,6.7,4.75),l(7,1.55,r,6.7,.5),l(o,6.7,61,.9,.5);for(let g of[r,o])for(let p of[1,-1])for(let M of[-a,a])for(let v=1;v<10;v++){let S=Ge(M,6.6,g),E=Ge(M,os(g+p*v*.95)+.08,g+p*v*.95),A=E.clone().sub(S);i.push($e(new Ue(.006,.006,A.length(),4),"#6f675f",new nt().compose(S.add(E).multiplyScalar(.5),new Vt().setFromUnitVectors(Ge(0,1,0),A.normalize()),Ge(1,1,1))))}let f="#7d6a55";for(let g=6;g<67;g+=.62){let p=os(g),M=os(g+.62),v=Math.atan2(M-p,.62);for(let S of[-a,a,-.05,.05]){let E=Math.abs(S)>1;n.push($e(new we(E?.03:.018,.02,.63),f,Ke(S,(p+M)/2+(E?.17:.07),g+.31,-v))),E&&n.push($e(new we(.03,.03,.63),f,Ke(S,(p+M)/2+.02,g+.31,-v)),$e(new we(.014,.18,.018),f,Ke(S,p+.09,g)),$e(new we(.01,.012,.64),f,Ke(S,(p+M)/2+.09,g+.31,-v+.25)))}n.push($e(new we(2.7,.07,.06),"#5c5046",Ke(0,p-.08,g)))}for(let g=9;g<62;g+=3.1)for(let p of[-1.24,1.24]){let M=os(g);n.push($e(new Ue(.007,.01,.5,6),"#2f3a3a",Ke(p,M+.25,g)),$e(new et(.024,8,6),"#fff0c8",Ke(p,M+.52,g)))}for(let g=58;g<66;g+=2.4)n.push($e(new we(2.3,os(g),.3),"#9b8468",Ke(0,os(g)/2-.08,g)));let u=Wt(n,{roughness:.7}),h=Wt(i,{roughness:.5,metalness:.3});u.castShadow=h.castShadow=u.receiveShadow=!0,s.add(u,h);let d=new Mt(2.62,62,1,124).rotateX(-Math.PI/2);d.translate(0,0,37);let m=d.attributes.position;for(let g=0;g<m.count;g++)m.setY(g,os(m.getZ(g))+0);d.computeVertexNormals();let x=Yr("#fff",{roughness:.85,side:ut});x.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+Ut).replace("#include <color_fragment>","{vec2 f=fwidth(wq)+1e-5;float x=abs(wq.x);vec3 a=vec3(.12,.122,.126)*(.8+.4*fbm(wq*2.2))*(1.-.2*n2(wq*vec2(11.,.4)));float fa=(1.-smoothstep(.010,.010+f.x,abs(x-.47)))*step(.5,fract(wq.y*2.4))+(1.-smoothstep(.008,.008+f.x,abs(x-.93)))+(1.-smoothstep(.007,.007+f.x,abs(x-.10)));a=mix(a,vec3(.72,.71,.66),min(fa,1.)*.85);float jt=1.-smoothstep(.01,.01+f.y,abs(fract(wq.y/3.1)-.5)*3.1);a*=1.-.5*jt;vec3 md=vec3(.36,.27,.18)*(.75+.4*h2(vec2(floor(wq.y*14.),1.)))*(1.-.5*step(.92,fract(wq.y*14.)));diffuseColor.rgb=mix(a,md,smoothstep(.97,.975,x));}")};let y=new Ne(d,x);return y.receiveShadow=!0,s.add(y),s}function Kd(s,t,n){let i=t||n,r=new Qt,o=Ge(-.02,.5,-.8).normalize(),a="#dfcdb8";r.fog=new qi(a,60,300);let c=Ii("#2e6db3","#9dbbd8",a,o,"#ffdca6");r.add(c);let l=js("#15465a","#a3bccd",o,"#ffe2b0",a,230);l.position.set(0,-.9,60),r.add(l);{let C=new Qt;C.add(Ii("#2e6db3","#a9c2da","#75695c",o,"#ffdca6")),r.environment=new Ai(s).fromScene(C,0,.1,2e3).texture,r.environmentIntensity=.62}r.add(new fi("#d8e0ec","#7d6a55",.95));let f=new wi("#ffd7a2",4),u=t?2048:4096;f.castShadow=!0,f.shadow.mapSize.set(u,u),f.shadow.autoUpdate=!1,f.shadow.needsUpdate=!0,f.shadow.bias=-4e-4,f.shadow.normalBias=.035,f.target.position.set(0,0,95),f.position.copy(f.target.position).addScaledVector(o,160),r.add(f,f.target);{let C=f.shadow.camera,G=new nt().lookAt(f.position,f.target.position,Ge(0,1,0)).setPosition(f.position).invert(),F=new Yn;for(let re of[-20,22])for(let le of[0,15])for(let Re of[0,196])F.expandByPoint(Ge(re,le,Re).applyMatrix4(G));C.left=F.min.x,C.right=F.max.x,C.bottom=F.min.y,C.top=F.max.y,C.near=1,C.far=340}let h=gg(41),d=Yr("#fff",{roughness:.8});r.add(An([[-20,-6],[-13,-9],[-6,-5],[-4.5,3],[-7,9],[-14,11],[-20,6]],.7,"#66874a","#a39681",.02));let m=Ml();m.position.set(-13,0,2),m.scale.setScalar(.6),m.rotation.y=Math.PI+.36,r.add(m),r.add(An([[-3,2],[3,-16],[40,-26],[70,-10],[74,20],[40,14],[14,10],[4,10],[-3,9]],.9,"#777566","#8b8175",0));let x=[],y=[],g=[],p=[],M=["#b9a48a","#cbb79a","#8f6250","#c2bcae","#d8cdb8","#7f94a0","#9c6650","#8aa3b2","#a98f72","#ded5c4"],v=.45,S=()=>M[h()*10|0];for(let C=0;C<70;C++){let G=6+h()*50,F=-12+h()*17;G<9&&F>-2||Ts(x,y,h,G,F,1.2+h(),1.2+h(),.8+h()*2.6,S(),0,v)}for(let C=0;C<(i?150:260);C++){let G=C%2?1:-1,F=G*(74+h()*50),re=-40+h()*250;p.push({x:F,y:-.4,z:re,w:3+h()*4,d:3+h()*5,h:1+h()*h()*9,c:S()})}for(let C of[1,-1])p.push({x:C*100,y:-1,z:90,w:60,d:300,h:.9,c:"#7f8168"});r.add(An([[-46,64],[-30,63.5],[0,63],[30,63.5],[46,64],[49,100],[49,240],[-49,240],[-49,100]],1,"#777468","#8b8175",-.03),_g());let E=[[4.95,91.4,2.12],[-13.9,107,1.72],[-4.75,75.8,1.62]],A=[],D=(C,G,F,re,le,Re)=>Ts(x,y,h,C,G,F,re,le,Re,0,v);for(let C=-5;C<5;C++)for(let G=0;G<33;G++){let F=C*as+1.4,re=(C+1)*as-1.4,le=sn+G*ii+.48,Re=le+ii-.96;if(Re>237||le>ni+2&&(G+C)%7===3||Re>Lt&&le<ni&&re<18&&F>-18)continue;let B=le<Lt?1:.62,V=Math.exp(-((le-100)**2)/900);for(let Y=0;Y<2;Y++){let ue=F;for(;ue<re-.1;){let _e=Math.min(1.15+h()*1.5,re-ue);re-ue-_e<.8&&(_e=re-ue);let se=ue+_e/2,Be=(Re-le)/2-.02,z=le+Be/2+Y*(Be+.04);if(ue+=_e,E.some(Ce=>Math.abs(Ce[0]-se)<Ce[2]+_e/2-.15&&Math.abs(Ce[1]-z)<Ce[2]+Be/2-.15))continue;let xe=Math.min(se-F,re-se)<1.6,Ie=(1.3+h()*2.4+(h()<.36?h()*7*(.45+V):0)+(xe?h()*2.6:0))*B;le>Lt&&(Ie=1.5+h()*2.2+(h()<.12?h()*4:0)),le<sn+6&&Math.abs(se)<6&&(Ie=Math.min(Ie,4)),D(se,z,_e-.03,Be,Ie,S())}}}for(let[C,G,F]of E){let re=Math.floor(C/as)*as+1.4,le=re+as-2.8;for(let[Re,B]of[[re,C-F],[C+F,le]])if(B-Re>.6)for(let V of[1,-1])D((Re+B)/2,G+V*1.06,B-Re-.05,2.06,2.6+h()*2.4,S())}let T={value:.09},b=gi(T,{esc:v,sol:o,loja:1});for(let C of[[5.9,143.5-4],[-7.2,Lt-3.6]])x.push({x:C[0],y:0,z:C[1],w:1,d:1,h:C[0]>0?19:15,c:C[0]>0?"#e4e0d6":"#8fabbb"});{let C=El(gi(T,{esc:.72,sol:o}));C.G.scale.setScalar(.56),C.G.position.set(4.95,0,91.4);let G=Al(gi(T,{esc:.72,sol:o}));G.G.scale.setScalar(.6),G.G.position.set(-13.9,0,107);let F=Cl();F.G.scale.setScalar(.5),F.G.position.set(-4.75,0,75.8),r.add(C.G,G.G,F.G)}let _=jn(x,b),R=jn(y.filter(C=>!C.mi),d,10,!1),O=jn(y.filter(C=>C.mi),d,10,!1),H=jn(p,gi(T,{esc:.9,sol:o}),40);H.traverse(C=>C.castShadow=!1),r.add(_,R,O,H);{let C=x.filter((re,le)=>re.y+re.h<5.5&&re.y+re.h>1.2&&le%4===0).slice(0,90),G=new pn(Rl(),new ot({vertexColors:!0,roughness:.9}),C.length),F=new nt;C.forEach((re,le)=>G.setMatrixAt(le,F.compose(Ge(re.x-re.w*.25,re.y+re.h,re.z+re.d*.2),new Vt,Ge(.42,.42,.42)))),G.castShadow=!0,G.frustumCulled=!1,r.add(G)}r.add(Sg(),Mg());{let C=[["STUDY IN","THE USA","#0f3f7d","#fff"],["BEM-VINDO","A NOVA YORK","#205B5B","#E2AE53"],["BIENVENIDO","A NUEVA YORK","#8c1d2c","#fff"],["WELCOME","TO NEW YORK","#E2AE53","#133838"],["SAES","Professional Services","#133838","#E2AE53"],["BROADWAY","TONIGHT 8 PM","#26124d","#ffd45e"]];for(let G=0;G<10;G++){let F=C[G%6],re=G%2?1:-1,le=xg(74+G*5.2)+2.6+(G%3-1)*.5,Re=vt(512,320,(Y,ue,_e)=>{let se=Y.createLinearGradient(0,0,ue,_e);se.addColorStop(0,F[2]),se.addColorStop(1,"#"+new ze(F[2]).multiplyScalar(.55).getHexString()),Y.fillStyle=se,Y.fillRect(0,0,ue,_e),Y.strokeStyle=F[3],Y.lineWidth=8,Y.strokeRect(14,14,ue-28,_e-28),Y.fillStyle=F[3],Y.textAlign="center",Y.font='700 86px "Exo 2",Arial,sans-serif',Y.fillText(F[0],ue/2,150,ue-70),Y.font='600 48px "Exo 2",Arial,sans-serif',Y.fillText(F[1],ue/2,232,ue-70)}),B=new Ne(new Mt(1.15,.72),new ot({color:"#111",emissive:"#fff",emissiveMap:Re,emissiveIntensity:.95,roughness:.4}));B.position.set(re*1.33,.95+G%3*.42,le),B.rotation.y=-re*(Math.PI/2+0)+(re>0?-.32:.32)*0,B.rotation.y=re>0?-Math.PI/2-.42:Math.PI/2+.42,r.add(B);let V=new Ne(new we(1.2,.77,.05),Yr("#22272a"));V.position.copy(B.position).add(Ge(Math.sin(B.rotation.y),0,Math.cos(B.rotation.y)).multiplyScalar(-.032)),V.rotation.y=B.rotation.y,V.castShadow=!0,r.add(V)}}{let C=[],G=[],F="#2d4a3c";for(let B=0;B<15;B++){let V=sn+B*ii;for(let Y of[1,-1]){let ue=Y*1.03,_e=V-Y*.4;C.push($e(new Ue(.01,.014,.42,8),"#3b4446",Ke(ue,.21,_e)),$e(new Ue(.006,.008,.5,6),"#3b4446",Ke(ue-Y*.25,.41,_e,0,0,Math.PI/2)));for(let se of[.18,.46])C.push($e(new we(.03,.078,.03),"#d79a16",Ke(ue-Y*se,.365,_e)),$e(new Ue(.009,.009,.034,10).rotateX(Math.PI/2),"#401010",Ke(ue-Y*se,.39,_e)),$e(new Ue(.009,.009,.034,10).rotateX(Math.PI/2),"#5dffa0",Ke(ue-Y*se,.342,_e)));G.push(Ke(ue-Y*.02,.455,_e-.02,0,Math.PI)),C.push($e(new Ue(.01,.013,.045,8),"#b8322a",Ke(ue,.022,V+1.2)),$e(new et(.011,8,6),"#b8322a",Ke(ue,.047,V+1.2)));for(let se=0;se<3;se++)C.push($e(new we(.028,.055,.026),["#c23b2e","#2b61a8","#d9a31c"][se],Ke(ue,.03,V+3.3+se*.036)));C.push($e(new Ue(.016,.014,.05,10),"#2f3a36",Ke(ue,.026,V-.44*Y)))}for(let Y of[1.4,3.8])for(let ue of[1,-1])C.push($e(new Ue(.007,.011,.52,6),"#454d50",Ke(ue*1,.26,V+Y)),$e(new we(.2,.008,.012),"#454d50",Ke(ue*.92,.52,V+Y)),$e(new we(.055,.01,.022),"#fff0cf",Ke(ue*.83,.515,V+Y)));if(B%3===1){let Y=B%2?1:-1,ue=Y*1.1,_e=V+2.2;C.push($e(new we(.07,.06,.13),"#d5dadb",Ke(ue,.055,_e)),$e(new Ue(.003,.003,.12,5),"#999",Ke(ue,.13,_e)));for(let se=0;se<8;se++)C.push($e(new Ht(.095,.035,8,1,!0,se*.7854,.7854),se%2?"#e9e4d6":"#c9302a",Ke(ue,.19,_e)))}if(B%4===2){let Y=B%2?-1:1,ue=Y*1.12,_e=V+.95;for(let se of[-.05,.05])C.push($e(new we(.006,.055,.24),F,Ke(ue+se,.03,_e)));C.push($e(new we(.11,.055,.006),F,Ke(ue,.03,_e+.12)),$e(new Mt(.095,.23).rotateX(-Math.PI/2),"#0c0d0e",Ke(ue,.004,_e)));for(let se of[-.05,.05])C.push($e(new Ue(.004,.004,.11,5),F,Ke(ue+se,.055,_e-.12)),$e(new et(.013,8,6),"#4fd08a",Ke(ue+se,.118,_e-.12)))}}let re=vt(320,64,(B,V,Y)=>{B.fillStyle="#14623d",B.fillRect(0,0,V,Y),B.strokeStyle="#fff",B.lineWidth=3,B.strokeRect(5,5,V-10,Y-10),B.fillStyle="#fff",B.font="700 42px Arial,sans-serif",B.textAlign="center",B.textBaseline="middle",B.fillText("Broadway",V/2,Y/2+3)}),le=new pn(new we(.16,.032,.004),new ot({map:re,roughness:.5}),G.length);G.forEach((B,V)=>le.setMatrixAt(V,B)),le.frustumCulled=!1,r.add(le);let Re=Wt(C,{roughness:.6});Re.castShadow=!0,Re.receiveShadow=!0,Re.frustumCulled=!1,r.add(Re)}Rs.s.value??=vg(),Rs.l.value.copy(o);let k=er({longeZ:i?150:164}),ee=[];for(let C=0;C<14;C++)for(let G of[.85,1.75,2.65,3.45,4.25])for(let F of[1,-1])h()<.62&&!(F<0&&C>0&&C<4)&&ee.push([F*1.06,0,sn+C*ii+G,.32+h()*.1]);for(let C=0;C<70;C++){let G=-44+C*1.28+h()*.5;Math.abs(G)>1.9&&ee.push([G,0,64.7+h()*1.1,.45+h()*.35])}for(let C=0;C<9;C++)for(let G of[1,-1]){let F=143.5+C*1.12+(G>0?.3:0);G>0&&F>146.6&&F<150.3||ee.push([ti+G*(.66+C%2*.1),.01,F,1+h()*.18,[1,2,0,3,1,5][(C*2+(G>0))%6]])}let oe=(C,G)=>qd(C,G)>.1&&!(Math.abs(C-ti)<1.75&&G<156.8)&&!(Math.abs(C-.4)<1.15&&G>150&&G<163)&&Math.abs(C-yu(G))>.5&&Math.abs(C-vu(G))>.5&&Math.abs(G-155-1.2*Math.sin(C*.35))>.42&&Math.abs(G-191-1.4*Math.sin(C*.3+2))>.42&&Math.hypot(C-1.2,G-154.5)>2.1&&!(Math.hypot((C+11)/3.4,(G-166)/6)<1)&&!(Math.hypot((C-12.6)/2.6,(G-160)/5)<1);for(let C=0,G=0;G<(t?520:n?720:1e3)&&C<6e3;C++){let F=-15.8+h()*31.6,re=Lt+2.1+h()*(ni-Lt-3.4);!oe(F,re)||bg(F*.35,re*.35)<.3||(ee.push([F,.01,re,.62+h()*.55]),G++)}for(let C=0;C<(i?130:210);C++){let G=-45+h()*90;ee.push([G,.01,238.6+h()*(2+11*(1-(G/47)**2)),.8+h()*.8])}r.add(k(ee));{let C=Hr("#d9cfbb",[.3,.12]),G=new zt,F=2;G.moveTo(-F,0),G.lineTo(-F,.12),G.quadraticCurveTo(0,.86,F,.12),G.lineTo(F,0),G.lineTo(1.35,0),G.quadraticCurveTo(0,.92,-1.35,0);let re=new Ne(new tn(G,{depth:.34,bevelEnabled:!1,curveSegments:24}),C);re.position.set(-3,0,168.6),re.rotation.y=.35,re.castShadow=re.receiveShadow=!0,r.add(re);let le=[];for(let se=0;se<=22;se++){let Be=-F+se*2*F/22,z=.12+2*.25*(1-(Be/F)**2)*.74+0;for(let xe of[.02,.32])le.push($e(new Ue(.008,.01,.09,6),"#e4dac6",Ke(Be,z+.04,xe)));if(se<22){let xe=Be+2*F/22,Ie=.12+.5*(1-(xe/F)**2)*.74;for(let Ce of[.02,.32])le.push($e(new we(Math.hypot(xe-Be,Ie-z)+.01,.016,.024),"#eee6d4",Ke((Be+xe)/2,(z+Ie)/2+.09,Ce,0,0,Math.atan2(Ie-z,xe-Be))))}}let Re=Wt(le);Re.position.copy(re.position),Re.rotation.copy(re.rotation),r.add(Re);let B=[[0,0],[.6,0],[.62,.07],[.55,.08],[.53,.04],[.12,.04],[.09,.2],[.26,.27],[.27,.3],[.07,.3],[.05,.44],[.14,.48],[.03,.5],[.03,.6],[0,.62]].map(se=>new be(...se)),V=new Ne(new cn(B,32),C);V.position.set(1.2,.012,154.5),V.castShadow=!0,r.add(V);let Y=new Ne(new bi(.53,32).rotateX(-Math.PI/2),Yr("#4c8390",{roughness:.08,metalness:.3}));Y.position.set(1.2,.066,154.5),r.add(Y);let ue=[];for(let se=Lt+3;se<ni-3;se+=1.5)for(let[Be,z]of[[yu,1],[vu,-1]]){let xe=Be(se)+z*.27;qd(xe,se)<.05||ue.push($e(new we(.035,.006,.15),"#6b4a2e",Ke(xe,.036,se)),$e(new we(.006,.034,.15),"#6b4a2e",Ke(xe+z*.018,.055,se)),$e(new we(.03,.032,.008),"#2a2e2c",Ke(xe,.018,se+.05)),$e(new we(.03,.032,.008),"#2a2e2c",Ke(xe,.018,se-.05)),$e(new Ue(.005,.009,.24,6),"#1f2a27",Ke(xe,.12,se+.5)),$e(new et(.017,8,6),"#fff3cf",Ke(xe,.255,se+.5)))}for(let se=143.6;se<152.6;se+=1.45)for(let Be of[1,-1]){let z=ti+Be*.355,xe=se===143.6?se:se-.1;ue.push($e(new we(.035,.005,.17),"#6b4a2e",Ke(z,.034,xe+1)),$e(new we(.005,.032,.17),"#6b4a2e",Ke(z+Be*.018,.053,xe+1)),$e(new we(.03,.032,.007),"#2a2e2c",Ke(z,.017,xe+1.06)),$e(new we(.03,.032,.007),"#2a2e2c",Ke(z,.017,xe+.94)),$e(new Ue(.005,.009,.26,7),"#1f2a27",Ke(z,.13,xe+.4)),$e(new et(.018,9,7),"#fff3cf",Ke(z,.275,xe+.4)),$e(new Ue(.02,.012,.012,8),"#1f2a27",Ke(z,.293,xe+.4)))}for(let se=0;se<9;se++){let Be=h()*6.3,z=.2+h()*.5,xe=1.6+Math.cos(Be)*5.4*z,Ie=172+Math.sin(Be)*12*z;ue.push($e(new et(.075,10,5,0,6.3,1.57,1.57),["#a8542f","#e9e4d8","#2f6b62"][se%3],Ke(xe,.045,Ie,0,Be,0,[.8,.55,2.1])),$e(new Nn(.014,.03,3,6),["#c9402f","#2b5fa5"][se%2],Ke(xe,.07,Ie)))}let _e=Wt(ue);_e.castShadow=!0,_e.receiveShadow=!0,r.add(_e)}let ye=[],ie=[],Ae=[],$=[],J=[],K=["#f4f4f2","#1b1d20","#7d858a","#a11f22","#20406e","#c9cdd0","#30363a","#e9e6df","#5b1f28","#33564a"],ge=(C,G)=>{let F=h();F<.36?ie.push({...C,c:"#f0ac12"}):F<.7?Ae.push({...C,c:K[h()*10|0]}):F<.955||G?$.push({...C,c:K[h()*10|0]}):J.push({...C,c:"#eef0f1"})},L=Lt-.6-6;for(let[C,G]of[[-.28,1.55],[-.7,1.15],[.28,1.45],[.7,1.05]])for(let F=0;F<L-.8;F+=.62+h()*1.1)ge({x:C,z:C<0?6:Lt-.6,a:C<0?0:Math.PI,tp:1,v:G,f:F,l:L},C===-.7);for(let C of[-3,-2,-1,1,2,3])for(let[G,F]of[[-.28,1.5],[-.7,1.1],[.28,1.4],[.7,1]]){let re=Math.abs(C)<2?Lt-sn:ni-sn;for(let le=0;le<re;le+=1.1+h()*2.2)ge({x:C*as+G,z:G<0?sn:sn+re,a:G<0?0:Math.PI,v:F,f:le,l:re})}for(let C=0;C<15;C++)for(let G of[1,-1])for(let F=0;F<9;F++)h()<.8-F*.05&&ge({x:G*(1.42+F*.4+h()*.04),z:sn+C*ii-G*.15,a:-G*Math.PI/2},1);let X={roughness:.16,metalness:.28,envMapIntensity:1.25};for(let[C,G]of[[[bl("taxi"),wl("taxi"),$o("taxi")],ie],[[bl("sedan"),wl("sedan"),$o("sedan")],Ae],[[bl("suv"),wl("suv"),$o("suv")],$],[[cu(1),cu(0),$o("onibus")],J]])ye.push(xu(C,G,{mata:X,perto:t?3.4:i?4.2:5.2,meio:i?14:18,longe:62,raio:.25}));{let C=[[],[]],G=[],F=["#23282d","#7b2f2b","#2f4a6b","#c9b48c","#51603e","#8c8f92","#d9d4c8","#b0532c","#3a2f45","#c9403a","#1f5e5e","#e0b04a"],re=(B,V)=>C[V??h()*2|0].push({c:F[h()*12|0],k:h(),s:.86+h()*.24,...B});for(let B=0;B<620;B++){let V=h()<.5?1:-1,Y=h()<.5;re({x:V*(1.1+h()*.23),z:Y?sn:Lt,a:Y?0:Math.PI,v:.085+h()*.06,f:h()*(Lt-sn),l:Lt-sn})}for(let B=0;B<14;B++)for(let V of[1,-1]){for(let Y=0;Y<5;Y++)re({x:V*(1+h()*.14),z:sn+B*ii+(h()<.5?1:-1)*(.38+h()*.14),a:-V*Math.PI/2+(h()-.5)*.8});for(let Y=0;Y<2;Y++)re({x:V*(1.12+h()*.2),z:sn+B*ii+.7+h()*3.6,a:h()*6.3})}for(let B=0;B<110;B++){let V=h()<.5?1:-1,Y=h()<.5;re({x:V*(1.02+h()*.2),z:Y?6:66,a:Y?0:Math.PI,tp:1,v:.09+h()*.05,f:h()*60,l:60})}let le=ni-Lt-2;for(let B=0;B<230;B++){let V=h()<.5,Y=h()<.5?2:3;re({x:(h()-.5)*.3,z:V?Lt+1:ni-1,a:V?0:Math.PI,tp:Y,v:.08+h()*.08,f:h()*le,l:le})}for(let B=0;B<44;B++){let V=h()<.5;re({x:ti+(V?-1:1)*(.05+h()*.16),z:V?Lt+1.6:nr,a:V?0:Math.PI,v:.07+h()*.05,f:h()*(nr-Lt-1.6),l:nr-Lt-1.6})}for(let B=0;B<34;B++){let V=B<14,Y=h()<.5,ue=V?nr-Lt-1.6:le,_e={z:Y?Lt+(V?1.6:1):V?nr:ni-1,a:Y?0:Math.PI,tp:V?0:B%2?2:3,v:.072,f:h()*ue,l:ue,s:.95},se=V?ti+(Y?-.14:.14):0;re({..._e,x:se-.021},0),re({..._e,x:se+.021,s:.88},1)}for(let B=0;B<44;B++){let V=h()*6.3,Y=.78+h()*.9;re({x:1.2+Math.cos(V)*Y,z:154.5+Math.sin(V)*Y*.8,a:V+1.6})}for(let B=0;B<50;B++)re({x:-11+(h()-.5)*5,z:166+(h()-.5)*9,a:h()*6.3});let Re=["#b3262b","#205B5B","#E2AE53","#2b61a8","#e9e6df","#3a3f42","#d1495b"];for(let B=0;B<58;B++){let V=B<16,Y=h()<.5,ue=V?nr-Lt-1.6:le;G.push({x:V?ti+(Y?-.055:.055):Y?-.08:.08,z:Y?Lt+(V?1.6:1):V?nr:ni-1,a:Y?0:Math.PI,tp:V?0:B%2?2:3,v:.55+h()*.3,f:h()*ue,l:ue,c:Re[B%7],k:h(),s:1})}C.forEach((B,V)=>ye.push(xu([lu(V,!0),lu(V,!1),Nd()],B,{tipo:1,mata:{roughness:.85},perto:t?2.4:i?2.8:3.6,meio:9,longe:i?24:30,raio:.12}))),ye.push(xu([hu(!0),hu(!1)],G,{tipo:2,mata:{roughness:.5},perto:t?2.6:4,longe:34,raio:.12}))}ye.forEach(C=>r.add(C));{let C=[],G=(re,le,Re,B,V=1)=>{for(let Y of uu[re]())C.push(Y.applyMatrix4(Ke(le,.013,Re,0,B,0,V)))};for(let[re,le]of[[146.4,-1],[149.3,1],[151.6,-1],[144.6,1]])G("banco",ti+le*.335,re,-le*Math.PI/2);G("abraco",ti-.42,148.2,.7),G("abraco",ti+.5,151.9,2.1),G("abraco",2.75,154.2,1.2),G("pedido",.02,153.25,1.25),G("piquenique",ti-1.05,150.4,.5),G("piquenique",ti+1.25,147.2,2.2),G("piquenique",-1.6,156.9,1.1),r.add(Xr(C));let F=Fd();F.position.set(ti+1.02,.012,149),F.rotation.y=Math.PI+.26,F.scale.setScalar(.86),r.add(F)}let U=[[.1,163.4,.7],[1.9,165.2,-1.2],[-.9,166.6,2],[3.1,168.5,.2],[1,172.5,1.5]].map(([C,G,F])=>{let re=Xr(uu.barco());return re.position.set(C,.012,G),re.rotation.y=F,re.scale.setScalar(1.12),r.add(re),re}),q=document.documentElement.lang==="es",fe=Bd("SAES PROFESSIONAL SERVICES",q?"Su futuro comienza aqu\xED":"O seu futuro come\xE7a aqui");fe.traverse(C=>C.castShadow=!1),r.add(fe);let pe=[[is("#f6f7f5","#205B5B",1.7),(C,G)=>[G?-6.4+2.3*(C-1.6):-9+5.2*(C-1.6),17.6+1.2*Math.sin(C*.8)]],[is("#16323c","#E2AE53",1.35),C=>[4.6+1.1*Math.sin(C*.55),9+7.4*(C-1.4)]],[is("#b8322a","#f6f7f5",1.35),C=>[-5.2+1.2*Math.sin(C*.7+1),54-6.5*(C-1.5)]]];pe.forEach(([C])=>{C.traverse(G=>G.castShadow=!1),r.add(C)});let ce=[],Pe=Es();for(let C=0;C<24;C++){let G=new en(new an({map:Pe,color:"#f1e6d6",transparent:!0,depthWrite:!1}));r.add(G),ce.push({s:G,x:[.88,-.86,.9][C%3],z:[80.6,92.4,103][C%3],f:C/24*3+h(),r:h()})}let De=[];for(let C=0;C<6;C++){let G=C<2,F=G?[$e(new we(.9,.36,3.2),"#d9772f"),$e(new we(.8,.3,2.8),"#e8842f",Ke(0,.33,0)),$e(new we(.82,.09,2.6),"#1d2a30",Ke(0,.36,0)),$e(new we(.5,.18,.5),"#f3efe6",Ke(0,.56,1)),$e(new Ue(.09,.09,.4,8),"#2b2f31",Ke(0,.68,-.3))]:[$e(new et(.16,10,6,0,6.3,1.57,1.57),"#f4f2ec",Ke(0,.1,0,0,0,0,[.8,.8,2.6])),$e(new Ue(.008,.01,1.1,5),"#ddd",Ke(0,.6,.05)),$e(new Ue(.001,.3,1,3,1).scale(.05,1,1),"#fbfaf5",Ke(0,.62,-.16))],re=Wt(F,{side:ut});re.position.set(G?6+C*9:-9+C*5,-.76,[24,40,16,30,38,50][C]),re.rotation.y=G?1.35:.6*C,r.add(re),De.push(re)}let P=Kn();P.traverse(C=>C.castShadow=!1),r.add(P);let he=Ge(-Math.sin(.36),0,-Math.cos(.36)),ae=Ge(-13,7.93,2),Z=[[0,ae.clone().addScaledVector(he,1.25).add(Ge(.3,-.1,0)),ae.clone().add(Ge(.02,-.06,0))],[1,ae.clone().addScaledVector(he,2.1).add(Ge(.8,.12,0)),ae.clone().add(Ge(0,-.02,0))],[2.1,Ge(-7.4,7,-6.2),Ge(-7.6,6,10)],[3.2,Ge(-2,5.4,3.2),Ge(-.6,5.4,26)],[4.4,Ge(.35,3.5,12.4),Ge(.2,4.3,33)],[5.2,Ge(.64,2.48,23),Ge(.3,3.5,50)],[6,Ge(.58,2.5,37),Ge(.2,3.7,64)],[6.8,Ge(.62,2.3,49),Ge(.1,2.4,72)],[7.6,Ge(.15,1.25,63.5),Ge(0,1,84)],[8.5,Ge(-.8,.34,73),Ge(-.55,.5,88)],[9.5,Ge(-.905,.215,79.4),Ge(-.62,.42,92)],[10.2,Ge(-.58,.86,82),Ge(-.1,.25,90)],[10.9,Ge(-.25,2.9,87),Ge(0,-.2,93.6)],[11.6,Ge(-.1,4.9,97.5),Ge(.1,1.3,111)],[12.2,Ge(-.1,6.6,115),Ge(.3,3,143)],[13,Ge(.12,3.3,129.5),Ge(.6,.7,148)],[13.8,Ge(.4,.72,139.6),Ge(.95,.52,149)],[14.6,Ge(.5,.4,144.4),Ge(1,.4,152)],[15.5,Ge(.44,.33,149.3),Ge(.82,.3,155.5)],[16.3,Ge(-.05,.62,154),Ge(.7,.45,165)],[17,Ge(.1,1.5,160.5),Ge(.9,3.2,176)],[19.6,Ge(.5,9,190),Ge(6,12,214)]],ne=(C,G,F)=>{let re=0;for(;re<C.length-2&&G>C[re+1][0];)re++;let[le,Re]=[C[re],C[re+1]],B=C[Math.max(0,re-1)],V=C[Math.min(C.length-1,re+2)],Y=Re[0]-le[0],ue=Xd((G-le[0])/Y),_e=Re[F].clone().sub(B[F]).multiplyScalar(re?Y/(Re[0]-B[0]):Y/(Re[0]-le[0])*.4),se=V[F].clone().sub(le[F]).multiplyScalar(Y/(V[0]-le[0])),Be=ue*ue,z=Be*ue;return le[F].clone().multiplyScalar(2*z-3*Be+1).addScaledVector(_e,z-2*Be+ue).addScaledVector(Re[F],3*Be-2*z).addScaledVector(se,z-Be)},ve=[[-1,Ge(-22,9.8,-30)],[1,Ge(-15.5,10.8,-3)],[2.2,Ge(-15,12.2,14)],[3.6,Ge(-29,14,38)],[6,Ge(-58,17,80)]],Me=[[7.6,Ge(-.75,30,12)],[9.6,Ge(-1.1,30,26)],[10.5,Ge(-1.1,30,37.5)],[10.95,Ge(-1.1,30,44)],[11.4,Ge(-1.1,30,53)],[12.8,Ge(-.6,26,108)],[14.6,Ge(-1.2,17,146)],[16.2,Ge(.8,12.6,165)],[17.4,Ge(1.4,13.1,184)],[18.5,Ge(1.4,13.6,206)],[19.6,Ge(1.4,13.3,236)],[20.6,Ge(1.4,11.6,269)],[21.6,Ge(1.4,8.6,303)]],Te=C=>C<6.8?ne(ve,C,1):ne(Me,C,1),Ze=new ys,Je=new nt,N=yt,w=1,j={};return{S:r,aviao:P,luz:f,nivel(C){w=C},pos:Te,quadro(C,G,F,re){let le=ne(Z,C,1),Re=ne(Z,C,2),B=Te(C),V=Te(C+.05),Y=V.clone().sub(B),ue=Te(C+.35).sub(Te(C+.3)),_e=na(17.2,19.4,C),se=Math.atan2(Y.x,Y.z)-Math.atan2(ue.x,ue.z),Be=na(16.2,18.7,C);le.lerp(B.clone().add(Ge(-4.4,2.5,-9.6)),Be),Re.lerp(B.clone().add(Ge(9,1.4,15)),Be);{let Ce=1-na(.05,1.7,C);Ce>0&&(le.y+=46*Ce*Ce,le.z-=16*Ce*(1-Ce)+5*Ce,Re.lerp(Ge(-12.5,1,8),Ce*.7))}G.position.copy(le),G.up.set(Math.sin(F*.7)*.004*(1-Be),1,0),G.lookAt(Re),G.updateMatrixWorld(),P.position.copy(B),P.rotation.order="YXZ",P.rotation.set(ir(-Math.atan2(Y.y,Math.hypot(Y.x,Y.z))*.7,-.05,_e),ir(Math.atan2(Y.x,Y.z),0,_e),ir(Xd(se*2.4,-.45,.45),0,_e)),P.userData.estado(F,{farol:1,gear:_e,flap:_e}),Rs.p.value.set(B.x,B.y,B.z,P.rotation.y);let z=B.x-o.x/o.y*B.y,xe=B.z-o.z/o.y*B.y;Rs.r.value.set(z,3.4,xe+5.5,P.rotation.y),Ze.setFromProjectionMatrix(Je.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse));for(let Ce of ye)Ce.userData.passo(F,G,Ze.planes,w);l.material.uniforms.t.value=F,c.position.copy(G.position),De.forEach((Ce,Ee)=>Ce.position.y=-.76+Math.sin(F*1.3+Ee)*.02),U.forEach((Ce,Ee)=>{Ce.position.y=.014+Math.sin(F*1.6+Ee)*.003,Ce.rotation.z=Math.sin(F*1.2+Ee*2)*.025}),O.visible=le.y>1.5&&(C<1||C>7),fe.visible=C<5,fe.visible&&(re?fe.position.set(5.3+(C-3)*.9,10+Math.sin(C*1.1)*.08,27):fe.position.set(3.6+(C-2.75)*5.4,8.15+Math.sin(C*1.1)*.08,17),fe.rotation.y=Math.PI/2,fe.userData.passo(F)),pe.forEach(([Ce,Ee])=>{if(Ce.visible=C<7.4,!Ce.visible)return;let[Se,We]=Ee(C,re),[it,gt]=Ee(C+.05,re);Ce.position.set(Se,-.84,We),Ce.rotation.y=Math.atan2(it-Se,gt-We),Ce.userData.passo(F)});let Ie=C>6&&C<12.5;ce.forEach(Ce=>{if(Ce.s.visible=Ie,!Ie)return;let Ee=(F*.35+Ce.f)%1;Ce.s.position.set(Ce.x+Math.sin(Ee*3+Ce.r*6)*.05,.02+Ee*.75,Ce.z+Ee*.2),Ce.s.scale.setScalar(.1+Ee*.55),Ce.s.material.opacity=.3*(1-Ee)*na(0,.15,Ee)})}}}function bg(s,t){return .5+.5*Math.sin(s*1.7+Math.sin(t*1.3)*1.4)*Math.cos(t*1.1-Math.sin(s*.9))}var Is=4.05,Vn=9.75,ri=Vn+Yd,ia=.75,Yt=ri+7,si=Yt+2.5,Pl=Yt+5,wg=[[.4,0],[4.9,1],[7.3,2],[10.4,-1],[ri+.9,3],[Yt-.65,-1]],Tg=()=>{let s=new Ot({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{q:{value:null},k:{value:0},a:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ut+"varying vec2 v;uniform sampler2D q;uniform float k,a;void main(){float f=fbm(vec2(v.x*a*1.6,v.y*3.2)+vec2(k*.5,2.));gl_FragColor=vec4(texture2D(q,v).rgb,1.-smoothstep(f*.42,f*.42+.58,k));}"}),t=new Qt,n=new Ne(new Mt(2,2),s);return n.frustumCulled=!1,t.add(n),{s:t,m:s,x:null}},Qd=(s,t)=>new Promise((n,i)=>{if(window[s])return n();let r=document.createElement("script");r.src=(window.BASE||"")+"js/"+t+".js?v=17",r.onload=n,r.onerror=i,document.head.append(r)}),jd=()=>Qd("TERRA","terra").then(()=>Promise.all(["dia","agua","nuvens"].map(s=>new Lo().loadAsync(window.TERRA[s])))).then(([s,t,n])=>{s.colorSpace=rn;for(let i of[s,t,n])i.anisotropy=8,i.wrapS=gs;return{dia:s,agua:t,nuvens:n}});function Eg(s,{onCaption:t=()=>{},onEnd:n=()=>{},onCarga:i=()=>{},onPerda:r=()=>{},direto:o=!1,parado:a=!1}={}){let c=new dl({antialias:!0,powerPreference:"high-performance"}),l=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);c.setPixelRatio(l),c.toneMapping=wc,c.toneMappingExposure=1,c.shadowMap.enabled=!0,c.shadowMap.type=gc,c.autoClear=!1,s.appendChild(c.domElement);let f=Tg(),u=new fn(38,1,.02,1500),h=null,d=null,m=null,x=null,y=!0,g=!1,p=0,M=0,v=0,S=-2,E=!1,A=0,D=[],T=0,b="",_=0,R=l,O=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((B=>{let V=B.getExtension("WEBGL_debug_renderer_info");return V?B.getParameter(V.UNMASKED_RENDERER_WEBGL):""})(c.getContext())),H=null,k=0,ee=0,oe=0,ye=!0,ie=()=>{let B=s.clientWidth||innerWidth,V=s.clientHeight||innerHeight;if(!H){u.clearViewOffset(),c.setScissorTest(!1);return}let{x:Y,y:ue,w:_e,h:se,k:Be}=H,z=2*V*.5*Math.tan(Math.asin(1/u.position.length()))/Math.tan(u.fov*Math.PI/360),xe=Math.min(_e,se)*.9/z,Ie=Math.pow(xe,Be);u.setViewOffset(B*Ie,V*Ie,B*Ie/2-Y-_e/2,V*Ie/2-ue-se/2,B,V),c.setScissorTest(!0),c.setScissor(Math.max(0,Y-2),Math.max(0,V-ue-se-2),_e+4,se+4)},Ae=()=>{let B=s.clientWidth||innerWidth,V=s.clientHeight||innerHeight;c.setSize(B,V),u.aspect=B/V,u.fov=54,u.updateProjectionMatrix(),d?.tamanho(),y&&d&&a&&U(si+6,si+6)},$=(B,V)=>{let Y=u.near!==B||u.far!==V;u.near=B,u.far=V,Y&&u.updateProjectionMatrix()},J=(B,V=1)=>{let Y=u.aspect,ue=Y>=.8?38:B==="G"?54:54+(Math.min(76,Math.atan(Math.tan(.335)/Y)*114.6)-54)*V;Math.abs(ue-u.fov)>.001&&(u.fov=ue,u.updateProjectionMatrix())},K={A(B,V,Y){return $(.2,1400),J("A",1-Wo(2.4,3.3,B)),c.toneMappingExposure=.95,h.quadro(Math.min(B,Is+.7),u,V,Y),h},G(B,V){$(.01,60),J("G"),c.toneMappingExposure=1.05;let Y=B<Yt-1?Wo(Vn-1.15,Vn+.55,B):1-Wo(Yt-.55,Yt+1.5,B);return d.quadro(B<Yt-1?Qi(B-Is,0,5.7):5.7,u,V,B<Yt?0:Qi((B-Yt)/(si-Yt)),Math.max(0,B-Yt-.7),k,Y),d},M(B,V,Y){return $(.03,1200),J("M"),c.toneMappingExposure=.92,x.quadro(B-Vn,u,V,Y),x},N(B,V,Y){return $(.2,1400),J("N"),c.toneMappingExposure=.92,m.quadro(B-ri,u,V,Y),m}},ge=[[Is,.55,"A","G",1],[Vn,.5,"G","M",0],[ri,ia,"M","N",1],[Yt,.5,"N","G",0]],L=B=>({A:h,G:d,M:x,N:m})[B];function X([B,V,Y,ue,_e],se,Be,z){let xe=c.getDrawingBufferSize(new be),Ie=Qi((se-B+V)/(2*V));(!f.x||f.x.image.width!==xe.x||f.x.image.height!==xe.y)&&(f.x?.dispose(),f.x=new _o(xe.x,xe.y),f.m.uniforms.q.value=f.x);let Ce=K[Y](se,Be,z);_e&&(Ce.aviao.visible=!1),c.render(Ce.S,u),_e&&(Ce.aviao.visible=!0),c.copyFramebufferToTexture(f.x),c.clear();let Ee=K[ue](se,Be,z);if(c.render(Ee.S,u),f.m.uniforms.k.value=Ie,f.m.uniforms.a.value=u.aspect,c.render(f.s,u),_e){let Se=c.shadowMap.autoUpdate,We=Ee.S.background;Ee.S.background=null,c.shadowMap.autoUpdate=!1,c.clearDepth(),u.layers.set(1),c.render(Ee.S,u),u.layers.set(0),c.shadowMap.autoUpdate=Se,Ee.S.background=We}}function U(B,V){let Y=u.aspect<.8;B<Yt+.5&&(u.clearViewOffset(),c.setScissorTest(!1)),c.clear();let ue=ge.find(Be=>Math.abs(B-Be[0])<Be[1]&&L(Be[2])&&L(Be[3]));if(ue)return X(ue,B,V,Y);let _e=B<Is||!d?"A":B>=Vn&&B<ri&&x?"M":B>=ri&&B<Yt&&m?"N":"G";if(!L(_e))return;let se=K[_e](B,V,Y);_e==="G"&&B>=Yt+.5&&ie(),c.render(se.S,u)}let q=B=>B<Is||!d?"A":B>=Vn&&B<ri+ia?"M":B>=ri+ia&&B<Yt?"N":"G";function fe(B,V){{let ue=q(B);ue!==b&&(b=ue,!g&&F[ue]!==l&&(l=F[ue],D=[],T=0,c.setPixelRatio(l),Ae()))}let Y=-1;for(let[ue,_e]of wg)B>=ue&&(Y=_e);Y!==S&&(S=Y,t(Y)),U(B,V),B>=(ee||Pl)&&!E&&(E=!0,n(),setTimeout(()=>{g||(pe(h),pe(m),pe(x),h=m=x=null)},2500))}let pe=B=>B?.S.traverse(V=>{V.geometry?.dispose(),[].concat(V.material||[]).forEach(Y=>{Y.map?.dispose(),Y.dispose()})});function ce(B){if(!y)return;if(p=requestAnimationFrame(ce),document.hidden){A=0;return}if(g)return;if(A||(M=B-v*1e3),A){let Y=B-A;if(Y>80&&(M+=Y-80),_=Y>130?_+Math.min(Y,400):Math.max(0,_-Y*2),_>3500&&v<Pl-1.6&&!E&&!window.__semMedida&&(_=-1e9,Re.skip()),Y<700&&(D.push(Y),T+=Y,D.length>8&&T>1400)){let ue=D.sort((se,Be)=>se-Be)[D.length*.6|0];D=[],T=0;let _e=Math.min(1,R)*.66;ue>27&&l>_e?(F[b]=l=Math.max(_e,l*(ue>45?.74:.86)),c.setPixelRatio(l),Ae()):ue>40&&b==="M"&&x?.nivel(.5)}}if(A=B,v=(B-M)/1e3,(!ye||E)&&v<Yt){if(!ve)return;M=B-(si+.7)*1e3,v=si+.7}let V=v>=Is-.55&&v<Vn&&!ve?Is-.55:v>=Vn-.5&&v<ri&&!Te?Vn-.5:v>=ri-ia&&v<Yt&&!Me?ri-ia:0;V&&(M=B-V*1e3,v=V,oe+=.012),v>=Is+.9&&ve&&!ne&&v<Vn&&j().catch(G),Te&&!Z&&v>=Vn+.9&&v<Yt&&C().catch(G),fe(v,v+oe)}let Pe=new qn(64,64),De=()=>new Promise(B=>requestAnimationFrame(()=>setTimeout(B,0))),P=async(B,V)=>{if(B.S.traverse(ue=>{ue.isLight&&ue.layers.enable(1)}),B.aviao?.traverse(ue=>ue.layers.enable(1)),await c.compileAsync(B.S,u),!y)return;await De();let Y=H;H=null,c.setScissorTest(!1),u.clearViewOffset();for(let ue of V)ue(),c.setRenderTarget(Pe),c.render(B.S,u),c.setRenderTarget(null),await De();H=Y},he=null,ae=null,Z=null,ne=null,ve=!1,Me=!1,Te=!1,Ze=!1,Je=null,N=new Promise(B=>Je=B),w=()=>ae??=(async()=>{if(he=he||await jd(),!y)return;let B=kd(c,he);for(let V in he)c.initTexture(he[V]);await P(B,[()=>{$(.01,60),B.quadro(2,u,0)}]),y&&(d=B,d.tamanho(),ve=!0)})(),j=()=>ne??=(async()=>{if(await Promise.all([w(),Qd("ESTATUA","estatua")]),await De(),!y)return;let B=Kd(c,innerWidth<700,O),V=Y=>()=>{$(.03,1200),B.quadro(Y,u,0)};await P(B,[V(1),V(4),V(9.5),V(14.6),V(17.5)]),y&&(x=B,Te=!0)})(),C=()=>Z??=(async()=>{if(await j(),await De(),!y)return;let B=Wd(c),V=Y=>()=>{$(.2,1400),B.quadro(Y,u,0,!1)};await P(B,[V(1),V(4)]),y&&(m=B,Me=!0)})(),G=B=>{console.warn("abertura",B),E||(E=!0,n())};c.domElement.addEventListener("webglcontextlost",B=>{if(B.preventDefault(),!y)return;y=!1,console.warn("abertura: placa de v\xEDdeo reiniciou");let V=E;E=!0,r(V)});let F=O?{A:Math.min(R,.85),G:Math.min(R,1.15),M:Math.min(R,.72),N:Math.min(R,.85)}:{A:R,G:R,M:R,N:R};async function re(){if(window.__semMedida||a)return;let B=c.getContext(),V=new Uint8Array(4),Y=z=>{l=z,c.setPixelRatio(z),Ae()},ue=z=>{z(),B.readPixels(0,0,1,1,B.RGBA,B.UNSIGNED_BYTE,V);let xe=performance.now();return z(),z(),B.readPixels(0,0,1,1,B.RGBA,B.UNSIGNED_BYTE,V),(performance.now()-xe)/2},_e=async(z,xe,Ie)=>{let Ce=R*.5,Ee=R*.85;Y(Ce);let Se=ue(xe);if(await De(),Se>70)return F[z]=Ie,Se;Y(Ee);let We=ue(xe);await De();let it=Math.max(.01,(We-Se)/(Ee*Ee-Ce*Ce)),gt=Math.max(0,Se-it*Ce*Ce);return F[z]=Math.min(R,Math.max(Ie,Math.sqrt(Math.max(0,13.5-gt)/it))),gt},se=Math.min(1,R)*.7,Be=await _e("M",()=>U(Vn+15,1),se);Be>11&&x&&x.nivel(Be>20?.45:.7),await _e("N",()=>U(ri+3.6,1),se),F.A=Math.min(R,Math.max(F.N*.95,se)),F.G=Math.min(R,Math.max(F.N*1.25,se)),Y(F.A)}let le=(async()=>{let B=jd();if(B.catch(()=>{}),await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load("500 40px Poppins")]),o)he=await B,await w();else{let V=performance.now(),Y=innerWidth<700?14e3:13e3;i(.06);let ue=Od(c);if(await P(ue,[()=>{$(.2,1400),ue.quadro(1,u,0)},()=>ue.quadro(3,u,0)]),!y)return;h=ue,i(.25);let _e=(async()=>{for(let[se,Be]of[[w,.42],[j,.8],[C,.95]]){if(!y||!ye)return;await se(),i(Be)}y&&ye&&!Ze&&(Ae(),await re()),i(1)})();_e.catch(G),await Promise.race([_e,N,new Promise(se=>setTimeout(se,Math.max(0,Y-performance.now()+V)))]),ye||await w()}y&&(Ae(),Ze=!0,v=o?si+.7:0,A=0,M=performance.now()-(o?(si+.7)*1e3:0),a?U(si+6,si+6):p=requestAnimationFrame(ce))})();le.catch(G),addEventListener("resize",Ae);let Re={FIM:Pl,pronto:le,tudo:()=>le.then(C),nitido(){let B=F.G;l<B&&(l=B,D=[],c.setPixelRatio(l),Ae())},skip(){if(!Ze||!d){ye=!1,Je(),E||(E=!0,n());return}if(v<Pl-.6){let B=v<Yt?si-1.5:v;v=B,M=performance.now()-B*1e3,ee=B+1.5}},janela(B){H=B,a&&d&&U(si+6,si+6)},gira(B){k=B},get cedo(){return!d},get _d(){return{R:c,A:h,G:d,N:m,M:x,cam:u}},seek(B){g=!0,v=B,fe(B,B)},dispose(){y=!1,cancelAnimationFrame(p),removeEventListener("resize",Ae),[h,d,m,x].forEach(pe),c.dispose(),c.forceContextLoss(),c.domElement.remove()}};return Re}return h0(Ag);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
