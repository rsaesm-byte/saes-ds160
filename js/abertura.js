var Abertura=(()=>{var fl=Object.defineProperty;var o1=Object.getOwnPropertyDescriptor;var a1=Object.getOwnPropertyNames;var l1=Object.prototype.hasOwnProperty;var Wc=(i,e)=>{for(var t in e)fl(i,t,{get:e[t],enumerable:!0})},c1=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of a1(e))!l1.call(i,s)&&s!==t&&fl(i,s,{get:()=>e[s],enumerable:!(n=o1(e,s))||n.enumerable});return i};var h1=i=>c1(fl({},"__esModule",{value:!0}),i);var A3={};Wc(A3,{start:()=>E3});var Th=0,Ql=1,wh=2;var ec=1,la=2,Bn=3,$n=0,Ut=1,Ct=2,ni=0,Ii=1,ii=2,tc=3,nc=4,Eh=5,pi=100,Ah=101,Ch=102,Rh=103,Ih=104,Ph=200,Dh=201,Lh=202,Uh=203,Co=204,Ro=205,Nh=206,Fh=207,Oh=208,Bh=209,zh=210,kh=211,Vh=212,Gh=213,Hh=214,ca=0,ha=1,ua=2,Pi=3,fa=4,da=5,pa=6,ma=7,ic=0,Wh=1,Xh=2,si=0,qh=1,Yh=2,Zh=3,ga=4,Jh=5,$h=6,Kh=7;var sc=300,Bi=301,zi=302,_a=303,xa=304,Fr=306,ps=1e3,di=1001,Io=1002,Yt=1003,jh=1004;var Or=1005;var on=1006,va=1007;var vi=1008;var An=1009,rc=1010,oc=1011,Ds=1012,ya=1013,yi=1014,Cn=1015,Ls=1016,Ma=1017,Sa=1018,Us=1020,ac=35902,lc=35899,cc=1021,hc=1022,xn=1023,ms=1026,Ns=1027,Fs=1028,ba=1029,uc=1030,Ta=1031;var wa=1033,Br=33776,zr=33777,kr=33778,Vr=33779,Ea=35840,Aa=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,Da=37496,La=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Va=37816,Ga=37817,Ha=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,$a=36283,Ka=36284,ja=36285,Qa=36286;var sr=2300,Po=2301,Eo=2302,Gl=2400,Hl=2401,Wl=2402;var Qh=3200,eu=3201;var fc=0,tu=1,Rn="",zt="srgb",Di="srgb-linear",rr="linear",ct="srgb";var Ci=7680;var Xl=519,nu=512,iu=513,su=514,dc=515,ru=516,ou=517,au=518,lu=519,Do=35044;var pc="300 es",Tn=2e3,or=2001;var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dl=Math.PI/180,Lo=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function u1(i,e){return(i%e+e)%e}function pl(i,e,t){return(1-t)*i+t*e}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*v,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),E=Math.atan2(R,p*S);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let x=a*S;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ml.copy(this).projectOnVector(e),this.sub(ml)}reflect(e){return this.sub(ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new U,Xc=new en,Ke=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],S=s[1],y=s[4],x=s[7],R=s[2],E=s[5],I=s[8];return r[0]=o*v+a*S+l*R,r[3]=o*m+a*y+l*E,r[6]=o*p+a*x+l*I,r[1]=c*v+h*S+u*R,r[4]=c*m+h*y+u*E,r[7]=c*p+h*x+u*I,r[2]=f*v+d*S+g*R,r[5]=f*m+d*y+g*E,r[8]=f*p+d*x+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new Ke;function mc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=gs("canvas");return i.style.display="block",i}var qc={};function _s(i){i in qc||(qc[i]=!0,console.warn(i))}function hu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f1(){let i={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Di]:{primaries:e,whitePoint:n,transfer:rr,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var st=f1();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=gs("canvas")),Ji.width=e.width,Ji.height=e.height;let s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d1=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_l(s[o].image)):r.push(_l(s[o]))}else r=_l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p1=0,xl=new U,Lt=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=on,o=vi,a=xn,l=An,c=i.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Zn(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=sc;Lt.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(d+1)/2,R=(p+1)/2,E=(h+f)/4,I=(u+v)/4,C=(g+m)/4;return y>x&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=I/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=C/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=C/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Lt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends No{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Kr.subVectors(this.max,Xs),$i.subVectors(e.a,Xs),Ki.subVectors(e.b,Xs),ji.subVectors(e.c,Xs),ai.subVectors(Ki,$i),li.subVectors(ji,Ki),Ti.subVectors($i,ji);let t=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Ti.z,Ti.y,ai.z,0,-ai.x,li.z,0,-li.x,Ti.z,0,-Ti.x,-ai.y,ai.x,0,-li.y,li.x,0,-Ti.y,Ti.x,0];return!vl(t,$i,Ki,ji,Kr)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,$i,Ki,ji,Kr))?!1:(jr.crossVectors(ai,li),t=[jr.x,jr.y,jr.z],vl(t,$i,Ki,ji,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new U,new U,new U,new U,new U,new U,new U,new U],Mn=new U,$r=new Un,$i=new U,Ki=new U,ji=new U,ai=new U,li=new U,Ti=new U,Xs=new U,Kr=new U,jr=new U,wi=new U;function vl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wi.fromArray(i,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var m1=new Un,qs=new U,yl=new U,Nn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(yl)),this.expandByPoint(qs.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hn=new U,Ml=new U,Qr=new U,ci=new U,Sl=new U,eo=new U,bl=new U,vs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ml.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qr),a=ci.dot(this.direction),l=-ci.dot(Qr),c=ci.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ml).addScaledVector(Qr,f),d}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){Sl.subVectors(t,e),eo.subVectors(n,e),bl.crossVectors(Sl,eo);let o=this.direction.dot(bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,e);let l=a*this.direction.dot(eo.crossVectors(ci,eo));if(l<0)return null;let c=a*this.direction.dot(Sl.cross(ci));if(c<0||l+c>o)return null;let h=-a*ci.dot(bl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),o=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g1,e,_1)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),hi.crossVectors(n,sn),hi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),hi.crossVectors(n,sn)),hi.normalize(),to.crossVectors(sn,hi),s[0]=hi.x,s[4]=to.x,s[8]=sn.x,s[1]=hi.y,s[5]=to.y,s[9]=sn.y,s[2]=hi.z,s[6]=to.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],y=n[7],x=n[11],R=n[15],E=s[0],I=s[4],C=s[8],b=s[12],_=s[1],w=s[5],D=s[9],F=s[13],O=s[2],H=s[6],W=s[10],se=s[14],K=s[3],de=s[7],ae=s[11],we=s[15];return r[0]=o*E+a*_+l*O+c*K,r[4]=o*I+a*w+l*H+c*de,r[8]=o*C+a*D+l*W+c*ae,r[12]=o*b+a*F+l*se+c*we,r[1]=h*E+u*_+f*O+d*K,r[5]=h*I+u*w+f*H+d*de,r[9]=h*C+u*D+f*W+d*ae,r[13]=h*b+u*F+f*se+d*we,r[2]=g*E+v*_+m*O+p*K,r[6]=g*I+v*w+m*H+p*de,r[10]=g*C+v*D+m*W+p*ae,r[14]=g*b+v*F+m*se+p*we,r[3]=S*E+y*_+x*O+R*K,r[7]=S*I+y*w+x*H+R*de,r[11]=S*C+y*D+x*W+R*ae,r[15]=S*b+y*F+x*se+R*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],S=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,y=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,R=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,E=t*S+n*y+s*x+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=S*I,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*I,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*I,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*I,e[4]=y*I,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*I,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*I,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*I,e[8]=x*I,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*p-t*u*p)*I,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*I,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*I,e[12]=R*I,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*I,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*I,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,S=l*c,y=l*h,x=l*u,R=n.x,E=n.y,I=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+x)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(f+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+y)*I,s[9]=(m-S)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),a=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let c=1/r,h=1/o,u=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Tn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===or)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Tn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===or)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qi=new U,Sn=new at,g1=new U(0,0,0),_1=new U(1,1,1),hi=new U,to=new U,sn=new U,Jc=new at,$c=new en,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x1=0,Kc=new U,es=new en,Wn=new at,no=new U,Ys=new U,v1=new U,y1=new en,jc=new U(1,0,0),Qc=new U(0,1,0),eh=new U(0,0,1),th={type:"added"},M1={type:"removed"},ts={type:"childadded",child:null},Tl={type:"childremoved",child:null},xt=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new an,n=new en,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ke}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Qc,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Qc,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ys,no,this.up):Wn.lookAt(no,Ys,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Wn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),ts.child=e,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M1),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,v1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xt.DEFAULT_UP=new U(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new U,Xn=new U,wl=new U,qn=new U,ns=new U,is=new U,nh=new U,El=new U,Al=new U,Cl=new U,Rl=new ft,Il=new ft,Pl=new ft,Yn=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Xn.subVectors(n,t),wl.subVectors(e,t);let o=bn.dot(bn),a=bn.dot(Xn),l=bn.dot(wl),c=Xn.dot(Xn),h=Xn.dot(wl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Xn.subVectors(e,t),bn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),El.subVectors(e,n);let l=ns.dot(El),c=is.dot(El);if(l<=0&&c<=0)return t.copy(n);Al.subVectors(e,s);let h=ns.dot(Al),u=is.dot(Al);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ns,o);Cl.subVectors(e,r);let d=ns.dot(Cl),g=is.dot(Cl);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(is,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return nh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(nh,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},io={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=u1(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dl(o,r,e+1/3),this.g=Dl(o,r,e),this.b=Dl(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return st.workingToColorSpace(Xt.copy(this),e),Math.round(Qe(Xt.r*255,0,255))*65536+Math.round(Qe(Xt.g*255,0,255))*256+Math.round(Qe(Xt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=zt){st.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(io);let n=pl(ui.h,io.h,t),s=pl(ui.s,io.s,t),r=pl(ui.l,io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new ze;ze.NAMES=uu;var S1=0,wn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Ii,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Ro,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fn=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new U,so=new ue,b1=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Do,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Do&&(e.usage=this.usage),e}};var cr=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hr=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},T1=0,mn=new at,Ll=new xt,ss=new U,rn=new Un,Zs=new Un,Ot=new U,it=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mc(e)?hr:cr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(rn.min,Zs.min),rn.expandByPoint(Ot),Ot.addVectors(rn.max,Zs.max),rn.expandByPoint(Ot)):(rn.expandByPoint(Zs.min),rn.expandByPoint(Zs.max))}rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(ss.fromBufferAttribute(e,c),Ot.add(ss)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let c=new U,h=new U,u=new U,f=new ue,d=new ue,g=new ue,v=new U,m=new U;function p(C,b,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[C].add(v),a[b].add(v),a[_].add(v),l[C].add(m),l[b].add(m),l[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,b=S.length;C<b;++C){let _=S[C],w=_.start,D=_.count;for(let F=w,O=w+D;F<O;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new U,x=new U,R=new U,E=new U;function I(C){R.fromBufferAttribute(s,C),E.copy(R);let b=a[C];y.copy(b),y.sub(R.multiplyScalar(R.dot(b))).normalize(),x.crossVectors(E,b);let w=x.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,w)}for(let C=0,b=S.length;C<b;++C){let _=S[C],w=_.start,D=_.count;for(let F=w,O=w+D;F<O;F+=3)I(e.getX(F+0)),I(e.getX(F+1)),I(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new at,Ei=new vs,ro=new Nn,sh=new U,oo=new U,ao=new U,lo=new U,Ul=new U,co=new U,rh=new U,ho=new U,et=class extends xt{constructor(e=new it,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ul.fromBufferAttribute(u,e),o?co.addScaledVector(Ul,h):co.addScaledVector(Ul.sub(t),h))}t.add(co)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(ro.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(ro,sh)===null||Ei.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(ih.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,R=y;x<R;x+=3){let E=a.getX(x),I=a.getX(x+1),C=a.getX(x+2);s=uo(this,p,e,n,c,h,u,E,I,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=uo(this,o,e,n,c,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,R=y;x<R;x+=3){let E=x,I=x+1,C=x+2;s=uo(this,p,e,n,c,h,u,E,I,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let S=m,y=m+1,x=m+2;s=uo(this,o,e,n,c,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function w1(i,e,t,n,s,r,o,a){let l;if(e.side===Ut?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===$n,a),l===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:i}}function uo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,oo),i.getVertexPosition(l,ao),i.getVertexPosition(c,lo);let h=w1(i,e,t,n,oo,ao,lo,rh);if(h){let u=new U;Yn.getBarycoord(rh,oo,ao,lo,u),s&&(h.uv=Yn.getInterpolatedAttribute(s,a,l,c,u,new ue)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,a,l,c,u,new ue)),o&&(h.normal=Yn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Yn.getNormal(oo,ao,lo,f.normal),h.face=f,h.barycoord=u}return h}var vt=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2));function g(v,m,p,S,y,x,R,E,I,C,b){let _=x/I,w=R/C,D=x/2,F=R/2,O=E/2,H=I+1,W=C+1,se=0,K=0,de=new U;for(let ae=0;ae<W;ae++){let we=ae*w-F;for(let Ne=0;Ne<H;Ne++){let Ee=Ne*_-D;de[v]=Ee*S,de[m]=we*y,de[p]=O,c.push(de.x,de.y,de.z),de[v]=0,de[m]=0,de[p]=E>0?1:-1,h.push(de.x,de.y,de.z),u.push(Ne/I),u.push(1-ae/C),se+=1}}for(let ae=0;ae<C;ae++)for(let we=0;we<I;we++){let Ne=f+we+H*ae,Ee=f+we+H*(ae+1),Ze=f+(we+1)+H*(ae+1),je=f+(we+1)+H*ae;l.push(Ne,Ee,je),l.push(Ee,Ze,je),K+=6}a.addGroup(d,K,b),d+=K,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=ki(i[t]);for(let s in n)e[s]=n[s]}return e}function E1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var fu={clone:ki,merge:Zt},A1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=E1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ur=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new U,oh=new ue,ah=new ue,qt=class extends ur{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,oh,ah),t.subVectors(ah,oh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=-90,os=1,Oo=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(rs,os,e,t);s.layers=this.layers,this.add(s);let r=new qt(rs,os,e,t);r.layers=this.layers,this.add(r);let o=new qt(rs,os,e,t);o.layers=this.layers,this.add(o);let a=new qt(rs,os,e,t);a.layers=this.layers,this.add(a);let l=new qt(rs,os,e,t);l.layers=this.layers,this.add(l);let c=new qt(rs,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fr=class extends Lt{constructor(e=[],t=Bi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bo=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vt(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:ni});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=on),new Oo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Et=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},R1={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var jn=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Do,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new U,Ms=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qn=class extends wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,Js=new U,ls=new U,cs=new U,hs=new ue,$s=new ue,du=new at,fo=new U,Ks=new U,po=new U,lh=new ue,Nl=new ue,ch=new ue,On=class extends xt{constructor(e=new Qn){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dr(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Ms(n,3,0,!1)),as.setAttribute("uv",new Ms(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),du.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;mo(fo.set(-.5,-.5,0),cs,o,ls,s,r),mo(Ks.set(.5,-.5,0),cs,o,ls,s,r),mo(po.set(.5,.5,0),cs,o,ls,s,r),lh.set(0,0),Nl.set(1,0),ch.set(1,1);let a=e.ray.intersectTriangle(fo,Ks,po,!1,Js);if(a===null&&(mo(Ks.set(-.5,.5,0),cs,o,ls,s,r),Nl.set(0,1),a=e.ray.intersectTriangle(fo,po,Ks,!1,Js),a===null))return;let l=e.ray.origin.distanceTo(Js);l<e.near||l>e.far||t.push({distance:l,point:Js.clone(),uv:Yn.getInterpolation(Js,fo,Ks,po,lh,Nl,ch,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function mo(i,e,t,n,s,r){hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($s.x=r*hs.x-s*hs.y,$s.y=s*hs.x+r*hs.y):$s.copy(hs),i.copy(e),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(du)}var zo=class extends Lt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Yt,h=Yt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new at,hh=new at,go=[],uh=new Un,I1=new at,js=new et,Qs=new Nn,ei=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),uh.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Qs.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),hh.multiplyMatrices(n,us),js.matrixWorld=hh,js.raycast(e,go);for(let o=0,a=go.length;o<a;o++){let l=go[o];l.instanceId=r,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zo(new Float32Array(s*this.count),s,this.count,Fs,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fl=new U,P1=new U,D1=new Ke,Dn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(P1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||D1.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Nn,L1=new ue(.5,.5),_o=new U,bs=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],S=r[12],y=r[13],x=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,p-g,R-S).normalize(),s[1].setComponents(c+o,d+h,p+g,R+S).normalize(),s[2].setComponents(c+a,d+u,p+v,R+y).normalize(),s[3].setComponents(c-a,d-u,p-v,R-y).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,d-f,p-m,R-x).normalize();else if(s[4].setComponents(c-l,d-f,p-m,R-x).normalize(),t===Tn)s[5].setComponents(c+l,d+f,p+m,R+x).normalize();else if(t===or)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);let t=L1.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ts=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ko=new U,Vo=new U,fh=new at,er=new vs,xo=new Nn,Ol=new U,dh=new U,Go=class extends xt{constructor(e=new it,t=new Ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ko.fromBufferAttribute(t,s-1),Vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ko.distanceTo(Vo);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,e.ray.intersectsSphere(xo)===!1)return;fh.copy(s).invert(),er.copy(e.ray).applyMatrix4(fh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),S=h.getX(v+1),y=vo(this,e,er,l,p,S,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=vo(this,e,er,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let p=vo(this,e,er,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=vo(this,e,er,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ko.fromBufferAttribute(a,s),Vo.fromBufferAttribute(a,r),t.distanceSqToSegment(ko,Vo,Ol,dh)>n)return;Ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ol);if(!(c<e.near||c>e.far))return{distance:c,point:dh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ph=new U,mh=new U,pr=class extends Go{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ph.fromBufferAttribute(t,s),mh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ph.distanceTo(mh);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ti=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gh=new at,ql=new vs,yo=new Nn,Mo=new U,mi=class extends xt{constructor(e=new it,t=new ti){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,e.ray.intersectsSphere(yo)===!1)return;gh.copy(s).invert(),ql.copy(e.ray).applyMatrix4(gh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);Mo.fromBufferAttribute(u,m),_h(Mo,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Mo.fromBufferAttribute(u,g),_h(Mo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _h(i,e,t,n,s,r,o){let a=ql.distanceSqToPoint(i);if(a<t){let l=new U;ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var mr=class extends Lt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Yt,this.minFilter=Yt,this.generateMipmaps=!1,this.needsUpdate=!0}};var gr=class extends Lt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_r=class extends Lt{constructor(e,t,n=yi,s,r,o,a=Yt,l=Yt,c,h=ms,u=1){if(h!==ms&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xr=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vr=class i extends it{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,v=s+1,m=new U,p=new U;for(let S=0;S<=g;S++){let y=0,x=0,R=0,E=0;if(S<=n){let b=S/n,_=b*Math.PI/2;x=-h-e*Math.cos(_),R=e*Math.sin(_),E=-e*Math.cos(_),y=b*u}else if(S<=n+r){let b=(S-n)/r;x=-h+b*t,R=e,E=0,y=u+b*f}else{let b=(S-n-r)/n,_=b*Math.PI/2;x=h+e*Math.sin(_),R=e*Math.cos(_),E=e*Math.sin(_),y=u+f+b*u}let I=Math.max(0,Math.min(1,y/d)),C=0;S===0?C=.5/s:S===g&&(C=-.5/s);for(let b=0;b<=s;b++){let _=b/s,w=_*Math.PI*2,D=Math.sin(w),F=Math.cos(w);p.x=-R*F,p.y=x,p.z=R*D,a.push(p.x,p.y,p.z),m.set(-R*F,E,R*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(_+C,I)}if(S>0){let b=(S-1)*v;for(let _=0;_<s;_++){let w=b+_,D=b+_+1,F=S*v+_,O=S*v+_+1;o.push(w,D,F),o.push(D,O,F)}}}this.setIndex(o),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},yr=class i extends it{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tt=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2));function S(){let x=new U,R=new U,E=0,I=(t-e)/n;for(let C=0;C<=r;C++){let b=[],_=C/r,w=_*(t-e)+e;for(let D=0;D<=s;D++){let F=D/s,O=F*l+a,H=Math.sin(O),W=Math.cos(O);R.x=w*H,R.y=-_*n+m,R.z=w*W,u.push(R.x,R.y,R.z),x.set(H,I,W).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-_),b.push(g++)}v.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let _=v[b][C],w=v[b+1][C],D=v[b+1][C+1],F=v[b][C+1];(e>0||b!==0)&&(h.push(_,w,F),E+=3),(t>0||b!==r-1)&&(h.push(w,D,F),E+=3)}c.addGroup(p,E,0),p+=E}function y(x){let R=g,E=new ue,I=new U,C=0,b=x===!0?e:t,_=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let w=g;for(let D=0;D<=s;D++){let O=D/s*l+a,H=Math.cos(O),W=Math.sin(O);I.x=b*W,I.y=m*_,I.z=b*H,u.push(I.x,I.y,I.z),f.push(0,_,0),E.x=H*.5+.5,E.y=W*.5*_+.5,d.push(E.x,E.y),g++}for(let D=0;D<s;D++){let F=R+D,O=w+D;x===!0?h.push(O,O+1,F):h.push(O+1,O,F),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Li=class i extends Tt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class i extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(r.slice(),3)),this.setAttribute("uv",new Ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new U,x=new U,R=new U;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],x),d(t[E+2],R),l(y,x,R,S)}function l(S,y,x,R){let E=R+1,I=[];for(let C=0;C<=E;C++){I[C]=[];let b=S.clone().lerp(x,C/E),_=y.clone().lerp(x,C/E),w=E-C;for(let D=0;D<=w;D++)D===0&&C===E?I[C][D]=b:I[C][D]=b.clone().lerp(_,D/w)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){let _=Math.floor(b/2);b%2===0?(f(I[C][_+1]),f(I[C+1][_]),f(I[C][_])):(f(I[C][_+1]),f(I[C+1][_+1]),f(I[C+1][_]))}}function c(S){let y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(S),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let S=new U;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let x=m(S)/2/Math.PI+.5,R=p(S)/Math.PI+.5;o.push(x,1-R)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let y=o[S+0],x=o[S+2],R=o[S+4],E=Math.max(y,x,R),I=Math.min(y,x,R);E>.9&&I<.1&&(y<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){let x=S*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let S=new U,y=new U,x=new U,R=new U,E=new ue,I=new ue,C=new ue;for(let b=0,_=0;b<r.length;b+=9,_+=6){S.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),E.set(o[_+0],o[_+1]),I.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),R.copy(S).add(y).add(x).divideScalar(3);let w=m(R);v(E,_+0,S,w),v(I,_+2,y,w),v(C,_+4,x,w)}}function v(S,y,x,R){R<0&&S.x===1&&(o[y]=S.x-1),x.x===0&&x.z===0&&(o[y]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new at;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ws=class extends Kt{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends ws{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var So=new U,Bl=new _c,zl=new _c,kl=new _c,Xo=class extends Kt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(So.subVectors(s[0],s[1]).add(s[0]),c=So);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(So.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=So),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Bl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),zl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),kl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),kl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bl.calc(l),zl.calc(l),kl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function U1(i,e){let t=1-i;return t*t*e}function N1(i,e){return 2*(1-i)*i*e}function F1(i,e){return i*i*e}function nr(i,e,t,n){return U1(i,e)+N1(i,t)+F1(i,n)}function O1(i,e){let t=1-i;return t*t*t*e}function B1(i,e){let t=1-i;return 3*t*t*i*e}function z1(i,e){return 3*(1-i)*i*i*e}function k1(i,e){return i*i*i*e}function ir(i,e,t,n,s){return O1(i,e)+B1(i,t)+z1(i,n)+k1(i,s)}var Mr=class extends Kt{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(e,s.x,r.x,o.x,a.x),ir(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Kt{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(e,s.x,r.x,o.x,a.x),ir(e,s.y,r.y,o.y,a.y),ir(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sr=class extends Kt{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Kt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends Kt{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(e,s.x,r.x,o.x),nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends Kt{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(e,s.x,r.x,o.x),nr(e,s.y,r.y,o.y),nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ui=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(xh(a,l.x,c.x,h.x,u.x),xh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:Xo,CubicBezierCurve:Mr,CubicBezierCurve3:qo,EllipseCurve:ws,LineCurve:Sr,LineCurve3:Yo,QuadraticBezierCurve:br,QuadraticBezierCurve3:Tr,SplineCurve:Ui}),Jo=class extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zo[s.type]().fromJSON(s))}return this}},wr=class extends Jo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sr(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new br(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Mr(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ui(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ws(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Es=class extends wr{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new wr().fromJSON(s))}return this}};function V1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=pu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=q1(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Er(r,o,t,a,l,c,0),o}function pu(i,e,t,n,s){let r;if(s===sf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=vh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=vh(o/n|0,i[o],i[o+1],r);return r&&As(r,r.next)&&(Cr(r),r=r.next),r}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(As(t,t.next)||St(t.prev,t,t.next)===0)){if(Cr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Er(i,e,t,n,s,r,o){if(!i)return;!o&&r&&K1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?H1(i,n,s,r):G1(i)){e.push(l.i,i.i,c.i),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=W1(Ni(i),e),Er(i,e,t,n,s,r,2)):o===2&&X1(i,e,t,n,s,r):Er(Ni(i),e,t,n,s,r,1);break}}}function G1(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&tr(s,a,r,l,o,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function H1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(St(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=Yl(d,g,e,t,n),S=Yl(v,m,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=S;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&tr(a,h,l,u,c,f,y.x,y.y)&&St(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&tr(a,h,l,u,c,f,x.x,x.y)&&St(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&tr(a,h,l,u,c,f,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&tr(a,h,l,u,c,f,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function W1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!As(n,s)&&gu(n,t,t.next,s)&&Ar(n,s)&&Ar(s,n)&&(e.push(n.i,t.i,s.i),Cr(t),Cr(t.next),t=i=s),t=t.next}while(t!==i);return Ni(t)}function X1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ef(o,a)){let l=_u(o,a);o=Ni(o,o.next),l=Ni(l,l.next),Er(o,e,t,n,s,r,0),Er(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function q1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=pu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Q1(c))}s.sort(Y1);for(let r=0;r<s.length;r++)t=Z1(s[r],t);return t}function Y1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Z1(i,e){let t=J1(i,e);if(!t)return e;let n=_u(t,i);return Ni(n,n.next),Ni(t,t.next)}function J1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(As(i,t))return t;do{if(As(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&mu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ar(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&$1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function $1(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function K1(i,e,t,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,j1(s)}function j1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Q1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function tr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&mu(i,e,t,n,s,r,o,a)}function ef(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tf(i,e)&&(Ar(i,e)&&Ar(e,i)&&nf(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||As(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function As(i,e){return i.x===e.x&&i.y===e.y}function gu(i,e,t,n){let s=To(St(i,e,t)),r=To(St(i,e,n)),o=To(St(t,n,i)),a=To(St(t,n,e));return!!(s!==r&&o!==a||s===0&&bo(i,t,e)||r===0&&bo(i,n,e)||o===0&&bo(t,i,n)||a===0&&bo(t,e,n))}function bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function To(i){return i>0?1:i<0?-1:0}function tf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ar(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function nf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _u(i,e){let t=Zl(i.i,i.x,i.y),n=Zl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vh(i,e,t,n){let s=Zl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jl=class{static triangulate(e,t,n=2){return V1(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];yh(e),Mh(n,e);let o=e.length;t.forEach(yh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Mh(n,t[l]);let a=Jl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rr=class i extends it{constructor(e=new Es([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:rf,y,x=!1,R,E,I,C;p&&(y=p.getSpacedPoints(h),x=!0,f=!1,R=p.computeFrenetFrames(h,!1),E=new U,I=new U,C=new U),f||(m=0,d=0,g=0,v=0);let b=a.extractPoints(c),_=b.shape,w=b.holes;if(!Ri.isClockWise(_)){_=_.reverse();for(let z=0,q=w.length;z<q;z++){let X=w[z];Ri.isClockWise(X)&&(w[z]=X.reverse())}}function F(z){let X=10000000000000001e-36,B=z[0];for(let ee=1;ee<=z.length;ee++){let G=ee%z.length,Z=z[G],xe=Z.x-B.x,ye=Z.y-B.y,A=xe*xe+ye*ye,M=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(B.x),Math.abs(B.y)),N=X*M*M;if(A<=N){z.splice(G,1),ee--;continue}B=Z}}F(_),w.forEach(F);let O=w.length,H=_;for(let z=0;z<O;z++){let q=w[z];_=_.concat(q)}function W(z,q,X){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(q,X)}let se=_.length;function K(z,q,X){let B,ee,G,Z=z.x-q.x,xe=z.y-q.y,ye=X.x-z.x,A=X.y-z.y,M=Z*Z+xe*xe,N=Z*A-xe*ye;if(Math.abs(N)>Number.EPSILON){let Y=Math.sqrt(M),ne=Math.sqrt(ye*ye+A*A),J=q.x-xe/Y,Ae=q.y+Z/Y,oe=X.x-A/ne,Me=X.y+ye/ne,ve=((oe-J)*A-(Me-Ae)*ye)/(Z*A-xe*ye);B=J+Z*ve-z.x,ee=Ae+xe*ve-z.y;let ce=B*B+ee*ee;if(ce<=2)return new ue(B,ee);G=Math.sqrt(ce/2)}else{let Y=!1;Z>Number.EPSILON?ye>Number.EPSILON&&(Y=!0):Z<-Number.EPSILON?ye<-Number.EPSILON&&(Y=!0):Math.sign(xe)===Math.sign(A)&&(Y=!0),Y?(B=-xe,ee=Z,G=Math.sqrt(M)):(B=Z,ee=xe,G=Math.sqrt(M/2))}return new ue(B/G,ee/G)}let de=[];for(let z=0,q=H.length,X=q-1,B=z+1;z<q;z++,X++,B++)X===q&&(X=0),B===q&&(B=0),de[z]=K(H[z],H[X],H[B]);let ae=[],we,Ne=de.concat();for(let z=0,q=O;z<q;z++){let X=w[z];we=[];for(let B=0,ee=X.length,G=ee-1,Z=B+1;B<ee;B++,G++,Z++)G===ee&&(G=0),Z===ee&&(Z=0),we[B]=K(X[B],X[G],X[Z]);ae.push(we),Ne=Ne.concat(we)}let Ee;if(m===0)Ee=Ri.triangulateShape(H,w);else{let z=[],q=[];for(let X=0;X<m;X++){let B=X/m,ee=d*Math.cos(B*Math.PI/2),G=g*Math.sin(B*Math.PI/2)+v;for(let Z=0,xe=H.length;Z<xe;Z++){let ye=W(H[Z],de[Z],G);Oe(ye.x,ye.y,-ee),B===0&&z.push(ye)}for(let Z=0,xe=O;Z<xe;Z++){let ye=w[Z];we=ae[Z];let A=[];for(let M=0,N=ye.length;M<N;M++){let Y=W(ye[M],we[M],G);Oe(Y.x,Y.y,-ee),B===0&&A.push(Y)}B===0&&q.push(A)}}Ee=Ri.triangulateShape(z,q)}let Ze=Ee.length,je=g+v;for(let z=0;z<se;z++){let q=f?W(_[z],Ne[z],je):_[z];x?(I.copy(R.normals[0]).multiplyScalar(q.x),E.copy(R.binormals[0]).multiplyScalar(q.y),C.copy(y[0]).add(I).add(E),Oe(C.x,C.y,C.z)):Oe(q.x,q.y,0)}for(let z=1;z<=h;z++)for(let q=0;q<se;q++){let X=f?W(_[q],Ne[q],je):_[q];x?(I.copy(R.normals[z]).multiplyScalar(X.x),E.copy(R.binormals[z]).multiplyScalar(X.y),C.copy(y[z]).add(I).add(E),Oe(C.x,C.y,C.z)):Oe(X.x,X.y,u/h*z)}for(let z=m-1;z>=0;z--){let q=z/m,X=d*Math.cos(q*Math.PI/2),B=g*Math.sin(q*Math.PI/2)+v;for(let ee=0,G=H.length;ee<G;ee++){let Z=W(H[ee],de[ee],B);Oe(Z.x,Z.y,u+X)}for(let ee=0,G=w.length;ee<G;ee++){let Z=w[ee];we=ae[ee];for(let xe=0,ye=Z.length;xe<ye;xe++){let A=W(Z[xe],we[xe],B);x?Oe(A.x,A.y+y[h-1].y,y[h-1].x+X):Oe(A.x,A.y,u+X)}}}te(),re();function te(){let z=s.length/3;if(f){let q=0,X=se*q;for(let B=0;B<Ze;B++){let ee=Ee[B];Re(ee[2]+X,ee[1]+X,ee[0]+X)}q=h+m*2,X=se*q;for(let B=0;B<Ze;B++){let ee=Ee[B];Re(ee[0]+X,ee[1]+X,ee[2]+X)}}else{for(let q=0;q<Ze;q++){let X=Ee[q];Re(X[2],X[1],X[0])}for(let q=0;q<Ze;q++){let X=Ee[q];Re(X[0]+se*h,X[1]+se*h,X[2]+se*h)}}n.addGroup(z,s.length/3-z,0)}function re(){let z=s.length/3,q=0;ge(H,q),q+=H.length;for(let X=0,B=w.length;X<B;X++){let ee=w[X];ge(ee,q),q+=ee.length}n.addGroup(z,s.length/3-z,1)}function ge(z,q){let X=z.length;for(;--X>=0;){let B=X,ee=X-1;ee<0&&(ee=z.length-1);for(let G=0,Z=h+m*2;G<Z;G++){let xe=se*G,ye=se*(G+1),A=q+B+xe,M=q+ee+xe,N=q+ee+ye,Y=q+B+ye;Xe(A,M,N,Y)}}}function Oe(z,q,X){l.push(z),l.push(q),l.push(X)}function Re(z,q,X){rt(z),rt(q),rt(X);let B=s.length/3,ee=S.generateTopUV(n,s,B-3,B-2,B-1);P(ee[0]),P(ee[1]),P(ee[2])}function Xe(z,q,X,B){rt(z),rt(q),rt(B),rt(q),rt(X),rt(B);let ee=s.length/3,G=S.generateSideWallUV(n,s,ee-6,ee-3,ee-2,ee-1);P(G[0]),P(G[1]),P(G[3]),P(G[1]),P(G[2]),P(G[3])}function rt(z){s.push(l[z*3+0]),s.push(l[z*3+1]),s.push(l[z*3+2])}function P(z){r.push(z.x),r.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return of(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zo[s.type]().fromJSON(s)),new i(n,e.options)}},rf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-u),new ue(f,1-g),new ue(v,1-p)]:[new ue(a,1-l),new ue(h,1-u),new ue(d,1-g),new ue(m,1-p)]}};function of(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cs=class i extends Ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Rs=class i extends it{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,f=new ue,d=new U,g=new U,v=new U,m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let S=0;S<=t;S++){let y=n+S*h*s,x=Math.sin(y),R=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*x,u.y=e[E].y,u.z=e[E].x*R,o.push(u.x,u.y,u.z),f.x=S/t,f.y=E/(e.length-1),a.push(f.x,f.y);let I=l[3*E+0]*x,C=l[3*E+1],b=l[3*E+0]*R;c.push(I,C,b)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){let x=y+S*e.length,R=x,E=x+e.length,I=x+e.length+1,C=x+1;r.push(R,E,C),r.push(I,C,E)}this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("uv",new Ue(a,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var _n=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let y=0;y<c;y++){let x=y*u-r;g.push(x,-S,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,x=S+c*(p+1),R=S+1+c*(p+1),E=S+1+c*p;d.push(y,x,E),d.push(x,R,E)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ir=class i extends it{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new U,g=new ue;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let S=p+m,y=S,x=S+n+1,R=S+n+2,E=S+1;a.push(y,x,E),a.push(x,R,E)}}this.setIndex(a),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var En=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let S=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let E=R/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+x,1-y),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let y=h[p][S+1],x=h[p][S],R=h[p+1][S],E=h[p+1][S+1];(p!==0||o>0)&&d.push(y,x,E),(p!==n-1||l<Math.PI)&&d.push(x,R,E)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fi=class i extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(v,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Is=class i extends it{constructor(e=new Tr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ue,h=new U,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),S(),p()}function m(y){h=e.getPointAt(y/t,h);let x=o.normals[y],R=o.binormals[y];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,C=Math.sin(I),b=-Math.cos(I);l.x=b*x.x+C*R.x,l.y=b*x.y+C*R.y,l.z=b*x.z+C*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let R=(s+1)*(y-1)+(x-1),E=(s+1)*y+(x-1),I=(s+1)*y+x,C=(s+1)*(y-1)+x;g.push(R,E,C),g.push(E,I,C)}}function S(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var kt=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $o=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jo=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hl:r=e,a=2*t-n;break;case Wl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:o=e,l=2*n-t;break;case Wl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,S=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+S*o[c+R]+y*o[l+R]+x*o[u+R];return r}},Qo=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ea=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&af(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Po;var gi=class extends ln{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=sr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="color";var na=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="number";var ia=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},Pr=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends ln{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=sr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="vector";var Ao={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ra=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xu=new ra,Ps=class{constructor(e){this.manager=e!==void 0?e:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=new WeakMap,oa=class extends Ps{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ao.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=fs.get(o);u===void 0&&(u=[],fs.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=gs("img");function l(){h(),t&&t(this);let u=fs.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}fs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ao.remove(`image:${e}`);let f=fs.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ao.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Dr=class extends Ps{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,o=new oa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Lr=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ur=class extends Lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vl=new at,Sh=new U,bh=new U,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bh),t.updateMatrixWorld(),Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nr=class extends ur{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kl=class extends $l{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Kl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var aa=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xc="\\[\\]\\.:\\/",lf=new RegExp("["+xc+"]","g"),vc="[^"+xc+"]",cf="[^"+xc.replace("\\.","")+"]",hf=/((?:WC+[\/:])*)/.source.replace("WC",vc),uf=/(WCOD+)?/.source.replace("WCOD",cf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),pf=new RegExp("^"+hf+uf+ff+df+"$"),mf=["material","materials","bones","map"],jl=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(e){let t=pf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=jl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R3=new Float32Array(1);function yc(i,e,t,n){let s=gf(n);switch(t){case cc:return i*e;case Fs:return i*e/s.components*s.byteLength;case ba:return i*e/s.components*s.byteLength;case uc:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case hc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case wa:return i*e*4/s.components*s.byteLength;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $a:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gf(i){switch(i){case An:case rc:return{byteLength:1,components:1};case Ds:case oc:case Ls:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case yi:case ya:case Cn:return{byteLength:4,components:1};case ac:case lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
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
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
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
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cd=`#ifdef USE_GRADIENTMAP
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
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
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
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vd=`PhysicalMaterial material;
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
#endif`,yd=`struct PhysicalMaterial {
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
}`,Md=`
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Dd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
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
#endif`,Bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wd=`#ifdef USE_NORMALMAP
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
#endif`,Xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,H0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,ep=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:Tf,alphamap_pars_fragment:wf,alphatest_fragment:Ef,alphatest_pars_fragment:Af,aomap_fragment:Cf,aomap_pars_fragment:Rf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Df,beginnormal_vertex:Lf,bsdfs:Uf,iridescence_fragment:Nf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:zf,clipping_planes_vertex:kf,color_fragment:Vf,color_pars_fragment:Gf,color_pars_vertex:Hf,color_vertex:Wf,common:Xf,cube_uv_reflection_fragment:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Zf,displacementmap_vertex:Jf,emissivemap_fragment:$f,emissivemap_pars_fragment:Kf,colorspace_fragment:jf,colorspace_pars_fragment:Qf,envmap_fragment:ed,envmap_common_pars_fragment:td,envmap_pars_fragment:nd,envmap_pars_vertex:id,envmap_physical_pars_fragment:pd,envmap_vertex:sd,fog_vertex:rd,fog_pars_vertex:od,fog_fragment:ad,fog_pars_fragment:ld,gradientmap_pars_fragment:cd,lightmap_pars_fragment:hd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:fd,lights_pars_begin:dd,lights_toon_fragment:md,lights_toon_pars_fragment:gd,lights_phong_fragment:_d,lights_phong_pars_fragment:xd,lights_physical_fragment:vd,lights_physical_pars_fragment:yd,lights_fragment_begin:Md,lights_fragment_maps:Sd,lights_fragment_end:bd,logdepthbuf_fragment:Td,logdepthbuf_pars_fragment:wd,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:Ad,map_fragment:Cd,map_pars_fragment:Rd,map_particle_fragment:Id,map_particle_pars_fragment:Pd,metalnessmap_fragment:Dd,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Ud,morphcolor_vertex:Nd,morphnormal_vertex:Fd,morphtarget_pars_vertex:Od,morphtarget_vertex:Bd,normal_fragment_begin:zd,normal_fragment_maps:kd,normal_pars_fragment:Vd,normal_pars_vertex:Gd,normal_vertex:Hd,normalmap_pars_fragment:Wd,clearcoat_normal_fragment_begin:Xd,clearcoat_normal_fragment_maps:qd,clearcoat_pars_fragment:Yd,iridescence_pars_fragment:Zd,opaque_fragment:Jd,packing:$d,premultiplied_alpha_fragment:Kd,project_vertex:jd,dithering_fragment:Qd,dithering_pars_fragment:e0,roughnessmap_fragment:t0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:f0,tonemapping_fragment:d0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:_0,uv_pars_vertex:x0,uv_vertex:v0,worldpos_vertex:y0,background_vert:M0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:T0,cube_vert:w0,cube_frag:E0,depth_vert:A0,depth_frag:C0,distanceRGBA_vert:R0,distanceRGBA_frag:I0,equirect_vert:P0,equirect_frag:D0,linedashed_vert:L0,linedashed_frag:U0,meshbasic_vert:N0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:V0,meshnormal_frag:G0,meshphong_vert:H0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:J0,points_frag:$0,shadow_vert:K0,shadow_frag:j0,sprite_vert:Q0,sprite_frag:ep},be={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},zn={basic:{uniforms:Zt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Zt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ze(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Zt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Zt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Zt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ze(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Zt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Zt([be.points,be.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Zt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Zt([be.common,be.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Zt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Zt([be.sprite,be.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Zt([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Zt([be.lights,be.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};zn.physical={uniforms:Zt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var el={r:0,b:0,g:0},Vi=new an,tp=new at;function np(i,e,t,n,s,r,o){let a=new ze(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,R=g(y);R===null?p(a,l):R&&R.isColor&&(p(R,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let R=g(x);R&&(R.isCubeTexture||R.mapping===Fr)?(h===void 0&&(h=new et(new vt(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:ki(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(x.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(Vi)),h.material.toneMapped=st.getTransfer(R.colorSpace)!==ct,(u!==R||f!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new et(new _n(2,2),new At({name:"BackgroundMaterial",uniforms:ki(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=st.getTransfer(R.colorSpace)!==ct,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(el,gc(i)),n.buffers.color.setClear(el.r,el.g,el.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m,dispose:S}}function ip(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,w,D,F,O){let H=!1,W=u(F,D,w);r!==W&&(r=W,c(r.object)),H=d(_,F,D,O),H&&g(_,F,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(_,w,D,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,w,D){let F=D.wireframe===!0,O=n[_.id];O===void 0&&(O={},n[_.id]=O);let H=O[w.id];H===void 0&&(H={},O[w.id]=H);let W=H[F];return W===void 0&&(W=f(l()),H[F]=W),W}function f(_){let w=[],D=[],F=[];for(let O=0;O<t;O++)w[O]=0,D[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:F,object:_,attributes:{},index:null}}function d(_,w,D,F){let O=r.attributes,H=w.attributes,W=0,se=D.getAttributes();for(let K in se)if(se[K].location>=0){let ae=O[K],we=H[K];if(we===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(we=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(we=_.instanceColor)),ae===void 0||ae.attribute!==we||we&&ae.data!==we.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(_,w,D,F){let O={},H=w.attributes,W=0,se=D.getAttributes();for(let K in se)if(se[K].location>=0){let ae=H[K];ae===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor));let we={};we.attribute=ae,ae&&ae.data&&(we.data=ae.data),O[K]=we,W++}r.attributes=O,r.attributesNum=W,r.index=F}function v(){let _=r.newAttributes;for(let w=0,D=_.length;w<D;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){let D=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;D[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),O[_]!==w&&(i.vertexAttribDivisor(_,w),O[_]=w)}function S(){let _=r.newAttributes,w=r.enabledAttributes;for(let D=0,F=w.length;D<F;D++)w[D]!==_[D]&&(i.disableVertexAttribArray(D),w[D]=0)}function y(_,w,D,F,O,H,W){W===!0?i.vertexAttribIPointer(_,w,D,O,H):i.vertexAttribPointer(_,w,D,F,O,H)}function x(_,w,D,F){v();let O=F.attributes,H=D.getAttributes(),W=w.defaultAttributeValues;for(let se in H){let K=H[se];if(K.location>=0){let de=O[se];if(de===void 0&&(se==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),se==="instanceColor"&&_.instanceColor&&(de=_.instanceColor)),de!==void 0){let ae=de.normalized,we=de.itemSize,Ne=e.get(de);if(Ne===void 0)continue;let Ee=Ne.buffer,Ze=Ne.type,je=Ne.bytesPerElement,te=Ze===i.INT||Ze===i.UNSIGNED_INT||de.gpuType===ya;if(de.isInterleavedBufferAttribute){let re=de.data,ge=re.stride,Oe=de.offset;if(re.isInstancedInterleavedBuffer){for(let Re=0;Re<K.locationSize;Re++)p(K.location+Re,re.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Re=0;Re<K.locationSize;Re++)m(K.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let Re=0;Re<K.locationSize;Re++)y(K.location+Re,we/K.locationSize,Ze,ae,ge*je,(Oe+we/K.locationSize*Re)*je,te)}else{if(de.isInstancedBufferAttribute){for(let re=0;re<K.locationSize;re++)p(K.location+re,de.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let re=0;re<K.locationSize;re++)m(K.location+re);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let re=0;re<K.locationSize;re++)y(K.location+re,we/K.locationSize,Ze,ae,we*je,we/K.locationSize*re*je,te)}}else if(W!==void 0){let ae=W[se];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(K.location,ae);break;case 3:i.vertexAttrib3fv(K.location,ae);break;case 4:i.vertexAttrib4fv(K.location,ae);break;default:i.vertexAttrib1fv(K.location,ae)}}}}S()}function R(){C();for(let _ in n){let w=n[_];for(let D in w){let F=w[D];for(let O in F)h(F[O].object),delete F[O];delete w[D]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let D in w){let F=w[D];for(let O in F)h(F[O].object),delete F[O];delete w[D]}delete n[_.id]}function I(_){for(let w in n){let D=n[w];if(D[_.id]===void 0)continue;let F=D[_.id];for(let O in F)h(F[O].object),delete F[O];delete D[_.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function sp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==xn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let C=I===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==An&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Cn&&!C)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:R,maxSamples:E}}function op(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Dn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,y=S*4,x=p.clippingState||null;l.value=x,x=h(g,f,y,d);for(let R=0;R!==y;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ap(i){let e=new WeakMap;function t(o,a){return a===_a?o.mapping=Bi:a===xa&&(o.mapping=zi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_a||a===xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Bs=4,vu=[.125,.215,.35,.446,.526,.582],Wi=20,Mc=new Nr,yu=new ze,Sc=null,bc=0,Tc=0,wc=!1,Hi=(1+Math.sqrt(5))/2,Os=1/Hi,Mu=[new U(-Hi,Os,0),new U(Hi,Os,0),new U(-Os,0,Hi),new U(Os,0,Hi),new U(0,Hi,-Os),new U(0,Hi,Os),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],lp=new U,il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=lp}=r;Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,bc,Tc),this._renderer.xr.enabled=wc,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Ls,format:xn,colorSpace:Di,depthBuffer:!1},s=Su(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cp(r)),this._blurMaterial=hp(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Mc)}_sceneToCubeUV(e,t,n,s,r){let l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(yu),u.toneMapping=si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Fn({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),m=new et(new vt,v),p=!1,S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,p=!0):(v.color.copy(yu),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;tl(s,x*R,y>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Bi||e.mapping===zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;tl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Mc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mu[(s-r-1)%Mu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new et(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Wi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Wi;m>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);let p=[],S=0;for(let I=0;I<Wi;++I){let C=I/v,b=Math.exp(-C*C/2);p.push(b),I===0?S+=b:I<m&&(S+=2*b)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let x=this._sizeLods[s],R=3*x*(s>y-Bs?s-y+Bs:0),E=4*(this._cubeSize-x);tl(t,R,E,3*x,2*x),l.setRenderTarget(t),l.render(u,Mc)}};function cp(i){let e=[],t=[],n=[],s=i,r=i-Bs+1+vu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Bs?l=vu[o-i+Bs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*d),y=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let E=0;E<d;E++){let I=E%3*2/3-1,C=E>2?0:-1,b=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];S.set(b,v*g*E),y.set(f,m*g*E);let _=[E,E,E,E,E,E];x.set(_,p*g*E)}let R=new it;R.setAttribute("position",new Dt(S,v)),R.setAttribute("uv",new Dt(y,m)),R.setAttribute("faceIndex",new Dt(x,p)),e.push(R),s>Bs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Su(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hp(i,e,t){let n=new Float32Array(Wi),s=new U(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function bu(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Tu(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function up(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_a||l===xa,h=l===Bi||l===zi;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new il(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new il(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dp(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let S=d.array;v=d.version;for(let y=0,x=S.length;y<x;y+=3){let R=S[y+0],E=S[y+1],I=S[y+2];f.push(R,E,E,I,I,R)}}else if(g!==void 0){let S=g.array;v=g.version;for(let y=0,x=S.length/3-1;y<x;y+=3){let R=y+0,E=y+1,I=y+2;f.push(R,E,E,I,I,R)}}else return;let m=new(mc(f)?hr:cr)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function pp(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*v[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gp(i,e,t){let n=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*R*4*u),I=new ar(E,x,R,u);I.type=Cn,I.needsUpdate=!0;let C=y*4;for(let _=0;_<u;_++){let w=m[_],D=p[_],F=S[_],O=x*R*4*_;for(let H=0;H<w.count;H++){let W=H*C;d===!0&&(s.fromBufferAttribute(w,H),E[O+W+0]=s.x,E[O+W+1]=s.y,E[O+W+2]=s.z,E[O+W+3]=0),g===!0&&(s.fromBufferAttribute(D,H),E[O+W+4]=s.x,E[O+W+5]=s.y,E[O+W+6]=s.z,E[O+W+7]=0),v===!0&&(s.fromBufferAttribute(F,H),E[O+W+8]=s.x,E[O+W+9]=s.y,E[O+W+10]=s.z,E[O+W+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new ue(x,R)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _p(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Hu=new Lt,wu=new _r(1,1),Wu=new ar,Xu=new Fo,qu=new fr,Eu=[],Au=[],Cu=new Float32Array(16),Ru=new Float32Array(9),Iu=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Mp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Sp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),Ft(t,n)}}function bp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Ru.set(n),i.uniformMatrix3fv(this.addr,!1,Ru),Ft(t,n)}}function Tp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),Ft(t,n)}}function wp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Ap(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Rp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Lp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wu.compareFunction=dc,r=wu):r=Hu,t.setTexture2D(e||r,s)}function Up(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xu,s)}function Np(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qu,s)}function Fp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wu,s)}function Op(i){switch(i){case 5126:return xp;case 35664:return vp;case 35665:return yp;case 35666:return Mp;case 35674:return Sp;case 35675:return bp;case 35676:return Tp;case 5124:case 35670:return wp;case 35667:case 35671:return Ep;case 35668:case 35672:return Ap;case 35669:case 35673:return Cp;case 5125:return Rp;case 36294:return Ip;case 36295:return Pp;case 36296:return Dp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Fp}}function Bp(i,e){i.uniform1fv(this.addr,e)}function zp(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function kp(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Vp(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Gp(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hp(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wp(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xp(i,e){i.uniform1iv(this.addr,e)}function qp(i,e){i.uniform2iv(this.addr,e)}function Yp(i,e){i.uniform3iv(this.addr,e)}function Zp(i,e){i.uniform4iv(this.addr,e)}function Jp(i,e){i.uniform1uiv(this.addr,e)}function $p(i,e){i.uniform2uiv(this.addr,e)}function Kp(i,e){i.uniform3uiv(this.addr,e)}function jp(i,e){i.uniform4uiv(this.addr,e)}function Qp(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Hu,r[o])}function e2(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xu,r[o])}function t2(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qu,r[o])}function n2(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wu,r[o])}function i2(i){switch(i){case 5126:return Bp;case 35664:return zp;case 35665:return kp;case 35666:return Vp;case 35674:return Gp;case 35675:return Hp;case 35676:return Wp;case 5124:case 35670:return Xp;case 35667:case 35671:return qp;case 35668:case 35672:return Yp;case 35669:case 35673:return Zp;case 5125:return Jp;case 36294:return $p;case 36295:return Kp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Qp;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}var Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Op(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i2(t.type)}},Rc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Pu(i,e){i.seq.push(e),i.map[e.id]=e}function s2(i,e,t){let n=i.name,s=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),o=Ec.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pu(t,c===void 0?new Ac(a,i,e):new Cc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Rc(a),Pu(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);s2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Du(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r2=37297,o2=0;function a2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Lu=new Ke;function l2(i){st._getMatrix(Lu,st.workingColorSpace,i);let e=`mat3( ${Lu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case rr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+a2(i.getShaderSource(e),a)}else return r}function c2(i,e){let t=l2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function h2(i,e){let t;switch(e){case qh:t="Linear";break;case Yh:t="Reinhard";break;case Zh:t="Cineon";break;case ga:t="ACESFilmic";break;case $h:t="AgX";break;case Kh:t="Neutral";break;case Jh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new U;function u2(){st.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function d2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Gr(i){return i!==""}function Nu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(m2,_2)}var g2=new Map;function _2(i,e){let t=Je[e];if(t===void 0){let n=g2.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ic(t)}var x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(x2,v2)}function v2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function y2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ec?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===la?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function M2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bi:case zi:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zi&&(e="ENVMAP_MODE_REFRACTION"),e}function b2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ic:e="ENVMAP_BLENDING_MULTIPLY";break;case Wh:e="ENVMAP_BLENDING_MIX";break;case Xh:e="ENVMAP_BLENDING_ADD";break}return e}function T2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=y2(t),c=M2(t),h=S2(t),u=b2(t),f=T2(t),d=f2(t),g=d2(r),v=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Je.tonemapping_pars_fragment:"",t.toneMapping!==si?h2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,c2("linearToOutputTexel",t.outputColorSpace),u2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),o=Ic(o),o=Nu(o,t),o=Fu(o,t),a=Ic(a),a=Nu(a,t),a=Fu(a,t),o=Ou(o),a=Ou(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,x=S+p+a,R=Du(s,s.VERTEX_SHADER,y),E=Du(s,s.FRAGMENT_SHADER,x);s.attachShader(v,R),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(R)||"",O=s.getShaderInfoLog(E)||"",H=D.trim(),W=F.trim(),se=O.trim(),K=!0,de=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,E);else{let ae=Uu(s,R,"vertex"),we=Uu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+H+`
`+ae+`
`+we)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||se==="")&&(de=!1);de&&(w.diagnostics={runnable:K,programLog:H,vertexShader:{log:W,prefix:m},fragmentShader:{log:se,prefix:p}})}s.deleteShader(R),s.deleteShader(E),C=new zs(s,v),b=p2(s,v)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,r2)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}var E2=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=E2++,this.code=e,this.usedTimes=0}};function A2(i,e,t,n,s,r,o){let a=new lr,l=new Pc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,w,D,F){let O=D.fog,H=F.geometry,W=b.isMeshStandardMaterial?D.environment:null,se=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),K=se&&se.mapping===Fr?se.image.height:null,de=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,we=ae!==void 0?ae.length:0,Ne=0;H.morphAttributes.position!==void 0&&(Ne=1),H.morphAttributes.normal!==void 0&&(Ne=2),H.morphAttributes.color!==void 0&&(Ne=3);let Ee,Ze,je,te;if(de){let nt=zn[de];Ee=nt.vertexShader,Ze=nt.fragmentShader}else Ee=b.vertexShader,Ze=b.fragmentShader,l.update(b),je=l.getVertexShaderID(b),te=l.getFragmentShaderID(b);let re=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Oe=F.isInstancedMesh===!0,Re=F.isBatchedMesh===!0,Xe=!!b.map,rt=!!b.matcap,P=!!se,z=!!b.aoMap,q=!!b.lightMap,X=!!b.bumpMap,B=!!b.normalMap,ee=!!b.displacementMap,G=!!b.emissiveMap,Z=!!b.metalnessMap,xe=!!b.roughnessMap,ye=b.anisotropy>0,A=b.clearcoat>0,M=b.dispersion>0,N=b.iridescence>0,Y=b.sheen>0,ne=b.transmission>0,J=ye&&!!b.anisotropyMap,Ae=A&&!!b.clearcoatMap,oe=A&&!!b.clearcoatNormalMap,Me=A&&!!b.clearcoatRoughnessMap,ve=N&&!!b.iridescenceMap,ce=N&&!!b.iridescenceThicknessMap,me=Y&&!!b.sheenColorMap,Be=Y&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,_e=!!b.specularColorMap,Se=!!b.specularIntensityMap,L=ne&&!!b.transmissionMap,le=ne&&!!b.thicknessMap,he=!!b.gradientMap,Te=!!b.alphaMap,fe=b.alphaTest>0,ie=!!b.alphaHash,Pe=!!b.extensions,ke=si;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ke=i.toneMapping);let lt={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:Ze,defines:b.defines,customVertexShaderID:je,customFragmentShaderID:te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Re,batchingColor:Re&&F._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&F.instanceColor!==null,instancingMorph:Oe&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Di,alphaToCoverage:!!b.alphaToCoverage,map:Xe,matcap:rt,envMap:P,envMapMode:P&&se.mapping,envMapCubeUVHeight:K,aoMap:z,lightMap:q,bumpMap:X,normalMap:B,displacementMap:f&&ee,emissiveMap:G,normalMapObjectSpace:B&&b.normalMapType===tu,normalMapTangentSpace:B&&b.normalMapType===fc,metalnessMap:Z,roughnessMap:xe,anisotropy:ye,anisotropyMap:J,clearcoat:A,clearcoatMap:Ae,clearcoatNormalMap:oe,clearcoatRoughnessMap:Me,dispersion:M,iridescence:N,iridescenceMap:ve,iridescenceThicknessMap:ce,sheen:Y,sheenColorMap:me,sheenRoughnessMap:Be,specularMap:Ie,specularColorMap:_e,specularIntensityMap:Se,transmission:ne,transmissionMap:L,thicknessMap:le,gradientMap:he,opaque:b.transparent===!1&&b.blending===Ii&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:fe,alphaHash:ie,combine:b.combine,mapUv:Xe&&v(b.map.channel),aoMapUv:z&&v(b.aoMap.channel),lightMapUv:q&&v(b.lightMap.channel),bumpMapUv:X&&v(b.bumpMap.channel),normalMapUv:B&&v(b.normalMap.channel),displacementMapUv:ee&&v(b.displacementMap.channel),emissiveMapUv:G&&v(b.emissiveMap.channel),metalnessMapUv:Z&&v(b.metalnessMap.channel),roughnessMapUv:xe&&v(b.roughnessMap.channel),anisotropyMapUv:J&&v(b.anisotropyMap.channel),clearcoatMapUv:Ae&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(b.sheenRoughnessMap.channel),specularMapUv:Ie&&v(b.specularMap.channel),specularColorMapUv:_e&&v(b.specularColorMap.channel),specularIntensityMapUv:Se&&v(b.specularIntensityMap.channel),transmissionMapUv:L&&v(b.transmissionMap.channel),thicknessMapUv:le&&v(b.thicknessMap.channel),alphaMapUv:Te&&v(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(B||ye),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(Xe||Te),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Xe&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===ct,decodeVideoTextureEmissive:G&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ct,flipSided:b.side===Ut,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)_.push(w),_.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(S(_,b),y(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function y(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let _=g[b.type],w;if(_){let D=zn[_];w=fu.clone(D.uniforms)}else w=b.uniforms;return w}function R(b,_){let w;for(let D=0,F=h.length;D<F;D++){let O=h[D];if(O.cacheKey===_){w=O,++w.usedTimes;break}}return w===void 0&&(w=new w2(i,_,b,r),h.push(w)),w}function E(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:C}}function C2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function R2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ku(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||R2),n.length>1&&n.sort(f||zu),s.length>1&&s.sort(f||zu)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function I2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ku,i.set(n,[o])):s>=r.length?(o=new ku,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function P2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ze};break;case"SpotLight":t={position:new U,direction:new U,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function D2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var L2=0;function U2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N2(i){let e=new P2,t=D2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new at,o=new at;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,S=0,y=0,x=0,R=0,E=0,I=0;c.sort(U2);for(let b=0,_=c.length;b<_;b++){let w=c[b],D=w.color,F=w.intensity,O=w.distance,H=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=D.r*F,u+=D.g*F,f+=D.b*F;else if(w.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(w.sh.coefficients[W],F);I++}else if(w.isDirectionalLight){let W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let se=w.shadow,K=t.get(w);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=w.shadow.matrix,S++}n.directional[d]=W,d++}else if(w.isSpotLight){let W=e.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(D).multiplyScalar(F),W.distance=O,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,n.spot[v]=W;let se=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,se.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[v]=se.matrix,w.castShadow){let K=t.get(w);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=H,x++}v++}else if(w.isRectAreaLight){let W=e.get(w);W.color.copy(D).multiplyScalar(F),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=W,m++}else if(w.isPointLight){let W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){let se=w.shadow,K=t.get(w);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,K.shadowCameraNear=se.camera.near,K.shadowCameraFar=se.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=W,g++}else if(w.isHemisphereLight){let W=e.get(w);W.skyColor.copy(w.color).multiplyScalar(F),W.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==R||C.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=R,C.numLightProbes=I,n.version=L2++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Vu(i){let e=new N2(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function F2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vu(i),e.set(s,[a])):r>=o.length?(a=new Vu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var O2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B2=`uniform sampler2D shadow_pass;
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
}`;function z2(i,e,t){let n=new bs,s=new ue,r=new ue,o=new ft,a=new $o({depthPacking:eu}),l=new Ko,c={},h=t.maxTextureSize,u={[$n]:Ut,[Ut]:$n,[Ct]:Ct},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:O2,fragmentShader:B2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let p=this.type;this.render=function(E,I,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ni),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==Bn&&this.type===Bn,O=p===Bn&&this.type!==Bn;for(let H=0,W=E.length;H<W;H++){let se=E[H],K=se.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let de=K.getFrameExtents();if(s.multiply(de),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,K.mapSize.y=r.y)),K.map===null||F===!0||O===!0){let we=this.type!==Bn?{minFilter:Yt,magFilter:Yt}:{};K.map!==null&&K.map.dispose(),K.map=new gn(s.x,s.y,we),K.map.texture.name=se.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let ae=K.getViewportCount();for(let we=0;we<ae;we++){let Ne=K.getViewport(we);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),D.viewport(o),K.updateMatrices(se,we),n=K.getFrustum(),x(I,C,K.camera,se,this.type)}K.isPointLightShadow!==!0&&this.type===Bn&&S(K,C),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,_,w)};function S(E,I){let C=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,C,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,C,d,v,null)}function y(E,I,C,b){let _=null,w=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)_=w;else if(_=C.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let D=_.uuid,F=I.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let H=O[F];H===void 0&&(H=_.clone(),O[F]=H,I.addEventListener("dispose",R)),_=H}if(_.visible=I.visible,_.wireframe=I.wireframe,b===Bn?_.side=I.shadowSide!==null?I.shadowSide:I.side:_.side=I.shadowSide!==null?I.shadowSide:u[I.side],_.alphaMap=I.alphaMap,_.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,_.map=I.map,_.clipShadows=I.clipShadows,_.clippingPlanes=I.clippingPlanes,_.clipIntersection=I.clipIntersection,_.displacementMap=I.displacementMap,_.displacementScale=I.displacementScale,_.displacementBias=I.displacementBias,_.wireframeLinewidth=I.wireframeLinewidth,_.linewidth=I.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=C}return _}function x(E,I,C,b,_){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Bn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let F=e.update(E),O=E.material;if(Array.isArray(O)){let H=F.groups;for(let W=0,se=H.length;W<se;W++){let K=H[W],de=O[K.materialIndex];if(de&&de.visible){let ae=y(E,de,b,_);E.onBeforeShadow(i,E,I,C,F,ae,K),i.renderBufferDirect(C,null,F,ae,E,K),E.onAfterShadow(i,E,I,C,F,ae,K)}}}else if(O.visible){let H=y(E,O,b,_);E.onBeforeShadow(i,E,I,C,F,H,null),i.renderBufferDirect(C,null,F,H,E,null),E.onAfterShadow(i,E,I,C,F,H,null)}}let D=E.children;for(let F=0,O=D.length;F<O;F++)x(D[F],I,C,b,_)}function R(E){E.target.removeEventListener("dispose",R);for(let C in c){let b=c[C],_=E.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var k2={[ca]:ha,[ua]:pa,[fa]:ma,[Pi]:da,[ha]:ca,[pa]:ua,[ma]:fa,[da]:Pi};function V2(i,e){function t(){let L=!1,le=new ft,he=null,Te=new ft(0,0,0,0);return{setMask:function(fe){he!==fe&&!L&&(i.colorMask(fe,fe,fe,fe),he=fe)},setLocked:function(fe){L=fe},setClear:function(fe,ie,Pe,ke,lt){lt===!0&&(fe*=ke,ie*=ke,Pe*=ke),le.set(fe,ie,Pe,ke),Te.equals(le)===!1&&(i.clearColor(fe,ie,Pe,ke),Te.copy(le))},reset:function(){L=!1,he=null,Te.set(-1,0,0,0)}}}function n(){let L=!1,le=!1,he=null,Te=null,fe=null;return{setReversed:function(ie){if(le!==ie){let Pe=e.get("EXT_clip_control");ie?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),le=ie;let ke=fe;fe=null,this.setClear(ke)}},getReversed:function(){return le},setTest:function(ie){ie?re(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(ie){he!==ie&&!L&&(i.depthMask(ie),he=ie)},setFunc:function(ie){if(le&&(ie=k2[ie]),Te!==ie){switch(ie){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=ie}},setLocked:function(ie){L=ie},setClear:function(ie){fe!==ie&&(le&&(ie=1-ie),i.clearDepth(ie),fe=ie)},reset:function(){L=!1,he=null,Te=null,fe=null,le=!1}}}function s(){let L=!1,le=null,he=null,Te=null,fe=null,ie=null,Pe=null,ke=null,lt=null;return{setTest:function(nt){L||(nt?re(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(nt){le!==nt&&!L&&(i.stencilMask(nt),le=nt)},setFunc:function(nt,hn,Q){(he!==nt||Te!==hn||fe!==Q)&&(i.stencilFunc(nt,hn,Q),he=nt,Te=hn,fe=Q)},setOp:function(nt,hn,Q){(ie!==nt||Pe!==hn||ke!==Q)&&(i.stencilOp(nt,hn,Q),ie=nt,Pe=hn,ke=Q)},setLocked:function(nt){L=nt},setClear:function(nt){lt!==nt&&(i.clearStencil(nt),lt=nt)},reset:function(){L=!1,le=null,he=null,Te=null,fe=null,ie=null,Pe=null,ke=null,lt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,S=null,y=null,x=null,R=null,E=null,I=new ze(0,0,0),C=0,b=!1,_=null,w=null,D=null,F=null,O=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=se>=2);let de=null,ae={},we=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Ee=new ft().fromArray(we),Ze=new ft().fromArray(Ne);function je(L,le,he,Te){let fe=new Uint8Array(4),ie=i.createTexture();i.bindTexture(L,ie),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<he;Pe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(le+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ie}let te={};te[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Pi),X(!1),B(Ql),re(i.CULL_FACE),z(ni);function re(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ge(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Oe(L,le){return u[L]!==le?(i.bindFramebuffer(L,le),u[L]=le,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Re(L,le){let he=d,Te=!1;if(L){he=f.get(le),he===void 0&&(he=[],f.set(le,he));let fe=L.textures;if(he.length!==fe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Pe=fe.length;ie<Pe;ie++)he[ie]=i.COLOR_ATTACHMENT0+ie;he.length=fe.length,Te=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Te=!0);Te&&i.drawBuffers(he)}function Xe(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let rt={[pi]:i.FUNC_ADD,[Ah]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};rt[Rh]=i.MIN,rt[Ih]=i.MAX;let P={[Ph]:i.ZERO,[Dh]:i.ONE,[Lh]:i.SRC_COLOR,[Co]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Oh]:i.DST_COLOR,[Nh]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[Ro]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Gh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function z(L,le,he,Te,fe,ie,Pe,ke,lt,nt){if(L===ni){v===!0&&(ge(i.BLEND),v=!1);return}if(v===!1&&(re(i.BLEND),v=!0),L!==Eh){if(L!==m||nt!==b){if((p!==pi||x!==pi)&&(i.blendEquation(i.FUNC_ADD),p=pi,x=pi),nt)switch(L){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,y=null,R=null,E=null,I.set(0,0,0),C=0,m=L,b=nt}return}fe=fe||le,ie=ie||he,Pe=Pe||Te,(le!==p||fe!==x)&&(i.blendEquationSeparate(rt[le],rt[fe]),p=le,x=fe),(he!==S||Te!==y||ie!==R||Pe!==E)&&(i.blendFuncSeparate(P[he],P[Te],P[ie],P[Pe]),S=he,y=Te,R=ie,E=Pe),(ke.equals(I)===!1||lt!==C)&&(i.blendColor(ke.r,ke.g,ke.b,lt),I.copy(ke),C=lt),m=L,b=!1}function q(L,le){L.side===Ct?ge(i.CULL_FACE):re(i.CULL_FACE);let he=L.side===Ut;le&&(he=!he),X(he),L.blending===Ii&&L.transparent===!1?z(ni):z(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Te=L.stencilWrite;a.setTest(Te),Te&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),G(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(L){_!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),_=L)}function B(L){L!==Th?(re(i.CULL_FACE),L!==w&&(L===Ql?i.cullFace(i.BACK):L===wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),w=L}function ee(L){L!==D&&(W&&i.lineWidth(L),D=L)}function G(L,le,he){L?(re(i.POLYGON_OFFSET_FILL),(F!==le||O!==he)&&(i.polygonOffset(le,he),F=le,O=he)):ge(i.POLYGON_OFFSET_FILL)}function Z(L){L?re(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+H-1),de!==L&&(i.activeTexture(L),de=L)}function ye(L,le,he){he===void 0&&(de===null?he=i.TEXTURE0+H-1:he=de);let Te=ae[he];Te===void 0&&(Te={type:void 0,texture:void 0},ae[he]=Te),(Te.type!==L||Te.texture!==le)&&(de!==he&&(i.activeTexture(he),de=he),i.bindTexture(L,le||te[L]),Te.type=L,Te.texture=le)}function A(){let L=ae[de];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(L){Ee.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ee.copy(L))}function Be(L){Ze.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ze.copy(L))}function Ie(L,le){let he=c.get(le);he===void 0&&(he=new WeakMap,c.set(le,he));let Te=he.get(L);Te===void 0&&(Te=i.getUniformBlockIndex(le,L.name),he.set(L,Te))}function _e(L,le){let Te=c.get(le).get(L);l.get(le)!==Te&&(i.uniformBlockBinding(le,Te,L.__bindingPointIndex),l.set(le,Te))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},de=null,ae={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,S=null,y=null,x=null,R=null,E=null,I=new ze(0,0,0),C=0,b=!1,_=null,w=null,D=null,F=null,O=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:ge,bindFramebuffer:Oe,drawBuffers:Re,useProgram:Xe,setBlending:z,setMaterial:q,setFlipSided:X,setCullFace:B,setLineWidth:ee,setPolygonOffset:G,setScissorTest:Z,activeTexture:xe,bindTexture:ye,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:N,texImage2D:ve,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:oe,texStorage3D:Me,texSubImage2D:Y,texSubImage3D:ne,compressedTexSubImage2D:J,compressedTexSubImage3D:Ae,scissor:me,viewport:Be,reset:Se}}function G2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):gs("canvas")}function v(A,M,N){let Y=1,ne=ye(A);if((ne.width>N||ne.height>N)&&(Y=N/Math.max(ne.width,ne.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(Y*ne.width),Ae=Math.floor(Y*ne.height);u===void 0&&(u=g(J,Ae));let oe=M?g(J,Ae):u;return oe.width=J,oe.height=Ae,oe.getContext("2d").drawImage(A,0,0,J,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+J+"x"+Ae+")."),oe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,M,N,Y,ne=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=M;if(M===i.RED&&(N===i.FLOAT&&(J=i.R32F),N===i.HALF_FLOAT&&(J=i.R16F),N===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.R8UI),N===i.UNSIGNED_SHORT&&(J=i.R16UI),N===i.UNSIGNED_INT&&(J=i.R32UI),N===i.BYTE&&(J=i.R8I),N===i.SHORT&&(J=i.R16I),N===i.INT&&(J=i.R32I)),M===i.RG&&(N===i.FLOAT&&(J=i.RG32F),N===i.HALF_FLOAT&&(J=i.RG16F),N===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RG8UI),N===i.UNSIGNED_SHORT&&(J=i.RG16UI),N===i.UNSIGNED_INT&&(J=i.RG32UI),N===i.BYTE&&(J=i.RG8I),N===i.SHORT&&(J=i.RG16I),N===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RGB8UI),N===i.UNSIGNED_SHORT&&(J=i.RGB16UI),N===i.UNSIGNED_INT&&(J=i.RGB32UI),N===i.BYTE&&(J=i.RGB8I),N===i.SHORT&&(J=i.RGB16I),N===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),N===i.UNSIGNED_INT&&(J=i.RGBA32UI),N===i.BYTE&&(J=i.RGBA8I),N===i.SHORT&&(J=i.RGBA16I),N===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let Ae=ne?rr:st.getTransfer(Y);N===i.FLOAT&&(J=i.RGBA32F),N===i.HALF_FLOAT&&(J=i.RGBA16F),N===i.UNSIGNED_BYTE&&(J=Ae===ct?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(A,M){let N;return A?M===null||M===yi||M===Us?N=i.DEPTH24_STENCIL8:M===Cn?N=i.DEPTH32F_STENCIL8:M===Ds&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===yi||M===Us?N=i.DEPTH_COMPONENT24:M===Cn?N=i.DEPTH_COMPONENT32F:M===Ds&&(N=i.DEPTH_COMPONENT16),N}function R(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Yt&&A.minFilter!==on?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function E(A){let M=A.target;M.removeEventListener("dispose",E),C(M),M.isVideoTexture&&h.delete(M)}function I(A){let M=A.target;M.removeEventListener("dispose",I),_(M)}function C(A){let M=n.get(A);if(M.__webglInit===void 0)return;let N=A.source,Y=f.get(N);if(Y){let ne=Y[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(A),Object.keys(Y).length===0&&f.delete(N)}n.remove(A)}function b(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let N=A.source,Y=f.get(N);delete Y[M.__cacheKey],o.memory.textures--}function _(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ne=0;ne<M.__webglFramebuffer[Y].length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[Y][ne]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let N=A.textures;for(let Y=0,ne=N.length;Y<ne;Y++){let J=n.get(N[Y]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(N[Y])}n.remove(A)}let w=0;function D(){w=0}function F(){let A=w;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),w+=1,A}function O(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function H(A,M){let N=n.get(A);if(A.isVideoTexture&&Z(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){let Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(N,A,M);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+M)}function W(A,M){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){te(N,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+M)}function se(A,M){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){te(N,A,M);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+M)}function K(A,M){let N=n.get(A);if(A.version>0&&N.__version!==A.version){re(N,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+M)}let de={[ps]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},ae={[Yt]:i.NEAREST,[jh]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},we={[nu]:i.NEVER,[lu]:i.ALWAYS,[iu]:i.LESS,[dc]:i.LEQUAL,[su]:i.EQUAL,[au]:i.GEQUAL,[ru]:i.GREATER,[ou]:i.NOTEQUAL};function Ne(A,M){if(M.type===Cn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===on||M.magFilter===va||M.magFilter===Or||M.magFilter===vi||M.minFilter===on||M.minFilter===va||M.minFilter===Or||M.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,de[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,de[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,de[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,we[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Yt||M.minFilter!==Or&&M.minFilter!==vi||M.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ee(A,M){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",E));let Y=M.source,ne=f.get(Y);ne===void 0&&(ne={},f.set(Y,ne));let J=O(M);if(J!==A.__cacheKey){ne[J]===void 0&&(ne[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ne[J].usedTimes++;let Ae=ne[A.__cacheKey];Ae!==void 0&&(ne[A.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(M)),A.__cacheKey=J,A.__webglTexture=ne[J].texture}return N}function Ze(A,M,N){return Math.floor(Math.floor(A/N)/M)}function je(A,M,N,Y){let J=A.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,N,Y,M.data);else{J.sort((ce,me)=>ce.start-me.start);let Ae=0;for(let ce=1;ce<J.length;ce++){let me=J[Ae],Be=J[ce],Ie=me.start+me.count,_e=Ze(Be.start,M.width,4),Se=Ze(me.start,M.width,4);Be.start<=Ie+1&&_e===Se&&Ze(Be.start+Be.count-1,M.width,4)===_e?me.count=Math.max(me.count,Be.start+Be.count-me.start):(++Ae,J[Ae]=Be)}J.length=Ae+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ce=0,me=J.length;ce<me;ce++){let Be=J[ce],Ie=Math.floor(Be.start/4),_e=Math.ceil(Be.count/4),Se=Ie%M.width,L=Math.floor(Ie/M.width),le=_e,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Se,L,le,he,N,Y,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function te(A,M,N){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);let ne=Ee(A,M),J=M.source;t.bindTexture(Y,A.__webglTexture,i.TEXTURE0+N);let Ae=n.get(J);if(J.version!==Ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+N);let oe=st.getPrimaries(st.workingColorSpace),Me=M.colorSpace===Rn?null:st.getPrimaries(M.colorSpace),ve=M.colorSpace===Rn||oe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let ce=v(M.image,!1,s.maxTextureSize);ce=xe(M,ce);let me=r.convert(M.format,M.colorSpace),Be=r.convert(M.type),Ie=y(M.internalFormat,me,Be,M.colorSpace,M.isVideoTexture);Ne(Y,M);let _e,Se=M.mipmaps,L=M.isVideoTexture!==!0,le=Ae.__version===void 0||ne===!0,he=J.dataReady,Te=R(M,ce);if(M.isDepthTexture)Ie=x(M.format===Ns,M.type),le&&(L?t.texStorage2D(i.TEXTURE_2D,1,Ie,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,me,Be,null));else if(M.isDataTexture)if(Se.length>0){L&&le&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,Se[0].width,Se[0].height);for(let fe=0,ie=Se.length;fe<ie;fe++)_e=Se[fe],L?he&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,_e.width,_e.height,me,Be,_e.data):t.texImage2D(i.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,me,Be,_e.data);M.generateMipmaps=!1}else L?(le&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,ce.width,ce.height),he&&je(M,ce,me,Be)):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,me,Be,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){L&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ie,Se[0].width,Se[0].height,ce.depth);for(let fe=0,ie=Se.length;fe<ie;fe++)if(_e=Se[fe],M.format!==xn)if(me!==null)if(L){if(he)if(M.layerUpdates.size>0){let Pe=yc(_e.width,_e.height,M.format,M.type);for(let ke of M.layerUpdates){let lt=_e.data.subarray(ke*Pe/_e.data.BYTES_PER_ELEMENT,(ke+1)*Pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,ke,_e.width,_e.height,1,me,lt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,ce.depth,me,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Ie,_e.width,_e.height,ce.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,ce.depth,me,Be,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Ie,_e.width,_e.height,ce.depth,0,me,Be,_e.data)}else{L&&le&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,Se[0].width,Se[0].height);for(let fe=0,ie=Se.length;fe<ie;fe++)_e=Se[fe],M.format!==xn?me!==null?L?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,_e.width,_e.height,me,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?he&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,_e.width,_e.height,me,Be,_e.data):t.texImage2D(i.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,me,Be,_e.data)}else if(M.isDataArrayTexture)if(L){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ie,ce.width,ce.height,ce.depth),he)if(M.layerUpdates.size>0){let fe=yc(ce.width,ce.height,M.format,M.type);for(let ie of M.layerUpdates){let Pe=ce.data.subarray(ie*fe/ce.data.BYTES_PER_ELEMENT,(ie+1)*fe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,me,Be,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,me,Be,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,me,Be,ce.data);else if(M.isData3DTexture)L?(le&&t.texStorage3D(i.TEXTURE_3D,Te,Ie,ce.width,ce.height,ce.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,me,Be,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,me,Be,ce.data);else if(M.isFramebufferTexture){if(le)if(L)t.texStorage2D(i.TEXTURE_2D,Te,Ie,ce.width,ce.height);else{let fe=ce.width,ie=ce.height;for(let Pe=0;Pe<Te;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ie,fe,ie,0,me,Be,null),fe>>=1,ie>>=1}}else if(Se.length>0){if(L&&le){let fe=ye(Se[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ie,fe.width,fe.height)}for(let fe=0,ie=Se.length;fe<ie;fe++)_e=Se[fe],L?he&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,me,Be,_e):t.texImage2D(i.TEXTURE_2D,fe,Ie,me,Be,_e);M.generateMipmaps=!1}else if(L){if(le){let fe=ye(ce);t.texStorage2D(i.TEXTURE_2D,Te,Ie,fe.width,fe.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Be,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ie,me,Be,ce);m(M)&&p(Y),Ae.__version=J.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function re(A,M,N){if(M.image.length!==6)return;let Y=Ee(A,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);let J=n.get(ne);if(ne.version!==J.__version||Y===!0){t.activeTexture(i.TEXTURE0+N);let Ae=st.getPrimaries(st.workingColorSpace),oe=M.colorSpace===Rn?null:st.getPrimaries(M.colorSpace),Me=M.colorSpace===Rn||Ae===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ve=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,me=[];for(let ie=0;ie<6;ie++)!ve&&!ce?me[ie]=v(M.image[ie],!0,s.maxCubemapSize):me[ie]=ce?M.image[ie].image:M.image[ie],me[ie]=xe(M,me[ie]);let Be=me[0],Ie=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),Se=y(M.internalFormat,Ie,_e,M.colorSpace),L=M.isVideoTexture!==!0,le=J.__version===void 0||Y===!0,he=ne.dataReady,Te=R(M,Be);Ne(i.TEXTURE_CUBE_MAP,M);let fe;if(ve){L&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Se,Be.width,Be.height);for(let ie=0;ie<6;ie++){fe=me[ie].mipmaps;for(let Pe=0;Pe<fe.length;Pe++){let ke=fe[Pe];M.format!==xn?Ie!==null?L?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,ke.width,ke.height,Ie,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Se,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,ke.width,ke.height,Ie,_e,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Se,ke.width,ke.height,0,Ie,_e,ke.data)}}}else{if(fe=M.mipmaps,L&&le){fe.length>0&&Te++;let ie=ye(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Se,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,me[ie].width,me[ie].height,Ie,_e,me[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Se,me[ie].width,me[ie].height,0,Ie,_e,me[ie].data);for(let Pe=0;Pe<fe.length;Pe++){let lt=fe[Pe].image[ie].image;L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,lt.width,lt.height,Ie,_e,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Se,lt.width,lt.height,0,Ie,_e,lt.data)}}else{L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ie,_e,me[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Se,Ie,_e,me[ie]);for(let Pe=0;Pe<fe.length;Pe++){let ke=fe[Pe];L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,Ie,_e,ke.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Se,Ie,_e,ke.image[ie])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),J.__version=ne.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ge(A,M,N,Y,ne,J){let Ae=r.convert(N.format,N.colorSpace),oe=r.convert(N.type),Me=y(N.internalFormat,Ae,oe,N.colorSpace),ve=n.get(M),ce=n.get(N);if(ce.__renderTarget=M,!ve.__hasExternalTextures){let me=Math.max(1,M.width>>J),Be=Math.max(1,M.height>>J);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,J,Me,me,Be,M.depth,0,Ae,oe,null):t.texImage2D(ne,J,Me,me,Be,0,Ae,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),G(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ne,ce.__webglTexture,0,ee(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ne,ce.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,M,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let Y=M.depthTexture,ne=Y&&Y.isDepthTexture?Y.type:null,J=x(M.stencilBuffer,ne),Ae=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=ee(M);G(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,J,M.width,M.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,A)}else{let Y=M.textures;for(let ne=0;ne<Y.length;ne++){let J=Y[ne],Ae=r.convert(J.format,J.colorSpace),oe=r.convert(J.type),Me=y(J.internalFormat,Ae,oe,J.colorSpace),ve=ee(M);N&&G(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Me,M.width,M.height):G(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Me,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);let ne=Y.__webglTexture,J=ee(M);if(M.depthTexture.format===ms)G(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(M.depthTexture.format===Ns)G(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Xe(A){let M=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ne)};Y.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=Y}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let Y=A.texture.mipmaps;Y&&Y.length>0?Re(M.__webglFramebuffer[0],A):Re(M.__webglFramebuffer,A)}else if(N){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),Oe(M.__webglDepthbuffer[Y],A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,J)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Oe(M.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(A,M,N){let Y=n.get(A);M!==void 0&&ge(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Xe(A)}function P(A){let M=A.texture,N=n.get(A),Y=n.get(M);A.addEventListener("dispose",I);let ne=A.textures,J=A.isWebGLCubeRenderTarget===!0,Ae=ne.length>1;if(Ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,o.memory.textures++),J){N.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[oe]=[];for(let Me=0;Me<M.mipmaps.length;Me++)N.__webglFramebuffer[oe][Me]=i.createFramebuffer()}else N.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)N.__webglFramebuffer[oe]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let oe=0,Me=ne.length;oe<Me;oe++){let ve=n.get(ne[oe]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&G(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let oe=0;oe<ne.length;oe++){let Me=ne[oe];N.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[oe]);let ve=r.convert(Me.format,Me.colorSpace),ce=r.convert(Me.type),me=y(Me.internalFormat,ve,ce,Me.colorSpace,A.isXRRenderTarget===!0),Be=ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,N.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)ge(N.__webglFramebuffer[oe][Me],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Me);else ge(N.__webglFramebuffer[oe],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let oe=0,Me=ne.length;oe<Me;oe++){let ve=ne[oe],ce=n.get(ve),me=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(me=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ce.__webglTexture),Ne(me,ve),ge(N.__webglFramebuffer,A,ve,i.COLOR_ATTACHMENT0+oe,me,0),m(ve)&&p(me)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),Ne(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)ge(N.__webglFramebuffer[Me],A,M,i.COLOR_ATTACHMENT0,oe,Me);else ge(N.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,oe,0);m(M)&&p(oe),t.unbindTexture()}A.depthBuffer&&Xe(A)}function z(A){let M=A.textures;for(let N=0,Y=M.length;N<Y;N++){let ne=M[N];if(m(ne)){let J=S(A),Ae=n.get(ne).__webglTexture;t.bindTexture(J,Ae),p(J),t.unbindTexture()}}}let q=[],X=[];function B(A){if(A.samples>0){if(G(A)===!1){let M=A.textures,N=A.width,Y=A.height,ne=i.COLOR_BUFFER_BIT,J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(A),oe=M.length>1;if(oe)for(let ve=0;ve<M.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Me=A.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ve=0;ve<M.length;ve++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ve]);let ce=n.get(M[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,ne,i.NEAREST),l===!0&&(q.length=0,X.length=0,q.push(i.COLOR_ATTACHMENT0+ve),A.depthBuffer&&A.resolveDepthBuffer===!1&&(q.push(J),X.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let ve=0;ve<M.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ve]);let ce=n.get(M[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ee(A){return Math.min(s.maxSamples,A.samples)}function G(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Z(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function xe(A,M){let N=A.colorSpace,Y=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==Di&&N!==Rn&&(st.getTransfer(N)===ct?(Y!==xn||ne!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=se,this.setTextureCube=K,this.rebindTextures=rt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=G}function H2(i,e){function t(n,s=Rn){let r,o=st.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rc)return i.BYTE;if(n===oc)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===cc)return i.ALPHA;if(n===hc)return i.RGB;if(n===xn)return i.RGBA;if(n===ms)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Fs)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===uc)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===Br||n===zr||n===kr||n===Vr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Aa||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===Da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===La)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ka||n===ja||n===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var W2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X2=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:W2,fragmentShader:X2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Lc,p={},S=t.getContextAttributes(),y=null,x=null,R=[],E=[],I=new ue,C=null,b=new qt;b.viewport=new ft;let _=new qt;_.viewport=new ft;let w=[b,_],D=new aa,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let re=R[te];return re===void 0&&(re=new ys,R[te]=re),re.getTargetRaySpace()},this.getControllerGrip=function(te){let re=R[te];return re===void 0&&(re=new ys,R[te]=re),re.getGripSpace()},this.getHand=function(te){let re=R[te];return re===void 0&&(re=new ys,R[te]=re),re.getHandSpace()};function H(te){let re=E.indexOf(te.inputSource);if(re===-1)return;let ge=R[re];ge!==void 0&&(ge.update(te.inputSource,te.frame,c||o),ge.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",se);for(let te=0;te<R.length;te++){let re=E[te];re!==null&&(E[te]=null,R[te].disconnect(re))}F=null,O=null,m.reset();for(let te in p)delete p[te];e.setRenderTarget(y),d=null,f=null,u=null,s=null,x=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Oe=null,Re=null;S.depth&&(Re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=S.stencil?Ns:ms,Oe=S.stencil?Us:yi);let Xe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new gn(f.textureWidth,f.textureHeight,{format:xn,type:An,depthTexture:new _r(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new gn(d.framebufferWidth,d.framebufferHeight,{format:xn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(te){for(let re=0;re<te.removed.length;re++){let ge=te.removed[re],Oe=E.indexOf(ge);Oe>=0&&(E[Oe]=null,R[Oe].disconnect(ge))}for(let re=0;re<te.added.length;re++){let ge=te.added[re],Oe=E.indexOf(ge);if(Oe===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=E.length){E.push(ge),Oe=Xe;break}else if(E[Xe]===null){E[Xe]=ge,Oe=Xe;break}if(Oe===-1)break}let Re=R[Oe];Re&&Re.connect(ge)}}let K=new U,de=new U;function ae(te,re,ge){K.setFromMatrixPosition(re.matrixWorld),de.setFromMatrixPosition(ge.matrixWorld);let Oe=K.distanceTo(de),Re=re.projectionMatrix.elements,Xe=ge.projectionMatrix.elements,rt=Re[14]/(Re[10]-1),P=Re[14]/(Re[10]+1),z=(Re[9]+1)/Re[5],q=(Re[9]-1)/Re[5],X=(Re[8]-1)/Re[0],B=(Xe[8]+1)/Xe[0],ee=rt*X,G=rt*B,Z=Oe/(-X+B),xe=Z*-X;if(re.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(xe),te.translateZ(Z),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Re[10]===-1)te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let ye=rt+Z,A=P+Z,M=ee-xe,N=G+(Oe-xe),Y=z*P/A*ye,ne=q*P/A*ye;te.projectionMatrix.makePerspective(M,N,Y,ne,ye,A),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function we(te,re){re===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(re.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let re=te.near,ge=te.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),D.near=_.near=b.near=re,D.far=_.far=b.far=ge,(F!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,O=D.far),D.layers.mask=te.layers.mask|6,b.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;let Oe=te.parent,Re=D.cameras;we(D,Oe);for(let Xe=0;Xe<Re.length;Xe++)we(Re[Xe],Oe);Re.length===2?ae(D,b,_):D.projectionMatrix.copy(b.projectionMatrix),Ne(te,D,Oe)};function Ne(te,re,ge){ge===null?te.matrix.copy(re.matrixWorld):(te.matrix.copy(ge.matrixWorld),te.matrix.invert(),te.matrix.multiply(re.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Lo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(te){return p[te]};let Ee=null;function Ze(te,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Oe=!1;ge.length!==D.cameras.length&&(D.cameras.length=0,Oe=!0);for(let P=0;P<ge.length;P++){let z=ge[P],q=null;if(d!==null)q=d.getViewport(z);else{let B=u.getViewSubImage(f,z);q=B.viewport,P===0&&(e.setRenderTargetTextures(x,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(x))}let X=w[P];X===void 0&&(X=new qt,X.layers.enable(P),X.viewport=new ft,w[P]=X),X.matrix.fromArray(z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(z.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(q.x,q.y,q.width,q.height),P===0&&(D.matrix.copy(X.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Oe===!0&&D.cameras.push(X)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let P=u.getDepthInformation(ge[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Re&&Re.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<ge.length;P++){let z=ge[P].camera;if(z){let q=p[z];q||(q=new xr,p[z]=q);let X=u.getCameraImage(z);q.sourceTexture=X}}}}for(let ge=0;ge<R.length;ge++){let Oe=E[ge],Re=R[ge];Oe!==null&&Re!==void 0&&Re.update(Oe,re,c||o)}Ee&&Ee(te,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let je=new Gu;je.setAnimationLoop(Ze),this.setAnimationLoop=function(te){Ee=te},this.dispose=function(){}}},Gi=new an,q2=new at;function Y2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ut&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ut&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),y=S.envMap,x=S.envMapRotation;y&&(m.envMap.value=y,Gi.copy(x),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(Gi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let x=y.program;n.uniformBlockBinding(S,x)}function c(S,y){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(S,R);let E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function h(S){let y=u();S.__bindingPointIndex=y;let x=i.createBuffer(),R=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let y=s[S.id],x=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,I=x.length;E<I;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,_=C.length;b<_;b++){let w=C[b];if(d(w,E,b,R)===!0){let D=w.__offset,F=Array.isArray(w.value)?w.value:[w.value],O=0;for(let H=0;H<F.length;H++){let W=F[H],se=v(W);typeof W=="number"||typeof W=="boolean"?(w.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,D+O,w.__data)):W.isMatrix3?(w.__data[0]=W.elements[0],w.__data[1]=W.elements[1],w.__data[2]=W.elements[2],w.__data[3]=0,w.__data[4]=W.elements[3],w.__data[5]=W.elements[4],w.__data[6]=W.elements[5],w.__data[7]=0,w.__data[8]=W.elements[6],w.__data[9]=W.elements[7],w.__data[10]=W.elements[8],w.__data[11]=0):(W.toArray(w.__data,O),O+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,x,R){let E=S.value,I=y+"_"+x;if(R[I]===void 0)return typeof E=="number"||typeof E=="boolean"?R[I]=E:R[I]=E.clone(),!0;{let C=R[I];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return R[I]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(S){let y=S.uniforms,x=0,R=16;for(let I=0,C=y.length;I<C;I++){let b=Array.isArray(y[I])?y[I]:[y[I]];for(let _=0,w=b.length;_<w;_++){let D=b[_],F=Array.isArray(D.value)?D.value:[D.value];for(let O=0,H=F.length;O<H;O++){let W=F[O],se=v(W),K=x%R,de=K%se.boundary,ae=K+de;x+=de,ae!==0&&R-ae<se.storage&&(x+=R-ae),D.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=se.storage}}}let E=x%R;return E>0&&(x+=R-E),S.__size=x,S.__cache={},this}function v(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sl=class{constructor(e={}){let{canvas:t=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,R=!1;this._outputColorSpace=zt;let E=0,I=0,C=null,b=-1,_=null,w=new ft,D=new ft,F=null,O=new ze(0),H=0,W=t.width,se=t.height,K=1,de=null,ae=null,we=new ft(0,0,W,se),Ne=new ft(0,0,W,se),Ee=!1,Ze=new bs,je=!1,te=!1,re=new at,ge=new U,Oe=new ft,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function rt(){return C===null?K:1}let P=n;function z(T,k){return t.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",fe,!1),P===null){let k="webgl2";if(P=z(k,T),P===null)throw z(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let q,X,B,ee,G,Z,xe,ye,A,M,N,Y,ne,J,Ae,oe,Me,ve,ce,me,Be,Ie,_e,Se;function L(){q=new fp(P),q.init(),Ie=new H2(P,q),X=new rp(P,q,e,Ie),B=new V2(P,q),X.reversedDepthBuffer&&f&&B.buffers.depth.setReversed(!0),ee=new mp(P),G=new C2,Z=new G2(P,q,B,G,X,Ie,ee),xe=new ap(x),ye=new up(x),A=new Mf(P),_e=new ip(P,A),M=new dp(P,A,ee,_e),N=new _p(P,M,A,ee),ce=new gp(P,X,Z),oe=new op(G),Y=new A2(x,xe,ye,q,X,_e,oe),ne=new Y2(x,G),J=new I2,Ae=new F2(q),ve=new np(x,xe,ye,B,N,d,l),Me=new z2(x,N,X),Se=new Z2(P,ee,X,B),me=new sp(P,q,ee),Be=new pp(P,q,ee),ee.programs=Y.programs,x.capabilities=X,x.extensions=q,x.properties=G,x.renderLists=J,x.shadowMap=Me,x.state=B,x.info=ee}L();let le=new Uc(x,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(W,se,!1))},this.getSize=function(T){return T.set(W,se)},this.setSize=function(T,k,$=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,se=k,t.width=Math.floor(T*K),t.height=Math.floor(k*K),$===!0&&(t.style.width=T+"px",t.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(W*K,se*K).floor()},this.setDrawingBufferSize=function(T,k,$){W=T,se=k,K=$,t.width=Math.floor(T*$),t.height=Math.floor(k*$),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(we)},this.setViewport=function(T,k,$,j){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,k,$,j),B.viewport(w.copy(we).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,k,$,j){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,k,$,j),B.scissor(D.copy(Ne).multiplyScalar(K).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){B.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){ae=T},this.getClearColor=function(T){return T.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,$=!0){let j=0;if(T){let V=!1;if(C!==null){let pe=C.texture.format;V=pe===wa||pe===Ta||pe===ba}if(V){let pe=C.texture.type,Ce=pe===An||pe===yi||pe===Ds||pe===Us||pe===Ma||pe===Sa,Fe=ve.getClearColor(),De=ve.getClearAlpha(),We=Fe.r,qe=Fe.g,Ge=Fe.b;Ce?(g[0]=We,g[1]=qe,g[2]=Ge,g[3]=De,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=We,v[1]=qe,v[2]=Ge,v[3]=De,P.clearBufferiv(P.COLOR,0,v))}else j|=P.COLOR_BUFFER_BIT}k&&(j|=P.DEPTH_BUFFER_BIT),$&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ve.dispose(),J.dispose(),Ae.dispose(),G.dispose(),xe.dispose(),ye.dispose(),N.dispose(),_e.dispose(),Se.dispose(),Y.dispose(),le.dispose(),le.removeEventListener("sessionstart",Q),le.removeEventListener("sessionend",Le),Ve.stop()};function he(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=ee.autoReset,k=Me.enabled,$=Me.autoUpdate,j=Me.needsUpdate,V=Me.type;L(),ee.autoReset=T,Me.enabled=k,Me.autoUpdate=$,Me.needsUpdate=j,Me.type=V}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){let k=T.target;k.removeEventListener("dispose",ie),Pe(k)}function Pe(T){ke(T),G.remove(T)}function ke(T){let k=G.get(T).programs;k!==void 0&&(k.forEach(function($){Y.releaseProgram($)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,$,j,V,pe){k===null&&(k=Re);let Ce=V.isMesh&&V.matrixWorld.determinant()<0,Fe=yn(T,k,$,j,V);B.setMaterial(j,Ce);let De=$.index,We=1;if(j.wireframe===!0){if(De=M.getWireframeAttribute($),De===void 0)return;We=2}let qe=$.drawRange,Ge=$.attributes.position,tt=qe.start*We,ht=(qe.start+qe.count)*We;pe!==null&&(tt=Math.max(tt,pe.start*We),ht=Math.min(ht,(pe.start+pe.count)*We)),De!==null?(tt=Math.max(tt,0),ht=Math.min(ht,De.count)):Ge!=null&&(tt=Math.max(tt,0),ht=Math.min(ht,Ge.count));let bt=ht-tt;if(bt<0||bt===1/0)return;_e.setup(V,j,Fe,$,De);let gt,pt=me;if(De!==null&&(gt=A.get(De),pt=Be,pt.setIndex(gt)),V.isMesh)j.wireframe===!0?(B.setLineWidth(j.wireframeLinewidth*rt()),pt.setMode(P.LINES)):pt.setMode(P.TRIANGLES);else if(V.isLine){let He=j.linewidth;He===void 0&&(He=1),B.setLineWidth(He*rt()),V.isLineSegments?pt.setMode(P.LINES):V.isLineLoop?pt.setMode(P.LINE_LOOP):pt.setMode(P.LINE_STRIP)}else V.isPoints?pt.setMode(P.POINTS):V.isSprite&&pt.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let He=V._multiDrawStarts,yt=V._multiDrawCounts,ot=V._multiDrawCount,tn=De?A.get(De).bytesPerElement:1,Zi=G.get(j).currentProgram.getUniforms();for(let nn=0;nn<ot;nn++)Zi.setValue(P,"_gl_DrawID",nn),pt.render(He[nn]/tn,yt[nn])}else if(V.isInstancedMesh)pt.renderInstances(tt,bt,V.count);else if($.isInstancedBufferGeometry){let He=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,yt=Math.min($.instanceCount,He);pt.renderInstances(tt,bt,yt)}else pt.render(tt,bt)};function lt(T,k,$){T.transparent===!0&&T.side===Ct&&T.forceSinglePass===!1?(T.side=Ut,T.needsUpdate=!0,Ht(T,k,$),T.side=$n,T.needsUpdate=!0,Ht(T,k,$),T.side=Ct):Ht(T,k,$)}this.compile=function(T,k,$=null){$===null&&($=T),p=Ae.get($),p.init(k),y.push(p),$.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),T!==$&&T.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let j=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pe=V.material;if(pe)if(Array.isArray(pe))for(let Ce=0;Ce<pe.length;Ce++){let Fe=pe[Ce];lt(Fe,$,V),j.add(Fe)}else lt(pe,$,V),j.add(pe)}),p=y.pop(),j},this.compileAsync=function(T,k,$=null){let j=this.compile(T,k,$);return new Promise(V=>{function pe(){if(j.forEach(function(Ce){G.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){V(T);return}setTimeout(pe,10)}q.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let nt=null;function hn(T){nt&&nt(T)}function Q(){Ve.stop()}function Le(){Ve.start()}let Ve=new Gu;Ve.setAnimationLoop(hn),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(T){nt=T,le.setAnimationLoop(T),T===null?Ve.stop():Ve.start()},le.addEventListener("sessionstart",Q),le.addEventListener("sessionend",Le),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,k,C),p=Ae.get(T,y.length),p.init(k),y.push(p),re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ze.setFromProjectionMatrix(re,Tn,k.reversedDepth),te=this.localClippingEnabled,je=oe.init(this.clippingPlanes,te),m=J.get(T,S.length),m.init(),S.push(m),le.enabled===!0&&le.isPresenting===!0){let pe=x.xr.getDepthSensingMesh();pe!==null&&Ye(pe,k,-1/0,x.sortObjects)}Ye(T,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(de,ae),Xe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Xe&&ve.addToRenderList(m,T),this.info.render.frame++,je===!0&&oe.beginShadows();let $=p.state.shadowsArray;Me.render($,T,k),je===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,V=m.transmissive;if(p.setupLights(),k.isArrayCamera){let pe=k.cameras;if(V.length>0)for(let Ce=0,Fe=pe.length;Ce<Fe;Ce++){let De=pe[Ce];mt(j,V,T,De)}Xe&&ve.render(T);for(let Ce=0,Fe=pe.length;Ce<Fe;Ce++){let De=pe[Ce];dt(m,T,De,De.viewport)}}else V.length>0&&mt(j,V,T,k),Xe&&ve.render(T),dt(m,T,k);C!==null&&I===0&&(Z.updateMultisampleRenderTarget(C),Z.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,k),_e.resetDefaultState(),b=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],je===!0&&oe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ye(T,k,$,j){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ze.intersectsSprite(T)){j&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(re);let Ce=N.update(T),Fe=T.material;Fe.visible&&m.push(T,Ce,Fe,$,Oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ze.intersectsObject(T))){let Ce=N.update(T),Fe=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Oe.copy(Ce.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(re)),Array.isArray(Fe)){let De=Ce.groups;for(let We=0,qe=De.length;We<qe;We++){let Ge=De[We],tt=Fe[Ge.materialIndex];tt&&tt.visible&&m.push(T,Ce,tt,$,Oe.z,Ge)}}else Fe.visible&&m.push(T,Ce,Fe,$,Oe.z,null)}}let pe=T.children;for(let Ce=0,Fe=pe.length;Ce<Fe;Ce++)Ye(pe[Ce],k,$,j)}function dt(T,k,$,j){let V=T.opaque,pe=T.transmissive,Ce=T.transparent;p.setupLightsView($),je===!0&&oe.setGlobalState(x.clippingPlanes,$),j&&B.viewport(w.copy(j)),V.length>0&&wt(V,k,$),pe.length>0&&wt(pe,k,$),Ce.length>0&&wt(Ce,k,$),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function mt(T,k,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new gn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Ls:An,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let pe=p.state.transmissionRenderTarget[j.id],Ce=j.viewport||w;pe.setSize(Ce.z*x.transmissionResolutionScale,Ce.w*x.transmissionResolutionScale);let Fe=x.getRenderTarget(),De=x.getActiveCubeFace(),We=x.getActiveMipmapLevel();x.setRenderTarget(pe),x.getClearColor(O),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&ve.render($);let qe=x.toneMapping;x.toneMapping=si;let Ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),je===!0&&oe.setGlobalState(x.clippingPlanes,j),wt(T,$,j),Z.updateMultisampleRenderTarget(pe),Z.updateRenderTargetMipmap(pe),q.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ht=0,bt=k.length;ht<bt;ht++){let gt=k[ht],pt=gt.object,He=gt.geometry,yt=gt.material,ot=gt.group;if(yt.side===Ct&&pt.layers.test(j.layers)){let tn=yt.side;yt.side=Ut,yt.needsUpdate=!0,Pt(pt,$,j,He,yt,ot),yt.side=tn,yt.needsUpdate=!0,tt=!0}}tt===!0&&(Z.updateMultisampleRenderTarget(pe),Z.updateRenderTargetMipmap(pe))}x.setRenderTarget(Fe,De,We),x.setClearColor(O,H),Ge!==void 0&&(j.viewport=Ge),x.toneMapping=qe}function wt(T,k,$){let j=k.isScene===!0?k.overrideMaterial:null;for(let V=0,pe=T.length;V<pe;V++){let Ce=T[V],Fe=Ce.object,De=Ce.geometry,We=Ce.group,qe=Ce.material;qe.allowOverride===!0&&j!==null&&(qe=j),Fe.layers.test($.layers)&&Pt(Fe,k,$,De,qe,We)}}function Pt(T,k,$,j,V,pe){T.onBeforeRender(x,k,$,j,V,pe),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(x,k,$,j,T,pe),V.transparent===!0&&V.side===Ct&&V.forceSinglePass===!1?(V.side=Ut,V.needsUpdate=!0,x.renderBufferDirect($,k,j,V,T,pe),V.side=$n,V.needsUpdate=!0,x.renderBufferDirect($,k,j,V,T,pe),V.side=Ct):x.renderBufferDirect($,k,j,V,T,pe),T.onAfterRender(x,k,$,j,V,pe)}function Ht(T,k,$){k.isScene!==!0&&(k=Re);let j=G.get(T),V=p.state.lights,pe=p.state.shadowsArray,Ce=V.state.version,Fe=Y.getParameters(T,V.state,pe,k,$),De=Y.getProgramCacheKey(Fe),We=j.programs;j.environment=T.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(T.isMeshStandardMaterial?ye:xe).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",ie),We=new Map,j.programs=We);let qe=We.get(De);if(qe!==void 0){if(j.currentProgram===qe&&j.lightsStateVersion===Ce)return fn(T,Fe),qe}else Fe.uniforms=Y.getUniforms(T),T.onBeforeCompile(Fe,x),qe=Y.acquireProgram(Fe,De),We.set(De,qe),j.uniforms=Fe.uniforms;let Ge=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=oe.uniform),fn(T,Fe),j.needsLights=Hs(T),j.lightsStateVersion=Ce,j.needsLights&&(Ge.ambientLightColor.value=V.state.ambient,Ge.lightProbe.value=V.state.probe,Ge.directionalLights.value=V.state.directional,Ge.directionalLightShadows.value=V.state.directionalShadow,Ge.spotLights.value=V.state.spot,Ge.spotLightShadows.value=V.state.spotShadow,Ge.rectAreaLights.value=V.state.rectArea,Ge.ltc_1.value=V.state.rectAreaLTC1,Ge.ltc_2.value=V.state.rectAreaLTC2,Ge.pointLights.value=V.state.point,Ge.pointLightShadows.value=V.state.pointShadow,Ge.hemisphereLights.value=V.state.hemi,Ge.directionalShadowMap.value=V.state.directionalShadowMap,Ge.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ge.spotShadowMap.value=V.state.spotShadowMap,Ge.spotLightMatrix.value=V.state.spotLightMatrix,Ge.spotLightMap.value=V.state.spotLightMap,Ge.pointShadowMap.value=V.state.pointShadowMap,Ge.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=qe,j.uniformsList=null,qe}function un(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=zs.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function fn(T,k){let $=G.get(T);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function yn(T,k,$,j,V){k.isScene!==!0&&(k=Re),Z.resetTextureUnits();let pe=k.fog,Ce=j.isMeshStandardMaterial?k.environment:null,Fe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Di,De=(j.isMeshStandardMaterial?ye:xe).get(j.envMap||Ce),We=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qe=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!$.morphAttributes.position,tt=!!$.morphAttributes.normal,ht=!!$.morphAttributes.color,bt=si;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(bt=x.toneMapping);let gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pt=gt!==void 0?gt.length:0,He=G.get(j),yt=p.state.lights;if(je===!0&&(te===!0||T!==_)){let Jt=T===_&&j.id===b;oe.setState(j,T,Jt)}let ot=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==yt.state.version||He.outputColorSpace!==Fe||V.isBatchedMesh&&He.batching===!1||!V.isBatchedMesh&&He.batching===!0||V.isBatchedMesh&&He.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&He.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&He.instancing===!1||!V.isInstancedMesh&&He.instancing===!0||V.isSkinnedMesh&&He.skinning===!1||!V.isSkinnedMesh&&He.skinning===!0||V.isInstancedMesh&&He.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&He.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&He.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&He.instancingMorph===!1&&V.morphTexture!==null||He.envMap!==De||j.fog===!0&&He.fog!==pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==oe.numPlanes||He.numIntersection!==oe.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==qe||He.morphTargets!==Ge||He.morphNormals!==tt||He.morphColors!==ht||He.toneMapping!==bt||He.morphTargetsCount!==pt)&&(ot=!0):(ot=!0,He.__version=j.version);let tn=He.currentProgram;ot===!0&&(tn=Ht(j,k,V));let Zi=!1,nn=!1,Ws=!1,Mt=tn.getUniforms(),dn=He.uniforms;if(B.useProgram(tn.program)&&(Zi=!0,nn=!0,Ws=!0),j.id!==b&&(b=j.id,nn=!0),Zi||_!==T){B.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",T.projectionMatrix),Mt.setValue(P,"viewMatrix",T.matrixWorldInverse);let Qt=Mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(P,ge.setFromMatrixPosition(T.matrixWorld)),X.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,nn=!0,Ws=!0)}if(V.isSkinnedMesh){Mt.setOptional(P,V,"bindMatrix"),Mt.setOptional(P,V,"bindMatrixInverse");let Jt=V.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Mt.setValue(P,"boneTexture",Jt.boneTexture,Z))}V.isBatchedMesh&&(Mt.setOptional(P,V,"batchingTexture"),Mt.setValue(P,"batchingTexture",V._matricesTexture,Z),Mt.setOptional(P,V,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",V._indirectTexture,Z),Mt.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",V._colorsTexture,Z));let pn=$.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ce.update(V,$,tn),(nn||He.receiveShadow!==V.receiveShadow)&&(He.receiveShadow=V.receiveShadow,Mt.setValue(P,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(dn.envMap.value=De,dn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),nn&&(Mt.setValue(P,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&oi(dn,Ws),pe&&j.fog===!0&&ne.refreshFogUniforms(dn,pe),ne.refreshMaterialUniforms(dn,j,K,se,p.state.transmissionRenderTarget[T.id]),zs.upload(P,un(He),dn,Z)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zs.upload(P,un(He),dn,Z),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Mt.setValue(P,"center",V.center),Mt.setValue(P,"modelViewMatrix",V.modelViewMatrix),Mt.setValue(P,"normalMatrix",V.normalMatrix),Mt.setValue(P,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Jt=j.uniformsGroups;for(let Qt=0,ul=Jt.length;Qt<ul;Qt++){let bi=Jt[Qt];Se.update(bi,tn),Se.bind(bi,tn)}}return tn}function oi(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Hs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,k,$){let j=G.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),G.get(T.texture).__webglTexture=k,G.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let $=G.get(T);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0};let Zr=P.createFramebuffer();this.setRenderTarget=function(T,k=0,$=0){C=T,E=k,I=$;let j=!0,V=null,pe=!1,Ce=!1;if(T){let De=G.get(T);if(De.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(De.__webglFramebuffer===void 0)Z.setupRenderTarget(T);else if(De.__hasExternalTextures)Z.rebindTextures(T,G.get(T.texture).__webglTexture,G.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(De.__boundDepthTexture!==Ge){if(Ge!==null&&G.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(T)}}let We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ce=!0);let qe=G.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?V=qe[k][$]:V=qe[k],pe=!0):T.samples>0&&Z.useMultisampledRTT(T)===!1?V=G.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?V=qe[$]:V=qe,w.copy(T.viewport),D.copy(T.scissor),F=T.scissorTest}else w.copy(we).multiplyScalar(K).floor(),D.copy(Ne).multiplyScalar(K).floor(),F=Ee;if($!==0&&(V=Zr),B.bindFramebuffer(P.FRAMEBUFFER,V)&&j&&B.drawBuffers(T,V),B.viewport(w),B.scissor(D),B.setScissorTest(F),pe){let De=G.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,De.__webglTexture,$)}else if(Ce){let De=k;for(let We=0;We<T.textures.length;We++){let qe=G.get(T.textures[We]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+We,qe.__webglTexture,$,De)}}else if(T!==null&&$!==0){let De=G.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,De.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(T,k,$,j,V,pe,Ce,Fe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=G.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){B.bindFramebuffer(P.FRAMEBUFFER,De);try{let We=T.textures[Fe],qe=We.format,Ge=We.type;if(!X.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-j&&$>=0&&$<=T.height-V&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Fe),P.readPixels(k,$,j,V,Ie.convert(qe),Ie.convert(Ge),pe))}finally{let We=C!==null?G.get(C).__webglFramebuffer:null;B.bindFramebuffer(P.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,k,$,j,V,pe,Ce,Fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=G.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(k>=0&&k<=T.width-j&&$>=0&&$<=T.height-V){B.bindFramebuffer(P.FRAMEBUFFER,De);let We=T.textures[Fe],qe=We.format,Ge=We.type;if(!X.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.bufferData(P.PIXEL_PACK_BUFFER,pe.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Fe),P.readPixels(k,$,j,V,Ie.convert(qe),Ie.convert(Ge),0);let ht=C!==null?G.get(C).__webglFramebuffer:null;B.bindFramebuffer(P.FRAMEBUFFER,ht);let bt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hu(P,bt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pe),P.deleteBuffer(tt),P.deleteSync(bt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,$=0){let j=Math.pow(2,-$),V=Math.floor(T.image.width*j),pe=Math.floor(T.image.height*j),Ce=k!==null?k.x:0,Fe=k!==null?k.y:0;Z.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,Ce,Fe,V,pe),B.unbindTexture()};let Jr=P.createFramebuffer(),r1=P.createFramebuffer();this.copyTextureToTexture=function(T,k,$=null,j=null,V=0,pe=null){pe===null&&(V!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=V,V=0):pe=0);let Ce,Fe,De,We,qe,Ge,tt,ht,bt,gt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if($!==null)Ce=$.max.x-$.min.x,Fe=$.max.y-$.min.y,De=$.isBox3?$.max.z-$.min.z:1,We=$.min.x,qe=$.min.y,Ge=$.isBox3?$.min.z:0;else{let pn=Math.pow(2,-V);Ce=Math.floor(gt.width*pn),Fe=Math.floor(gt.height*pn),T.isDataArrayTexture?De=gt.depth:T.isData3DTexture?De=Math.floor(gt.depth*pn):De=1,We=0,qe=0,Ge=0}j!==null?(tt=j.x,ht=j.y,bt=j.z):(tt=0,ht=0,bt=0);let pt=Ie.convert(k.format),He=Ie.convert(k.type),yt;k.isData3DTexture?(Z.setTexture3D(k,0),yt=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Z.setTexture2DArray(k,0),yt=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(k,0),yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);let ot=P.getParameter(P.UNPACK_ROW_LENGTH),tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Zi=P.getParameter(P.UNPACK_SKIP_PIXELS),nn=P.getParameter(P.UNPACK_SKIP_ROWS),Ws=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,We),P.pixelStorei(P.UNPACK_SKIP_ROWS,qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ge);let Mt=T.isDataArrayTexture||T.isData3DTexture,dn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let pn=G.get(T),Jt=G.get(k),Qt=G.get(pn.__renderTarget),ul=G.get(Jt.__renderTarget);B.bindFramebuffer(P.READ_FRAMEBUFFER,Qt.__webglFramebuffer),B.bindFramebuffer(P.DRAW_FRAMEBUFFER,ul.__webglFramebuffer);for(let bi=0;bi<De;bi++)Mt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,G.get(T).__webglTexture,V,Ge+bi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,G.get(k).__webglTexture,pe,bt+bi)),P.blitFramebuffer(We,qe,Ce,Fe,tt,ht,Ce,Fe,P.DEPTH_BUFFER_BIT,P.NEAREST);B.bindFramebuffer(P.READ_FRAMEBUFFER,null),B.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||G.has(T)){let pn=G.get(T),Jt=G.get(k);B.bindFramebuffer(P.READ_FRAMEBUFFER,Jr),B.bindFramebuffer(P.DRAW_FRAMEBUFFER,r1);for(let Qt=0;Qt<De;Qt++)Mt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,V,Ge+Qt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,V),dn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jt.__webglTexture,pe,bt+Qt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jt.__webglTexture,pe),V!==0?P.blitFramebuffer(We,qe,Ce,Fe,tt,ht,Ce,Fe,P.COLOR_BUFFER_BIT,P.NEAREST):dn?P.copyTexSubImage3D(yt,pe,tt,ht,bt+Qt,We,qe,Ce,Fe):P.copyTexSubImage2D(yt,pe,tt,ht,We,qe,Ce,Fe);B.bindFramebuffer(P.READ_FRAMEBUFFER,null),B.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else dn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(yt,pe,tt,ht,bt,Ce,Fe,De,pt,He,gt.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(yt,pe,tt,ht,bt,Ce,Fe,De,pt,gt.data):P.texSubImage3D(yt,pe,tt,ht,bt,Ce,Fe,De,pt,He,gt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,pe,tt,ht,Ce,Fe,pt,He,gt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,pe,tt,ht,gt.width,gt.height,pt,gt.data):P.texSubImage2D(P.TEXTURE_2D,pe,tt,ht,Ce,Fe,pt,He,gt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ot),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Zi),P.pixelStorei(P.UNPACK_SKIP_ROWS,nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ws),pe===0&&k.generateMipmaps&&P.generateMipmap(yt),B.unbindTexture()},this.initRenderTarget=function(T){G.get(T).__webglFramebuffer===void 0&&Z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Z.setTextureCube(T,0):T.isData3DTexture?Z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Z.setTexture2DArray(T,0):Z.setTexture2D(T,0),B.unbindTexture()},this.resetState=function(){E=0,I=0,C=null,B.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Yi={};Wc(Yi,{AV:()=>Bt,GL_AV:()=>Bc,RODA:()=>J2,RUIDO:()=>In,V:()=>Vt,agua:()=>e3,arvore:()=>a3,aviao:()=>Oc,bosque:()=>d3,caixas:()=>ju,ceu:()=>$2,chao:()=>t3,clamp:()=>cn,comAv:()=>$u,cortina:()=>u3,fachada:()=>n3,fatias:()=>ll,fumaca:()=>Qu,funde:()=>zc,junta:()=>qi,luz:()=>Si,luzGuia:()=>j2,mat:()=>Xi,mergeGeometries:()=>Mi,mix:()=>Zu,mt:()=>Vn,palmeiras:()=>o3,pinta:()=>kn,pista:()=>c3,planta:()=>l3,poeSombra:()=>Q2,pontos:()=>h3,predio:()=>r3,quadras:()=>s3,recebeSombra:()=>K2,silhueta:()=>Ju,sm:()=>Vs,sombra:()=>f3,sorte:()=>ri,tela:()=>jt});function Mi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new it,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Yu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let g=Yu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Yu(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Dt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Vt=(...i)=>new U(...i),cn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Vs=(i,e,t)=>(t=cn((t-i)/(e-i)),t*t*(3-2*t)),Zu=(i,e,t)=>i+(e-i)*t,ri=i=>()=>((i=Math.imul(i^i>>>15,2246822519)^Math.imul(i^i>>>13,3266489917))>>>0)/4294967296,Xi=(i,e={})=>new kt({color:i,roughness:.7,metalness:0,...e}),jt=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new gr(n);return s.colorSpace=zt,s.anisotropy=8,s},In=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;{let i="shadowmap_pars_fragment",e=Je[i],t=e.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),n=e.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",t);t>0&&n>t&&(Je[i]=e.slice(0,t)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,sf=fract(sp),sb=(floor(sp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(tx.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,sb+tx,shadowCoord.z),sf.x),sf.y);
`+e.slice(n))}function kn(i,e,t){i=i.index?i.toNonIndexed():i,t&&i.applyMatrix4(t),i.deleteAttribute("uv"),i.computeVertexNormals();let n=new ze(e),s=i.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r.set([n.r,n.g,n.b],o*3);return i.setAttribute("color",new Dt(r,3)),i}var Vn=(i=0,e=0,t=0,n=0,s=0,r=0,o=1)=>new at().compose(Vt(i,e,t),new en().setFromEuler(new an(n,s,r)),Array.isArray(o)?Vt(...o):Vt(o,o,o)),qi=(i,e={})=>new et(Mi(i),new kt({vertexColors:!0,roughness:.75,...e}));function ol(i){let e=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],t=e.length,n=[],s=[];i.forEach(a=>e.forEach(([l,c])=>{let h=l*a.c,u=c*a.e;n.push(...a.v?[a.x+u,a.y,a.z-h]:[a.x,a.y+u,a.z-h])}));for(let a=0;a<i.length-1;a++)for(let l=0;l<t;l++){let c=a*t+l,h=a*t+(l+1)%t;s.push(c,h,c+t,h,h+t,c+t)}let r=(i.length-1)*t;for(let a=1;a<t-1;a++)s.push(r,r+a,r+a+1,0,a+1,a);let o=new it;return o.setAttribute("position",new Ue(n,3)),o.setIndex(s),o.computeVertexNormals(),o}var al=()=>al.t??=jt(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.25,"#ffffffb0"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,64,64)}),Si=(i,e=.1)=>{let t=new On(new Qn({map:al(),color:i,blending:ii,transparent:!0,depthWrite:!1}));return t.scale.setScalar(e),t};function Oc({ca:i="#205B5B",cb:e="#E2AE53",nome:t="SAES",q:n=1}={}){let s=new Et,r=56,o=2.1,a=.13,l=_=>{let w=cn(_/.13),D=cn((1-_)/.3);return a*Math.pow(Math.sin(Math.PI/2*w),.62)*(1-.93*Math.pow(1-D,1.7))},c=[];for(let _=0;_<=r;_++){let w=_/r;c.push(new ue(Math.max(8e-4,l(1-w)),-o/2+o*w))}let h=new Rs(c,40);h.rotateX(Math.PI/2);let u=h.attributes.position;for(let _=0;_<u.count;_++){let w=(u.getZ(_)+o/2)/o;w<.3&&u.setY(_,u.getY(_)+Math.pow(1-w/.3,1.6)*.085)}h.computeVertexNormals();let f=jt(1024*n,2560*n,(_,w,D)=>{_.scale(n,n),w/=n,D/=n,_.fillStyle="#f7f8f8",_.fillRect(0,0,w,D),_.fillStyle="#c9d2d4",_.fillRect(0,0,w*.09,D),_.fillRect(w*.91,0,w*.09,D);for(let F of[1,-1]){let O=H=>w*(F>0?H:1-H);_.fillStyle=i,_.beginPath(),_.moveTo(O(.15),D*.2),_.lineTo(O(.2),D*.12),_.lineTo(O(.205),D),_.lineTo(O(.1),D),_.fill(),_.fillStyle=e,_.fillRect(Math.min(O(.21),O(.223)),D*.13,w*.013,D),_.fillStyle="#1b2b33";for(let H=0;H<44;H++)H===13||H===30||(_.beginPath(),_.roundRect(O(.303)-11,D*(.17+H*.0148),22,17,7),_.fill());_.strokeStyle="#9aa8ab",_.lineWidth=3;for(let H of[.125,.36,.61,.83])_.strokeRect(Math.min(O(.24),O(.34)),D*H,w*.1,D*.022);_.save(),_.translate(O(.375),D*.235),_.rotate(F*Math.PI/2),_.fillStyle=i,_.font='700 118px "Exo 2","Trebuchet MS",sans-serif',_.textAlign=F>0?"left":"right",_.textBaseline="middle",_.fillText(t,0,0),_.restore()}_.fillStyle="#0f1d24";for(let[F,O]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]])_.beginPath(),_.moveTo(w*F,D*.058),_.lineTo(w*O,D*.058),_.lineTo(w*(O+(O>.5?-.006:.006)*0),D*.082),_.lineTo(w*F,D*.082),_.fill()}),d=new et(h,new kt({map:f,roughness:.28,metalness:.05}));s.add(d);let g=Xi("#eef1f2",{roughness:.35,metalness:.1}),v=Xi(i,{roughness:.35}),m=Xi(e,{roughness:.35,metalness:.2}),p=Xi("#20282c",{roughness:.6}),S=Xi("#aeb9bd",{roughness:.3,metalness:.6}),y=(_,w,D=s)=>{let F=new et(_,w);return D.add(F),F},x=[],R=[];for(let _ of[1,-1]){let w=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*_,y:-.045,z:.13,c:.4,e:.05},{x:1.02*_,y:.03,z:-.27,c:.15,e:.02},{x:1.07*_,y:.045,z:-.31,c:.11,e:.014}];y(ol(_>0?w:w.map(Ee=>Ee)),g).material.side=Ct,y(ol([{x:1.07*_,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*_,y:.17,z:-.4,c:.06,e:.01,v:1}]),m).material.side=Ct,y(ol([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*_,y:.13,z:-.95,c:.1,e:.012}]),g);let D=new Et;D.position.set(.34*_,-.045,-.25),D.rotation.y=.3*_;let F=y(new vt(.52,.012,.1),g,D);F.position.z=-.05,s.add(D),x.push(D);let O=new Et;O.position.set(.4*_,-.015,-.12),O.rotation.y=.32*_;let H=y(new vt(.3,.008,.07),S,O);H.position.z=-.035,s.add(O),R.push(O);let W=new Et;W.position.set(.36*_,-.135,.2),s.add(W);let se=[[0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(Ee=>new ue(...Ee)),K=new Rs(se,28);K.rotateX(Math.PI/2),y(K,v,W).material.side=Ct;let de=y(new Fi(.066,.009,10,28),S,W);de.position.z=.147;let ae=new Et;ae.position.z=.12;for(let Ee=0;Ee<14;Ee++){let Ze=y(new vt(.012,.052,.004),S,ae);Ze.position.set(-Math.sin(Ee*.4488)*.03,Math.cos(Ee*.4488)*.03,0),Ze.rotation.z=Ee*.4488,Ze.rotateY(.6)}y(new Li(.018,.04,12).rotateX(Math.PI/2),m,ae);let we=y(new yr(.058,24),p,W);we.position.z=.105,W.add(ae),(s.userData.fans??=[]).push(ae),y(new vt(.012,.075,.26),g,W).position.set(0,.085,-.04)}for(let[_,w,D]of[[0,.3,v],[.3,.42,m]]){let F=O=>({x:0,y:.09+O,z:-.6-O*.72,c:.32-O*.36,e:.03-O*.03,v:1});y(ol([F(_),F(w)]),D).material.side=Ct}let E=new Et;s.add(E);let I=(_,w,D,F)=>{let O=y(new Tt(F,F,.026,18).rotateZ(Math.PI/2),p,E);O.position.set(_,w,D),y(new Tt(F*.5,F*.5,.028,12).rotateZ(Math.PI/2),S,E).position.copy(O.position)};for(let _ of[1,-1]){y(new Tt(.012,.012,.15,8),S,E).position.set(.17*_,-.145,-.1);for(let F of[-.022,.022])for(let O of[-.055,-.145])I(.17*_+F,-.212,O,.032);y(new vt(.05,.012,.1),S,E).position.set(.17*_,-.212,-.1)}y(new Tt(.009,.009,.13,8),S,E).position.set(0,-.16,.7),I(-.018,-.218,.7,.026),I(.018,-.218,.7,.026);let C=[Si("#ff4038",.12),Si("#35e07a",.12),Si("#fff",.2),Si("#ff3b30",.13),Si("#fff3d0",.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((_,w)=>{C[w].position.set(..._),s.add(C[w])}),s.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),s.userData.estado=(_,{gear:w=0,flap:D=0,spoil:F=0,farol:O=0}={})=>{E.visible=w>.02,E.scale.set(1,Math.max(.02,w),1),E.position.y=(1-w)*-.05,x.forEach(H=>H.rotation.x=-D*.55),R.forEach(H=>H.rotation.x=F*.95),s.userData.fans.forEach(H=>H.rotation.z=_*23),C[2].visible=_*1.1%1<.09,C[3].visible=(_+.4)*1.1%1<.1,C[4].visible=O>.1};let b=new Et;return b.add(s),b.userData=s.userData,b}var J2=.244;function $2(i,e,t,n,s){let r=new At({side:Ut,depthWrite:!1,uniforms:{a:{value:new ze(i)},b:{value:new ze(e)},c:{value:new ze(t)},s:{value:n},k:{value:new ze(s)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:In+`varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new et(new En(900,40,24),r);return o.frustumCulled=!1,o.renderOrder=5,o}var Bt={p:{value:new ft(0,99,-99,0)},r:{value:new ft(0,99,-99,0)},s:{value:null},l:{value:Vt(0,1,0)},e:{value:3.3},h:{value:-9}},Ju=()=>Bt.s.value??=jt(256,256,(i,e)=>{i.fillStyle="#000",i.fillRect(0,0,e,e),i.filter="blur(1.6px)",i.fillStyle="#fff",i.translate(128,128),i.beginPath(),i.ellipse(0,0,8.5,98,0,0,7),i.fill();for(let t of[1,-1])i.beginPath(),i.moveTo(0,-26),i.lineTo(t*100,22),i.lineTo(t*102,34),i.lineTo(t*26,24),i.lineTo(0,30),i.fill(),i.beginPath(),i.moveTo(0,76),i.lineTo(t*37,92),i.lineTo(t*37,99),i.lineTo(0,96),i.fill(),i.beginPath(),i.ellipse(t*34,-12,6.5,14,0,0,7),i.fill()}),Bc=`uniform vec4 avP,avR;uniform sampler2D avS;uniform vec3 avL;uniform float avE,avH;float silh(vec2 d,float a,float e){float c=cos(a),s=sin(a);vec2 q=vec2(d.x*c-d.y*s,-(d.x*s+d.y*c))/e+.5;return any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))?0.:texture2D(avS,vec2(q.x,1.-q.y)).r;}
/* sobre copas e telhados baixos, projeta no ch\xE3o pelo olhar da c\xE2mera: o contorno do avi\xE3o n\xE3o se quebra */
vec3 avQ(vec3 w){vec3 d=w-cameraPosition;return avH<-1.||w.y>4.5||d.y>-.001?w:cameraPosition+d*((avH-cameraPosition.y)/d.y);}
float sombraAv(vec3 w){return w.y>avP.y-.7?0.:silh(w.xz+avL.xz*((avP.y-w.y)/avL.y)-avP.xz,avP.w,avE);}float reflAv(vec3 w,vec3 R){return R.y<.02?0.:silh(w.xz+R.xz*((avR.y-w.y)/R.y)-avR.xz,avR.w,3.1);}`,$u=i=>{i.uniforms.avP=Bt.p,i.uniforms.avR=Bt.r,i.uniforms.avS=Bt.s,i.uniforms.avL=Bt.l,i.uniforms.avE=Bt.e,i.uniforms.avH=Bt.h},K2=i=>{let e=new Set;i.traverse(t=>{if(t.isMesh)for(let n of[].concat(t.material)){if(!n.isMeshStandardMaterial||e.has(n))continue;e.add(n);let s=n.onBeforeCompile,r=n.customProgramCacheKey(),o=Object.hasOwn(n,"customProgramCacheKey");n.onBeforeCompile=function(a,l){if(s?.call(n,a,l),a.fragmentShader.includes("avP"))return;$u(a),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 avW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
avW=(modelMatrix*w).xyz;}`);let c=!a.fragmentShader.includes("#include <aomap_fragment>");a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 avW;`+Bc),c||(a.fragmentShader=a.fragmentShader.replace("#include <aomap_fragment>",`{float sb=1.-.75*sombraAv(avQ(avW));reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;}
#include <aomap_fragment>`)),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=1.-"+(c?".70":".56")+`*sombraAv(avQ(avW));
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>(o?r:s?.toString()||"")+"_av"}})},j2=(i,e,t,n=0,s=0)=>{i.updateMatrixWorld();let r=e.clone().project(i),o=Vt(cn(r.x+(i.aspect>.8?Zu(-.22,.24,Vs(.35,-.25,r.y)):0),-.6,.6),cn(Math.min(t,r.y-.26),-.84,0),.5).unproject(i).sub(i.position),a=o.y<-1e-4?(n-i.position.y)/o.y:1e4,l=Math.hypot(o.x,o.z),c=cn(l*a,s,60)/l;return Vt(e.x-i.position.x-o.x*c,e.y-n,e.z-i.position.z-o.z*c).divideScalar(e.y-n)},Q2=(i,e,t,n=3.3,s=-9)=>{Ju(),Bt.h.value=s,Bt.e.value=n,Bt.p.value.set(i.x,i.y,i.z,e),Bt.l.value.copy(t)};function e3(i,e,t,n,s,r){let o=new At({uniforms:{t:{value:0},f:{value:new ze(i)},r:{value:new ze(e)},s:{value:t},k:{value:new ze(n)},n:{value:new ze(s)},l:{value:r},avP:Bt.p,avR:Bt.r,avS:Bt.s,avL:Bt.l,avE:Bt.e,avH:Bt.h},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:In+Bc+`varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);float sb=sombraAv(w+vec3(N.x,0.,N.z)*.5);q*=1.-.52*sb;q+=(1.-sb)*(k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12);q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return new et(new _n(1800,1800).rotateX(-Math.PI/2),o)}function t3(i,e,t,n,s=0){let r=new Es(new Ui(i.map(c=>new ue(c[0],-c[1]))).getPoints(i.length*7)),o=new Rr(r,{depth:e,bevelEnabled:!0,bevelSize:1.1,bevelThickness:e*.6,bevelSegments:2,curveSegments:4});o.rotateX(-Math.PI/2),o.translate(0,s-e*1.6,0);let a=Xi(t,{roughness:1});a.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xyz;`),c.uniforms.ld={value:new ze(n)},c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;uniform vec3 ld;`+In).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep(`+(s-e*.42).toFixed(3)+","+(s-e*.03).toFixed(3)+",wq.y));")},a.customProgramCacheKey=()=>"chao"+e+"_"+s;let l=new et(o,a);return l.receiveShadow=!0,l}function Ku(){return Ku.t??=jt(2048,512,i=>{let e=[["CAF\xC9","#1f4a3a","#f4ead2"],["BOOKS","#6b1f24","#f6e2b0"],["FASHION","#17181a","#ffffff"],["DELI","#c23a1e","#fff6dd"],["FLOWERS","#3d6b3a","#ffe9f0"],["PIZZA","#a81c22","#fff"],["ELECTRONICS","#123a6b","#dff0ff"],["BAKERY","#8a5a2a","#fff3da"]],t=ri(21);e.forEach(([n,s,r],o)=>{let a=o*256;i.save(),i.beginPath(),i.rect(a,0,256,512),i.clip(),i.fillStyle=s,i.fillRect(a,0,256,120),i.fillStyle="#0003",i.fillRect(a,104,256,16),i.fillStyle=r,i.font="700 62px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,a+128,56,224);let l=i.createLinearGradient(0,120,0,512);l.addColorStop(0,"#f6dfae"),l.addColorStop(.5,"#c99f66"),l.addColorStop(1,"#6b4c2e"),i.fillStyle=o===6?"#1b2a3a":o===2?"#d9d3c8":l,i.fillRect(a,120,256,392),i.fillStyle="#fff4cf";for(let h=0;h<5;h++)i.beginPath(),i.arc(a+28+h*50,146,8,0,7),i.fill(),i.fillRect(a+27+h*50,120,2,22);let c=(h,u,f,d)=>{i.fillStyle=d,i.beginPath(),i.roundRect(h-f*.13,u-f*.8,f*.26,f*.8,f*.1),i.fill(),i.fillStyle="#8a5c42",i.beginPath(),i.arc(h,u-f*.9,f*.1,0,7),i.fill()};if(o===1||o===6||o===7||o===3)for(let h=0;h<3;h++){let u=236+h*82;i.fillStyle=o===6?"#0c141c":"#5a3c22",i.fillRect(a+10,u,236,8);for(let f=0;f<14;f++){let d=22+t()*34,g=11+t()*4;if(o===6){if(f%3)continue;i.fillStyle=["#58c4ff","#ff7a5c","#8affc1","#ffd86b"][f/3&3],i.fillRect(a+14+f*16.6,u-46,42,34),i.fillStyle="#fff6",i.fillRect(a+18+f*16.6,u-42,16,8)}else o===7?(i.fillStyle=["#d99a4e","#b9742c","#eec27f"][f%3],i.beginPath(),i.ellipse(a+22+f*16.4,u-9,10,9,0,0,7),i.fill()):(i.fillStyle=`hsl(${t()*360|0} ${o===3?70:42}% ${36+t()*26}%)`,i.fillRect(a+14+f*16.4,u-d,g,d))}}if(o===2)for(let h=0;h<4;h++){let u=a+40+h*58;i.fillStyle=["#7b2f2b","#20406e","#e0b04a","#205B5B"][h],i.beginPath(),i.moveTo(u-20,300),i.lineTo(u+20,300),i.lineTo(u+15,372),i.lineTo(u+25,440),i.lineTo(u-25,440),i.lineTo(u-15,372),i.fill(),i.fillStyle="#b9b2a6",i.fillRect(u-4,276,8,26),i.beginPath(),i.arc(u,266,13,0,7),i.fill(),i.fillRect(u-3,440,6,46)}if(o===4)for(let h=0;h<70;h++)i.fillStyle=["#e24a68","#ffd23f","#f6f1ff","#c13fd0","#ff8a3d"][h%5],i.beginPath(),i.arc(a+14+t()*228,330+t()*130,6+t()*9,0,7),i.fill(),h%4===0&&(i.fillStyle="#3f7a35",i.fillRect(a+14+t()*228,360+t()*100,5,40));if(o===0||o===5){for(let h=0;h<3;h++)i.fillStyle="#4a2f1c",i.fillRect(a+26+h*80,402,48,7),i.fillRect(a+47+h*80,408,6,74);for(let h=0;h<5;h++)c(a+30+h*49,470+h%2*14,150,["#2f4a6b","#7b2f2b","#51603e","#23282d","#c9b48c"][h])}else for(let h=0;h<2;h++)c(a+70+h*110,500,170,["#2a2e35","#6b3c34"][h]);i.fillStyle="#0004",i.fillRect(a,488,256,24),i.restore()})})}function n3(i={value:.3},{esc:e=1,sol:t=Vt(-.7,.4,-.5),tinta:n="#ffc987",loja:s=0}={}){let r=new kt({roughness:.86,metalness:0});return r.onBeforeCompile=o=>{o.uniforms.uL=i,o.uniforms.uT={value:new ze(n)},o.uniforms.uS={value:t.clone().normalize()},o.uniforms.uE={value:e},o.uniforms.uJ={value:s},s&&(o.uniforms.uV={value:Ku()}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${s?"uniform sampler2D uV;":""}${In}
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
totalEmissiveRadiance+=cAce*ace*1.15;`).replace("#include <aomap_fragment>","{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}")},r.customProgramCacheKey=()=>"fachada"+(s?1:0),r}function ju(i,e){let t=new ei(new vt(1,1,1),e,i.length),n=new xt,s=new ze;return i.forEach((r,o)=>{n.position.set(r.x,r.y+r.h/2,r.z),n.rotation.set(0,r.r||0,0),n.scale.set(r.w,r.h,r.d),n.updateMatrix(),t.setMatrixAt(o,n.matrix),t.setColorAt(o,s.set(r.c))}),t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,t}function ll(i,e,t,n=s=>s.z){let s=new Et,r=new Map;return i.forEach(o=>{let a=Math.floor(n(o)/e);r.has(a)||r.set(a,[]),r.get(a).push(o)}),[...r.keys()].sort((o,a)=>o-a).forEach(o=>{let a=t(r.get(o).sort((l,c)=>n(l)-n(c)));for(let l of[].concat(a))l.computeBoundingSphere?.(),l.frustumCulled=!0,s.add(l)}),s}var i3=new Fn({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2}),s3=(i,e,t=10,n=!0)=>ll(i,t,s=>{let r=ju(s,e);if(!n)return r;let o=new ei(r.geometry,i3,s.length);return o.instanceMatrix=r.instanceMatrix,o.renderOrder=-1,[r,o]});function r3(i,e,t,n,s,r,o,a,l,c=0,h=1,u=0){let f=u,d=r,g=o,v=Math.cos(c),m=Math.sin(c),p=(b,_)=>[n+b*v+_*m,s-b*m+_*v],S=(b,_,w,D,F,O,H)=>{let[W,se]=p(b,_);e.push({x:W,y:w,z:se,w:D,d:F,h:O,c:H,r:c})},y=new ze(l),x=y.b>y.r+.012,R=x?a>9*h&&t()>.6?2:1:a>9*h?3:a>5*h?2:1,E=x?"#59656a":"#"+y.clone().lerp(new ze("#e8e0d0"),.45).getHexString();for(let b=0;b<R;b++){let _=R===1?a:a*[.56,.28,.16][b]/(R===2?.84:1);i.push({x:n,y:f,z:s,w:d,d:g,h:_,c:l,r:c}),f+=_,x||(S(0,0,f-.1*h,d+.15*h,g+.15*h,.07*h,E),S(0,0,f-.03*h,d+.23*h,g+.23*h,.05*h,E));for(let w of[1,-1])S(w*(d/2-.03*h),0,f,.06*h,g,.16*h,E),S(0,w*(g/2-.03*h),f,d,.06*h,.16*h,E);b<R-1&&(d*=.78,g*=.78)}let I=e.length,C=t();S(d*.12,-g*.1,f,d*.4,g*.36,(.3+C*.35)*h,"#8d8a83");for(let b=0;b<3;b++)S((t()-.5)*d*.7,(t()-.5)*g*.7,f,(.16+t()*.2)*h,(.14+t()*.16)*h,(.1+t()*.14)*h,t()>.5?"#a7adac":"#767c7d");C>.6&&S(-d*.22,g*.2,f,d*.18,g*.18,.36*h,"#6d7a7c"),a>8*h&&C>.35&&(S(0,0,f,.05*h,.05*h,a*.15,"#c5cccd"),S(0,0,f,.12*h,.12*h,a*.05,"#aab2b3"));for(let b=I+1;b<e.length;b++)e[b].mi=1;return f}var Qu=()=>Qu.t??=jt(128,128,i=>{let e=i.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"#fffc"),e.addColorStop(.5,"#fff5"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,128,128)});function zc(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map,n=[];i.traverseVisible(r=>{if(r.isMesh&&!r.isInstancedMesh&&!Array.isArray(r.material)){let o=(r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone()).applyMatrix4(e.clone().multiply(r.matrixWorld));for(let c of Object.keys(o.attributes))["position","normal","uv","color"].includes(c)||o.deleteAttribute(c);let a=r.material,l=a.map?a.uuid:[a.color?.getHex(),a.roughness,a.metalness,a.side,a.vertexColors,a.emissive?.getHex(),!!o.attributes.uv].join();t.has(l)||t.set(l,{m:a,l:[]}),t.get(l).l.push(o)}else r.isSprite&&n.push(r)});let s=new Et;for(let{m:r,l:o}of t.values()){let a=new et(Mi(o),r);a.castShadow=a.receiveShadow=!0,s.add(a)}for(let r of n){let o=new On(r.material);r.getWorldPosition(o.position).applyMatrix4(e),o.scale.copy(r.scale),s.add(o)}return s.position.copy(i.position),s.quaternion.copy(i.quaternion),s.scale.copy(i.scale),s}function o3(i){let e=jt(256,64,(l,c,h)=>{let u=ri(4);l.strokeStyle="#cfd6a8",l.lineWidth=3,l.beginPath(),l.moveTo(0,h/2),l.lineTo(c-6,h/2),l.stroke();for(let f=0;f<60;f++){let d=f/60,g=(h/2-2)*Math.sin(Math.PI*Math.min(1,.12+d*.92))**.6,v=150+u()*90|0;l.strokeStyle=`rgb(${v},${v},${v})`,l.lineWidth=2.6;for(let m of[1,-1])l.beginPath(),l.moveTo(d*c,h/2),l.quadraticCurveTo(d*c+9,h/2+m*g*.5,d*c+20,h/2+m*g),l.stroke()}}),t=[],n=[],s=[],r=ri(5);for(let l=0;l<24;l++){let c=l*2.399,h=.95-1.55*(l/24)+r()*.12,u=[];for(let f=0;f<=5;f++){let d=f/5,g=1.12*d;u.push(Vt(g*Math.cos(h*(1-d*.6)),g*Math.sin(h)*.75-.7*d*d*d,0))}for(let f=0;f<5;f++)for(let d of[1,-1]){let g=u[f],v=u[f+1],m=.115,p=(x,R,E)=>{let I=Vt(x.x,x.y-Math.abs(E)*.42,E*m).applyAxisAngle(Vt(0,1,0),c);t.push(I.x+.02,I.y+2.02,I.z);let C=Vt(-.25,1,E*.5).applyAxisAngle(Vt(0,1,0),c).normalize();n.push(C.x,C.y,C.z),s.push(R,.5+E*.5)},S=f/5,y=(f+1)/5;p(g,S,0),p(v,y,0),p(v,y,d),p(g,S,0),p(v,y,d),p(g,S,d)}}let o=new it;o.setAttribute("position",new Ue(t,3)),o.setAttribute("normal",new Ue(n,3)),o.setAttribute("uv",new Ue(s,2));let a=[];for(let l=0;l<9;l++){let c=l*.225,h=.058-.0022*l+.012*(l===0);a.push(kn(new Tt(h*.9,h*1.06,.225,8),l%2?"#8f7a5c":"#9b8767",Vn(.02*Math.sin(c),c+.112,0)))}for(let l=0;l<6;l++)a.push(kn(new En(.05,6,5),"#7a5a2c",Vn(Math.cos(l)*.07,1.95,Math.sin(l)*.07)));return ll(i,24,l=>[[o,new kt({map:e,alphaTest:.4,side:Ct,roughness:.8,color:"#a6c574"})],[Mi(a),new kt({vertexColors:!0,roughness:.95})]].map(([c,h])=>{let u=new ei(c,h,l.length),f=new xt;return l.forEach(([d,g,v,m],p)=>{f.position.set(d,g,v),f.rotation.set(.04*Math.sin(p*3),p*2.4,.05*Math.cos(p*5)),f.scale.setScalar(m),f.updateMatrix(),u.setMatrixAt(p,f.matrix)}),u.castShadow=!0,u}),l=>l[2])}function a3(){return Mi([kn(new Tt(.05,.08,.6,6),"#6b5238",Vn(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([i,e,t,n],s)=>kn(new Cs(n,1),["#3d6b35","#4b7c3c","#457438","#568744"][s],Vn(i,e,t,s,s*2,0,[1,.86,1])))])}function l3(i,e){let t=new ei(i,new kt({vertexColors:!0,roughness:.95,side:Ct}),e.length),n=new xt;return e.forEach(([s,r,o,a],l)=>{n.position.set(s,r,o),n.rotation.y=l*2.4,n.scale.setScalar(a),n.updateMatrix(),t.setMatrixAt(l,n.matrix)}),t.castShadow=!0,t.frustumCulled=!1,t}function c3(i,e,t){let n=new Et,s=new kt({roughness:.8});s.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float bor,pin;${In}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(i/2).toFixed(1)}-abs(wq.y),W=${(e/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));`)},s.customProgramCacheKey=()=>"pista"+i+"_"+e;let r=new et(new _n(e,i).rotateX(-Math.PI/2),s);r.receiveShadow=!0,n.add(r),t.forEach((u,f)=>{let d=jt(256,512,(v,m,p)=>{v.fillStyle="#d6d4cc",v.font="700 300px Arial,sans-serif",v.textAlign="center",v.save(),v.translate(m/2,p*.82),v.scale(.72,1.75),v.fillText(u,0,0),v.restore();let S=ri(f+4);v.globalCompositeOperation="destination-out";for(let y=0;y<900;y++)v.fillStyle=`rgba(0,0,0,${S()*.35})`,v.fillRect(S()*m,S()*p,2+S()*5,4+S()*26)}),g=new et(new _n(1.9,3.6).rotateX(-Math.PI/2),new kt({map:d,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));g.position.set(0,.004,(f?1:-1)*(i/2-8.4)),g.rotation.y=f?0:Math.PI,g.receiveShadow=!0,n.add(g)});let o=[],a=[],l=new ze,c=[];for(let u=-i/2;u<=i/2;u+=3.4)for(let f of[1,-1]){let d=f*(e/2+.16);c.push(kn(new Tt(.018,.026,.07,8),"#d8a024",Vn(d,.035,u))),o.push(d,.085,u),l.set(u>i*.36?"#ffb347":"#ffe9bf"),a.push(l.r,l.g,l.b)}for(let u=0;u<9;u++)for(let[f,d]of[[-i/2-.3,"#3dff8f"],[i/2+.3,"#ff4438"]])o.push((u-4)*e/8,.07,f),l.set(d),a.push(l.r,l.g,l.b);n.add(qi(c));let h=new it;return h.setAttribute("position",new Ue(o,3)),h.setAttribute("color",new Ue(a,3)),n.add(new mi(h,new ti({size:.17,map:al(),vertexColors:!0,transparent:!0,blending:ii,depthWrite:!1}))),n}var h3=(i,e)=>{let t=new it;t.setAttribute("position",new Ue(new Float32Array(i*3),3)),t.setAttribute("color",new Ue(new Float32Array(i*3),3));let n=new mi(t,new ti({size:e,map:al(),vertexColors:!0,transparent:!0,blending:ii,depthWrite:!1}));return n.frustumCulled=!1,n};function u3(){let i=new At({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new ze("#eef4f5")}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:In+`varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));
#include <colorspace_fragment>
}`}),e=new jn;return e.add(new et(new _n(2,2),i)),e.children[0].frustumCulled=!1,{s:e,m:i}}function f3(i,e,t,n,s=2048){let r=new xi(e,t);r.castShadow=!0,r.shadow.mapSize.set(s,s);let o=r.shadow.camera;return o.left=o.bottom=-34,o.right=o.top=34,o.near=1,o.far=160,r.shadow.bias=-6e-4,r.shadow.normalBias=.05,r.userData.dir=n.clone(),r.userData.segue=a=>{r.target.position.copy(a),r.position.copy(a).addScaledVector(r.userData.dir,80),r.target.updateMatrixWorld()},r}function d3({cores:i=["#b5541c","#d08a1f","#c9a227","#8a9a34","#5e7f33","#a83c1a","#4c7030"],longeZ:e=164,fatia:t=8,nl:n=0}={}){let s=jt(256,256,(S,y)=>{let x=ri(77);for(let R=0;R<95;R++){let E=Math.sqrt(x())*104,I=x()*6.3,C=135+x()*85|0;S.save(),S.translate(128+Math.cos(I)*E,128+Math.sin(I)*E),S.rotate(x()*6.3),S.fillStyle=`rgb(${C},${C},${C})`,S.beginPath(),S.moveTo(-23,0),S.quadraticCurveTo(0,-19,24,0),S.quadraticCurveTo(0,19,-23,0),S.fill(),S.restore()}}),r=[],o=[],a=[],l=[],c=ri(19),h=[];for(let S=0;S<9;S++){let y=S*2.4,x=S?.24+.09*(S%3):0;h.push([Math.cos(y)*x,.68+S%4*.13,Math.sin(y)*x,.21+.06*(S*7%4)/3])}for(let S=0;S<117;S++){let y=h[S%9],x=c()*2-1,R=c()*6.3,E=Math.sqrt(1-x*x),I=Vt(E*Math.cos(R),x*.8,E*Math.sin(R)).normalize(),C=Vt(y[0],y[1],y[2]).addScaledVector(I,y[3]*(.72+c()*.35)),b=Vt(c()-.5,c()-.5,c()-.5).normalize(),_=b.clone().cross(I).normalize(),w=I.clone().cross(_).addScaledVector(I,(c()-.5)*1.2).normalize(),D=.135+c()*.05,F=cn(.55+(C.y-.55)*.75,.45,1),O=C.clone().sub(Vt(0,.72,0)).normalize().lerp(I,.45).normalize();for(let[H,W]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let se=C.clone().addScaledVector(_,H*D).addScaledVector(w,W*D);r.push(se.x,se.y,se.z),o.push(O.x,O.y,O.z),a.push((H+1)/2,(W+1)/2),l.push(F,F,F)}}let u=new it;u.setAttribute("position",new Ue(r,3)),u.setAttribute("normal",new Ue(o,3)),u.setAttribute("uv",new Ue(a,2)),u.setAttribute("color",new Ue(l,3));let f=new it;{let S=r.length/3,y=[];for(let x=0;x<S;x+=18)for(let R=0;R<6;R++)y.push(x+R);for(let[x,R,E]of[["position",r,3],["normal",o,3],["uv",a,2],["color",l,3]]){let I=[];for(let C=0;C<y.length;C+=6){let b=[0,1,2].map(_=>(R[y[C]*E+_]+R[y[C+2]*E+_])/2);for(let _=0;_<6;_++)for(let w=0;w<E;w++){let D=R[y[C+_]*E+w];I.push(x==="position"?b[w]+(D-b[w])*1.4:D)}}f.setAttribute(x,new Ue(I,E))}}let d=S=>Mi(h.map((y,x)=>kn(new Cs(y[3]*(S?.56:.5),S),"#5f5f5f",Vn(y[0],y[1],y[2],x,x*2)))),g=d(1),v=d(0),m=Mi([kn(new Tt(.02,.042,.62,7),"#54412f",Vn(0,.31,0)),kn(new Tt(.01,.02,.36,5),"#54412f",Vn(.09,.6,0,0,0,-.6)),kn(new Tt(.01,.02,.36,5),"#54412f",Vn(-.08,.62,.04,.3,0,.6))]),p=[1,2,0].map(S=>{let y=new kt({vertexColors:!0,roughness:.95,...S===1?{map:s,alphaTest:.42,side:Ct}:{}});return S===1&&(y.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.24;
#include <opaque_fragment>`)}),y});return S=>ll(S,t,y=>{let x=[],R=new xt,E=new ze;return[[u,1],[g,2],[m,0]].forEach(([I,C],b)=>{if(C===2&&Math.abs(y[0][2]-148)<10)return;let _=new ei(C===2&&(n||y[0][2]>e)?v:C===1&&y[0][2]>e?f:I,p[b],y.length);y.forEach((w,D)=>{R.position.set(w[0],w[1],w[2]),R.rotation.y=D*2.4,R.scale.set(w[3],w[3]*(.9+D%5*.07),w[3]),R.updateMatrix(),_.setMatrixAt(D,R.matrix),C&&_.setColorAt(D,E.set(i[w[4]??(D*7+(D>>3))%7]).multiplyScalar(.75+D%4*.1))}),_.castShadow=_.receiveShadow=!0,x.push(_)}),x},y=>y[2])}var Hr={us:[[-7471,4500,-7443,4500,-7401,4500,-7360,4500,-7318,4500,-7277,4501,-7235,4501,-7193,4501,-7152,4501,-7142,4520,-7133,4529,-7120,4526,-7106,4531,-7093,4529,-7080,4540,-7071,4550,-7059,4564,-7047,4571,-7033,4587,-7030,4606,-7025,4625,-7007,4644,-7004,4657,-7001,4671,-6987,4684,-6972,4699,-6963,4708,-6947,4724,-6936,4735,-6924,4746,-6905,4743,-6905,4727,-6894,4721,-6867,4725,-6848,4729,-6836,4734,-6824,4735,-6810,4728,-6793,4717,-6781,4708,-6780,4694,-6780,4678,-6780,4662,-6779,4634,-6779,4621,-6779,4604,-6778,4589,-6780,4577,-6770,4567,-6753,4561,-6741,4557,-6750,4547,-6744,4534,-6740,4521,-6727,4519,-6712,4517,-6708,4499,-6701,4487,-6719,4467,-6737,4470,-6756,4465,-6765,4456,-6779,4459,-6791,4445,-6801,4440,-6812,4449,-6824,4452,-6837,4445,-6852,4438,-6853,4426,-6872,4434,-6879,4445,-6876,4457,-6885,4449,-6896,4443,-6906,4417,-6914,4404,-6935,4400,-6948,4391,-6962,4388,-6976,4386,-6993,4380,-7006,4383,-7018,4377,-7027,4367,-7036,4348,-7052,4335,-7064,4314,-7078,4294,-7083,4283,-7074,4267,-7061,4265,-7075,4257,-7087,4250,-7104,4233,-7082,4227,-7062,4204,-7055,4194,-7052,4180,-7030,4173,-7013,4177,-7e3,4183,-7009,4198,-7023,4207,-7011,4208,-6998,4196,-6994,4181,-6995,4168,-7040,4163,-7066,4153,-7067,4171,-7097,4155,-7117,4149,-7120,4164,-7131,4172,-7143,4163,-7144,4145,-7177,4133,-7193,4134,-7207,4133,-7227,4129,-7248,4128,-7285,4127,-7302,4122,-7318,4118,-7358,4102,-7378,4088,-7391,4082,-7387,4106,-7392,4122,-7391,4100,-7403,4076,-7415,4067,-7426,4053,-7405,4043,-7396,4033,-7400,4017,-7405,3992,-7408,3979,-7407,3999,-7418,3973,-7426,3961,-7441,3955,-7443,3939,-7458,3932,-7464,3921,-7480,3900,-7492,3894,-7490,3915,-7505,3921,-7523,3928,-7535,3934,-7552,3949,-7547,3971,-7535,3983,-7515,3987,-7507,3998,-7517,3989,-7532,3986,-7547,3978,-7559,3964,-7557,3948,-7541,3928,-7539,3909,-7531,3897,-7518,3882,-7508,3872,-7519,3859,-7504,3850,-7505,3838,-7514,3830,-7529,3813,-7560,3763,-7570,3752,-7581,3743,-7585,3730,-7593,3715,-7600,3726,-7597,3740,-7589,3762,-7579,3776,-7566,3795,-7585,3797,-7580,3809,-7593,3817,-7588,3832,-7601,3832,-7621,3836,-7629,3849,-7620,3862,-7600,3860,-7617,3871,-7628,3877,-7617,3885,-7633,3891,-7624,3901,-7614,3908,-7624,3919,-7615,3932,-7598,3937,-7587,3951,-7601,3957,-7608,3947,-7621,3938,-7635,3939,-7640,3925,-7657,3927,-7649,3916,-7647,3903,-7652,3890,-7654,3874,-7650,3853,-7642,3842,-7657,3844,-7665,3854,-7641,3827,-7633,3814,-7646,3817,-7659,3823,-7677,3826,-7687,3839,-7700,3844,-7715,3840,-7724,3849,-7714,3865,-7702,3878,-7716,3868,-7726,3860,-7731,3840,-7711,3837,-7691,3820,-7665,3813,-7647,3801,-7635,3796,-7626,3785,-7630,3772,-7644,3767,-7679,3794,-7694,3810,-7707,3817,-7692,3803,-7671,3781,-7655,3767,-7630,3757,-7625,3743,-7640,3739,-7645,3727,-7676,3751,-7661,3732,-7650,3725,-7633,3715,-7634,3701,-7646,3703,-7660,3714,-7670,3722,-7701,3732,-7725,3733,-7700,3727,-7677,3718,-7663,3705,-7651,3696,-7640,3689,-7624,3695,-7600,3691,-7594,3677,-7589,3666,-7576,3623,-7556,3588,-7573,3610,-7581,3627,-7589,3657,-7599,3647,-7587,3627,-7582,3611,-7595,3621,-7615,3628,-7615,3615,-7627,3619,-7638,3613,-7648,3603,-7668,3607,-7673,3623,-7672,3603,-7661,3594,-7636,3595,-7621,3599,-7607,3597,-7607,3579,-7598,3590,-7585,3596,-7576,3584,-7578,3565,-7597,3551,-7610,3538,-7628,3537,-7644,3541,-7653,3551,-7674,3543,-7689,3546,-7704,3553,-7660,3533,-7661,3515,-7678,3499,-7707,3515,-7697,3502,-7674,3494,-7646,3499,-7644,3484,-7662,3477,-7673,3471,-7689,3470,-7705,3470,-7725,3461,-7738,3469,-7740,3455,-7752,3445,-7765,3436,-7775,3428,-7786,3415,-7793,3394,-7792,3407,-7801,3391,-7841,3392,-7858,3387,-7884,3372,-7914,3341,-7920,3324,-7923,3336,-7923,3318,-7942,3304,-7959,3300,-7974,3282,-7993,3281,-7994,3267,-8012,3259,-8027,3254,-8046,3252,-8064,3251,-8047,3242,-8058,3229,-8065,3240,-8080,3245,-8077,3230,-8076,3214,-8088,3207,-8092,3194,-8105,3189,-8110,3175,-8119,3167,-8126,3154,-8129,3137,-8137,3117,-8145,3109,-8150,3091,-8150,3073,-8138,3027,-8134,3014,-8125,2979,-8110,2946,-8090,2905,-8056,2856,-8057,2843,-8059,2827,-8053,2807,-8046,2790,-8061,2818,-8062,2832,-8061,2852,-8066,2838,-8073,2852,-8077,2863,-8081,2876,-8082,2864,-8075,2838,-8069,2827,-8023,2721,-8012,2708,-8005,2681,-8004,2657,-8011,2613,-8013,2583,-8022,2574,-8030,2562,-8033,2543,-8048,2523,-8074,2516,-8086,2518,-8101,2513,-8117,2523,-8097,2522,-8106,2534,-8123,2558,-8134,2573,-8157,2589,-8172,2598,-8181,2615,-8187,2643,-8190,2660,-8201,2654,-8208,2670,-8207,2689,-8218,2694,-8229,2687,-8244,2706,-8262,2740,-8272,2750,-8252,2768,-8243,2777,-8245,2790,-8258,2796,-8261,2778,-8274,2771,-8284,2785,-8275,2824,-8266,2849,-8265,2877,-8277,2905,-8329,2945,-8370,2993,-8404,3010,-8431,3006,-8436,2993,-8455,2990,-8480,2977,-8497,2975,-8519,2971,-8532,2968,-8541,2977,-8536,2988,-8550,2998,-8568,3012,-8564,3024,-8575,3017,-8618,3033,-8645,3040,-8624,3043,-8637,3048,-8653,3047,-8668,3040,-8697,3037,-8720,3034,-8699,3043,-8700,3057,-8712,3054,-8725,3040,-8748,3029,-8762,3026,-8800,3023,-8779,3029,-8786,3041,-8792,3056,-8801,3069,-8808,3057,-8812,3042,-8825,3036,-8869,3035,-8882,3041,-8905,3037,-8923,3033,-8944,3022,-8959,3017,-8996,3027,-9005,3035,-9023,3038,-9033,3028,-9041,3014,-9028,3006,-9e3,3006,-8989,3013,-8977,3014,-8982,3001,-8963,2990,-8956,3e3,-8940,3005,-8936,2992,-8946,2979,-8959,2972,-8969,2965,-8958,2949,-8925,2933,-8912,2925,-8902,2914,-8914,2905,-8933,2900,-8939,2910,-8952,2925,-8967,2932,-8979,2933,-8988,2946,-9016,2954,-9005,2943,-9007,2930,-9014,2914,-9030,2926,-9050,2930,-9068,2915,-9100,2919,-9129,2929,-9115,2932,-9124,2946,-9151,2956,-9167,2975,-9182,2975,-9202,2980,-9213,2970,-9226,2956,-9267,2960,-9279,2963,-9295,2971,-9317,2978,-9339,2978,-9370,2977,-9383,2972,-9381,2985,-9379,2998,-9394,2981,-9389,2969,-9410,2967,-9457,2948,-9476,2938,-9453,2955,-9473,2954,-9473,2966,-9483,2975,-9493,2968,-9499,2953,-9489,2937,-9502,2926,-9514,2917,-9527,2896,-9539,2890,-9565,2875,-9585,2864,-9602,2859,-9618,2850,-9601,2863,-9627,2866,-9645,2859,-9656,2868,-9653,2849,-9656,2837,-9677,2842,-9681,2822,-9693,2822,-9709,2816,-9707,2799,-9717,2788,-9738,2787,-9729,2767,-9738,2742,-9748,2732,-9768,2739,-9748,2724,-9752,2705,-9753,2691,-9749,2676,-9744,2649,-9721,2607,-9715,2596,-9728,2594,-9744,2589,-9759,2598,-9780,2604,-9808,2606,-9828,2611,-9838,2618,-9860,2624,-9877,2634,-9901,2640,-9917,2656,-9923,2676,-9930,2688,-9944,2704,-9944,2717,-9950,2729,-9949,2747,-9960,2764,-9976,2773,-9989,2787,-1e4,2805,-10011,2817,-10022,2824,-10033,2843,-10040,2861,-10055,2882,-10064,2897,-10076,2918,-10093,2931,-10102,2940,-10130,2963,-10138,2974,-10151,2977,-10175,2978,-10199,2980,-10216,2983,-10234,2987,-10248,2977,-10261,2975,-10273,2964,-10283,2944,-10288,2931,-10296,2919,-10309,2904,-10326,2900,-10342,2907,-10366,2921,-10385,2929,-10399,2932,-10411,2939,-10422,2948,-10440,2957,-10450,2968,-10462,2985,-10468,2999,-10468,3013,-10483,3045,-10492,3058,-10510,3072,-10527,3081,-10552,3098,-10581,3124,-10602,3140,-10615,3145,-10626,3154,-10635,3168,-10644,3176,-10667,3177,-10689,3177,-10711,3177,-10733,3177,-10755,3178,-10777,3178,-10799,3178,-10821,3178,-10821,3155,-10822,3133,-10857,3133,-10892,3133,-10927,3133,-10963,3133,-10998,3133,-11034,3133,-11069,3133,-11104,3133,-11152,3147,-11199,3162,-11246,3177,-11294,3192,-11341,3206,-11389,3221,-11436,3236,-11484,3251,-11472,3272,-11512,3268,-11541,3266,-11570,3264,-11598,3262,-11627,3260,-11656,3258,-11684,3255,-11713,3253,-11718,3269,-11727,3281,-11726,3294,-11732,3310,-11747,3330,-11779,3354,-11795,3362,-11808,3372,-11826,3376,-11841,3374,-11851,3402,-11883,3402,-11914,3411,-11927,3426,-11941,3434,-11961,3442,-11985,3441,-12005,3447,-12040,3446,-12056,3454,-12063,3467,-12062,3481,-12066,3495,-12063,3508,-12086,3521,-12086,3536,-12102,3548,-12114,3561,-12128,3568,-12134,3579,-12146,3593,-12167,3615,-12188,3633,-12192,3657,-12179,3673,-12188,3694,-12217,3699,-12240,3721,-12241,3737,-12250,3754,-12251,3777,-12239,3779,-12237,3766,-12223,3756,-12212,3748,-12216,3763,-12222,3773,-12233,3790,-12222,3804,-12209,3805,-12172,3803,-12157,3805,-12175,3808,-12188,3807,-12199,3812,-12215,3807,-12234,3814,-12248,3811,-12250,3795,-12252,3783,-12268,3790,-12287,3803,-12300,3799,-12298,3823,-12288,3812,-12299,3828,-12312,3845,-12329,3854,-12343,3868,-12370,3891,-12372,3911,-12382,3937,-12378,3952,-12383,3978,-12411,4010,-12433,4025,-12436,4037,-12437,4049,-12428,4071,-12420,4082,-12413,4097,-12414,4116,-12407,4138,-12412,4162,-12425,4179,-12421,4198,-12435,4212,-12441,4230,-12440,4258,-12454,4281,-12450,4294,-12435,4334,-12420,4342,-12424,4354,-12419,4365,-12413,4406,-12410,4433,-12407,4452,-12404,4465,-12406,4478,-12395,4540,-12393,4558,-12396,4584,-12395,4614,-12367,4618,-12352,4622,-12340,4616,-12322,4615,-12340,4622,-12365,4627,-12390,4627,-12407,4628,-12405,4649,-12391,4653,-12389,4666,-12407,4674,-12411,4686,-12384,4696,-12399,4698,-12411,4704,-12420,4721,-12431,4740,-12438,4766,-12446,4778,-12462,4790,-12470,4815,-12468,4829,-12443,4830,-12417,4824,-12398,4817,-12330,4812,-12316,4815,-12303,4808,-12286,4809,-12274,4801,-12266,4788,-12278,4774,-12305,4755,-12313,4744,-12303,4736,-12292,4742,-12307,4740,-12298,4756,-12281,4766,-12272,4776,-12261,4784,-12262,4771,-12259,4753,-12255,4741,-12260,4728,-12277,4722,-12281,4733,-12296,4724,-12303,4714,-12281,4715,-12263,4714,-12254,4728,-12242,4731,-12237,4753,-12241,4765,-12240,4778,-12233,4790,-12224,4801,-12235,4811,-12249,4813,-12247,4826,-12254,4841,-12266,4845,-12254,4849,-12251,4867,-12258,4878,-12272,4885,-12279,4899,-12226,4899,-12183,4899,-12141,4899,-12098,4899,-12056,4899,-12013,4899,-11970,4899,-11927,4899,-11885,4899,-11842,4899,-11800,4899,-11757,4899,-11714,4899,-11672,4899,-11629,4899,-11587,4899,-11544,4899,-11501,4899,-11458,4899,-11416,4899,-11373,4899,-11331,4899,-11288,4899,-11245,4899,-11203,4899,-11160,4899,-11117,4899,-11075,4899,-11032,4899,-10990,4899,-10947,4899,-10904,4899,-10861,4899,-10819,4899,-10776,4899,-10734,4899,-10691,4899,-10648,4899,-10606,4899,-10563,4899,-10521,4899,-10478,4899,-10435,4899,-10392,4899,-10350,4899,-10307,4899,-10265,4899,-10222,4899,-10179,4899,-10137,4899,-10094,4899,-10051,4899,-10009,4899,-9966,4899,-9924,4899,-9881,4899,-9838,4899,-9796,4899,-9753,4899,-9710,4899,-9668,4899,-9625,4899,-9582,4899,-9540,4899,-9516,4899,-9516,4920,-9515,4937,-9494,4935,-9486,4926,-9484,4912,-9481,4900,-9471,4886,-9462,4874,-9441,4870,-9406,4866,-9385,4861,-9371,4853,-9356,4854,-9338,4862,-9326,4863,-9305,4862,-9284,4857,-9258,4846,-9246,4837,-9235,4828,-9217,4834,-9200,4830,-9186,4820,-9165,4811,-9152,4806,-9139,4806,-9122,4811,-9104,4819,-9092,4821,-9080,4813,-9061,4811,-9032,4810,-9009,4812,-8999,4802,-8978,4802,-8955,4800,-8927,4802,-8906,4809,-8890,4816,-8861,4826,-8838,4830,-8816,4823,-8799,4816,-8775,4806,-8749,4796,-8721,4785,-8692,4774,-8667,4764,-8650,4757,-8623,4746,-8604,4738,-8584,4730,-8565,4722,-8546,4714,-8527,4706,-8507,4698,-8488,4690,-8483,4677,-8478,4664,-8467,4654,-8456,4646,-8444,4650,-8419,4655,-8412,4637,-8409,4623,-8398,4608,-8376,4611,-8362,4612,-8348,4602,-8359,4582,-8340,4573,-8318,4563,-8292,4552,-8276,4545,-8255,4535,-8251,4520,-8249,4508,-8245,4492,-8241,4474,-8237,4457,-8233,4439,-8228,4419,-8224,4402,-8220,4382,-8214,4357,-8231,4326,-8241,4307,-8249,4274,-8255,4262,-8275,4249,-8287,4239,-8300,4233,-8311,4225,-8314,4198,-8303,4183,-8287,4175,-8269,4168,-8244,4168,-8221,4178,-8197,4189,-8176,4199,-8151,4210,-8128,4221,-8103,4225,-8068,4230,-8025,4237,-8003,4244,-7976,4254,-7945,4265,-7917,4275,-7904,4280,-7891,4291,-7901,4300,-7907,4311,-7906,4328,-7917,4347,-7900,4353,-7885,4358,-7872,4362,-7846,4363,-7822,4363,-7788,4363,-7760,4363,-7727,4363,-7707,4363,-7682,4363,-7670,4378,-7659,4392,-7646,4406,-7625,4421,-7615,4430,-7602,4436,-7588,4442,-7540,4477,-7518,4490,-7500,4497,-7486,4500,-7471,4500,-7471,4500],[-7251,4099,-7229,4102,-7215,4105,-7200,4104,-7234,4089,-7256,4083,-7268,4079,-7319,4065,-7362,4060,-7377,4059,-7390,4057,-7380,4064,-7393,4060,-7396,4073,-7376,4083,-7364,4088,-7349,4092,-7328,4092,-7311,4096,-7283,4097,-7263,4099,-7237,4112,-7251,4099,-7251,4099],[-6819,4433,-6831,4432,-6830,4446,-6819,4436,-6819,4433],[-7554,3524,-7568,3521,-7554,3528,-7549,3548,-7551,3574,-7545,3556,-7551,3528,-7554,3524],[-11835,3339,-11847,3336,-11856,3344,-11839,3342,-11835,3339],[-12278,4867,-12290,4866,-12278,4867,-12278,4867],[-12257,4816,-12253,4803,-12237,4799,-12249,4798,-12260,4805,-12269,4817,-12267,4835,-12254,4832,-12269,4824,-12257,4816,-12257,4816]],br:[[-6688,122,-6662,99,-6643,82,-6619,76,-6600,81,-6581,94,-6564,97,-6552,84,-6555,69,-6541,79,-6526,93,-6510,111,-6491,122,-6473,125,-6458,137,-6441,145,-6420,153,-6407,177,-6401,193,-6384,198,-6368,205,-6346,214,-6337,234,-6359,243,-6392,245,-6403,258,-6404,280,-6414,301,-6422,321,-6423,349,-6428,366,-6457,390,-6467,401,-6482,423,-6467,424,-6453,414,-6426,414,-6412,407,-6402,393,-6375,393,-6360,392,-6338,394,-6314,376,-6297,359,-6276,367,-6274,394,-6261,404,-6247,414,-6215,410,-6182,420,-6156,429,-6137,443,-6121,451,-6104,452,-6091,469,-6074,477,-6063,489,-6063,508,-6074,520,-6058,519,-6041,521,-6024,526,-6010,519,-5999,508,-6001,491,-6003,474,-6013,460,-5996,450,-5974,442,-5974,423,-5962,402,-5960,382,-5973,367,-5983,346,-5987,328,-5995,309,-6e3,277,-5996,259,-5989,236,-5976,227,-5974,212,-5975,196,-5967,180,-5954,170,-5938,153,-5923,138,-5897,130,-5882,120,-5869,128,-5851,129,-5851,144,-5838,153,-5823,156,-5803,152,-5795,165,-5780,170,-5760,170,-5741,191,-5719,198,-5704,194,-5684,188,-5662,192,-5645,193,-5623,189,-5602,184,-5592,198,-5602,216,-5614,226,-5602,239,-5594,252,-5573,241,-5538,244,-5519,255,-5501,259,-5488,245,-5472,244,-5462,233,-5443,221,-5423,215,-5394,223,-5379,235,-5356,226,-5337,232,-5323,221,-5301,218,-5287,227,-5270,236,-5258,253,-5245,286,-5236,305,-5227,324,-5216,337,-5200,365,-5188,383,-5177,399,-5156,423,-5133,422,-5122,409,-5108,367,-5105,328,-5099,308,-5083,265,-5079,248,-5068,221,-5058,200,-5046,183,-5031,180,-5005,173,-4988,142,-4991,127,-4994,112,-5007,101,-5029,84,-5046,64,-5058,42,-5076,22,-5091,16,-5110,-3,-5128,-8,-5140,-39,-5155,-55,-5170,-76,-5172,-102,-5192,-118,-5198,-137,-5223,-136,-5256,-151,-5231,-156,-5195,-159,-5165,-140,-5130,-122,-5103,-103,-5090,-94,-5092,-112,-5083,-131,-5079,-149,-5068,-164,-5064,-182,-5040,-201,-5026,-192,-5012,-186,-4990,-187,-4972,-193,-4932,-173,-4940,-197,-4946,-219,-4955,-252,-4964,-266,-4946,-250,-4941,-234,-4921,-192,-4899,-183,-4871,-149,-4853,-157,-4835,-148,-4848,-132,-4845,-115,-4831,-104,-4820,-83,-4807,-71,-4788,-69,-4773,-71,-4756,-67,-4742,-77,-4727,-65,-4713,-75,-4694,-74,-4677,-84,-4662,-97,-4642,-103,-4622,-103,-4605,-110,-4578,-125,-4564,-135,-4546,-136,-4535,-157,-4533,-172,-4518,-151,-4503,-151,-4483,-167,-4472,-179,-4455,-195,-4458,-211,-4471,-224,-4452,-219,-4439,-227,-4452,-241,-4459,-257,-4464,-276,-4472,-314,-4444,-294,-4438,-274,-4431,-254,-4411,-249,-4419,-270,-4401,-264,-4386,-259,-4373,-252,-4345,-250,-4323,-239,-4294,-246,-4268,-259,-4225,-279,-4200,-281,-4172,-281,-4148,-292,-4132,-294,-4088,-287,-4047,-280,-4024,-281,-3997,-286,-3977,-299,-3961,-306,-3935,-320,-3902,-339,-3890,-350,-3869,-365,-3848,-372,-3836,-388,-3805,-422,-3779,-440,-3763,-459,-3730,-471,-3718,-491,-3696,-494,-3675,-505,-3659,-510,-3639,-508,-3616,-509,-3598,-505,-3555,-513,-3539,-525,-3524,-557,-3514,-592,-3509,-618,-3499,-639,-3493,-679,-3488,-700,-3481,-729,-3486,-753,-3487,-769,-3484,-787,-3489,-809,-3497,-841,-3516,-893,-3534,-923,-3560,-954,-3576,-970,-3589,-985,-3606,-1008,-3622,-1022,-3640,-1048,-3664,-1059,-3677,-1067,-3694,-1082,-3709,-1105,-3718,-1119,-3732,-1138,-3732,-1122,-3744,-1139,-3747,-1165,-3769,-1210,-3796,-1248,-3824,-1284,-3840,-1297,-3853,-1276,-3866,-1264,-3879,-1278,-3883,-1303,-3896,-1327,-3907,-1348,-3899,-1361,-3904,-1376,-3903,-1399,-3906,-1465,-3901,-1494,-3900,-1525,-3894,-1556,-3889,-1584,-3896,-1619,-3906,-1650,-3912,-1676,-3916,-1704,-3922,-1732,-3917,-1764,-3928,-1785,-3941,-1792,-3965,-1825,-3974,-1864,-3974,-1885,-3970,-1928,-3973,-1945,-3984,-1965,-4e3,-1974,-4014,-1997,-4020,-2021,-4032,-2043,-4039,-2057,-4060,-2078,-4079,-2091,-4096,-2124,-4105,-2150,-4099,-2192,-4112,-2208,-4158,-2224,-4198,-2258,-4199,-2274,-4204,-2295,-4258,-2294,-4283,-2297,-4302,-2294,-4307,-2277,-4323,-2275,-4320,-2294,-4337,-2300,-4353,-2305,-4374,-2307,-4390,-2310,-4368,-2301,-4386,-2291,-4405,-2294,-4437,-2300,-4464,-2306,-4467,-2321,-4495,-2338,-4521,-2358,-4542,-2369,-4553,-2381,-4584,-2376,-4663,-2411,-4687,-2424,-4714,-2449,-4759,-2478,-4783,-2495,-4799,-2504,-4802,-2524,-4820,-2542,-4840,-2527,-4848,-2544,-4865,-2544,-4851,-2552,-4854,-2582,-4862,-2618,-4875,-2627,-4865,-2641,-4868,-2661,-4862,-2688,-4860,-2706,-4860,-2726,-4864,-2756,-4861,-2783,-4862,-2808,-4869,-2831,-4880,-2844,-4902,-2870,-4927,-2887,-4950,-2908,-4975,-2936,-5004,-2980,-5030,-3043,-5062,-3090,-5075,-3107,-5092,-3126,-5115,-3148,-5146,-3170,-5180,-3190,-5192,-3199,-5204,-3212,-5206,-3191,-5189,-3187,-5168,-3178,-5145,-3156,-5127,-3148,-5117,-3134,-5116,-3112,-5098,-3109,-5094,-3090,-5077,-3081,-5072,-3043,-5055,-3032,-5093,-3037,-5104,-3026,-5123,-3012,-5116,-3036,-5129,-3059,-5128,-3075,-5146,-3091,-5151,-3111,-5172,-3124,-5193,-3134,-5199,-3149,-5212,-3170,-5220,-3189,-5217,-3209,-5227,-3232,-5251,-3288,-5265,-3314,-5276,-3327,-5292,-3340,-5337,-3374,-5352,-3368,-5353,-3350,-5353,-3317,-5339,-3301,-5321,-3282,-5316,-3268,-5336,-3258,-5349,-3250,-5365,-3230,-5375,-3210,-5388,-3199,-5410,-3190,-5437,-3175,-5448,-3162,-5459,-3149,-5490,-3139,-5504,-3128,-5526,-3122,-5535,-3109,-5545,-3096,-5560,-3085,-5576,-3099,-5595,-3108,-5600,-3084,-5610,-3071,-5641,-3045,-5672,-3019,-5694,-3010,-5712,-3015,-5721,-3028,-5738,-3028,-5755,-3026,-5740,-3003,-5730,-2986,-5709,-2972,-5694,-2959,-5677,-2942,-5667,-2929,-5657,-2914,-5639,-2900,-5632,-2885,-5610,-2865,-5602,-2853,-5591,-2840,-5573,-2839,-5573,-2820,-5558,-2812,-5541,-2804,-5524,-2790,-5506,-2784,-5491,-2771,-5483,-2755,-5466,-2753,-5448,-2746,-5433,-2742,-5420,-2729,-5404,-2724,-5384,-2712,-5376,-2698,-5373,-2681,-5372,-2644,-5367,-2629,-5375,-2608,-5387,-2575,-5401,-2558,-5415,-2552,-5433,-2557,-5450,-2561,-5461,-2543,-5447,-2522,-5445,-2507,-5441,-2487,-5431,-2453,-5428,-2431,-5432,-2413,-5437,-2397,-5453,-2385,-5472,-2385,-5493,-2395,-5508,-2400,-5529,-2400,-5544,-2387,-5546,-2369,-5554,-2352,-5553,-2336,-5556,-2315,-5562,-2296,-5563,-2274,-5571,-2259,-5575,-2241,-5591,-2231,-5607,-2228,-5625,-2227,-5640,-2209,-5655,-2214,-5670,-2223,-5694,-2227,-5714,-2222,-5733,-2222,-5757,-2218,-5772,-2210,-5788,-2214,-5798,-2201,-5795,-2185,-5792,-2170,-5794,-2155,-5787,-2136,-5783,-2113,-5786,-2092,-5789,-2075,-5799,-2059,-5803,-2042,-5812,-2029,-5807,-2011,-5789,-2002,-5803,-1983,-5807,-1962,-5797,-1942,-5788,-1923,-5780,-1908,-5773,-1892,-5772,-1873,-5764,-1848,-5757,-1828,-5759,-1812,-5766,-1795,-5778,-1767,-5783,-1751,-5799,-1751,-5821,-1736,-5835,-1728,-5842,-1708,-5846,-1691,-5848,-1670,-5835,-1649,-5834,-1634,-5850,-1633,-5896,-1631,-5943,-1630,-5983,-1628,-6018,-1627,-6021,-1590,-6022,-1574,-6024,-1548,-6038,-1532,-6053,-1514,-6027,-1509,-6030,-1462,-6037,-1442,-6046,-1426,-6043,-1410,-6042,-1394,-6051,-1379,-6072,-1367,-6091,-1356,-6108,-1349,-6141,-1353,-6158,-1352,-6179,-1353,-6194,-1341,-6210,-1324,-6226,-1314,-6253,-1306,-6269,-1300,-6284,-1295,-6296,-1285,-6307,-1267,-6325,-1271,-6347,-1260,-6369,-1248,-6394,-1253,-6426,-1248,-6442,-1244,-6451,-1225,-6469,-1215,-6483,-1203,-6499,-1198,-6504,-1183,-6518,-1175,-6521,-1158,-6532,-1144,-6537,-1129,-6537,-1111,-6534,-1089,-6540,-1071,-6545,-1051,-6531,-1025,-6532,-1003,-6531,-987,-6540,-971,-6556,-980,-6571,-977,-6593,-979,-6626,-983,-6648,-989,-6673,-998,-6711,-1027,-6728,-1032,-6742,-1039,-6758,-1051,-6772,-1068,-6799,-1067,-6816,-1079,-6827,-1093,-6840,-1102,-6862,-1111,-6878,-1104,-6900,-1099,-6923,-1096,-6946,-1095,-6967,-1095,-6984,-1093,-7007,-1098,-7022,-1105,-7039,-1106,-7053,-1095,-7064,-1084,-7064,-1059,-7064,-1036,-7064,-1018,-7064,-997,-7059,-977,-7059,-954,-7076,-957,-7088,-967,-7104,-982,-7124,-997,-7161,-1001,-7189,-1001,-7214,-1001,-7217,-984,-7227,-969,-7238,-951,-7260,-945,-7281,-941,-7301,-941,-7321,-941,-7309,-927,-7297,-912,-7307,-888,-7320,-872,-7336,-857,-7344,-843,-7355,-830,-7361,-814,-7372,-798,-7372,-783,-7390,-766,-7396,-751,-7385,-735,-7372,-726,-7381,-708,-7376,-691,-7350,-668,-7332,-658,-7318,-653,-7314,-634,-7320,-616,-7316,-593,-7307,-579,-7298,-563,-7292,-530,-7289,-512,-7270,-507,-7247,-490,-7235,-479,-7208,-464,-7194,-455,-7167,-449,-7144,-444,-7124,-439,-7097,-435,-7086,-423,-7072,-416,-7053,-417,-7034,-419,-7018,-430,-7e3,-433,-6991,-400,-6985,-366,-6980,-336,-6973,-302,-6967,-267,-6960,-231,-6955,-202,-6951,-178,-6948,-162,-6944,-142,-6942,-125,-6945,-109,-6952,-95,-6958,-80,-6959,-64,-6967,-48,-6983,-38,-7004,-20,-7007,2,-7007,19,-7006,45,-6999,59,-6981,61,-6964,66,-6947,73,-6933,66,-6917,64,-6917,80,-6922,96,-6936,106,-6952,106,-6972,106,-6985,131,-6985,154,-6985,171,-6965,174,-6947,176,-6932,172,-6912,172,-6891,172,-6868,172,-6844,172,-6824,172,-6824,190,-6808,186,-6793,175,-6771,192,-6761,204,-6746,212,-6732,203,-6721,184,-6712,170,-6709,140,-6709,121,-6688,122,-6688,122],[-4963,-23,-4940,-21,-4921,-16,-4879,-22,-4859,-23,-4839,-30,-4847,-53,-4852,-69,-4855,-85,-4862,-99,-4873,-113,-4883,-128,-4893,-148,-4909,-150,-4923,-160,-4941,-155,-4959,-171,-4975,-176,-4991,-176,-5007,-170,-5034,-176,-5051,-179,-5062,-164,-5072,-137,-5073,-113,-5058,-110,-5078,-101,-5078,-69,-5070,-53,-5069,-36,-5046,-16,-5025,-12,-4963,-23,-4963,-23],[-4974,27,-4984,1,-5e3,-3,-5029,3,-5027,23,-4988,30,-4974,27],[-5043,14,-5063,5,-5061,21,-5045,33,-5042,56,-5034,38,-5043,14,-5043,14],[-5183,-143,-5180,-120,-5168,-109,-5168,-86,-5155,-65,-5126,-54,-5116,-67,-5128,-102,-5146,-121,-5164,-134,-5183,-143,-5183,-143]],st:[[-11472,3272,-11452,3303,-11470,3336,-11453,3369,-11444,3403,-11413,3426,-11447,3471,-11461,3508,-11467,3545,-11471,3581,-11457,3615,-11424,3601,-11404,3639,-11405,3700,-11333,3700,-11254,3700,-11141,3700,-11049,3700,-10963,3700,-10904,3700,-10904,3555,-10904,3452,-10905,3400,-10905,3133,-10905,3133],[-8561,3498,-8547,3433,-8536,3375,-8519,3287,-8501,3252,-8506,3214,-8512,3173,-8509,3136,-8500,3100,-8438,3069,-8344,3064,-8270,3060,-8221,3057,-8195,3083,-8160,3073,-8144,3071],[-8840,3037,-8842,3087,-8844,3123,-8847,3189,-8837,3275,-8823,3389,-8814,3458,-8820,3500,-8766,3500,-8686,3499,-8640,3499,-8583,3499,-8547,3498,-8498,3499,-8432,3499,-8362,3499,-8311,3500,-8335,3474,-8300,3447,-8274,3421,-8246,3388,-8220,3363,-8192,3337,-8165,3309,-8143,3277,-8120,3247,-8111,3211,-8089,3203],[-8682,4176,-8579,4176,-8512,4176,-8480,4149,-8480,4030,-8481,3993,-8481,3955,-8482,3911,-8495,3878,-8535,3873,-8561,3844,-8591,3816,-8627,3806,-8659,3792,-8701,3792,-8738,3794,-8783,3788,-8798,3820,-8774,3848,-8749,3874,-8763,3910,-8753,3965,-8753,4e3,-8753,4046,-8753,4149,-8752,4171],[-10205,4e3,-10113,4e3,-10076,4e3,-9981,4e3,-9883,4e3,-9825,4e3,-9725,4e3,-9630,4e3,-9579,4e3,-9531,4e3,-9493,3989,-9511,3957,-9489,3929,-9461,3874,-9461,3804,-9462,3732,-9551,3700,-9622,3700,-9682,3700,-9761,3700,-9835,3700,-9928,3700,-9965,3700,-10020,3700,-10074,3700,-10149,3700,-10204,3699,-10204,3699],[-7070,4306,-7096,4333,-7099,4384,-7103,4466,-7108,4531,-7108,4531],[-7122,4171,-7180,4201,-7253,4203,-7301,4204,-7343,4205,-7339,4243,-7246,4273,-7174,4271,-7129,4270,-7090,4289,-7082,4287],[-9201,4671,-9229,4607,-9264,4593,-9289,4562,-9276,4529,-9275,4494,-9257,4460,-9223,4445,-9190,4427,-9158,4403,-9128,4384,-9195,4350,-9275,4350,-9317,4350,-9397,4350,-9462,4350,-9574,4350,-9645,4350,-9645,4454,-9645,4530,-9677,4552,-9658,4583,-9660,4622,-9675,4658,-9676,4693,-9684,4729,-9690,4769,-9707,4805,-9714,4840,-9715,4875,-9723,4900],[-7551,3969,-7513,3990,-7482,4013,-7506,4042,-7517,4078,-7497,4109,-7470,4136,-7391,4100,-7405,4069],[-8432,3499,-8402,3530,-8377,3556,-8337,3564,-8299,3577,-8263,3607,-8225,3613,-8191,3630,-8168,3659,-8118,3657,-8070,3656,-8029,3654,-7951,3654,-7851,3654,-7730,3654,-7692,3654,-7638,3655,-7587,3655,-7587,3655],[-7854,3385,-7887,3413,-7925,3445,-7967,3480,-8016,3481,-8080,3482,-8106,3506,-8162,3517,-8229,3520,-8266,3512,-8311,3500,-8311,3500],[-9656,4594,-9732,4593,-9799,4594,-9841,4594,-9932,4594,-10001,4594,-10065,4594,-10156,4594,-10200,4594,-10305,4595,-10367,4595,-10404,4595,-10404,4837,-10405,4900,-10405,4900],[-9462,3700,-9462,3650,-9455,3610,-9449,3573,-9444,3512,-9445,3469,-9447,3419,-9449,3364,-9483,3374,-9513,3394,-9554,3388,-9594,3389,-9630,3376,-9668,3391,-9704,3384,-9744,3382,-9784,3386,-9812,3408,-9849,3406,-9886,3416,-9921,3434,-9958,3442,-9993,3458,-1e4,3650,-10044,3650,-10108,3650,-10162,3650,-10225,3650,-10300,3650,-10300,3700,-10300,3700],[-7976,4227,-7887,4200,-7800,4200,-7713,4200,-7675,4200,-7635,4200,-7574,4200,-7536,4200,-7505,4175,-7490,4144,-7470,4136],[-7542,3980,-7579,3972,-7657,3972,-7699,3972,-7753,3972,-7838,3972,-7948,3972,-8008,3972,-8052,3972,-8052,4064,-8052,4198,-8052,4198],[-9645,4350,-9644,4312,-9659,4279,-9695,4272,-9731,4287,-9768,4284,-9813,4282,-9847,4295,-9890,4300,-9957,4300,-10012,4300,-10089,4300,-10163,4300,-10249,4300,-10300,4300,-10405,4300,-10406,4487,-10404,4575,-10404,4595],[-9449,3364,-9412,3355,-9404,3302,-9404,3199,-9380,3170,-9366,3136,-9352,3102,-9363,3068,-9377,3033,-9382,2992,-9384,2969],[-10653,3178,-10543,3200,-10453,3200,-10372,3200,-10307,3200,-10307,3304,-10305,3375,-10304,3525,-10304,3562,-10304,3632,-10300,3650],[-10405,4300,-10405,4100,-10405,4100],[-10905,4100,-10818,4100,-10763,4100,-10645,4100,-10572,4100,-10486,4100,-10405,4100,-10304,4100,-10256,4100,-10205,4100,-10205,4e3,-10205,3930,-10205,3805,-10204,3699,-10270,3700,-10373,3700,-10434,3699,-10500,3699,-10620,3699,-10687,3699,-10742,3700,-10825,3700,-10904,3700,-10904,3750,-10904,3816,-10906,3872,-10905,4050,-10905,4100,-10954,4100,-11005,4100,-11071,4100,-11105,4138,-11105,4200,-11105,4258,-11104,4366,-11105,4412,-11105,4462,-11105,4500,-11040,4499,-10980,4500,-10910,4501,-10827,4500,-10714,4500,-10657,4499,-10593,4499,-10537,4500,-10447,4500,-10406,4500,-10406,4500],[-7180,4201,-7179,4160,-7186,4132],[-7366,4098,-7354,4143,-7349,4205,-7349,4205],[-9531,4e3,-9556,4026,-9576,4059,-9517,4058,-9459,4057,-9403,4057,-9357,4058,-9264,4059,-9209,4060,-9173,4061,-9142,4038,-9149,4004,-9128,3967,-9101,3943,-9071,3916,-9041,3896,-9018,3864,-9037,3834,-9013,3806,-8980,3788,-8952,3764,-8952,3729,-8929,3699,-8916,3667,-8945,3646,-8960,3612,-9038,3600,-9011,3627,-9140,3650,-9256,3650,-9307,3650,-9387,3650,-9462,3650,-9462,3650],[-7948,3972,-7949,3921,-7914,3941,-7878,3962,-7842,3955,-7804,3964,-7775,3942,-7811,3931,-7846,3911,-7880,3887,-7909,3866,-7948,3846,-7981,3831,-8001,3799,-8025,3773,-8047,3742,-8086,3743,-8122,3724,-8168,3720,-8199,3745,-8229,3767,-8246,3798,-8257,3831,-8229,3858,-8214,3890,-8178,3892,-8168,3927,-8127,3939,-8094,3961,-8076,3995,-8060,4032,-8052,4064],[-9142,4038,-9112,4067,-9094,4101,-9107,4137,-9065,4147,-9034,4165,-9017,4196,-9043,4228,-8967,4251,-8879,4249,-8809,4250,-8780,4249],[-8803,3780,-8826,3746,-8842,3715,-8880,3719,-8917,3707,-8913,3698],[-8973,3600,-8996,3572,-9017,3542,-9021,3503,-9045,3474,-9066,3438,-9095,3414,-9103,3376,-9123,3344,-9112,3305,-9195,3301,-9251,3301,-9307,3302,-9404,3302,-9404,3302],[-12421,4200,-12366,4200,-12315,4201,-12263,4200,-12216,4201,-12145,4200,-12104,4199,-12033,4199,-12e3,4075,-12e3,4007,-12e3,3933,-11991,3893,-11949,3865,-11908,3836,-11850,3795,-11805,3763,-11738,3713,-11625,3628,-11541,3563,-11463,3500,-11463,3500],[-7505,3845,-7543,3845,-7579,3965,-7579,3972],[-9122,4350,-9115,4315,-9106,4274,-9071,4263,-9064,4251],[-9576,4059,-9583,4098,-9595,4134,-9612,4168,-9622,4203,-9641,4234,-9645,4249],[-8482,3911,-8444,3911,-8423,3883,-8385,3875,-8347,3868,-8305,3870,-8272,3856,-8260,3842],[-8197,3754,-8235,3727,-8272,3712,-8297,3686,-8331,3671,-8368,3660,-8427,3659,-8484,3661,-8529,3663,-8583,3662,-8633,3665,-8711,3664,-8785,3663,-8855,3650,-8900,3650,-8942,3650,-8942,3650],[-7524,3803,-7562,3799,-7567,3795],[-7712,3893,-7746,3908,-7772,3932,-7772,3932],[-8345,4173,-8436,4171,-8481,4170,-8481,4170],[-8500,3100,-8550,3100,-8589,3099,-8652,3099,-8700,3100,-8760,3100,-8740,3067,-8749,3032,-8752,3028],[-8759,4510,-8785,4534,-8781,4571,-8810,4592,-8850,4600,-8909,4614,-9012,4634,-9042,4657,-9042,4657],[-9031,3500,-8949,3499,-8893,3499,-8820,3500,-8820,3500],[-8953,3018,-8972,3049,-8977,3090,-9034,3100,-9083,3100,-9164,3100,-9155,3135,-9140,3171,-9116,3198,-9098,3230,-9103,3265,-9113,3298,-9117,3300],[-11105,4447,-11132,4472,-11170,4456,-11211,4452,-11247,4448,-11284,4442,-11313,4477,-11350,4495,-11369,4525,-11381,4560,-11420,4554,-11457,4564,-11441,4598,-11442,4639,-11464,4667,-11495,4686,-11520,4714,-11553,4730,-11573,4764,-11605,4798,-11605,4900,-11605,4900],[-7246,4273,-7243,4308,-7238,4348,-7218,4381,-7203,4413,-7180,4440,-7163,4475,-7150,4501],[-7334,4501,-7337,4466,-7331,4427,-7341,4393,-7340,4357,-7328,4290,-7326,4275],[-12355,4626,-12317,4619,-12281,4596,-12264,4561,-12227,4554,-12191,4565,-12153,4573,-12118,4561,-12069,4572,-12028,4572,-11980,4585,-11926,4594,-11840,4600,-11750,4600,-11692,4600,-11659,4578,-11668,4531,-11686,4498,-11710,4467,-11722,4429,-11693,4402,-11703,4200,-11762,4200,-11860,4199,-11921,4199,-12e3,4200,-12e3,4200],[-8368,3660,-8328,3660,-8270,3659,-8193,3659,-8168,3659],[-11405,3700,-11405,3776,-11405,3815,-11405,3868,-11405,4010,-11404,4077,-11404,4199,-11288,4200,-11219,4200,-11147,4200,-11105,4200,-11105,4200],[-11703,4900,-11703,4837,-11704,4752,-11704,4641,-11692,4600,-11692,4600],[-11404,4199,-11447,4200,-11503,4200,-11637,4200,-11703,4200,-11703,4200]],fr:[[4032,-1032,3952,-1090,3843,-1129,3783,-1127,3747,-1157,3678,-1160,3531,-1144,3456,-1152,3428,-1016,3394,-969,3276,-923,3219,-893,3156,-876,3116,-859,3074,-834,3020,-708,2962,-652,2942,-594,2952,-542,2934,-450,2975,-445,3012,-409,3050,-357,3074,-303,3047,-241,3081,-170,3042,-114,3187,-103,3390,-95,3770,-310,3777,-368,3920,-468,3920,-468],[-1702,2142,-1475,2150,-1422,2231,-1389,2369,-1250,2477,-1203,2603,-1139,2688,-1055,2699,-974,2686,-879,2712,-882,2766,-869,2588,-1197,2593,-1194,2337,-1288,2329,-1312,2277,-1293,2133,-1685,2133,-1706,2100],[-13054,5480,-12998,5528,-13001,5592,-13171,5655,-13273,5769,-13335,5841,-13427,5886,-13495,5927,-13547,5979,-13648,5946,-13745,5891,-13834,5956,-13904,6e3,-14001,6028,-14100,6031,-14099,6600,-14099,6971,-14099,6971],[-6714,4514,-6779,4570,-6779,4707,-6823,4735,-6891,4719,-6924,4745,-7e3,4669,-7030,4591,-7066,4546,-7108,4531,-7151,4501,-7335,4501,-7487,4500,-7532,4482,-7638,4410,-7682,4363,-7774,4363,-7872,4362,-7917,4347,-7892,4296,-8025,4237,-8128,4221,-8244,4167,-8303,4183,-8290,4243,-8243,4298,-8214,4357,-8234,4444,-8255,4535,-8359,4582,-8389,4612,-8414,4651,-8461,4644,-8488,4690,-8565,4722,-8646,4755,-8744,4794,-8838,4830,-8927,4802,-9083,4827,-9164,4814,-9261,4845,-9363,4861,-9433,4867,-9482,4939,-9516,4900,-9723,4900,-10065,4900,-10405,4900,-10705,4900,-11005,4900,-11300,4900,-11605,4900,-11703,4900,-12e3,4900,-12284,4900,-12284,4900],[-9714,2587,-9824,2606,-9902,2637,-9930,2684,-9952,2754,-10011,2811,-10046,2870,-10096,2938,-10166,2978,-10248,2976,-10311,2897,-10394,2927,-10446,2957,-10471,3012,-10504,3064,-10563,3108,-10614,3140,-10651,3175,-10824,3175,-10824,3134,-10904,3134,-11102,3133,-11331,3204,-11481,3252,-11599,3261,-11713,3253,-11713,3253],[4910,4640,4859,4656,4870,4708,4806,4774,4731,4772,4647,4839,4704,4915,4755,5045,4858,4988,4870,5060,5077,5169,5233,5172,5453,5103,5572,5062,5678,5104,5836,5106,5964,5055,5993,5084,6134,5080,6159,5127,5997,5196,6093,5245,6170,5298,6098,5366,6144,5401,6518,5435,6567,5460,6817,5497,6907,5538,7086,5517,7118,5413,7223,5438,7351,5404,7342,5349,7439,5355,7689,5449,7652,5418,7780,5340,8003,5087,8057,5139,8195,5081,8338,5107,8394,5089,8442,5031,8511,5012,8554,4969,8683,4983,8736,4922,8660,4855,8577,4846,8572,4745,8516,4700,8318,4733,8246,4554,8195,4532,7997,4492,8087,4318,8018,4292,8026,4235,7965,4250,7914,4286,7766,4296,7600,4299,7421,4330,7364,4309,7349,4250,7184,4285,7119,4270,7096,4227,7039,4208,6907,4138,6863,4067,6798,4114,6671,4117,6651,4199,6602,4199,6610,4300,6490,4373,6319,4365,6201,4350,6106,4441,6024,4478,5869,4550,5593,4500,5597,4131,5546,4126,5475,4204,5408,4232,5294,4212,5250,4178,5250,4178],[7096,4227,7042,4152,7116,4114,7187,4139,7305,4087,7178,4015,7101,4024,7060,4022,7067,4096,6933,4073,6901,4009,6854,3953,6770,3958,6744,3914,6818,3890,6839,3816,6783,3715,6707,3736,6652,3736,6654,3797,6522,3840,6417,3889,6352,3936,6238,4005,6188,4108,6046,4122,6008,4143,5997,4222,5863,4275,5779,4217,5693,4183,5709,4132,5597,4131,5597,4131],[14103,-912,14102,-586,14100,-260,14100,-260],[12497,-889,12509,-939,12509,-939],[10966,201,10983,134,11052,77,11116,98,11180,90,11238,141,11286,150,11381,122,11462,143,11513,282,11552,317,11587,431,11701,431,11788,414,11788,414],[-6696,-5490,-6756,-5487,-6863,-5487,-6863,-5264,-6863,-5264],[-6857,-5230,-6950,-5214,-7192,-5201,-7233,-5143,-7231,-5068,-7297,-5074,-7333,-5038,-7341,-4932,-7265,-4888,-7233,-4824,-7245,-4774,-7192,-4688,-7155,-4556,-7166,-4497,-7122,-4478,-7179,-4421,-7146,-4379,-7192,-4341,-7215,-4225,-7175,-4205,-7192,-4083,-7168,-3981,-7141,-3892,-7081,-3855,-7112,-3758,-7112,-3666,-7036,-3601,-7039,-3517,-6982,-3419,-6981,-3327,-7053,-3136,-6992,-3034,-7002,-2937,-6966,-2846,-6900,-2752,-6829,-2690,-6859,-2651,-6842,-2452,-6733,-2403,-6698,-2299,-6627,-2183,-6496,-2208,-6438,-2280,-6399,-2199,-6285,-2203,-6085,-2388,-6003,-2403,-5881,-2477,-5778,-2516,-5763,-2560,-5862,-2712,-5761,-2740,-5649,-2755,-5569,-2739,-5479,-2662,-5463,-2574,-5413,-2555,-5363,-2612,-5365,-2692,-5449,-2747,-5516,-2788,-5629,-2885,-5762,-3022,-5788,-3102,-5814,-3204,-5813,-3304,-5843,-3391,-5843,-3391],[-7037,-1835,-6986,-1809,-6959,-1758,-6910,-1826,-6897,-1898,-6844,-1940,-6876,-2037,-6822,-2149,-6783,-2287,-6711,-2274,-6711,-2274],[3074,-834,3035,-824,2900,-841,2845,-916,2867,-961,2850,-1079,2837,-1179,2934,-1236,2970,-1326,2894,-1325,2852,-1270,2815,-1227,2739,-1213,2716,-1161,2655,-1193,2575,-1178,2542,-1133,2478,-1124,2431,-1126,2391,-1093,2346,-1087,2284,-1102,2240,-1099,2221,-989,2188,-952,2180,-891,2195,-831,2175,-792,2173,-729,2051,-730,2009,-694,1942,-716,1917,-774,1846,-785,1747,-807,1709,-754,1657,-662,1633,-588,1338,-586,1274,-597,1232,-610,1232,-610],[1218,-579,1247,-525,1299,-478,1360,-450,1415,-451,1458,-497,1517,-434,1575,-386,1601,-354,1597,-271,1641,-174,1686,-123,1752,-74,1766,-6,1778,86,1790,174,1810,237,1839,290,1845,350,1854,420,1893,471,1947,503,2029,469,2093,432,2166,422,2240,403,2270,463,2330,461,2441,511,2481,490,2528,517,2640,515,2705,513,2798,441,2843,429,2916,439,2972,460,2995,417,3083,351,3077,234,3117,220,3085,185,3047,158,3009,106,2987,60,2982,-21,2959,-59,2958,-134,2929,-162,2926,-221,2903,-284,2928,-329,2934,-450,2934,-450],[4159,-168,4099,-86,4098,278,4186,392,4213,423,4277,425,4366,496,4496,500,4779,800,4849,884,4894,945,4894,997,4894,1098,4894,1139,4895,1141],[3390,-95,3389,11,3418,52,3467,118,3504,191,3459,305,3448,355,3400,425,3462,485,3530,551,3582,534,3582,478,3616,445,3686,445,3812,360,3867,362,3956,342,3985,384,4077,426,4117,392,4186,392,4186,392],[3841,1800,3790,1743,3717,1726,3685,1696,3675,1629,3632,1482,3643,1442,3627,1356,3587,1258,3526,1208,3483,1132,3473,1091,3426,1063,3396,958,3398,869,3396,946,3384,998,3321,1072,3309,1144,3321,1218,3274,1225,3207,1197,3240,1108,3185,1053,3135,981,3084,971,3e3,1029,2962,1008,2900,960,2797,940,2711,964,2648,955,2596,1014,2507,1027,2480,981,2454,892,2389,862,2457,823,2381,867,2346,895,2356,968,2355,1009,2298,1071,2287,1114,2251,1168,2250,1226,2229,1265,2230,1337,2218,1379,2251,1409,2257,1494,2302,1568,2389,1561,2384,1958,2385,2e3,2500,2e3,2500,2200,2902,2200,3290,2200,3687,2200,3687,2200],[2287,1114,2223,1097,2172,1057,2100,948,2006,901,1909,907,1891,863,1839,828,1797,789,1671,751,1629,775,1528,742,1512,838,1498,880,1455,897,1396,955,1417,1002,1463,992,1547,998,1492,1089,1496,1156,1490,1222,1450,1286,1460,1333,1396,1335,1396,1400,1354,1437,1397,1568,1525,1663,1530,1793,1569,1996,1590,2039,1549,2073,1510,2131,1485,2286,1586,2341,1985,2149,2384,1958,2384,1958],[-7171,1971,-7162,1917,-7194,1862,-7171,1804,-7171,1804],[2127,5519,2231,5502,2276,5486,2273,5433,2089,5431,1966,5443,1966,5443],[13078,4222,13063,4290,13114,4293,13129,4411,13103,4497,13188,4532,13310,4514,13377,4612,13411,4721,13450,4758,13502,4848,13337,4818,13251,4779,13099,4779,13058,4873,12940,4944,12766,4976,12729,5074,12694,5135,12656,5178,12595,5279,12507,5316,12357,5346,12224,5343,12100,5325,12018,5275,12073,5252,12074,5196,12018,5164,11928,5058,11929,5014,11788,4951,11668,4989,11549,4981,11496,5014,11436,5025,11290,4954,11158,4938,11066,4913,10940,4929,10847,4928,10787,4979,10689,5027,10589,5041,10462,5027,10368,5009,10226,5051,10207,5126,10089,5152,9998,5163,9886,5205,9783,5101,9823,5042,9726,4973,9581,4998,9482,5001,9415,5048,9311,5049,9223,5080,9071,5033,8880,4947,8775,4930,8736,4922,8736,4922],[4858,4181,4799,4141,4737,4122,4669,4183,4578,4209,4547,4250,4454,4271,4393,4255,4240,4322,4092,4338,4008,4355,3995,4344],[3822,4710,3826,4755,3877,4783,3974,4790,3967,4878,4008,4931,3859,4993,3801,4992,3739,5038,3662,5023,3536,5058,3502,5121,3422,5126,3439,5177,3375,5233,3272,5224,3216,5206,3154,5274,3130,5307,3230,5313,3269,5335,3173,5379,3138,5416,3076,5481,3088,5555,2990,5579,2937,5567,2818,5617,2786,5676,2777,5724,2729,5747,2772,5779,2742,5872,2813,5930,2798,5948],[2807,6050,3021,6178,3114,6236,3152,6287,3004,6355,3044,6420,2954,6495,3022,6581,2905,6694,2998,6770,2845,6836,2859,6907,2940,6916,3110,6956,3110,6956],[3344,4597,3441,4600,3486,4577,3501,4574],[2859,6907,2901,6977,2773,7016,2618,6983,2569,6909,2473,6865,2366,6889,2236,6884,2125,6937,2064,6911,2003,6907,1988,6841,1799,6857,1773,6801,1677,6801,1611,6730,1511,6619,1356,6479,1392,6444,1357,6405,1258,6407,1193,6313,1199,6180,1263,6129,1230,6012,1147,5943,1103,5886,1103,5886],[1635,-2858,1682,-2808,1722,-2836,1739,-2878,1784,-2886,1847,-2905,1900,-2897,1990,-2846,1990,-2477,2076,-2587,2067,-2648,2089,-2683,2161,-2673,2211,-2628,2258,-2598,2283,-2550,2331,-2527,2373,-2539,2421,-2567,2503,-2572,2567,-2549,2594,-2470,2649,-2462,2679,-2424,2712,-2358,2802,-2283,2943,-2209,2984,-2210,3032,-2227,3119,-2225,3167,-2366,3193,-2437,3175,-2548,3133,-2566,3095,-2602,3068,-2640,3128,-2729,3187,-2718,3207,-2673,3283,-2674,3283,-2674],[2898,-2896,2854,-2865,2807,-2885,2753,-2924,2700,-2988,2775,-3064,2829,-3023,2885,-3007,2932,-2926,2898,-2896,2898,-2896],[-8830,1850,-8885,1788,-9007,1782,-9100,1782,-9100,1725,-9145,1725,-9108,1692,-9071,1669,-9046,1607,-9175,1607,-9223,1525,-9220,1483,-9223,1454],[-5762,-3022,-5698,-3011,-5597,-3088,-5457,-3149,-5379,-3205,-5321,-3273,-5365,-3320,-5337,-3377,-5337,-3377],[-5463,-2574,-5443,-2516,-5429,-2457,-5429,-2402,-5465,-2384,-5503,-2400,-5552,-2357,-5561,-2266,-5647,-2209,-5688,-2228,-5794,-2209,-5787,-2073,-5817,-2018,-5795,-1940,-5767,-1896,-5750,-1817,-5774,-1755,-5828,-1727,-5839,-1688,-5824,-1630,-6016,-1626,-6054,-1509,-6026,-1465,-6050,-1378,-6108,-1348,-6171,-1349,-6213,-1320,-6280,-1300,-6320,-1263,-6432,-1246,-6540,-1157,-6532,-1090,-6544,-1051,-6534,-976,-6665,-993,-6717,-1031,-6805,-1071,-6879,-1104,-6953,-1095,-7009,-1112,-7055,-1101,-7048,-949,-7130,-1008,-7219,-1005,-7256,-952,-7323,-946,-7301,-903,-7357,-842,-7399,-752,-7372,-692,-7312,-663,-7322,-609,-7296,-574,-7289,-528,-7175,-459,-7093,-440,-6989,-430,-6944,-156,-6942,-112,-6958,-55,-7002,-19,-7002,54,-6945,71,-6980,109,-6982,172,-6787,169,-6754,204,-6726,172,-6706,113,-6633,72,-6555,79,-6461,133,-6420,149,-6408,192,-6337,220,-6427,250,-6441,313,-6437,380,-6482,406,-6389,402,-6309,377,-6208,416,-6097,454,-6060,492,-6021,524,-6011,458,-5954,396,-5982,361,-5997,276,-5972,225,-5965,179,-5903,132,-5854,127,-5811,151,-5766,168,-5734,195,-5678,186,-5600,182,-5607,222,-5557,242,-5510,252,-5452,231,-5409,211,-5378,238,-5342,205,-5294,212,-5256,250,-5225,324,-5166,416,-5166,416],[-5817,-2018,-5911,-1936,-6004,-1934,-6179,-1963,-6226,-2051,-6229,-2105,-6269,-2225,-6269,-2225],[-6959,-1758,-6896,-1650,-6939,-1566,-6916,-1532,-6934,-1495,-6895,-1445,-6893,-1360,-6888,-1290,-6867,-1256,-6953,-1095,-6953,-1095],[-8030,-340,-8019,-382,-8044,-443,-8003,-435,-7962,-445,-7921,-496,-7864,-455,-7845,-387,-7784,-300,-7664,-261,-7554,-156,-7524,-91,-7537,-15,-7444,-53,-7412,-100,-7366,-126,-7307,-231,-7233,-244,-7178,-217,-7141,-234,-7081,-226,-7005,-272,-7069,-374,-6989,-430,-6989,-430],[-7537,-15,-7580,9,-7629,42,-7742,39,-7767,83,-7886,138,-7886,138],[-7788,722,-7775,771,-7724,794,-7747,852,-7735,867],[-7133,1178,-7197,1161,-7223,1111,-7261,1082,-7291,1045,-7303,974,-7331,915,-7279,908,-7266,863,-7236,800,-7245,742,-7196,699,-7067,709,-7009,696,-6939,610,-6899,621,-6827,615,-6770,627,-6752,556,-6774,522,-6782,450,-6762,384,-6734,354,-6781,282,-6745,260,-6718,225,-6688,125,-6688,125],[-8296,822,-8283,863,-8293,907,-8293,948,-8255,957],[-8571,1109,-8490,1095,-8435,1100,-8389,1073,-8366,1094],[-8732,1298,-8688,1326,-8676,1375,-8631,1377,-8580,1384,-8516,1436,-8492,1479,-8445,1462,-8398,1475,-8349,1502,-8315,1500],[-8779,1338,-8772,1378,-8851,1385,-8884,1414,-8935,1442,-8923,1487,-8868,1535,-8822,1573,-8822,1573],[-9010,1374,-8972,1413,-8935,1442,-8935,1442],[-8914,1781,-8915,1702,-8923,1589,-8893,1589],[-5976,837,-6055,778,-6030,704,-6116,670,-6114,623,-6073,520,-6073,520],[-5715,597,-5731,507,-5792,481,-5805,406,-5760,333,-5715,277,-5654,190,-5654,190],[-5396,576,-5448,490,-5440,421,-5401,362,-5418,319,-5427,273,-5452,231,-5452,231],[251,5115,312,5078,359,5038,429,4991,480,4999,568,4953,619,4946,666,4920,810,4902,759,4833,747,4762,674,4754,604,4673,602,4627,650,4643,684,4599,710,4533,675,4503,701,4425,755,4413,744,4369,744,4369],[299,4247,183,4234,70,4280,34,4258,-150,4303,-190,4342,-190,4342],[2943,-2209,2879,-2164,2802,-2149,2773,-2085,2730,-2039,2616,-1929,2585,-1871,2526,-1774,2638,-1785,2705,-1794,2760,-1729,2847,-1647,2895,-1604,2952,-1565,3027,-1551,3117,-1586,3164,-1607,3233,-1639,3285,-1671,3285,-1798,3265,-1867,3261,-1942,3266,-2031,3224,-2112,3119,-2225,3119,-2225],[1990,-2477,1990,-2185,2088,-2181,2091,-1825,2166,-1822,2320,-1787,2358,-1828,2422,-1789,2508,-1766,2526,-1774],[1173,-1730,1222,-1711,1281,-1694,1346,-1697,1406,-1742,1826,-1731,1896,-1779,2138,-1793,2321,-1752,2404,-1730,2468,-1735,2508,-1758,2508,-1766],[-1646,1614,-1612,1646,-1562,1637,-1514,1659,-1458,1660,-1410,1630,-1344,1604,-1283,1530,-1217,1462,-1212,1399,-1193,1342,-1155,1314,-1151,1244,-1220,1247,-1322,1258,-1370,1259,-1555,1263,-1615,1255,-1668,1239,-1668,1239],[-1684,1315,-1593,1313,-1551,1328,-1514,1351,-1471,1330,-1428,1328,-1384,1351,-1438,1363,-1508,1388,-1563,1362,-1671,1360,-1671,1360],[-1217,1462,-1167,1539,-1065,1513,-1009,1533,-955,1549,-554,1550,-532,1620,-597,2064,-645,2496,-492,2497,-155,2279,182,2061,206,2014,268,1986,315,1969,316,1906,427,1916,427,1685,372,1618,364,1557,275,1541,138,1532,102,1497,38,1493,-26,1492,-107,1497,-200,1456,-297,1380,-352,1334,-401,1347,-443,1254,-522,1171,-547,1095,-541,1037,-582,1022,-620,1052,-667,1043,-762,1015,-803,1021,-834,1049,-841,1091,-838,1139,-879,1181,-913,1231,-957,1219,-1016,1184,-1059,1192,-1104,1221,-1146,1208,-1151,1244],[-869,2740,-492,2497,-492,2497],[187,614,162,683,167,913,142,983,108,1018,77,1047,90,1100,145,1155,194,1164,249,1223,361,1166,380,1073,360,1033,322,944,291,914,272,851,275,787,269,626,269,626],[1450,1286,1418,1248,1332,1356,1230,1304,1153,1333,1099,1339,1011,1328,952,1285,902,1283,780,1334,733,1310,682,1311,645,1349,544,1387,437,1375,397,1296,368,1255,361,1166,361,1166],[215,1194,218,1263,102,1285,99,1334,43,1399,30,1444,38,1493,38,1493],[427,1916,568,1960,857,2157,1200,2347,1358,2304,1414,2249,1485,2286,1485,2286],[1418,1248,1458,1209,1442,1157,1357,1080,1331,1016,1317,964,1275,872,1222,831,1207,780,1184,740,1175,698,1106,664,1050,706,952,645,876,548,850,477,850,477],[1528,742,1478,641,1446,545,1456,503,1495,421,1541,333,1586,301,1591,256,1594,173,1515,196,1434,223,1308,227,1236,219,1175,233,1128,226,965,228,965,228],[106,593,84,628,57,691,49,741,71,831,46,868,37,947,37,1019,-5,1071,90,1100,90,1100],[-286,500,-325,625,-298,738,-256,822,-283,964,-296,1039,-294,1096,-120,1101,-76,1094,2,1102,2,1102],[-541,1037,-496,1015,-433,961,-398,986,-351,990,-283,964,-283,964],[-771,436,-763,519,-757,571,-799,613,-860,647,-839,691,-849,740,-822,812,-783,858,-808,938,-831,979,-803,1021,-803,1021],[-844,769,-893,731,-941,753,-934,793,-975,854,-1023,841,-1050,872,-1062,927,-1084,969,-1112,1005,-1192,1005,-1243,984,-1271,934,-1325,890,-1325,890],[-1513,1104,-1469,1153,-1412,1168,-1374,1181,-1372,1225,-1370,1259],[-1144,679,-1115,740,-1069,794,-1023,841,-1023,841],[1845,350,1781,356,1713,373,1654,320,1601,227,1601,227],[2457,823,2512,783,2580,698,2621,655,2647,595,2721,555,2737,523],[1299,-478,1262,-444,1191,-504,1191,-504],[1109,-398,1186,-343,1148,-277,1182,-251,1249,-239,1258,-195,1311,-243,1399,-247,1430,-200,1443,-133,1432,-55,1384,4,1428,120,1328,131,1300,183,1308,227,1308,227],[949,101,1128,106,1128,226,1128,226],[3276,-923,3323,-968,3349,-1053,3311,-1161,3331,-1244,3299,-1278,3269,-1371,3322,-1397,3018,-1480,3027,-1551,3027,-1551],[2321,-1752,2256,-1690,2189,-1608,2193,-1290,2402,-1291,2408,-1219,2390,-1172,2402,-1124,2391,-1093],[3456,-1152,3428,-1228,3456,-1358,3527,-1389,3569,-1461,3577,-1590,3534,-1611,3503,-1680,3438,-1618,3431,-1548,3452,-1501,3446,-1461,3407,-1436,3322,-1397,3322,-1397],[3207,-2673,3198,-2629,3184,-2584,3184,-2584],[2903,-284,2963,-292,2994,-235,3047,-241,3047,-241],[3513,3309,3555,3326,3584,3287,3554,3239,3498,3187,3493,3135,3540,3149,3492,2950,3427,3122,3427,3122],[3600,3465,3645,3459,3661,3420,3607,3382,3582,3328,3582,3328],[3554,3239,3554,3178,3540,3149],[1149,3314,1143,3237,1095,3208,1064,3176,995,3138,1006,3096,997,3054,948,3031,906,3210,844,3251,761,3334,753,3410,814,3466,838,3548,822,3643,842,3695,842,3695],[-867,2766,-867,2884,-706,2958,-606,2973,-524,3e3,-486,3050,-369,3090,-365,3164,-307,3172,-262,3209,-131,3226,-113,3265,-173,3392,-179,3453,-217,3517,-217,3517],[948,3031,980,2942,986,2896,968,2814,976,2769,963,2714,971,2651,932,2609,991,2537,995,2494,1031,2438,1077,2456,1156,2410,1200,2347,1200,2347],[3572,3271,3683,3231,3879,3338,3920,3216,3700,3151,3800,3051,3750,3e3,3674,2987,3650,2951,3607,2920,3495,2936,3495,2936],[5607,2606,5626,2571],[5640,2493,5589,2492,5580,2427,5553,2393,5553,2353,5523,2311,5521,2271,5200,2300,5162,2401,5158,2424],[5139,2463,5081,2475,5081,2475],[4842,2855,4771,2853,4746,2900,4657,2910,4730,3006,4798,2998,4798,2998],[3879,3338,4101,3442,4138,3563,4129,3636,4184,3661,4235,3723,4278,3739,4394,3726,4429,3700,4477,3717,4542,3598,4608,3568,4615,3509,4565,3475,4542,3397,4611,3302,4734,3247,4785,3171,4768,3098,4802,3045,4857,2993,4857,2993],[4657,2910,4471,2918,4189,3119,4040,3189,3920,3216,3920,3216],[5311,1665,5278,1735,5200,1900,5500,2e3,5567,2200,5521,2271,5521,2271],[10258,1219,10235,1339,10299,1423,10428,1442,10522,1427,10604,1388,10650,1457,10738,1420,10761,1354,10749,1234,10581,1157,10625,1096,10520,1089,10433,1049,10433,1049],[10214,622,10181,581,10116,569,10108,621,10026,664,10009,646],[9855,993,9904,1096,9959,1189,9920,1280,9921,1327,9910,1383,9843,1462,9819,1512,9890,1618,9850,1684,9786,1757,9738,1845,9780,1863,9825,1971,9896,1975,9954,2019,10012,2042,10055,2011,10060,1951,10128,1946,10104,1841,10106,1751,10211,1811,10300,1796,10320,1831,10396,1824,10472,1743,10478,1644,10559,1557,10554,1472,10522,1427,10522,1427],[10012,2042,10033,2079,10118,2144,10180,2117,10165,2232,10217,2246,10275,2168,10320,2077,10444,2076,10482,1989,10418,1962,10390,1927,10509,1867,10593,1748,10656,1660,10731,1591,10756,1520,10738,1420,10738,1420],[9237,2067,9230,2148,9267,2204,9317,2228,9306,2270,9329,2304,9333,2408,9411,2385,9455,2467,9460,2516,9515,2600,9513,2657,9642,2726,9713,2708,9705,2770,9733,2826,9791,2834,9825,2775,9868,2751,9871,2674,9867,2592,9772,2508,9761,2390,9866,2406,9890,2314,9953,2295,9924,2212,9998,2174,10042,2156,10115,2185,10118,2144,10118,2144],[10217,2246,10271,2271,10350,2270,10448,2282,10533,2335,10581,2298,10672,2279,10657,2222,10704,2181,10805,2155,10805,2155],[12835,3861,12778,3830,12707,3826,12668,3781,12624,3784,12618,3775],[12426,3993,12508,4057,12618,4111,12687,4182,12734,4150,12821,4147,12805,4199,12960,4242,13e3,4298,13064,4240,13064,4240],[11668,4989,11619,4913,11548,4814,11574,4773,11631,4785,11729,4770,11806,4807,11887,4775,11977,4705,11887,4680,11742,4667,11672,4639,11598,4573,11446,4534,11346,4481,11243,4501,11187,4510,11135,4446,11167,4407,11113,4341,11041,4287,10924,4252,10774,4248,10613,4214,10496,4160,10452,4191,10331,4191,10183,4251,10085,4266,9952,4252,9745,4275,9635,4273,9576,4332,9531,4424,9469,4435,9348,4498,9213,4512,9095,4529,9059,4572,9097,4689,9028,4769,8885,4807,8802,4860,8775,4930,8775,4930],[9267,2204,9214,2363,9171,2299,9116,2350,9147,2407,9191,2413,9238,2498,9180,2515,9087,2513,8992,2527,8983,2596,8935,2602,8856,2645,8821,2577,8893,2524,8831,2487,8808,2450,8870,2423,8853,2363,8888,2288,8903,2206,8903,2206],[6818,2369,6884,2436,7104,2436,7084,2521,7028,2572,7017,2649,6951,2694,7062,2799,7178,2791,7282,2896,7345,2998,7442,3098,7441,3169,7526,3227,7445,3277,7410,3344,7375,3432,7424,3475,7576,3451,7687,3465,7784,3549,7891,3432,7881,3351,7921,3299,7918,3248,7846,3262,7874,3152,7972,3088,8111,3018,8048,2973,8009,2879,8106,2842,8200,2793,8330,2736,8467,2724,8525,2673,8602,2663,8723,2640,8806,2641,8817,2681,8804,2745,8812,2788,8873,2809,8881,2730,8974,2672,9037,2688,9122,2681,9203,2684,9211,2745,9170,2777,9250,2790,9341,2864,9457,2928,9541,2903,9612,2945,9659,2883,9625,2841,9733,2826,9733,2826],[8881,2730,8948,2804,9002,2830,9073,2806,9126,2804,9170,2777,9170,2777],[8111,3018,8152,3042,8233,3011,8334,2946,8390,2932,8424,2884,8501,2864,8582,2820,8695,2797,8812,2788,8812,2788],[6150,2508,6188,2624,6332,2676,6323,2722,6275,2738,6273,2826,6177,2870,6137,2930,6087,2983,6255,2932,6355,2947,6415,2934,6505,2947,6635,2989,6638,3074,6694,3130,6768,3130,6856,3171,6932,3190,6926,3250,6969,3311,7032,3336,6993,3402,7088,3399,7116,3435,7161,3515,7150,3565,7126,3607,7185,3651,7292,3672,7407,3684,7458,3702,7516,3713,7590,3667,7619,3590,7784,3549,7784,3549],[6783,3715,6886,3734,6952,3761,7012,3759,7038,3814,7081,3849,7135,3826,7154,3791,7145,3707,7184,3674,7219,3695,7264,3705,7326,3750,7395,3742,7498,3742,7516,3713],[6087,2983,6178,3074,6170,3138,6094,3155,6086,3218,6054,3298,6096,3353,6053,3368,6080,3440,6121,3565,6223,3527,6298,3540,6319,3586,6398,3601,6455,3631,6474,3711,6559,3730,6622,3739,6652,3736],[7101,4024,7065,3994,6956,4010,6946,3953,7055,3960,7178,3928,7368,3943,7393,3851,7486,3838,7498,3742,7498,3742],[8026,4235,7854,4158,7819,4119,7691,4107,7653,4043,7547,4056,7478,4037,7382,3989,7368,3943,7368,3943],[6121,3565,6112,3649,6038,3653,5923,3741,5844,3752,5733,3803,5662,3812,5618,3794,5551,3796,5480,3739,5392,3720,5392,3720],[4477,3717,4422,3797,4411,3943,4479,3971,4495,3934,4546,3887,4614,3874,4768,3951,4835,3929,4801,3879,4863,3827,4888,3832],[3615,3582,3669,3626,3674,3682,3817,3690,3870,3671,3952,3672,4068,3709,4121,3707,4235,3723,4235,3723],[4614,3874,4574,3932,4530,3947,4479,3971,4440,4e3,4366,4025,4375,4074,4497,4125,4556,4081,4589,4022,4561,3990,4604,3963,4648,3946,4651,3877,4651,3877],[2064,6911,2198,6862,2354,6794,2357,6640,2390,6601,2390,6601],[3179,5210,3093,5204,3056,5132,3016,5142,2926,5137,2862,5143,2824,5157,2746,5159,2634,5183,2533,5191,2455,5189,2401,5162,2353,5158,2351,5202,2320,5249,2380,5269,2353,5347,2348,5391,2445,5391,2554,5428,2577,5485,2659,5517,2649,5561,2710,5578,2818,5617,2818,5617],[2960,4529,2915,4546,2868,4530,2823,4549,2866,4594,2894,4626,2976,4635,2956,4693,2941,4735,2912,4785,2867,4812,2826,4816,2752,4847,2686,4837,2620,4822,2521,4789,2440,4798,2376,4799,2314,4810,2271,4788,2208,4842,2228,4883,2278,4903,2252,4948,2343,5031,2392,5043,2353,5158,2353,5158],[2256,4909,2161,4947,2089,4933,2042,4943,1982,4922,1932,4957,1891,4944,1839,4999,1765,5005,1687,5047,1618,5042,1549,5078,1502,5111,1461,5175,1444,5263,1407,5298,1412,5376,1412,5376],[2273,5433,2324,5422,2348,5391],[2271,4788,2210,4767,2163,4699,2102,4632,2022,4613,1960,4617,1883,4591,1846,4576,1763,4595,1688,4638,1637,4684,1620,4685],[1698,4812,1690,4772,1634,4771,1620,4685,1514,4666,1463,4643,1381,4651,1238,4677,1215,4711,1117,4694,1044,4689,993,4692,948,4710,960,4752,1040,4730,1142,4752,1214,4770,1262,4767,1303,4764,1288,4829,1360,4888,1434,4856,1490,4896,1603,4873,1650,4879,1696,4860,1698,4812,1749,4787,1870,4788,1918,4811,1966,4827,2024,4833,2080,4862,2187,4832,2208,4842],[2823,4549,2805,4595,2816,4637,2813,4681,2755,4741,2723,4783,2692,4812,2662,4822],[2856,4371,2797,4381,2724,4418,2607,4394,2557,4369,2410,4374,2333,4390,2266,4424,2246,4470,2156,4477,2148,4518,2087,4542,2022,4613,2022,4613],[2105,5603,2220,5634,2388,5627,2486,5637,2553,5610,2649,5561,2649,5561],[2431,5779,2517,5797,2560,5785,2646,5748,2729,5747,2729,5747],[1502,5111,1457,5100,1406,5093,1334,5073,1297,5048,1224,5027,1252,4955,1303,4931,1360,4888,1360,4888],[960,4752,852,4783,747,4762,747,4762],[619,4946,624,4990,616,5080,599,5185,659,5185,684,5223,709,5314,691,5348],[853,5496,928,5483,992,5498,992,5498],[2800,4201,2714,4214,2612,4183,2611,4133,2520,4123,2449,4158,2369,4131,2295,4134,2288,4200,2238,4232,2261,4290,2298,4321,2250,4364,2266,4424,2266,4424],[2612,4183,2660,4156,2629,4094,2606,4082],[2015,3963,2062,4011,2100,4058,2167,4093,2206,4115,2260,4113,2295,4134,2295,4134],[4155,4154,4262,4158,4358,4109,4358,4109],[1937,4188,1974,4269,2028,4232,2059,4186,2060,4109,2102,4084,2102,4084],[1883,4591,1907,4552,1939,4524,1901,4486,1855,4508,1786,4507,1700,4523,1653,4521,1596,4523,1575,4482,1624,4435,1691,4367,1730,4345,1767,4303,1856,4265,1845,4248],[1371,4550,1441,4547,1493,4547,1532,4573,1577,4624,1657,4650,1657,4650],[1044,4689,1036,4648,992,4631,918,4644,897,4604,849,4600,776,4582,727,4578,684,4599,684,4599],[568,4953,578,5009,604,5013],[331,5135,405,5127,497,5147,561,5104,616,5080,616,5080],[-903,4188,-867,4214,-826,4228,-801,4179,-742,4179,-667,4188,-639,4138,-685,4111,-686,4033,-707,3971,-750,3963,-710,3903,-737,3837,-703,3808,-754,3743,-745,3710],[-757,5513,-737,5460,-757,5406,-695,5407,-620,5387,-620,5387],[1381,4651,1370,4602,1394,4559,1394,4559],[4497,4125,4596,4112,4650,4106,4615,4172,4641,4186],[11421,453,11466,401,11487,435,11535,432,11540,495,11545,545,11545,545],[1696,4860,1754,4880,1791,4900,1840,4931,1885,4950,1885,4950],[4308,1270,4235,1254,4201,1287,4160,1345,4115,1377,4090,1412,4003,1452,3934,1453,3851,1451,3791,1496,3759,1421,3643,1442,3643,1442],[4278,1635,4322,1667,4312,1709,4338,1758,4379,1732,4522,1743,4637,1723,4700,1695,4747,1712,4818,1817,4912,1862,5200,1900,5200,1900],[3398,3506,3353,3504,3292,3509,3273,3514],[2500,2200,2500,2568,2500,2924,2470,3004,2496,3066,2480,3109,2517,3157,2517,3157],[3530,551,3471,659,3425,683,3408,723,3357,771,3295,778,3329,836,3382,838,3398,869],[4235,1254,4200,1210,4166,1163,4176,1105,4231,1103,4278,1093,4256,1057,4293,1002,4330,954,4368,918,4695,800,4779,800,4779,800],[4314,1146,4278,1093,4278,1093],[3042,-114,2982,-144,2958,-134],[3083,351,3125,378,3188,356,3269,379,3339,379,3400,425,3400,425],[1901,4486,1912,4442,1960,4404,1945,4357,1903,4343,1856,4265,1856,4265],[2059,4186,2135,4221,2192,4230,2238,4232,2238,4232],[2158,4225,2177,4268,2127,4291,2081,4327,2050,4288,1996,4311,1949,4335,1922,4352],[2026,4281,2007,4259]]};var kc={NY:[[-7407,4066,-7409,4057,-7426,4050,-7420,4063,-7407,4066],[-7976,4227,-7915,4255,-7905,4269,-7885,4278,-7893,4296,-7901,4299,-7901,4306,-7907,4308,-7907,4326,-7849,4337,-7780,4334,-7753,4323,-7680,4331,-7642,4352,-7630,4351,-7620,4357,-7623,4380,-7630,4384,-7613,4390,-7638,4403,-7631,4420,-7591,4437,-7531,4484,-7483,4502,-7334,4501,-7338,4484,-7333,4479,-7339,4464,-7329,4444,-7333,4437,-7331,4427,-7344,4404,-7335,4377,-7343,4359,-7330,4362,-7325,4355,-7326,4275,-7351,4209,-7355,4130,-7348,4121,-7373,4110,-7366,4098,-7381,4085,-7378,4079,-7372,4087,-7349,4095,-7323,4090,-7314,4097,-7264,4098,-7228,4116,-7233,4111,-7210,4099,-7186,4107,-7305,4067,-7394,4054,-7401,4057,-7405,4069,-7391,4100,-7470,4136,-7474,4143,-7498,4148,-7508,4161,-7508,4180,-7526,4187,-7536,4200,-7976,4200,-7976,4227]],MA:[[-7028,4131,-7013,4129,-7006,4131,-7002,4137,-6996,4125,-7012,4124,-7028,4131],[-7083,4135,-7077,4135,-7060,4148,-7049,4139,-7045,4142,-7045,4135,-7071,4134,-7078,4130,-7083,4135],[-7326,4275,-7129,4270,-7126,4274,-7118,4274,-7118,4279,-7113,4282,-7106,4281,-7103,4286,-7082,4287,-7078,4269,-7069,4265,-7065,4269,-7060,4266,-7065,4258,-7087,4255,-7083,4250,-7099,4241,-7095,4234,-7100,4235,-7101,4228,-7096,4227,-7088,4231,-7072,4221,-7064,4209,-7070,4199,-7055,4193,-7052,4186,-7054,4182,-7041,4174,-7026,4171,-7e3,4181,-7003,4193,-7008,4190,-7009,4203,-7015,4206,-7020,4202,-7024,4207,-7012,4207,-7003,4202,-6997,4191,-6993,4169,-6999,4154,-7001,4155,-6997,4165,-7e3,4167,-7035,4164,-7049,4155,-7061,4154,-7079,4145,-7095,4141,-7066,4154,-7063,4171,-7072,4174,-7072,4168,-7074,4170,-7076,4165,-7091,4162,-7095,4151,-7112,4150,-7113,4166,-7120,4168,-7133,4178,-7134,4190,-7138,4189,-7138,4202,-7276,4204,-7277,4200,-7282,4200,-7281,4204,-7349,4205,-7351,4209,-7326,4275]]};var Gs=[-81.5,-61.5,36.5,48.5],e1=[[0,0,0,2400,2442,2400,2442,2393,2419,2373,2411,2359,2401,2356,2391,2349,2385,2349,2384,2346,2369,2332,2360,2329,2336,2332,2324,2344,2303,2356,2271,2355,2258,2363,2243,2367,2226,2375,2213,2373,2173,2379,2162,2379,2146,2387,2135,2386,2103,2393,2086,2389,2105,2390,2139,2381,2142,2379,2141,2376,2138,2374,2122,2373,2127,2365,2131,2364,2151,2371,2191,2373,2205,2371,2231,2365,2235,2360,2242,2361,2267,2349,2282,2347,2295,2351,2310,2346,2319,2342,2326,2331,2331,2329,2353,2325,2345,2315,2341,2298,2335,2294,2333,2283,2319,2267,2314,2255,2293,2240,2271,2231,2272,2228,2260,2219,2258,2206,2252,2199,2208,2186,2203,2189,2198,2176,2193,2172,2180,2150,2173,2144,2157,2123,2141,2115,2108,2104,2061,2072,2054,2060,2039,2052,2029,2048,1997,2045,1956,2034,1924,2038,1897,2021,1854,2011,1848,1994,1807,1981,1779,1960,1771,1957,1745,1956,1701,1942,1703,1939,1696,1922,1668,1915,1664,1911,1659,1897,1647,1881,1629,1868,1616,1853,1601,1845,1565,1842,1549,1835,1527,1818,1518,1807,1500,1798,1473,1798,1460,1806,1436,1806,1428,1812,1424,1812,1434,1802,1480,1793,1493,1788,1497,1790,1498,1787,1497,1784,1508,1771,1497,1766,1470,1764,1457,1753,1406,1733,1398,1725,1395,1718,1370,1709,1357,1700,1406,1713,1419,1723,1420,1729,1434,1736,1456,1739,1471,1747,1491,1746,1499,1749,1507,1754,1522,1767,1529,1768,1545,1776,1553,1784,1563,1786,1586,1786,1588,1783,1596,1785,1599,1793,1595,1806,1602,1817,1608,1821,1611,1829,1609,1835,1610,1841,1617,1850,1648,1871,1657,1880,1659,1883,1658,1894,1669,1910,1692,1915,1714,1929,1725,1927,1754,1935,1766,1943,1766,1949,1789,1961,1801,1972,1820,1979,1845,1984,1852,1989,1862,2005,1879,2012,1899,2014,1908,2023,1927,2033,1931,2034,1948,2027,1957,2026,2039,2049,2059,2058,2069,2068,2077,2071,2096,2070,2105,2072,2116,2079,2128,2079,2137,2083,2145,2083,2154,2091,2193,2102,2222,2123,2243,2142,2261,2163,2285,2174,2290,2180,2294,2194,2300,2200,2320,2209,2382,2263,2388,2266,2390,2269,2391,2278,2411,2298,2435,2306,2450,2319,2470,2329,2489,2347,2531,2369,2535,2373,2555,2375,2572,2386,2588,2390,2601,2400,3457,2400,3439,2394,3435,2387,3437,2386,3434,2384,3391,2377,3355,2367,3359,2365,3359,2361,3344,2341,3315,2335,3308,2337,3308,2332,3310,2330,3302,2325,3264,2308,3243,2302,3214,2301,3205,2304,3202,2309,3199,2310,3185,2313,3167,2319,3143,2323,3122,2334,3121,2345,3118,2340,3109,2339,3087,2320,3043,2323,3040,2322,3047,2320,3045,2315,3042,2313,3025,2323,3005,2324,2997,2322,2992,2312,2983,2312,2980,2309,2971,2310,2967,2307,2960,2305,2931,2300,2954,2297,2963,2301,2977,2302,2988,2308,3023,2315,3029,2314,3028,2308,3031,2304,3048,2301,3052,2297,3057,2299,3106,2285,3136,2281,3146,2277,3152,2270,3162,2245,3174,2234,3166,2231,3173,2224,3182,2234,3205,2237,3227,2252,3243,2256,3258,2264,3295,2270,3304,2268,3289,2260,3286,2256,3334,2263,3340,2262,3343,2259,3342,2254,3328,2250,3340,2249,3343,2248,3345,2242,3347,2242,3350,2251,3354,2253,3364,2248,3366,2246,3350,2240,3348,2237,3337,2236,3340,2233,3337,2231,3340,2228,3334,2221,3322,2212,3318,2204,3325,2204,3315,2194,3314,2190,3327,2197,3318,2171,3318,2180,3314,2179,3308,2169,3308,2159,3291,2155,3288,2150,3280,2147,3275,2141,3226,2118,3251,2116,3260,2119,3257,2111,3259,2109,3270,2111,3293,2119,3303,2112,3319,2119,3340,2116,3335,2113,3339,2097,3329,2093,3321,2083,3319,2077,3324,2061,3331,2052,3342,2045,3332,2043,3329,2040,3329,2035,3334,2040,3350,2034,3348,2038,3350,2040,3358,2037,3359,2031,3357,2011,3362,2008,3365,2e3,3358,1996,3362,1993,3369,1993,3378,1984,3375,1971,3359,1965,3368,1964,3385,1968,3384,1970,3388,1974,3396,1964,3387,1956,3388,1945,3397,1948,3419,1948,3424,1945,3450,1947,3468,1939,3466,1937,3470,1933,3475,1934,3478,1937,3484,1932,3492,1937,3505,1937,3542,1926,3545,1923,3542,1920,3528,1917,3521,1912,3487,1912,3484,1907,3481,1907,3491,1898,3499,1901,3526,1892,3527,1887,3535,1885,3539,1878,3548,1877,3557,1873,3548,1869,3553,1868,3562,1871,3566,1869,3565,1867,3566,1865,3569,1867,3568,1875,3574,1872,3581,1875,3612,1875,3618,1871,3603,1872,3615,1865,3599,1865,3595,1864,3597,1862,3615,1860,3617,1863,3629,1860,3648,1863,3654,1861,3640,1855,3630,1853,3624,1854,3629,1849,3643,1845,3643,1848,3648,1852,3648,1847,3661,1853,3662,1856,3664,1853,3659,1847,3676,1853,3687,1852,3683,1858,3676,1861,3680,1862,3745,1853,3765,1854,3748,1852,3754,1849,3764,1848,3774,1843,3759,1837,3746,1835,3742,1829,3750,1833,3753,1831,3750,1822,3759,1831,3769,1826,3771,1829,3766,1831,3767,1836,3777,1838,3787,1837,3795,1832,3805,1833,3798,1823,3801,1821,3828,1835,3826,1837,3812,1831,3817,1836,3846,1841,3888,1862,3903,1872,3918,1878,3921,1874,3916,1870,3923,1847,3921,1841,3933,1836,3941,1831,3959,1825,3967,1825,3972,1828,3975,1827,3970,1826,3976,1823,3978,1828,3982,1829,3985,1835,4e3,1838,4e3,1731,3986,1729,3978,1730,3972,1735,3970,1731,3962,1735,3959,1734,3972,1724,3965,1723,3972,1717,3961,1718,3959,1722,3949,1720,3949,1716,3935,1720,3938,1716,3928,1716,3933,1711,3932,1709,3924,1711,3923,1707,3921,1706,3913,1711,3912,1705,3905,1707,3899,1702,3898,1706,3890,1702,3905,1698,3903,1697,3894,1698,3885,1694,3869,1695,3863,1691,3854,1692,3849,1690,3846,1686,3844,1687,3838,1684,3832,1684,3831,1682,3832,1679,3821,1682,3817,1679,3820,1676,3813,1674,3810,1667,3807,1668,3805,1680,3799,1673,3795,1671,3790,1674,3787,1668,3794,1661,3790,1660,3784,1667,3780,1665,3779,1667,3768,1661,3769,1658,3763,1660,3739,1657,3740,1652,3735,1650,3741,1646,3734,1643,3731,1643,3727,1648,3725,1645,3714,1648,3702,1642,3700,1643,3700,1654,3697,1656,3691,1653,3688,1656,3688,1653,3697,1642,3688,1635,3687,1643,3681,1646,3680,1655,3676,1658,3674,1657,3676,1650,3672,1638,3668,1641,3669,1646,3666,1644,3664,1638,3657,1636,3657,1641,3653,1648,3649,1642,3653,1638,3643,1626,3617,1631,3622,1634,3617,1637,3609,1634,3616,1630,3616,1623,3612,1619,3598,1625,3574,1642,3568,1643,3572,1635,3581,1634,3586,1628,3591,1619,3591,1610,3595,1604,3594,1598,3590,1595,3584,1593,3583,1594,3584,1597,3581,1598,3574,1588,3571,1590,3574,1594,3568,1595,3557,1591,3554,1595,3548,1596,3547,1601,3541,1594,3538,1598,3543,1606,3538,1602,3533,1605,3530,1604,3532,1601,3525,1600,3514,1602,3512,1611,3516,1619,3512,1624,3517,1627,3514,1630,3520,1633,3522,1639,3514,1635,3487,1627,3488,1617,3493,1614,3498,1602,3491,1605,3485,1595,3481,1595,3476,1598,3475,1604,3476,1607,3468,1616,3460,1616,3455,1607,3439,1613,3442,1609,3439,1608,3440,1603,3435,1595,3440,1594,3430,1591,3433,1586,3432,1583,3448,1582,3437,1576,3458,1574,3430,1574,3433,1570,3432,1566,3439,1564,3442,1565,3437,1568,3440,1569,3447,1566,3442,1560,3453,1560,3446,1553,3442,1552,3439,1554,3437,1553,3430,1558,3433,1560,3414,1568,3419,1562,3428,1559,3428,1554,3415,1547,3412,1540,3404,1536,3401,1528,3390,1532,3388,1530,3379,1532,3380,1530,3376,1528,3389,1526,3391,1524,3388,1516,3385,1514,3381,1516,3370,1512,3357,1512,3359,1509,3366,1507,3367,1500,3360,1498,3351,1492,3337,1491,3334,1486,3331,1486,3343,1475,3337,1475,3336,1473,3337,1471,3332,1466,3324,1475,3317,1476,3323,1468,3324,1462,3319,1461,3310,1473,3306,1475,3314,1461,3309,1453,3304,1452,3292,1467,3297,1452,3297,1446,3295,1443,3289,1444,3288,1441,3285,1442,3286,1449,3283,1452,3274,1435,3270,1438,3273,1446,3272,1450,3265,1442,3261,1445,3252,1461,3252,1457,3249,1455,3255,1444,3250,1435,3242,1435,3234,1439,3237,1449,3235,1453,3232,1452,3229,1447,3226,1449,3233,1434,3232,1423,3229,1421,3232,1409,3226,1416,3220,1413,3208,1420,3220,1401,3217,1400,3214,1409,3210,1412,3208,1405,3203,1405,3205,1394,3190,1406,3191,1411,3187,1415,3166,1399,3162,1402,3154,1403,3152,1415,3149,1417,3150,1410,3144,1414,3146,1428,3144,1438,3141,1436,3139,1431,3142,1427,3140,1421,3137,1426,3136,1442,3129,1453,3128,1461,3126,1461,3128,1454,3124,1454,3118,1464,3113,1465,3114,1461,3106,1456,3100,1471,3099,1462,3108,1448,3104,1441,3102,1441,3103,1444,3102,1446,3098,1443,3099,1440,3095,1440,3092,1449,3089,1448,3088,1443,3085,1446,3084,1454,3076,1449,3073,1462,3077,1470,3075,1470,3070,1465,3070,1471,3066,1472,3066,1479,3070,1486,3067,1495,3070,1502,3063,1517,3061,1519,3058,1517,3062,1533,3072,1546,3077,1569,3081,1575,3090,1581,3093,1587,3107,1598,3131,1611,3132,1615,3130,1617,3111,1617,3062,1579,3061,1578,3062,1583,3064,1587,3100,1616,3143,1639,3149,1631,3149,1622,3162,1624,3175,1633,3180,1639,3181,1638,3193,1647,3214,1656,3211,1656,3177,1642,3165,1639,3152,1634,3148,1636,3155,1646,3208,1671,3221,1679,3254,1691,3264,1699,3327,1728,3358,1738,3398,1746,3417,1754,3421,1760,3417,1764,3401,1767,3404,1768,3434,1762,3436,1757,3430,1750,3427,1739,3430,1737,3429,1734,3422,1730,3427,1725,3427,1722,3431,1721,3435,1728,3439,1730,3455,1722,3470,1710,3469,1697,3473,1701,3478,1700,3476,1706,3480,1712,3473,1714,3463,1723,3460,1730,3467,1732,3467,1737,3477,1743,3507,1750,3519,1755,3535,1756,3538,1758,3540,1762,3548,1762,3553,1760,3557,1765,3584,1764,3595,1767,3599,1766,3606,1758,3608,1765,3613,1769,3628,1772,3622,1774,3599,1775,3581,1779,3537,1779,3533,1779,3522,1770,3518,1772,3518,1776,3513,1780,3489,1779,3492,1780,3487,1783,3479,1783,3451,1779,3437,1780,3437,1777,3430,1778,3422,1774,3408,1780,3385,1783,3365,1778,3359,1772,3360,1765,3347,1759,3345,1764,3347,1766,3335,1769,3321,1769,3314,1765,3313,1770,3314,1777,3319,1786,3340,1794,3333,1797,3370,1812,3371,1817,3386,1823,3403,1835,3409,1837,3414,1842,3412,1848,3423,1854,3424,1859,3439,1865,3442,1863,3434,1856,3433,1849,3440,1853,3447,1853,3446,1855,3439,1856,3445,1861,3445,1868,3430,1878,3427,1875,3432,1872,3426,1869,3416,1858,3407,1855,3404,1845,3397,1844,3391,1846,3399,1853,3402,1863,3394,1869,3394,1881,3391,1877,3386,1877,3374,1891,3364,1898,3362,1909,3350,1918,3347,1917,3360,1907,3359,1900,3373,1889,3386,1872,3383,1865,3365,1850,3372,1845,3362,1845,3346,1823,3343,1822,3337,1828,3319,1826,3311,1821,3301,1812,3263,1802,3196,1773,3191,1766,3160,1757,3149,1749,3142,1753,3135,1748,3118,1742,3104,1745,3092,1757,3073,1762,3100,1780,3100,1788,3098,1793,3088,1785,3081,1771,3076,1772,3067,1770,3061,1767,3069,1758,3086,1755,3088,1752,3077,1748,3072,1743,3072,1740,3062,1736,3059,1732,3050,1741,3038,1741,3034,1738,3050,1737,3048,1732,3044,1730,3031,1729,3028,1723,3021,1722,3009,1715,3007,1717,3008,1723,3002,1731,2991,1728,2962,1715,2956,1716,2958,1717,2955,1719,2951,1713,2942,1712,2941,1713,2944,1719,2940,1722,2939,1719,2922,1712,2918,1723,2931,1726,2926,1729,2917,1731,2911,1738,2906,1736,2903,1732,2896,1734,2892,1729,2890,1719,2892,1715,2887,1716,2875,1729,2872,1741,2867,1740,2866,1744,2862,1746,2862,1740,2865,1736,2859,1736,2858,1734,2859,1732,2866,1731,2869,1723,2880,1714,2878,1711,2879,1708,2886,1703,2892,1694,2887,1686,2883,1685,2877,1690,2874,1685,2877,1683,2876,1679,2872,1678,2861,1684,2859,1681,2867,1673,2870,1663,2872,1673,2880,1670,2879,1672,2881,1674,2879,1677,2882,1678,2885,1674,2887,1664,2891,1667,2892,1671,2888,1680,2897,1672,2902,1671,2905,1663,2894,1653,2885,1653,2883,1648,2881,1650,2877,1643,2866,1634,2859,1631,2861,1629,2848,1632,2846,1629,2848,1626,2844,1626,2835,1631,2838,1636,2837,1640,2833,1642,2828,1640,2830,1638,2828,1637,2821,1640,2825,1632,2823,1628,2827,1626,2823,1625,2818,1619,2813,1632,2809,1633,2810,1624,2812,1622,2809,1621,2799,1622,2800,1625,2799,1627,2794,1625,2792,1629,2789,1629,2782,1623,2787,1622,2785,1612,2787,1608,2774,1606,2772,1606,2771,1613,2768,1613,2757,1600,2751,1604,2751,1619,2743,1608,2743,1606,2740,1608,2744,1617,2742,1620,2739,1615,2734,1617,2731,1610,2725,1608,2730,1599,2728,1596,2722,1597,2720,1579,2716,1582,2715,1587,2720,1597,2715,1594,2712,1582,2707,1585,2707,1600,2704,1599,2702,1593,2694,1594,2703,1589,2706,1581,2703,1577,2697,1579,2688,1566,2685,1570,2686,1575,2682,1574,2679,1583,2678,1596,2672,1597,2670,1600,2668,1598,2668,1592,2663,1592,2660,1605,2656,1600,2656,1593,2649,1599,2648,1604,2638,1606,2638,1602,2646,1597,2643,1593,2645,1590,2637,1590,2629,1593,2622,1585,2624,1582,2618,1581,2615,1581,2614,1583,2614,1597,2604,1599,2609,1590,2607,1587,2610,1584,2607,1578,2604,1577,2603,1586,2595,1581,2585,1582,2591,1573,2589,1561,2595,1559,2596,1556,2594,1553,2591,1555,2597,1549,2591,1548,2573,1559,2563,1559,2553,1566,2549,1567,2536,1563,2539,1574,2542,1575,2548,1573,2550,1574,2547,1579,2553,1583,2559,1581,2560,1582,2556,1589,2547,1585,2541,1579,2537,1580,2540,1589,2545,1593,2552,1607,2551,1611,2540,1612,2535,1596,2539,1595,2531,1591,2529,1591,2530,1595,2527,1595,2516,1588,2503,1584,2512,1566,2511,1563,2500,1559,2486,1532,2482,1527,2483,1517,2489,1518,2487,1513,2482,1509,2476,1508,2472,1500,2466,1502,2465,1498,2462,1499,2459,1494,2462,1491,2447,1486,2448,1491,2456,1502,2452,1502,2438,1488,2440,1496,2426,1495,2431,1502,2426,1503,2431,1510,2427,1512,2424,1507,2419,1505,2421,1501,2414,1499,2404,1476,2398,1467,2392,1479,2391,1467,2386,1474,2389,1483,2386,1488,2394,1501,2393,1504,2383,1490,2381,1477,2385,1468,2381,1461,2381,1470,2375,1468,2366,1473,2370,1479,2369,1481,2370,1485,2375,1483,2370,1488,2369,1491,2373,1501,2377,1505,2374,1505,2371,1504,2348,1477,2354,1474,2354,1468,2351,1463,2355,1469,2359,1469,2351,1452,2348,1452,2347,1457,2348,1462,2345,1463,2339,1497,2339,1503,2347,1512,2337,1507,2325,1497,2324,1493,2329,1492,2334,1495,2336,1492,2342,1458,2344,1455,2342,1447,2334,1440,2332,1442,2332,1448,2329,1451,2329,1459,2332,1463,2327,1469,2329,1473,2326,1474,2319,1471,2325,1467,2324,1460,2319,1457,2318,1460,2306,1450,2303,1445,2315,1466,2314,1470,2308,1465,2303,1453,2298,1448,2295,1448,2308,1464,2310,1470,2296,1466,2302,1470,2303,1473,2300,1472,2292,1466,2278,1461,2264,1451,2258,1443,2252,1440,2254,1433,2252,1431,2243,1430,2258,1427,2260,1422,2259,1412,2248,1409,2249,1412,2246,1411,2239,1405,2238,1410,2235,1410,2229,1405,2226,1397,2228,1389,2234,1392,2236,1391,2226,1384,2225,1379,2219,1378,2209,1370,2196,1368,2186,1360,2183,1350,2186,1346,2180,1339,2183,1338,2177,1334,2168,1319,2166,1317,2162,1318,2157,1324,2154,1324,2149,1312,2159,1312,2139,1283,2137,1275,2138,1265,2127,1265,2140,1258,2139,1256,2145,1243,2144,1242,2135,1250,2136,1244,2140,1240,2151,1236,2145,1235,2149,1231,2159,1231,2164,1226,2164,1234,2174,1239,2174,1235,2180,1233,2180,1227,2177,1227,2172,1221,2165,1222,2158,1216,2138,1213,2124,1208,2126,1206,2122,1200,2129,1205,2132,1200,2122,1194,2115,1193,2116,1189,2122,1186,2117,1185,2111,1189,2108,1188,2105,1183,2108,1174,2110,1172,2100,1176,2098,1175,2103,1172,2099,1171,2092,1174,2090,1172,2097,1168,2092,1166,2090,1164,2092,1162,2097,1160,2101,1162,2100,1157,2108,1156,2110,1153,2107,1150,2110,1148,2121,1153,2123,1150,2125,1151,2126,1154,2121,1158,2121,1164,2133,1154,2144,1152,2151,1147,2157,1141,2157,1135,2174,1118,2175,1112,2182,1104,2179,1101,2172,1102,2177,1103,2170,1113,2167,1102,2162,1103,2157,1100,2169,1091,2187,1091,2191,1088,2195,1074,2193,1063,2212,1051,2245,1047,2235,1046,2232,1045,2233,1044,2252,1045,2262,1049,2295,1058,2300,1063,2300,1076,2295,1082,2303,1084,2293,1088,2290,1087,2286,1078,2284,1099,2280,1108,2267,1113,2262,1110,2262,1108,2266,1108,2262,1103,2251,1112,2254,1116,2262,1117,2284,1112,2290,1108,2303,1091,2311,1071,2315,1068,2306,1068,2304,1059,2308,1062,2314,1059,2312,1035,2304,1036,2263,1032,2252,1029,2245,1022,2248,1029,2236,1026,2229,1027,2221,1024,2216,1028,2204,1015,2181,1011,2168,1004,2163,1006,2167,1010,2169,1016,2168,1037,2175,1046,2172,1048,2168,1044,2156,1049,2155,1043,2157,1038,2152,1038,2145,1029,2143,1032,2141,1032,2139,1029,2130,1026,2131,1018,2119,1028,2118,1023,2113,1016,2115,1010,2110,1007,2105,1006,2106,1008,2092,1001,2086,1004,2090,1005,2091,1007,2087,1013,2087,1009,2078,1009,2080,1005,2063,994,2059,1e3,2061,1004,2059,1012,2059,1029,2078,1059,2074,1059,2065,1045,2054,1045,2052,1036,2048,1030,2040,1032,2038,1034,2043,1050,2040,1051,2038,1044,2033,1047,2027,1052,2026,1059,2022,1064,2020,1057,2022,1048,2026,1045,2027,1041,2023,1035,2016,1039,2010,1036,2015,1034,2018,1026,2015,1019,2011,1015,2015,1008,2015,997,2009,981,2e3,973,1994,975,1980,973,1925,961,1925,962,1929,964,1923,969,1905,969,1893,964,1884,970,1881,969,1878,962,1861,965,1860,960,1855,962,1843,957,1830,961,1830,970,1822,973,1827,967,1829,964,1827,960,1830,958,1826,955,1809,958,1801,954,1799,951,1796,954,1792,953,1779,957,1768,955,1763,951,1752,955,1722,949,1718,961,1697,941,1689,942,1681,938,1678,935,1678,930,1673,930,1663,935,1663,932,1658,931,1656,933,1651,926,1646,923,1642,927,1640,923,1624,920,1599,909,1596,904,1593,906,1582,903,1579,905,1570,899,1565,891,1557,891,1545,879,1542,875,1537,874,1536,868,1540,863,1521,861,1514,861,1514,865,1518,874,1516,877,1526,907,1525,931,1521,941,1509,952,1511,962,1505,959,1503,954,1506,944,1509,938,1516,933,1516,920,1519,903,1516,886,1498,856,1493,843,1480,831,1474,829,1472,829,1479,841,1478,843,1470,833,1458,827,1456,814,1448,810,1447,803,1444,800,1449,792,1460,788,1476,789,1501,781,1501,788,1496,796,1502,794,1506,779,1504,756,1495,722,1481,655,1480,657,1485,695,1490,711,1488,712,1484,710,1488,706,1475,700,1475,696,1479,697,1480,694,1473,687,1478,684,1473,678,1475,670,1462,654,1462,649,1467,647,1467,640,1460,635,1458,630,1451,629,1449,622,1442,621,1434,615,1434,612,1442,605,1441,602,1438,601,1436,606,1428,610,1423,609,1419,611,1419,604,1424,598,1424,594,1421,589,1416,591,1411,589,1406,582,1406,580,1410,581,1413,579,1417,572,1394,562,1395,566,1403,573,1398,576,1391,570,1389,566,1390,562,1372,561,1368,558,1379,555,1390,556,1369,540,1359,525,1353,526,1352,524,1357,523,1358,520,1351,511,1342,508,1344,503,1339,498,1325,489,1309,485,1306,487,1308,498,1321,522,1323,529,1318,536,1312,538,1295,538,1295,542,1292,543,1271,537,1267,542,1265,548,1253,555,1250,559,1239,561,1233,569,1226,569,1194,596,1192,602,1195,599,1198,612,1197,615,1188,623,1198,631,1200,638,1208,644,1208,650,1212,655,1226,665,1271,675,1280,681,1277,684,1277,690,1284,691,1295,703,1276,695,1273,691,1273,683,1270,681,1250,674,1241,674,1222,668,1205,654,1200,643,1191,634,1182,631,1179,626,1179,622,1189,612,1182,593,1195,581,1203,570,1213,563,1214,558,1221,550,1219,526,1221,511,1231,504,1237,497,1238,485,1261,463,1274,456,1280,458,1280,461,1283,459,1287,426,1285,437,1272,438,1276,432,1269,432,1280,428,1276,424,1262,421,1259,418,1262,418,1259,414,1275,418,1281,413,1288,423,1291,385,1290,377,1284,367,1288,384,1287,392,1283,392,1282,387,1277,388,1280,381,1279,379,1270,383,1264,382,1274,379,1275,374,1272,373,1280,372,1282,370,1277,359,1267,347,1261,347,1262,352,1254,348,1242,322,1235,323,1228,318,1230,316,1224,302,1215,298,1213,292,1216,289,1213,287,1216,284,1210,279,1217,277,1202,266,1146,198,1136,191,1138,189,1136,184,1141,181,1134,178,1129,179,1123,171,1115,149,1113,127,1110,125,1107,127,1100,139,1101,148,1097,151,1097,156,1103,163,1098,163,1103,174,1102,177,1109,183,1109,185,1105,184,1107,191,1115,198,1113,199,1109,197,1110,203,1113,208,1121,213,1113,215,1118,221,1115,222,1125,226,1123,229,1125,232,1136,235,1136,239,1142,245,1138,248,1144,253,1144,256,1141,259,1143,262,1149,259,1161,261,1159,264,1159,269,1168,269,1165,272,1166,278,1151,282,1174,292,1147,296,1143,295,1128,286,1125,290,1131,299,1125,296,1123,298,1129,306,1138,309,1151,322,1149,323,1141,318,1129,318,1136,323,1135,326,1145,329,1141,332,1117,330,1115,326,1112,327,1114,339,1136,347,1124,349,1120,350,1119,354,1122,363,1131,375,1131,381,1128,380,1125,374,1114,363,1107,350,1106,356,1101,363,1102,365,1107,367,1109,370,1107,375,1102,372,1092,362,1097,356,1092,347,1084,357,1077,359,1074,365,1058,378,1056,377,1059,368,1057,363,1056,369,1042,387,1041,391,1036,395,1036,399,1043,400,1047,393,1051,404,1064,408,1063,410,1066,413,1064,416,1060,417,1054,412,1043,413,1048,420,1045,425,1057,424,1068,426,1064,424,1066,422,1071,422,1077,418,1082,419,1089,414,1097,413,1106,421,1109,430,1107,432,1100,421,1095,419,1079,425,1082,432,1073,429,1069,430,1079,437,1066,436,1065,439,1067,442,1066,446,1060,435,1053,443,1054,447,1060,447,1056,450,1049,450,1046,443,1042,444,1041,450,1043,455,1038,452,1035,444,1035,435,1032,434,1031,443,1039,465,1049,471,1048,468,1058,461,1058,458,1066,451,1074,455,1078,460,1077,463,1075,460,1064,457,1061,463,1062,469,1079,476,1069,479,1070,485,1068,485,1066,479,1061,476,1061,487,1051,490,1046,485,1034,483,1034,473,1025,468,1029,490,1037,506,1041,505,1043,498,1057,495,1061,496,1070,502,1071,506,1066,511,1074,512,1071,514,1087,529,1074,524,1069,525,1071,528,1065,525,1063,519,1059,516,1058,510,1059,503,1056,503,1051,507,1053,512,1053,520,1051,525,1046,530,1046,534,1057,552,1064,558,1065,563,1074,566,1079,574,1128,572,1132,574,1127,576,1099,576,1093,579,1113,595,1132,592,1121,602,1130,608,1133,617,1129,615,1119,604,1100,590,1102,601,1109,610,1113,621,1110,620,1098,610,1084,611,1076,599,1087,594,1087,592,1076,582,1058,573,1054,579,1057,594,1053,595,1049,591,1046,576,1051,569,1043,562,1042,572,1038,581,1020,578,1033,574,1032,570,1033,570,1025,566,1026,563,1015,565,1014,563,1022,554,1020,551,1012,559,1003,562,1010,551,1016,548,1020,548,1010,539,1011,544,1e3,542,1002,546,986,555,975,552,986,549,987,543,993,542,997,535,1001,532,1004,533,1013,526,1016,518,1013,513,1009,518,1e3,516,996,517,997,515,1021,505,1020,503,1011,501,1009,498,997,504,989,516,987,515,986,508,992,506,1003,497,1006,491,1010,489,1007,486,1008,482,999,485,995,490,989,492,987,491,1002,480,1001,476,992,478,995,474,992,471,994,468,1002,469,999,461,989,455,992,448,996,445,994,435,998,426,997,405,1001,399,1024,377,1016,364,1010,365,1006,367,1005,376,1003,378,992,382,973,395,963,436,965,397,969,390,976,385,998,374,1001,366,1010,358,1019,362,1025,360,1020,353,1021,349,1036,328,1032,324,1035,309,1030,312,1021,321,1017,322,1013,326,1015,332,1013,338,1009,341,1010,335,1006,328,999,333,997,326,994,328,990,337,982,342,961,348,949,346,939,351,940,355,935,373,924,380,931,366,932,351,915,358,915,363,905,369,894,396,892,391,881,382,879,382,879,394,873,391,877,387,871,378,859,373,849,379,847,399,855,412,863,412,866,416,859,413,861,418,867,423,875,424,879,435,884,439,897,440,893,442,895,448,898,449,894,453,897,458,894,464,897,471,895,475,886,480,894,471,891,468,892,459,889,457,891,443,876,441,873,435,866,438,873,427,863,424,858,426,861,431,860,433,854,431,850,422,845,417,848,414,843,411,835,390,837,381,828,386,842,371,832,370,850,366,867,370,873,373,883,374,891,379,897,374,897,366,895,364,889,363,908,352,909,342,924,336,945,333,952,327,963,332,971,329,977,330,980,326,979,323,994,313,996,311,994,305,1007,303,1009,301,1006,300,1051,281,1053,272,1050,265,1037,271,1035,270,1041,256,1039,249,1035,249,1043,240,1035,240,1036,237,1032,234,1036,227,1039,227,1035,225,1019,229,1014,234,1012,233,1006,242,1002,232,999,232,993,243,976,263,970,263,968,269,965,267,960,267,946,283,933,289,930,296,924,298,917,314,911,321,897,323,891,332,887,333,875,335,873,333,878,330,889,330,894,321,908,318,916,311,915,296,924,294,927,288,941,278,947,268,957,258,965,258,966,251,977,248,984,239,986,230,989,225,996,223,1015,225,1019,219,1043,214,1036,211,1021,209,1021,207,1040,199,1042,204,1046,203,1048,200,1045,192,1051,190,1048,167,1044,164,1041,167,1035,177,1027,177,1017,189,1015,184,1020,178,1013,179,1010,176,1020,170,1020,168,1013,165,1021,165,1025,158,1024,155,1001,150,988,165,984,166,971,182,963,186,954,199,944,207,942,207,940,201,947,197,956,186,962,182,979,159,1007,143,1023,146,1025,144,1024,141,1025,135,1030,133,1030,135,1042,126,1033,120,1035,119,1043,121,1046,119,1046,114,1041,103,1025,100,1017,94,1014,95,1010,106,995,112,991,118,987,117,978,124,976,129,978,135,973,144,969,147,954,144,951,140,947,146,929,152,928,165,925,161,925,154,918,149,914,149,904,163,899,165,889,158,882,166,871,163,864,166,856,166,850,170,845,166,845,163,865,158,882,158,886,153,897,159,901,158,905,148,921,141,940,141,948,133,956,130,962,138,966,137,969,121,966,113,968,109,986,106,983,101,990,99,1001,91,1005,82,995,73,1018,81,1029,79,1033,77,1035,72,1042,70,1036,77,1040,82,1034,86,1034,90,1038,92,1046,92,1075,83,1084,82,1093,87,1099,87,1102,82,1108,61,1128,18,1132,0,1127,0,1123,12,1124,19,1120,25,1115,41,1110,44,1107,42,1105,21,1106,10,1110,9,1112,10,1110,12,1117,15,1120,0,1105,0,1105,6,1099,8,1091,18,1094,10,1092,0,0,0],[1916,913,1914,916,1920,917,1928,914,1923,909,1882,897,1819,872,1808,870,1810,876,1801,877,1802,869,1799,868,1755,854,1753,854,1753,856,1770,860,1755,862,1747,857,1735,858,1737,856,1736,854,1730,850,1725,849,1722,853,1711,849,1698,850,1694,846,1680,844,1674,846,1668,840,1653,843,1645,837,1626,833,1588,828,1570,820,1567,821,1569,824,1566,825,1561,824,1557,822,1558,819,1585,819,1583,817,1537,817,1512,808,1512,811,1542,820,1546,825,1537,829,1527,828,1521,825,1524,816,1515,817,1502,814,1498,816,1501,818,1499,819,1492,824,1493,828,1498,833,1497,836,1506,842,1509,849,1519,858,1528,855,1535,859,1545,858,1549,854,1550,858,1547,862,1549,866,1552,867,1557,861,1560,862,1560,867,1553,869,1556,873,1559,874,1565,871,1569,865,1570,866,1569,874,1573,880,1596,884,1597,880,1590,878,1598,876,1599,879,1601,879,1601,876,1604,876,1606,880,1601,885,1603,889,1614,887,1611,883,1616,880,1628,880,1628,885,1620,885,1618,888,1619,891,1625,887,1655,882,1668,886,1671,889,1669,892,1677,895,1680,894,1679,890,1682,890,1684,892,1683,894,1685,894,1690,893,1744,893,1774,897,1806,911,1811,917,1817,918,1831,928,1845,933,1851,931,1852,929,1851,927,1842,923,1839,927,1817,913,1817,911,1823,909,1822,906,1812,905,1812,897,1809,901,1805,898,1796,897,1791,891,1784,887,1777,886,1775,882,1783,880,1787,883,1804,880,1809,882,1812,889,1818,890,1827,899,1835,900,1836,901,1833,906,1835,907,1839,907,1840,901,1846,901,1853,909,1863,902,1864,909,1869,911,1878,900,1890,904,1902,910,1908,909,1908,914,1916,913],[1501,1764,1516,1765,1499,1754,1472,1750,1467,1754,1467,1758,1474,1761,1491,1761,1501,1764],[1119,126,1121,128,1119,147,1122,156,1125,158,1130,154,1125,148,1123,144,1125,141,1132,139,1138,142,1138,140,1123,125,1114,122,1119,126],[1514,859,1506,848,1505,843,1496,840,1499,851,1514,876,1516,873,1512,866,1514,859],[1269,341,1282,361,1266,330,1262,318,1253,308,1235,278,1224,271,1220,275,1228,275,1230,278,1225,279,1226,282,1234,285,1241,297,1260,321,1269,341],[1475,827,1485,830,1485,825,1489,820,1473,807,1449,800,1452,803,1452,808,1459,812,1463,828,1475,827],[2289,979,2294,977,2308,955,2306,950,2300,948,2272,949,2244,962,2282,958,2296,966,2297,969,2293,968,2285,962,2293,974,2289,979],[2185,986,2197,983,2198,972,2161,970,2145,961,2139,963,2131,969,2144,971,2159,986,2168,991,2179,995,2182,994,2180,990,2186,995,2191,991,2185,986],[2928,1646,2935,1658,2942,1660,2946,1659,2949,1656,2951,1656,2953,1652,2948,1651,2956,1633,2962,1629,2962,1624,2958,1623,2954,1625,2951,1631,2944,1632,2932,1630,2925,1621,2919,1621,2923,1638,2928,1646],[1529,1810,1527,1812,1530,1817,1552,1833,1565,1838,1587,1840,1573,1830,1563,1817,1556,1812,1544,1809,1529,1810],[1600,1842,1606,1843,1606,1841,1599,1820,1592,1810,1592,1796,1581,1789,1540,1793,1515,1786,1506,1788,1505,1789,1525,1799,1530,1804,1544,1805,1561,1811,1576,1828,1600,1842],[2131,2106,2137,2105,2137,2100,2125,2087,2094,2073,2077,2072,2075,2075,2101,2090,2123,2105,2131,2106],[3966,2209,3952,2197,3928,2185,3936,2183,3943,2187,3966,2207,3972,2212,3982,2212,3969,2206,3958,2197,3947,2182,3936,2182,3928,2171,3920,2171,3914,2168,3907,2156,3912,2152,3916,2152,3918,2156,3923,2151,3935,2148,3943,2153,3941,2148,3931,2145,3926,2145,3925,2147,3913,2144,3898,2145,3897,2149,3908,2164,3910,2176,3915,2182,3932,2187,3993,2227,4e3,2228,4e3,2211,3990,2212,4e3,2217,4e3,2225,3995,2224,3989,2223,3971,2211,3966,2209],[3399,2278,3398,2280,3399,2283,3404,2289,3404,2287,3396,2266,3381,2253,3370,2246,3367,2251,3360,2252,3370,2258,3369,2260,3362,2259,3366,2264,3360,2266,3366,2274,3386,2277,3384,2273,3396,2275,3399,2278],[2037,1016,2033,1016,2034,1022,2033,1025,2028,1026,2031,1034,2039,1025,2037,1016],[2368,1458,2362,1466,2365,1471,2370,1468,2370,1458,2368,1458],[2366,1491,2360,1474,2357,1472,2354,1478,2355,1481,2365,1494,2366,1491],[2578,1518,2580,1514,2578,1505,2569,1502,2568,1506,2570,1513,2575,1518,2578,1518],[2537,1530,2527,1524,2520,1527,2512,1521,2512,1524,2514,1528,2529,1536,2536,1536,2537,1530],[2622,1533,2620,1527,2614,1526,2609,1530,2602,1528,2599,1532,2605,1533,2608,1537,2612,1535,2617,1536,2622,1533],[2516,1547,2513,1547,2515,1556,2512,1556,2512,1558,2515,1561,2520,1562,2523,1560,2516,1547],[2602,1570,2605,1565,2603,1563,2594,1566,2598,1576,2601,1575,2602,1570],[2527,1576,2528,1572,2519,1564,2517,1566,2518,1573,2523,1578,2527,1576],[2787,1592,2783,1589,2777,1603,2784,1603,2787,1592],[2843,1624,2846,1623,2845,1621,2836,1621,2839,1625,2843,1624],[2891,1685,2892,1691,2902,1682,2902,1680,2897,1680,2891,1685],[2920,1678,2914,1674,2916,1667,2909,1669,2904,1675,2908,1676,2913,1688,2919,1691,2919,1687,2922,1684,2920,1678],[2908,1692,2903,1685,2897,1696,2905,1704,2913,1705,2908,1692],[1169,192,1168,189,1156,174,1155,175,1164,191,1169,192],[1176,214,1180,215,1179,213,1166,195,1165,197,1176,214],[1099,305,1102,304,1104,299,1101,289,1096,292,1097,286,1094,283,1095,290,1091,290,1089,299,1094,300,1097,298,1100,300,1092,306,1097,308,1099,305],[1093,330,1083,332,1084,337,1090,340,1095,336,1093,330],[1428,589,1426,593,1429,594,1439,593,1434,585,1421,578,1415,579,1411,584,1413,585,1420,580,1428,589],[1649,828,1636,827,1585,815,1587,818,1632,829,1646,830,1650,830,1649,828],[1724,847,1744,853,1748,854,1748,852,1671,829,1651,825,1639,826,1649,826,1692,836,1724,847],[1988,940,1987,939,1991,933,1990,931,1980,929,1977,931,1985,946,1989,943,1988,940],[1900,950,1892,950,1896,955,1899,954,1901,957,1916,958,1915,956,1906,955,1900,950],[2200,979,2209,986,2211,973,2207,972,2200,979],[2306,1031,2308,1026,2300,1011,2295,1010,2306,1031],[3178,1397,3177,1402,3188,1402,3178,1385,3174,1384,3176,1387,3169,1393,3178,1397],[1522,1779,1529,1778,1529,1776,1517,1773,1510,1774,1503,1781,1504,1783,1516,1782,1522,1779],[1514,1798,1511,1800,1512,1802,1523,1805,1520,1800,1514,1798],[1832,918,1832,921,1835,921,1835,919,1844,916,1845,906,1826,911,1825,914,1832,918],[1874,924,1884,920,1884,915,1880,911,1879,918,1871,919,1874,922,1874,924],[2126,988,2128,990,2131,987,2125,985,2110,983,2126,988],[2155,1002,2158,1004,2164,1002,2149,995,2142,990,2132,990,2137,991,2155,1002],[3791,1865,3799,1866,3797,1863,3789,1860,3779,1861,3785,1865,3791,1865],[2226,2186,2235,2186,2225,2177,2218,2174,2213,2175,2215,2181,2226,2186],[2527,2381,2532,2383,2531,2379,2522,2378,2527,2381],[1473,643,1480,651,1479,646,1449,604,1452,615,1473,643],[2028,1012,2027,999,2020,992,2020,1e3,2023,1004,2021,1009,2025,1016,2028,1012],[2043,1016,2046,1026,2056,1032,2052,1002,2054,998,2047,999,2039,993,2029,992,2028,994,2038,999,2035,1004,2038,1009,2038,1014,2043,1016],[2530,1519,2545,1517,2545,1512,2537,1506,2526,1510,2528,1513,2527,1516,2518,1519,2519,1523,2530,1519],[2571,1552,2576,1550,2578,1543,2568,1540,2576,1534,2563,1530,2557,1533,2558,1540,2555,1544,2562,1544,2560,1548,2564,1554,2571,1552],[3054,1577,3057,1579,3059,1576,3041,1557,3037,1550,3034,1552,3054,1577],[2651,1585,2652,1581,2663,1572,2665,1566,2661,1562,2652,1559,2643,1558,2638,1562,2636,1557,2640,1550,2635,1545,2632,1545,2630,1548,2626,1547,2617,1552,2615,1555,2619,1557,2613,1560,2613,1562,2620,1574,2627,1577,2627,1579,2625,1581,2629,1585,2637,1587,2645,1588,2651,1585],[3391,2294,3398,2307,3403,2304,3406,2293,3399,2286,3382,2281,3381,2283,3391,2294],[4e3,1881,3995,1887,3997,1890,3995,1898,3990,1904,3992,1908,4e3,1912,4e3,1881],[3899,1993,3905,1990,3894,1983,3867,1972,3854,1969,3844,1976,3845,1969,3828,1972,3831,1965,3833,1963,3820,1963,3827,1954,3822,1953,3806,1956,3800,1955,3815,1949,3815,1945,3813,1943,3797,1943,3784,1948,3783,1945,3797,1940,3800,1937,3780,1942,3786,1938,3779,1937,3794,1934,3792,1925,3805,1924,3804,1927,3797,1930,3802,1931,3808,1927,3810,1921,3809,1916,3805,1913,3795,1911,3786,1907,3798,1904,3809,1905,3803,1898,3791,1894,3754,1894,3750,1890,3730,1896,3721,1901,3725,1904,3716,1907,3713,1911,3723,1911,3718,1914,3694,1913,3705,1915,3717,1920,3727,1927,3724,1931,3721,1932,3710,1925,3710,1933,3715,1935,3713,1937,3705,1941,3702,1939,3705,1937,3700,1936,3676,1943,3687,1950,3687,1953,3691,1953,3692,1957,3707,1964,3692,1960,3673,1948,3661,1955,3665,1945,3653,1941,3646,1941,3646,1939,3662,1939,3665,1943,3671,1941,3671,1937,3658,1933,3653,1929,3643,1930,3616,1937,3615,1939,3609,1939,3602,1945,3593,1942,3586,1945,3579,1943,3565,1948,3558,1958,3540,1966,3540,1970,3543,1968,3539,1975,3557,1971,3547,1976,3553,1979,3532,1980,3526,1982,3522,1981,3513,1985,3502,1980,3475,1982,3473,1986,3475,1990,3477,1989,3478,2009,3486,2011,3484,2013,3488,2014,3484,2020,3486,2028,3474,2020,3471,2020,3454,2027,3423,2025,3419,2028,3417,2037,3419,2045,3426,2052,3445,2065,3448,2073,3454,2080,3501,2114,3504,2108,3501,2102,3501,2094,3505,2079,3495,2070,3492,2064,3489,2064,3488,2061,3484,2063,3481,2056,3489,2050,3503,2051,3506,2049,3504,2043,3512,2039,3524,2028,3523,2023,3517,2026,3520,2021,3526,2021,3529,2026,3533,2022,3530,2020,3533,2016,3530,2015,3524,2005,3512,2e3,3513,1996,3516,1998,3535,2004,3538,2e3,3538,1998,3533,1996,3535,1992,3558,1989,3561,1991,3553,1999,3553,2002,3560,2005,3554,2007,3558,2012,3565,2014,3601,2006,3601,1998,3604,1998,3609,1993,3611,1993,3615,1999,3607,2001,3612,2002,3633,2e3,3638,1996,3639,1990,3648,1985,3650,1986,3653,1982,3661,1986,3684,1984,3730,1988,3736,1983,3738,1986,3736,1988,3747,1990,3783,1986,3783,1988,3759,1991,3778,1993,3783,1996,3787,1994,3847,1995,3863,1997,3880,1997,3899,1993]];var{V:Pn,sm:$e,mix:Gt,clamp:Wr,mat:Vc}=Yi,Rt=(i,e,t=1)=>{let n=i*Math.PI/180,s=e*Math.PI/180;return Pn(Math.cos(n)*Math.sin(s),Math.sin(n),Math.cos(n)*Math.cos(s)).multiplyScalar(t)},Xr=(i,e,t)=>{let n=i.angleTo(e);return n<1e-4?i.clone():i.clone().multiplyScalar(Math.sin((1-t)*n)/Math.sin(n)).addScaledVector(e,Math.sin(t*n)/Math.sin(n))},vn={SAI:.3,POUSO:5.9,FIM:7.2,RITMO:1.516},Gc=(i,e,t,n=1.012,s=n)=>{class r extends Kt{getPoint(a){return a=Wr(a),Xr(i,e,a).multiplyScalar(Gt(n,s,a)+t*Math.pow(Math.sin(Math.PI*a),1.2))}}return new r};function Hc(i,e,t,n){let s=jt(512,320,o=>{o.fillStyle=n,o.beginPath(),o.roundRect(12,12,488,232,70),o.fill(),o.beginPath(),o.moveTo(120,230),o.lineTo(96,308),o.lineTo(214,236),o.fill(),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font='700 124px "Exo 2","Trebuchet MS",sans-serif',o.fillText(i,256,112),o.font="500 40px Poppins,sans-serif",o.fillText(e,256,198)}),r=new On(new Qn({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));return r.userData.k=[.24,.15],r}function cl(i){let e=new Et,t=jt(640,140,r=>{r.font='600 62px "Exo 2",sans-serif';let o=r.measureText(i).width+80;r.fillStyle="#133838e8",r.beginPath(),r.roundRect(320-o/2,16,o,100,50),r.fill(),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.fillText(i,320,68)}),n=new On(new Qn({map:t,transparent:!0,depthWrite:!1,toneMapped:!1})),s=new On(Si("#ffc45c").material);return e.add(s,n),e.userData={s:n,p:s},e}var p3=()=>{let i="#1b4d4d",e="#E2AE53",{pinta:t,mt:n}=Yi;return qi([t(new Tt(.42,.36,.32,24),i,n(0,-.2)),t(new vt(1.15,.07,1.15),i,n(0,0,0,0,.785)),t(new Tt(.015,.015,.5,6),e,n(.62,-.25)),t(new Li(.07,.2,10),e,n(.62,-.55)),t(new En(.05,10,8),e,n(0,.05)),t(new vt(.62,.015,.02),e,n(.31,.045))])},m3=()=>{let i=[],{pinta:e,mt:t}=Yi;for(let n of[1,-1]){let s=(r,o,a=0)=>t(0,0,0,0,0,.22*n).multiply(t(r*n,o,a));i.push(e(new vt(.62,.05,.85),"#E2AE53",s(.3,-.05)),e(new vt(.56,.09,.77),"#fbfaf5",s(.29,.01)));for(let r=0;r<5;r++)i.push(e(new vt(.38,.006,.03),"#5a8f88",s(.3,.06,-.27+r*.13)))}return qi(i)},g3=()=>{let{pinta:i,mt:e}=Yi;return qi([i(new vt(1,.62,.36),"#f3f4f2"),i(new vt(1.01,.22,.37),"#205B5B",e(0,-.05)),i(new Tt(.23,.25,.24,28),"#1b2a2e",e(0,0,.26,1.571)),i(new Fi(.2,.035,8,28),"#E2AE53",e(0,0,.38)),i(new Tt(.15,.15,.03,24),"#4d8ea6",e(0,0,.37,1.571)),i(new vt(.3,.14,.22),"#1b2a2e",e(0,.36))])},_3=()=>{let i=jt(360,500,s=>{s.fillStyle="#143f52",s.fillRect(0,0,360,500),s.strokeStyle=s.fillStyle="#E2AE53",s.lineWidth=7,s.beginPath(),s.arc(180,235,78,0,7),s.stroke(),s.beginPath(),s.ellipse(180,235,33,78,0,0,7),s.stroke(),s.beginPath(),s.moveTo(102,235),s.lineTo(258,235),s.stroke(),s.textAlign="center",s.font="600 42px Poppins,sans-serif",s.fillText("PASSPORT",180,415)}),e=Vc("#fff",{map:i,roughness:.6}),t=Vc("#143f52"),n=Vc("#f3f0e6");return new et(new vt(.72,1,.09),[t,n,n,n,e,e])};function x3(i){let[e,t,n,s]=Gs,r=2048,o=Math.round(r*(s-n)/(t-e)),a=r/(t-e),l=jt(r,o,c=>{c.fillStyle="#fff",c.fillRect(0,0,r,o),c.fillStyle="#000",c.beginPath();for(let v of e1){for(let m=0;m<v.length;m+=2)m?c.lineTo(v[m]/200*a,o-v[m+1]/200*a):c.moveTo(v[0]/200*a,o-v[1]/200*a);c.closePath()}c.fill("evenodd");let h=i.image,u=h.width,f=h.height,d=v=>(v+180)/360*u,g=v=>(90-v)/180*f;c.save(),c.beginPath(),c.rect(0,0,5.6*a,(s-41)*a),c.clip(),c.globalCompositeOperation="lighten",c.imageSmoothingQuality="high",i.flipY?c.drawImage(h,d(e),g(s),d(t)-d(e),g(n)-g(s),0,0,r,o):(c.translate(0,o),c.scale(1,-1),c.drawImage(h,d(e),f-g(n),d(t)-d(e),g(n)-g(s),0,0,r,o)),c.restore()});return l.format=Fs,l.colorSpace=Rn,l.generateMipmaps=!1,l.minFilter=l.magFilter=on,l}function hl(i,[e,t,n,s],r){let a=Math.round(1400*(s-n)/(t-e)*1.18),l=p=>(p-e)/(t-e)*1400,c=p=>(s-p)/(s-n)*a,h=jt(1400,a,p=>{let S=()=>{p.beginPath();for(let y of i){for(let x=0;x<y.length;x+=2)x?p.lineTo(l(y[x]/100),c(y[x+1]/100)):p.moveTo(l(y[0]/100),c(y[1]/100));p.closePath()}};p.save(),S(),p.clip(),r(p,1400,a),p.restore(),S(),p.lineJoin="round",p.strokeStyle="#ffe2a0",p.lineWidth=7,p.stroke()}),u=44,f=30,d=[],g=[],v=[];for(let p=0;p<=f;p++)for(let S=0;S<=u;S++){let y=Rt(Gt(n,s,p/f),Gt(e,t,S/u),1.0035);if(d.push(y.x,y.y,y.z),g.push(S/u,p/f),S<u&&p<f){let x=p*(u+1)+S;v.push(x,x+1,x+u+1,x+1,x+u+2,x+u+1)}}let m=new it;return m.setAttribute("position",new Ue(d,3)),m.setAttribute("uv",new Ue(g,2)),m.setIndex(v),m.computeVertexNormals(),new et(m,new kt({map:h,transparent:!0,opacity:0,depthWrite:!1,roughness:1,emissive:"#fff",emissiveMap:h,emissiveIntensity:.32}))}var v3=(i,e,t)=>{for(let r=0;r<13;r++)i.fillStyle=r%2?"#fff":"#B22234",i.fillRect(0,r*t/13,e,t/13+1);let n=e*.42,s=t*7/13;i.fillStyle="#2f3266",i.fillRect(0,0,n,s),i.fillStyle="#fff";for(let r=0;r<9;r++)for(let o=0;o<(r%2?5:6);o++){let a=n*(o*2+1+r%2)/12,l=s*(r+1)/10;i.beginPath();for(let c=0;c<10;c++){let h=-1.5708+c*.6283,u=c%2?6.5:16;i.lineTo(a+Math.cos(h)*u,l+Math.sin(h)*u)}i.fill()}},y3=(i,e,t)=>{i.fillStyle="#0a9a48",i.fillRect(0,0,e,t),i.fillStyle="#ffdf22",i.beginPath(),i.moveTo(e*.5,t*.1),i.lineTo(e*.93,t*.48),i.lineTo(e*.5,t*.86),i.lineTo(e*.07,t*.48),i.fill(),i.fillStyle="#123a86",i.beginPath(),i.arc(e*.5,t*.48,t*.17,0,7),i.fill(),i.strokeStyle="#fff",i.lineWidth=t*.028,i.save(),i.clip(),i.beginPath(),i.arc(e*.42,t*.86,t*.4,-2.2,-.6),i.stroke(),i.restore()};function t1(i,e,t=!1,n=!1,s="MA"){let r=new jn;r.background=new ze("#06151b"),r.add(new Ur("#e8f3f6","#23404a",1.5));let o=new xi("#fff3dc",2.6),a=Pn(-.75,.42,.55).normalize();o.position.copy(a).multiplyScalar(5),r.add(o);{let z=[],q=[],X=ri(7);for(let ee=0;ee<1500;ee++){let G=Pn(X()-.5,X()-.5,X()-.5).normalize().multiplyScalar(26+X()*8);z.push(G.x,G.y,G.z);let Z=.25+X()**4*.75;q.push(Z,Z,Z*1.05)}let B=new it;B.setAttribute("position",new Ue(z,3)),B.setAttribute("color",new Ue(q,3)),r.add(new mi(B,new ti({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let l=new xi("#ffffff",1.7);r.add(l,l.target);let c=new at,h=new Et;r.add(h);let u={d:{value:e.dia},w:{value:e.agua},n:{value:e.nuvens},s:{value:a},g:{value:0},pt:{value:0}};n&&(u.cz={value:x3(e.agua)},u.rb={value:new ft((Gs[0]+180)/360,(Gs[1]+180)/360,(Gs[2]+90)/180,(Gs[3]+90)/180)});let f=new et(new En(1,128,80),new At({uniforms:u,defines:n?{PERTO:1}:{},vertexShader:"varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:In+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;
#ifdef PERTO
uniform sampler2D cz;uniform vec4 rb;
#endif
void main(){vec3 c=texture2D(d,u).rgb;float a=smoothstep(.35,.75,texture2D(w,u).r);
#ifdef PERTO
  {vec2 q=(u-rb.xz)/(rb.yw-rb.xz),b=smoothstep(vec2(0.),vec2(.06),q)*smoothstep(vec2(0.),vec2(.06),1.-q);float k=b.x*b.y*pt;if(k>.01){float m=texture2D(cz,q).r,e=max(fwidth(m),.06),n=smoothstep(.5-e,.5+e,m),az=smoothstep(.95,1.5,c.b/(c.r+.003));
   vec3 z=mix(mix(c,vec3(.062,.074,.034),az),mix(vec3(.03,.075,.13),c,az),n);c=mix(c,z,k);a=mix(a,n,k);}}
#endif
vec3 V=normalize(cameraPosition-W),M=normalize(N);
  c=pow(c,vec3(.8))*1.75;if(pt>.004){float ruga=fbm(u*vec2(900.,450.))*.6+fbm(u*vec2(2600.,1300.))*.4;c*=mix(1.,.72+.56*ruga,(1.-a)*pt*.75);}c=mix(c,vec3(.018,.12,.2)+c*vec3(.42,.72,.86),a*.88);
  float dn=dot(M,s),l=smoothstep(-.25,.75,dn);vec3 o=c*(.2+.98*l);o*=1.-.34*texture2D(n,u+vec2(-.0016,.001)).r*g;vec3 H=normalize(s+V);o+=vec3(1.,.9,.7)*a*pow(max(dot(M,H),0.),400.)*.0;
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.rotation.y=-Math.PI/2,h.add(f);let d=new et(new En(1.011,96,60),new kt({color:"#fff",alphaMap:e.nuvens,transparent:!0,depthWrite:!1,roughness:1}));d.rotation.y=-Math.PI/2,h.add(d),h.add(new et(new En(1.14,64,40),new At({transparent:!0,side:Ut,depthWrite:!1,blending:ii,uniforms:{s:{value:a}},vertexShader:"varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}"})));let g=(z,q,X)=>{let B=[];for(let Z of z)for(let xe=0;xe<Z.length-2;xe+=2){let ye=Rt(Z[xe+1]/100,Z[xe]/100,X),A=Rt(Z[xe+3]/100,Z[xe+2]/100,X);B.push(ye.x,ye.y,ye.z,A.x,A.y,A.z)}let ee=new it;ee.setAttribute("position",new Ue(B,3));let G=new pr(ee,new Ts({color:q,transparent:!0,opacity:.4,depthWrite:!1}));return h.add(G),G},v=g(Hr.fr,"#fff3d6",1.0025),m=g(Hr.st,"#fff",1.0045),p=hl(Hr.us,[-125.5,-66,24,50],v3),S=hl(Hr.br,[-74.5,-34,-34.2,5.6],y3);h.add(p,S);let y=t?Rt(-22.9,-43.2):Rt(-23.4,-46.5),x=s==="MA",R=x?Rt(42.36,-71.06):Rt(40.7,-73.9),E=n?Gc(y,R,.13,1.009,1.0056):Gc(y,R,.13),I=280,C=new Is(E,I,.0032,8),b=new et(C,new Fn({color:"#ffc65e",toneMapped:!1}));h.add(b);let _={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]},w=[t?[-23.5,-46.6,"S\xE3o Paulo","BOS"]:[-22.9,-43.2,"Rio de Janeiro","NY"],[4.7,-74,"Bogot\xE1","MIA"],[38.7,-9.1,"Lisboa","BOS"],[-8.8,13.2,"Luanda","NY"],[19.4,-99.1,"Ciudad de M\xE9xico","HOU"],[40.4,-3.7,"Madrid","MIA"],[-12,-77,"Lima","HOU"],[6.5,3.4,"Lagos","NY"],[51.5,-.1,"London","CHI"],[-34.6,-58.4,"Buenos Aires","MIA"],[14.7,-17.4,"Dakar","NY"],[48.9,2.3,"Paris","NY"],[10.5,-66.9,"Caracas","MIA"],[-1.3,36.8,"Nairobi","BOS"],[-33.4,-70.6,"Santiago","LA"],[41.9,12.5,"Roma","CHI"],[18.5,-69.9,"Santo Domingo","NY"],[33.6,-7.6,"Casablanca","BOS"],[-16.5,-68.1,"La Paz","HOU"],[52.5,13.4,"Berlin","NY"],[-33.9,18.4,"Cape Town","MIA"],[30,31.2,"Cairo","NY"]],D=.85,F=w.length*D,{pinta:O,mt:H}=Yi,W=(z,q)=>{let X=[];for(let ee of[1,-1])for(let G of ee>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])X.push(z[G][0]*ee,z[G][1],z[G][2]);let B=new it;return B.setAttribute("position",new Ue(X,3)),B.setAttribute("uv",new Ue(new Float32Array(X.length/3*2),2)),O(B,q)},se=qi([O(new vr(.14,1.75,6,14).rotateX(Math.PI/2),"#ffffff"),W([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],"#eef2f2"),W([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],"#eef2f2"),O(new vt(.03,.42,.26),"#E2AE53",H(0,.28,-.93,-.5)),O(new Tt(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",H(.36,-.12,.12)),O(new Tt(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",H(-.36,-.12,.12))],{side:Ct,roughness:.4,emissive:"#ffffff",emissiveIntensity:.12}),K=z=>{let[q,X,B,ee]=w[z],G=Rt(q,X),Z=Rt(..._[ee]),xe=G.angleTo(Z),ye=Gc(G,Z,.05+xe*.2),A=z%3===1?"#a9f0dc":z%3===2?"#ffffff":"#ffc65e",M=new et(new Is(ye,80,.0042,6),new At({transparent:!0,depthWrite:!1,uniforms:{h:{value:0},o:{value:0},c:{value:new ze(A)}},vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));
#include <colorspace_fragment>
}`})),N=new et(se.geometry,se.material),Y=cl(B);return Y.position.copy(G).multiplyScalar(1.006),h.add(M,N,Y),{c:ye,m:M,av:N,et:Y,dur:3.6+xe*2.6}},de=[K(0)];function ae(z,q){w.forEach((X,B)=>{let ee=z-B*D,G=de[B];if(!G){if(ee<0)return;G=de[B]=K(B)}let Z=ee<0?-1:ee%F,xe=Z>=0&&Z<G.dur+1.6;if(G.m.visible=G.av.visible=G.et.visible=xe,!xe)return;let ye=$e(0,1,Z/G.dur)*.5+Wr(Z/G.dur)*.5,A=G.c.getPoint(ye),M=G.c.getPoint(Math.min(1,ye+.01)).sub(G.c.getPoint(Math.max(0,ye-.01))).normalize(),N=A.clone().normalize(),Y=N.clone().addScaledVector(M,-N.dot(M)).normalize(),ne=M.clone().cross(Y);G.m.material.uniforms.h.value=ye,G.m.material.uniforms.o.value=1-$e(G.dur,G.dur+1.6,Z),G.av.position.copy(A),c.makeBasis(ne.negate(),Y,M),G.av.quaternion.setFromRotationMatrix(c),G.av.scale.setScalar(.058*$e(0,.5,Z)*(1-$e(G.dur-.25,G.dur+.15,Z))+1e-4);let J=G.et.position.clone().normalize(),Ae=$e(.12,.4,J.dot(q.position.clone().normalize())),oe=$e(0,.35,Z)*(1-$e(1.9,2.6,Z))*Ae,Me=q.position.distanceTo(G.et.position);G.et.visible=oe>.01,G.et.userData.s.scale.set(.215*Me,.047*Me,1),G.et.userData.s.position.copy(J).multiplyScalar(.036*Me),G.et.userData.s.material.opacity=oe,G.et.userData.p.scale.setScalar(.06*Me*oe)})}let we=cl(t?"Rio de Janeiro":"S\xE3o Paulo"),Ne=cl(x?"Boston":"Nova York");we.position.copy(y).multiplyScalar(1.006),Ne.position.copy(R).multiplyScalar(1.006),h.add(we,Ne);let Ee=Oc(n?{q:.5}:{});n&&(Ee.userData.estado(0,{}),Ee=zc(Ee),Ee.userData.estado=()=>{}),h.add(Ee);let Ze=z=>{u.d.value=z},je=(z,q,X)=>{let B=E.getPoint(z),ee=E.getPoint(Math.min(1,z+.01)).sub(B).normalize(),G=B.clone().normalize(),Z=ee.clone().cross(G).normalize();return B.addScaledVector(Z,q).addScaledVector(G,X)},te=()=>innerWidth/innerHeight<.8,re=[[Hc("Ol\xE1","portugu\xEAs","#fff","#205B5B"),.24,-.17,.07,1],[_3(),.3,.17,.02,.1],[Hc("Hola","espa\xF1ol","#133838","#E2AE53"),.42,.19,.07,1],[m3(),.48,-.17,.02,.1],[g3(),.57,.17,.01,.09],[Hc("Hello","English","#133838","#fff"),.66,-.19,.07,1],[p3(),.73,.16,.03,.1]].filter(z=>!n||z[0].isSprite).map(([z,q,X,B,ee])=>{h.add(z);let G=Z=>z.position.copy(je(q,X*Z,B));return G(1),{m:z,t:q,e:ee,poe:G,q:new en().setFromUnitVectors(Pn(0,1,0),z.position.clone().normalize())}}),ge=z=>{let q=E.getPoint(z),X=E.getPoint(Math.min(1,z+.004)).sub(E.getPoint(Math.max(0,z-.004))).normalize(),B=q.clone().normalize(),ee=B.clone().addScaledVector(X,-B.dot(X)).normalize();return{p:q,f:X,r:B,up:ee,s:X.clone().cross(ee).normalize()}},Oe=Rt(39.5,-90,1),Re=z=>(z=Wr(z),z*z*z*(z*(z*6-15)+10)),Xe=null;if(n){((G,Z,xe,ye)=>{let A=G.attributes.position,M=[];for(let N=0;N<=xe;N++)M.push(Z.getPointAt(N/xe));for(let N=0;N<A.count;N++){let Y=N/9|0,ne=M[Y],J=ye(Y/xe);A.setXYZ(N,Gt(ne.x,A.getX(N),J),Gt(ne.y,A.getY(N),J),Gt(ne.z,A.getZ(N),J))}})(C,E,I,G=>Gt(1,.24,$e(.55,.97,G)));let q=G=>(Z,xe,ye)=>{Z.fillStyle=G,Z.fillRect(0,0,xe,ye)},X=x?hl(kc.MA,[-73.6,-69.8,41.1,43],q("#E2AE53")):hl(kc.NY,[-79.9,-71.7,40.4,45.1],q("#E2AE53"));X.renderOrder=3,h.add(X);let B=cl(x?"Boston":"Nova York");B.position.copy(R).multiplyScalar(1.006),x?B.userData.s.center.set(te()?.52:.2,te()?-.5:-.1):B.userData.s.center.set(.84,.2),B.userData.s.renderOrder=B.userData.p.renderOrder=6,h.add(B),Xe={est:X,placa:B,on:((G,Z)=>[0,.28].map(xe=>{let ye=new et(new Ir(.82,1,56),new Fn({color:"#fff1cf",transparent:!0,depthWrite:!1,side:Ct,toneMapped:!1}));return ye.position.copy(G).multiplyScalar(1.0048),ye.quaternion.setFromUnitVectors(Pn(0,0,1),G.clone().normalize()),ye.renderOrder=4,h.add(ye),{m:ye,t0:Z+xe}}))(R,vn.POUSO-.12),qa:new en}}let rt=(z,q,X)=>{let B=z.getPoint(q),ee=B.clone().normalize(),G=z.getPoint(Math.min(1,q+.006)).sub(z.getPoint(Math.max(0,q-.006))).normalize();G.addScaledVector(ee,-ee.dot(G)*.45).normalize();let Z=ee.clone().addScaledVector(G,-ee.dot(G)).normalize(),xe=G.clone().cross(Z).normalize();return X&&(c.makeBasis(xe.clone().negate(),Z,G),X.setFromRotationMatrix(c)),{p:B,f:G,r:ee,s:xe}};function P(z,q,X,B,ee,G){let Z=te(),xe=vn,ye=Wr((z-xe.SAI)/(xe.POUSO-xe.SAI)),A=Re(ye)*.45+$e(0,1,ye)*.55,M=Re((z-2.5)/3.3),N=$e(0,1,B),Y=1-B,ne=rt(E,A,Xe.qa),J=ne.p;C.setDrawRange(0,Math.floor(I*A)*48),Ee.position.copy(J),Ee.quaternion.copy(Xe.qa),Ee.rotateZ(Math.sin(ye*Math.PI*2)*-.13*(1-M)),Ee.scale.setScalar(Gt(Gt(.03,.055,$e(.2,1.8,z))*(Z?.85:1),(Z?.0165:.0125)*(x?.8:1),M)*(1-$e(0,.35,B))),Ee.visible=B<.34,Ee.userData.estado(X,{});for(let L of re){let le=$e(L.t-.17,L.t-.08,A)*(1-$e(L.t+.015,L.t+.07,A))*(1-M),he=Math.max(1e-4,(Z?.5:1)*le);L.m.scale.set(L.m.userData.k[0]*he,L.m.userData.k[1]*he,1),L.m.visible=le>.001}let Ae=Gt(.5,1,Re(z/2.4)),oe=ne.p.clone().addScaledVector(ne.f,-.44*Ae).addScaledVector(ne.r,.29*Ae).addScaledVector(ne.s,-.08),Me=x?1:0,ve=oe.lerp(Rt((Z?34:34.6)+Me*1.6,-76.4+Me*2.9,(Z?1.205:1.135)-Me*(Z?.045:.032)),M),ce=ne.p.clone().addScaledVector(ne.f,.1*Ae).addScaledVector(ne.r,-.05*Ae).lerp(Rt(Z?40.7:41.1,-74.3).lerp(Rt(41.9,-72.4),Me),M),me=ne.r.clone().lerp(Pn(0,1,0),M).normalize();ve.length()<1.06&&ve.setLength(1.06),ce.lerp(J,(4*M*(1-M))**(Z?.55:1)*(Z?.85:.5));let Be=innerWidth/innerHeight,Ie=-49-29*Math.cos((ee-2)*2*Math.PI/(F*2)+.55)-G*30,_e=Rt(17+3*Math.sin(ee*.12),Ie,Be>1.1?4.05:Be>.7?4.5:5.1);if(N>0){let L=ve.length();ve=Xr(ve.clone().normalize(),_e.clone().normalize(),N).multiplyScalar(1+Math.exp(Gt(Math.log(L-1),Math.log(_e.length()-1),N))),ce.lerp(Pn(0,0,0),N),me.lerp(Pn(0,1,0),N).normalize()}l.position.copy(ve),l.target.position.copy(ce),l.intensity=1.7*(1-N),q.up.copy(me),q.position.copy(ve),q.lookAt(ce);let Se=ve.length()-1;ae(ee,q),b.material.transparent=!0,b.material.opacity=1-$e(1.5,3.5,ee),b.visible=b.material.opacity>.01,S.material.opacity=.8*(1-$e(1.6,3,z))*Y,p.material.opacity=Math.max(.92*$e(2.2,3.4,z)*(1-M)*Y,.55*B),m.material.opacity=.6*$e(3,4.4,z)*Y,v.material.opacity=Gt(.42,.2,B),Xe.est.material.opacity=(.2*$e(3.6,5,z)+.6*$e(xe.POUSO-.2,xe.POUSO+.4,z))*Y,Xe.est.visible=z>3.5&&B<.99;for(let{m:L,t0:le}of Xe.on){let he=(z-le)/1.1;L.visible=he>0&&he<1,L.visible&&(L.scale.setScalar((Z?.016:.0125)*(.15+1.1*(1-(1-he)**3))),L.material.opacity=.95*(1-he)**1.3)}u.pt.value=1-$e(.5,1.6,Se),u.g.value=d.material.opacity=Gt(.12,.85,$e(.18,2,Se)),d.rotation.y=-Math.PI/2+X*.004,Ne.visible=!1;for(let[L,le]of[[we,1-$e(1.5,2.6,z)],[Xe.placa,$e(4.3,5.1,z)]]){let he=le*(1-$e(0,.5,B)),Te=q.position.distanceTo(L.position);L.visible=he>.01,L.userData.s.scale.set((Z?.27:.2)*Te,(Z?.0594:.044)*Te,1),L.userData.s.position.copy(L.position).normalize().multiplyScalar(.045*Te),L.userData.s.material.opacity=he,L.userData.p.scale.setScalar((.055+.02*Math.sin(X*5))*Te*he+1e-5)}return N}return{S:r,aviao:Ee,novaTerra:Ze,tamanho(){re.forEach(z=>z.poe(te()?.31:n?.74:1))},quadro(z,q,X,B=0,ee=0,G=0,Z=0){if(n)return P(z*vn.RITMO,q,X,B,ee,G);let xe=.05+.93*($e(0,5.7,z)*.45+Wr(z/5.7)*.55),{p:ye,f:A,r:M,up:N,s:Y}=ge(xe);C.setDrawRange(0,Math.floor(I*xe)*48),Ee.visible=B<.02&&Z<.6,b.visible=Z<.75,Ee.position.copy(ye),c.makeBasis(Y.clone().negate(),N,A),Ee.quaternion.setFromRotationMatrix(c),Ee.rotateZ(Math.sin(z*1.2)*.12),Ee.scale.setScalar(.055*(1-$e(.15,.6,Z))*(te()?.85:1)),Ee.userData.estado(X,{});for(let Se of re){let L=$e(Se.t-.17,Se.t-.08,xe)*(1-$e(Se.t+.015,Se.t+.07,xe))*(1-B),le=Math.max(1e-4,(te()?.5:1)*L);Se.m.isSprite?Se.m.scale.set(Se.m.userData.k[0]*le,Se.m.userData.k[1]*le,1):(Se.m.scale.setScalar(Se.e*le),Se.m.quaternion.copy(Se.q),Se.m.rotateY(X*.7+Se.t*9),Se.m.rotateX(.35)),Se.m.visible=L>.001}let ne=ye.clone().addScaledVector(A,-.44).addScaledVector(M,.29).addScaledVector(Y,-.08),J=te()?Rt(27,-82,2.15):Rt(24,-81,1.62),Ae=$e(3.5,5.6,z),oe=ne.lerp(J,Ae),Me=innerWidth/innerHeight,ve=-49-29*Math.cos((ee-2)*2*Math.PI/(F*2)+.55)-G*30,ce=Rt(17+3*Math.sin(ee*.12),ve,Me>1.1?4.05:Me>.7?4.5:5.1),me=$e(0,1,B),Be=ye.clone().addScaledVector(A,.1).addScaledVector(M,-.05).lerp(Xr(R,Oe.clone().normalize(),te()?.12:.55),Ae),Ie=M.clone().lerp(Pn(0,1,0),Math.max(me,Ae)).normalize();if(me>0){let Se=oe.length();oe=Xr(oe.clone().normalize(),ce.clone().normalize(),me).multiplyScalar(Gt(Se,ce.length(),me)),Be.lerp(Pn(0,0,0),me)}if(Z>0){let Se=x?Rt(41.1,-69.9):Rt(39.6,-73.4),L=Math.exp(Gt(Math.log(oe.length()-1),Math.log(.085),Z));oe=Xr(oe.clone().normalize(),Se,$e(0,.8,Z)).multiplyScalar(1+L),Be.lerp(x?Rt(43,-71.2):Rt(41.6,-74.2),$e(0,.8,Z)),Ie.lerp(Pn(0,1,0),Z).normalize()}oe.length()<1.05&&oe.setLength(1.05),l.position.copy(oe),l.target.position.copy(Be),l.intensity=1.7*(1-me),q.up.copy(Ie),q.position.copy(oe),q.lookAt(Be);let _e=oe.length()-1;ae(ee,q),b.material.opacity=(1-$e(2.5,4.5,ee))*(1-$e(.1,.7,Z)),b.material.transparent=!0,S.material.opacity=.8*(1-$e(1.1,2.6,z))*(1-B),p.material.opacity=Math.max(.92*$e(2.7,4.3,z)*(1-B),.55*B)*(1-$e(.1,.75,Z)),m.material.opacity=.55*Math.max($e(3.2,4.6,z)*(1-B),0),v.material.opacity=Gt(.42,.2,B),u.pt.value=1-$e(.5,1.6,_e),u.g.value=d.material.opacity=Gt(.3,.85,$e(.25,2,_e)),d.rotation.y=-Math.PI/2+X*.004;for(let[Se,L]of[[we,1-$e(1.2,2.2,z)],[Ne,$e(3.4,4.4,z)]]){let le=Se===Ne?Math.max(L*(1-B),0):L*(1-B),he=q.position.distanceTo(Se.position);Se.visible=le*(1-Z)>.01,Se.userData.s.scale.set(.2*he,.044*he,1),Se.userData.s.position.copy(Se.position).normalize().multiplyScalar(.045*he),Se.userData.s.material.opacity=le*(1-Z),Se.userData.p.scale.setScalar((.055+.02*Math.sin(X*5))*he)}return me}}}var qr=.75,M3=i=>{let n=9.75+i,s=n+7;return{T1:4.05,T2:9.75,TC:n,T3:s,T4:s+2.5,MOSTRA:s+5}},S3={T1:-9,T2:1e9,TC:1e9,T3:vn.FIM/vn.RITMO,T4:vn.FIM/vn.RITMO+1.45,MOSTRA:vn.FIM/vn.RITMO+1.45},b3=()=>{let i=new At({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{q:{value:null},k:{value:0},a:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:In+"varying vec2 v;uniform sampler2D q;uniform float k,a;void main(){float f=fbm(vec2(v.x*a*1.6,v.y*3.2)+vec2(k*.5,2.));gl_FragColor=vec4(texture2D(q,v).rgb,1.-smoothstep(f*.42,f*.42+.58,k));}"}),e=new jn,t=new et(new _n(2,2),i);return t.frustumCulled=!1,e.add(t),{s:e,m:i,x:null}},i1=(i,e)=>new Promise((t,n)=>{if(window[i])return t();let s=document.createElement("script");s.src=(window.BASE||"")+"js/"+e+".js?v=20261229.2307",s.onload=t,s.onerror=n,document.head.append(s)}),Yr=async i=>{let e=await createImageBitmap(await i,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=new Lt(e);return t.flipY=!1,t.needsUpdate=!0,t},T3=async()=>{let i=window.Espera?.terra;if(!i)throw 0;let e=Yr(i.dia),[t,n,s]=await Promise.all([Yr(i.agua),Yr(i.nuvens),Promise.race([e.catch(()=>Yr(i["dia-p"])),Yr(i["dia-p"]).then(async r=>(await new Promise(o=>setTimeout(o,1200)),r))])]);return[s,t,n,e]},w3=()=>i1("TERRA","terra").then(()=>Promise.all(["dia","agua","nuvens"].map(i=>new Dr().loadAsync(window.TERRA[i])))),n1=()=>T3().catch(w3).then(([i,e,t,n])=>{let s=a=>(a.anisotropy=8,a.wrapS=ps,a),r=a=>(a.colorSpace=zt,s(a));r(i),s(e),s(t);let o={dia:i,agua:e,nuvens:t};return Object.defineProperty(o,"maior",{value:n&&n.then(a=>a===i?null:r(a),()=>null)}),o}),s1=(i={})=>function(t,{onCaption:n=()=>{},onEnd:s=()=>{},onCarga:r=()=>{},onPerda:o=()=>{},direto:a=!1,parado:l=!1,saida:c="sp",leve:h=!1}={}){let u=i[c]||{},f=u.voa,d=u.DUR||0,g=c==="rio"?"NY":"MA",v=h&&!a,m=M3(d),{T1:p,T2:S,TC:y,T3:x,T4:R,MOSTRA:E}=v?S3:m,I=v?[[.3,0],[2.1,3],[vn.POUSO/vn.RITMO,-1]]:[[.4,0],[4.9,1],[7.3,2],[10.4,-1],...(u.nomes||[]).map(([Q,Le])=>[S+Q,Le]),[y+.9,3],[x-.65,-1]],C=new sl({antialias:!0,powerPreference:"high-performance"}),b=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);C.setPixelRatio(b),C.toneMapping=ga,C.toneMappingExposure=1,C.shadowMap.enabled=!!f,C.shadowMap.type=la,C.autoClear=!1,t.appendChild(C.domElement);let _=b3(),w=new qt(38,1,.02,1500),D=null,F=null,O=null,H=null,W=!0,se=!1,K=0,de=0,ae=0,we=-2,Ne=!1,Ee=0,Ze=[],je=0,te="",re=0,ge=b,Oe=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((Q=>{let Le=Q.getExtension("WEBGL_debug_renderer_info");return Le?Q.getParameter(Le.UNMASKED_RENDERER_WEBGL):""})(C.getContext())),Re=null,Xe=0,rt=0,P=0,z=0,q=!0,X=()=>{let Q=t.clientWidth||innerWidth,Le=t.clientHeight||innerHeight;if(!Re){w.clearViewOffset(),C.setScissorTest(!1);return}let{x:Ve,y:Ye,w:dt,h:mt,k:wt}=Re,Pt=2*Le*.5*Math.tan(Math.asin(1/w.position.length()))/Math.tan(w.fov*Math.PI/360),Ht=Math.min(dt,mt)*.9/Pt,un=Math.pow(Ht,wt);w.setViewOffset(Q*un,Le*un,Q*un/2-Ve-dt/2,Le*un/2-Ye-mt/2,Q,Le),C.setScissorTest(!0),C.setScissor(Math.max(0,Ve-2),Math.max(0,Le-Ye-mt-2),dt+4,mt+4)},B=()=>{let Q=t.clientWidth||innerWidth,Le=t.clientHeight||innerHeight;C.setSize(Q,Le),w.aspect=Q/Le,w.fov=54,w.updateProjectionMatrix(),F?.tamanho(),W&&F&&l&&M(R+6,R+6)},ee=(Q,Le)=>{let Ve=w.near!==Q||w.far!==Le;w.near=Q,w.far=Le,Ve&&w.updateProjectionMatrix()},G=(Q,Le=1)=>{let Ve=w.aspect,Ye=Ve>=.8?38:Q==="G"?54:54+(Math.min(76,Math.atan(Math.tan(.335)/Ve)*114.6)-54)*Le;Math.abs(Ye-w.fov)>.001&&(w.fov=Ye,w.updateProjectionMatrix())},Z={A(Q,Le,Ve){return ee(.2,1400),G("A",1-Vs(2.4,3.3,Q)),C.toneMappingExposure=.95,D.quadro(Math.min(Q,p+.7),w,Le,Ve),D},G(Q,Le){if(ee(.01,60),G("G"),C.toneMappingExposure=1.05,v)return F.quadro(Q,w,Le,cn((Q-x)/(R-x)),Math.max(0,Q-x-.7),rt),F;let Ve=Q<x-1?Vs(S-1.15,S+.55,Q):1-Vs(x-.55,x+1.5,Q);return F.quadro(Q<x-1?cn(Q-p,0,5.7):5.7,w,Le,Q<x?0:cn((Q-x)/(R-x)),Math.max(0,Q-x-.7),rt,Ve),F},M(Q,Le,Ve){return ee(.03,1200),G("M"),C.toneMappingExposure=.92,H.quadro(Q-S,w,Le,Ve),H},N(Q,Le,Ve){return ee(.2,1400),G("N"),C.toneMappingExposure=.92,O.quadro(Q-y,w,Le,Ve),O}},xe=[[p,.55,"A","G",1],[S,.5,"G","M",0],[y,qr,"M","N",1],[x,.5,"N","G",0]],ye=Q=>({A:D,G:F,M:H,N:O})[Q];function A([Q,Le,Ve,Ye,dt],mt,wt,Pt){let Ht=C.getDrawingBufferSize(new ue),un=cn((mt-Q+Le)/(2*Le));(!_.x||_.x.image.width!==Ht.x||_.x.image.height!==Ht.y)&&(_.x?.dispose(),_.x=new mr(Ht.x,Ht.y),_.m.uniforms.q.value=_.x);let fn=Z[Ve](mt,wt,Pt);dt&&(fn.aviao.visible=!1),C.render(fn.S,w),dt&&(fn.aviao.visible=!0),C.copyFramebufferToTexture(_.x),C.clear();let yn=Z[Ye](mt,wt,Pt);if(C.render(yn.S,w),_.m.uniforms.k.value=un,_.m.uniforms.a.value=w.aspect,C.render(_.s,w),dt){let oi=C.shadowMap.autoUpdate,Hs=yn.S.background;yn.S.background=null,C.shadowMap.autoUpdate=!1,C.clearDepth(),w.layers.set(1),C.render(yn.S,w),w.layers.set(0),C.shadowMap.autoUpdate=oi,yn.S.background=Hs}}function M(Q,Le){let Ve=w.aspect<.8;Q<x+.5&&(w.clearViewOffset(),C.setScissorTest(!1)),C.clear();let Ye=xe.find(wt=>Math.abs(Q-wt[0])<wt[1]&&ye(wt[2])&&ye(wt[3]));if(Ye)return A(Ye,Q,Le,Ve);let dt=Q<p||!F?"A":Q>=S&&Q<y&&H?"M":Q>=y&&Q<x&&O?"N":"G";if(!ye(dt))return;let mt=Z[dt](Q,Le,Ve);dt==="G"&&Q>=x+.5&&X(),C.render(mt.S,w)}let N=Q=>Q<p||!F?"A":Q>=S&&Q<y+qr?"M":Q>=y+qr&&Q<x?"N":"G";function Y(Q,Le){{let Ye=N(Q);Ye!==te&&(te=Ye,!se&&ke[Ye]!==b&&(b=ke[Ye],Ze=[],je=0,C.setPixelRatio(b),B()))}let Ve=-1;for(let[Ye,dt]of I)Q>=Ye&&(Ve=dt);Ve!==we&&(we=Ve,n(Ve)),M(Q,Le),Q>=(P||E)&&!Ne&&(Ne=!0,s(),setTimeout(()=>{se||(ne(D),ne(O),ne(H),D=O=H=null)},2500))}let ne=Q=>Q?.S.traverse(Le=>{Le.geometry?.dispose(),[].concat(Le.material||[]).forEach(Ve=>{Ve.map?.dispose(),Ve.dispose()})});function J(Q){if(!W)return;if(K=requestAnimationFrame(J),document.hidden){Ee=0;return}if(se)return;let Le=Ne&&ae>E+1&&Q-Xe>900;if(Le&&Ee&&Q-Ee<30)return;if(Ee||(de=Q-ae*1e3),Ee){let Ye=Q-Ee;if(Ye>80&&(de+=Ye-80),re=Ye>130?re+Math.min(Ye,400):Math.max(0,re-Ye*2),re>3500&&ae<E-1.6&&!Ne&&!window.__semMedida&&(re=-1e9,hn.skip()),Ye<700&&!Le&&(Ze.push(Ye),je+=Ye,Ze.length>8&&je>1400)){let dt=Ze.sort((wt,Pt)=>wt-Pt)[Ze.length*.6|0];Ze=[],je=0;let mt=Math.min(1,ge)*.66;dt>27&&b>mt?(ke[te]=b=Math.max(mt,b*(dt>45?.74:.86)),C.setPixelRatio(b),B()):dt>40&&te==="M"&&H?.nivel(.5)}}if(Ee=Q,ae=(Q-de)/1e3,(!q||Ne)&&ae<x){if(!Ie)return;de=Q-(R+.7)*1e3,ae=R+.7}let Ve=ae>=p-.55&&ae<S&&!Ie?p-.55:ae>=S-.5&&ae<y&&!Se?S-.5:ae>=y-qr&&ae<x&&!_e?y-qr:0;Ve&&(de=Q-Ve*1e3,ae=Ve,z+=.012),!v&&ae>=p+.9&&Ie&&!Be&&ae<S&&fe().catch(Pe),Se&&!me&&ae>=S+.9&&ae<x&&ie().catch(Pe),Y(ae,ae+z)}let Ae=new gn(64,64),oe=()=>new Promise(Q=>requestAnimationFrame(()=>setTimeout(Q,0))),Me=async(Q,Le)=>{if(Q.S.traverse(Ye=>{Ye.isLight&&Ye.layers.enable(1)}),Q.aviao?.traverse(Ye=>Ye.layers.enable(1)),await C.compileAsync(Q.S,w),!W)return;await oe();let Ve=Re;Re=null,C.setScissorTest(!1),w.clearViewOffset();for(let Ye of Le)Ye(),C.setRenderTarget(Ae),C.render(Q.S,w),C.setRenderTarget(null),await oe();Re=Ve},ve=null,ce=null,me=null,Be=null,Ie=!1,_e=!1,Se=!1,L=!1,le=null,he=new Promise(Q=>le=Q),Te=()=>ce??=(async()=>{if(ve=ve||await n1(),!W)return;let Q=t1(C,ve,c==="rio",v,g);for(let Le in ve)C.initTexture(ve[Le]);await Me(Q,[()=>{ee(.01,60),Q.quadro(2,w,0)}]),W&&(F=Q,F.tamanho(),Ie=!0,ve.maior?.then(Le=>{Le&&W&&(C.initTexture(Le),Q.novaTerra(Le))}))})(),fe=()=>Be??=(async()=>{if(await Promise.all([Te(),u.estatua?i1("ESTATUA","estatua"):0]),await oe(),!W)return;let Q=f(C,innerWidth<700,Oe),Le=Ve=>()=>{ee(.03,1200),Q.quadro(Ve,w,0)};await Me(Q,(Q.amostras||[1,4,9.5,14.6,17.5]).map(Le)),W&&(H=Q,Se=!0)})(),ie=()=>me??=(async()=>{if(await fe(),await oe(),!W)return;let Q=u.pousa(C),Le=Ve=>()=>{ee(.2,1400),Q.quadro(Ve,w,0,!1)};await Me(Q,[Le(1),Le(4)]),W&&(O=Q,_e=!0)})(),Pe=Q=>{console.warn("abertura",Q),Ne||(Ne=!0,s())};C.domElement.addEventListener("webglcontextlost",Q=>{if(Q.preventDefault(),!W)return;W=!1,console.warn("abertura: placa de v\xEDdeo reiniciou");let Le=Ne;Ne=!0,o(Le)});let ke=Oe?{A:Math.min(ge,.85),G:Math.min(ge,1.15),M:Math.min(ge,.72),N:Math.min(ge,.85)}:{A:ge,G:ge,M:ge,N:ge};async function lt(){if(window.__semMedida||l)return;let Q=C.getContext(),Le=new Uint8Array(4),Ve=Pt=>{b=Pt,C.setPixelRatio(Pt),B()},Ye=Pt=>{Pt(),Q.readPixels(0,0,1,1,Q.RGBA,Q.UNSIGNED_BYTE,Le);let Ht=performance.now();return Pt(),Pt(),Q.readPixels(0,0,1,1,Q.RGBA,Q.UNSIGNED_BYTE,Le),(performance.now()-Ht)/2},dt=async(Pt,Ht,un)=>{let fn=ge*.5,yn=ge*.85;Ve(fn);let oi=Ye(Ht);if(await oe(),oi>70)return ke[Pt]=un,oi;Ve(yn);let Hs=Ye(Ht);await oe();let Zr=Math.max(.01,(Hs-oi)/(yn*yn-fn*fn)),Jr=Math.max(0,oi-Zr*fn*fn);return ke[Pt]=Math.min(ge,Math.max(un,Math.sqrt(Math.max(0,13.5-Jr)/Zr))),Jr},mt=Math.min(1,ge)*.7;if(v){await dt("G",()=>M(5,1),mt),Ve(ke.G);return}let wt=await dt("M",()=>M(S+(u.nomes?21.6:15),1),mt);wt>11&&H&&H.nivel(wt>20?.45:.7),await dt("N",()=>M(y+3.6,1),mt),ke.A=Math.min(ge,Math.max(ke.N*.95,mt)),ke.G=Math.min(ge,Math.max(ke.N*1.25,mt)),Ve(ke.A)}let nt=(async()=>{let Q=n1();if(Q.catch(()=>{}),await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load("500 40px Poppins")]),a)ve=await Q,await Te();else if(v){if(r(.15),ve=await Q,r(.5),await Te(),!W)return;r(.9),B(),q&&await lt(),r(1)}else{let Le=performance.now(),Ve=innerWidth<700?14e3:13e3;r(.06);let Ye=u.parte(C);if(await Me(Ye,[()=>{ee(.2,1400),Ye.quadro(1,w,0)},()=>Ye.quadro(3,w,0)]),!W)return;D=Ye,r(.25);let dt=(async()=>{for(let[mt,wt]of[[Te,.42],[fe,.8],[ie,.95]]){if(!W||!q)return;await mt(),r(wt)}W&&q&&!L&&(B(),await lt()),r(1)})();dt.catch(Pe),await Promise.race([dt,he,new Promise(mt=>setTimeout(mt,Math.max(0,Ve-performance.now()+Le)))]),q||await Te()}W&&(B(),L=!0,ae=a?R+.7:0,Ee=0,de=performance.now()-(a?(R+.7)*1e3:0),l?M(R+6,R+6):K=requestAnimationFrame(J))})();nt.catch(Pe),addEventListener("resize",B);let hn={FIM:E,pronto:nt,tudo:()=>v?nt:nt.then(ie),nitido(){let Q=ke.G;b<Q&&(b=Q,Ze=[],C.setPixelRatio(b),B())},skip(){if(!L||!F){q=!1,le(),Ne||(Ne=!0,s());return}if(ae<E-.6){let Q=ae<x?R-1.5:ae;ae=Q,de=performance.now()-Q*1e3,P=Q+1.5}},janela(Q){Re=Q,Xe=performance.now(),l&&F&&M(R+6,R+6)},gira(Q){rt=Q},get cedo(){return!F},get _d(){return{R:C,A:D,G:F,N:O,M:H,cam:w}},seek(Q){se=!0,ae=Q,Y(Q,Q)},dispose(){W=!1,cancelAnimationFrame(K),removeEventListener("resize",B),[D,F,O,H].forEach(ne),C.dispose(),C.forceContextLoss(),C.domElement.remove()}};return hn};var E3=s1();return h1(A3);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
