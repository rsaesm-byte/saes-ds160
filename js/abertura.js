var Abertura=(()=>{var Ul=Object.defineProperty;var u0=Object.getOwnPropertyDescriptor;var f0=Object.getOwnPropertyNames;var d0=Object.prototype.hasOwnProperty;var Pu=(i,e)=>{for(var t in e)Ul(i,t,{get:e[t],enumerable:!0})},p0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of f0(e))!d0.call(i,s)&&s!==t&&Ul(i,s,{get:()=>e[s],enumerable:!(n=u0(e,s))||n.enumerable});return i};var m0=i=>p0(Ul({},"__esModule",{value:!0}),i);var Rg={};Pu(Rg,{start:()=>Cg});var ff=0,Mh=1,df=2;var Sh=1,mc=2,Mi=3,Vi=0,Zt=1,ut=2,Zi=0,Bs=1,$i=2,bh=3,wh=4,pf=5,ds=100,mf=101,gf=102,xf=103,vf=104,yf=200,_f=201,Mf=202,Sf=203,Fa=204,Ba=205,bf=206,wf=207,Tf=208,Ef=209,Af=210,Cf=211,Rf=212,If=213,Pf=214,gc=0,xc=1,vc=2,Os=3,yc=4,_c=5,Mc=6,Sc=7,Th=0,Df=1,Lf=2,Ji=0,Uf=1,Nf=2,Ff=3,bc=4,Bf=5,Of=6,zf=7;var Eh=300,Vs=301,Hs=302,wc=303,Tc=304,No=306,ps=1e3,fs=1001,Oa=1002,dn=1003,Gf=1004;var Fo=1005;var ri=1006,Ec=1007;var Ms=1008;var li=1009,Ah=1010,Ch=1011,Dr=1012,Ac=1013,Ss=1014,hi=1015,Lr=1016,Cc=1017,Rc=1018,Ur=1020,Rh=35902,Ih=35899,Ph=1021,Dh=1022,Hn=1023,Mr=1026,Nr=1027,Ic=1028,Pc=1029,Lh=1030,Dc=1031;var Lc=1033,Bo=33776,Oo=33777,zo=33778,Go=33779,Uc=35840,Nc=35841,Fc=35842,Bc=35843,Oc=36196,zc=37492,Gc=37496,kc=37808,Vc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,$c=37816,Jc=37817,Kc=37818,jc=37819,Qc=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,ol=36285,al=36286;var ro=2300,za=2301,Ua=2302,hh=2400,uh=2401,fh=2402;var kf=3200,Vf=3201;var Uh=0,Hf=1,Wn="",rn="srgb",zs="srgb-linear",oo="linear",yt="srgb";var Fs=7680;var dh=519,Wf=512,Xf=513,qf=514,Nh=515,Yf=516,Zf=517,$f=518,Jf=519,Ga=35044,Fh=35048;var Bh="300 es",si=2e3,ao=2001;var Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,ka=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function g0(i,e){return(i%e+e)%e}function Fl(i,e,t){return(1-t)*i+t*e}function gi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),A=Math.atan2(E,p*_);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let S=a*_;if(c=c*m+f*S,l=l*m+d*S,h=h*m+g*S,u=u*m+x*S,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new W,Du=new kt,at=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],y=s[4],S=s[7],E=s[2],A=s[5],I=s[8];return r[0]=o*x+a*_+c*E,r[3]=o*m+a*y+c*A,r[6]=o*p+a*S+c*I,r[1]=l*x+h*_+u*E,r[4]=l*m+h*y+u*A,r[7]=l*p+h*S+u*I,r[2]=f*x+d*_+g*E,r[5]=f*m+d*y+g*A,r[8]=f*p+d*S+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new at;function Oh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=Sr("canvas");return i.style.display="block",i}var Lu={};function br(i){i in Lu||(Lu[i]=!0,console.warn(i))}function jf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Uu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:oo,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var dt=x0();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=Sr("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v0=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zl(s[o].image)):r.push(zl(s[o]))}else r=zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var y0=0,Gl=new W,on=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fs,s=fs,r=ri,o=Ms,a=Hn,c=li,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Gi(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Eh;on.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,S=(d+1)/2,E=(p+1)/2,A=(h+f)/4,I=(u+x)/4,w=(g+m)/4;return y>S&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=I/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new on(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),oa.subVectors(this.max,qr),ir.subVectors(e.a,qr),sr.subVectors(e.b,qr),rr.subVectors(e.c,qr),os.subVectors(sr,ir),as.subVectors(rr,sr),Ds.subVectors(ir,rr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ds.z,Ds.y,os.z,0,-os.x,as.z,0,-as.x,Ds.z,0,-Ds.x,-os.y,os.x,0,-as.y,as.x,0,-Ds.y,Ds.x,0];return!kl(t,ir,sr,rr,oa)||(t=[1,0,0,0,1,0,0,0,1],!kl(t,ir,sr,rr,oa))?!1:(aa.crossVectors(os,as),t=[aa.x,aa.y,aa.z],kl(t,ir,sr,rr,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new W,new W,new W,new W,new W,new W,new W,new W],ti=new W,ra=new zn,ir=new W,sr=new W,rr=new W,os=new W,as=new W,Ds=new W,qr=new W,oa=new W,aa=new W,Ls=new W;function kl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),c=e.dot(Ls),l=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var _0=new zn,Yr=new W,Vl=new W,vi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Vl)),this.expandByPoint(Yr.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ni=new W,Hl=new W,ca=new W,cs=new W,Wl=new W,la=new W,Xl=new W,Tr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ca),a=cs.dot(this.direction),c=-cs.dot(ca),l=cs.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hl).addScaledVector(ca,f),d}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){Wl.subVectors(t,e),la.subVectors(n,e),Xl.crossVectors(Wl,la);let o=this.direction.dot(Xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,e);let c=a*this.direction.dot(la.crossVectors(cs,la));if(c<0)return null;let l=a*this.direction.dot(Wl.cross(cs));if(l<0||c+l>o)return null;let h=-a*cs.dot(Xl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M0,e,S0)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),ls.crossVectors(n,An),ls.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),ls.crossVectors(n,An)),ls.normalize(),ha.crossVectors(An,ls),s[0]=ls.x,s[4]=ha.x,s[8]=An.x,s[1]=ls.y,s[5]=ha.y,s[9]=An.y,s[2]=ls.z,s[6]=ha.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],S=n[11],E=n[15],A=s[0],I=s[4],w=s[8],M=s[12],v=s[1],T=s[5],B=s[9],O=s[13],H=s[2],k=s[6],J=s[10],he=s[14],te=s[3],be=s[7],$=s[11],Z=s[15];return r[0]=o*A+a*v+c*H+l*te,r[4]=o*I+a*T+c*k+l*be,r[8]=o*w+a*B+c*J+l*$,r[12]=o*M+a*O+c*he+l*Z,r[1]=h*A+u*v+f*H+d*te,r[5]=h*I+u*T+f*k+d*be,r[9]=h*w+u*B+f*J+d*$,r[13]=h*M+u*O+f*he+d*Z,r[2]=g*A+x*v+m*H+p*te,r[6]=g*I+x*T+m*k+p*be,r[10]=g*w+x*B+m*J+p*$,r[14]=g*M+x*O+m*he+p*Z,r[3]=_*A+y*v+S*H+E*te,r[7]=_*I+y*T+S*k+E*be,r[11]=_*w+y*B+S*J+E*$,r[15]=_*M+y*O+S*he+E*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,S=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,E=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,A=t*_+n*y+s*S+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=_*I,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*I,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*I,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*I,e[4]=y*I,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*I,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*I,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*I,e[8]=S*I,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*I,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*I,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*I,e[12]=E*I,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*I,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*I,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=c*l,y=c*h,S=c*u,E=n.x,A=n.y,I=n.z;return s[0]=(1-(x+p))*E,s[1]=(d+S)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(d-S)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+y)*I,s[9]=(m-_)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let l=1/r,h=1/o,u=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ao)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===si)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ao)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new W,ni=new et,M0=new W(0,0,0),S0=new W(1,1,1),ls=new W,ha=new W,An=new W,Fu=new et,Bu=new kt,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b0=0,Ou=new W,ar=new kt,Fi=new et,ua=new W,Zr=new W,w0=new W,T0=new kt,zu=new W(1,0,0),Gu=new W(0,1,0),ku=new W(0,0,1),Vu={type:"added"},E0={type:"removed"},cr={type:"childadded",child:null},ql={type:"childremoved",child:null},bt=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new vn,n=new kt,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new at}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(ku,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Zr,ua,this.up):Fi.lookAt(ua,Zr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Fi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E0),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,w0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,T0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new W(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new W,Bi=new W,Yl=new W,Oi=new W,lr=new W,hr=new W,Hu=new W,Zl=new W,$l=new W,Jl=new W,Kl=new Et,jl=new Et,Ql=new Et,zi=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Bi.subVectors(n,t),Yl.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Bi),c=ii.dot(Yl),l=Bi.dot(Bi),h=Bi.dot(Yl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector(jl,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Bi.subVectors(e,t),ii.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ii.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),hr.subVectors(r,n),Zl.subVectors(e,n);let c=lr.dot(Zl),l=hr.dot(Zl);if(c<=0&&l<=0)return t.copy(n);$l.subVectors(e,s);let h=lr.dot($l),u=hr.dot($l);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(lr,o);Jl.subVectors(e,r);let d=lr.dot(Jl),g=hr.dot(Jl);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(hr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Hu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Hu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(lr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},fa={h:0,s:0,l:0};function eh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=g0(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eh(o,r,e+1/3),this.g=eh(o,r,e),this.b=eh(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return dt.workingToColorSpace(un.copy(this),e),Math.round(lt(un.r*255,0,255))*65536+Math.round(lt(un.g*255,0,255))*256+Math.round(lt(un.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=rn){dt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(fa);let n=Fl(hs.h,fa.h,t),s=Fl(hs.s,fa.s,t),r=Fl(hs.l,fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Oe;Oe.NAMES=Qf;var A0=0,oi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Bs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Ba,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new W,da=new Se,C0=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ga&&(e.usage=this.usage),e}};var ho=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ge=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=0,Bn=new et,th=new bt,ur=new W,Cn=new zn,$r=new zn,Kt=new W,it=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Cn.min,$r.min),Cn.expandByPoint(Kt),Kt.addVectors(Cn.max,$r.max),Cn.expandByPoint(Kt)):(Cn.expandByPoint($r.min),Cn.expandByPoint($r.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Kt.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(e,l),Kt.add(ur)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new W,c[w]=new W;let l=new W,h=new W,u=new W,f=new Se,d=new Se,g=new Se,x=new W,m=new W;function p(w,M,v){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[w].add(x),a[M].add(x),a[v].add(x),c[w].add(m),c[M].add(m),c[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,M=_.length;w<M;++w){let v=_[w],T=v.start,B=v.count;for(let O=T,H=T+B;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new W,S=new W,E=new W,A=new W;function I(w){E.fromBufferAttribute(s,w),A.copy(E);let M=a[w];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),S.crossVectors(A,M);let T=S.dot(c[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,T)}for(let w=0,M=_.length;w<M;++w){let v=_[w],T=v.start,B=v.count;for(let O=T,H=T+B;O<H;O+=3)I(e.getX(O+0)),I(e.getX(O+1)),I(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,u=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new St(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wu=new et,Us=new Tr,pa=new vi,Xu=new W,ma=new W,ga=new W,xa=new W,nh=new W,va=new W,qu=new W,ya=new W,Fe=class extends bt{constructor(e=new it,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(nh.fromBufferAttribute(u,e),o?va.addScaledVector(nh,h):va.addScaledVector(nh.sub(t),h))}t.add(va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(pa.containsPoint(Us.origin)===!1&&(Us.intersectSphere(pa,Xu)===null||Us.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),Us.copy(e.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=_,E=y;S<E;S+=3){let A=a.getX(S),I=a.getX(S+1),w=a.getX(S+2);s=_a(this,p,e,n,l,h,u,A,I,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),S=a.getX(m+2);s=_a(this,o,e,n,l,h,u,_,y,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=_,E=y;S<E;S+=3){let A=S,I=S+1,w=S+2;s=_a(this,p,e,n,l,h,u,A,I,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,S=m+2;s=_a(this,o,e,n,l,h,u,_,y,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function I0(i,e,t,n,s,r,o,a){let c;if(e.side===Zt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Vi,a),c===null)return null;ya.copy(a),ya.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ya);return l<t.near||l>t.far?null:{distance:l,point:ya.clone(),object:i}}function _a(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ma),i.getVertexPosition(c,ga),i.getVertexPosition(l,xa);let h=I0(i,e,t,n,ma,ga,xa,qu);if(h){let u=new W;zi.getBarycoord(qu,ma,ga,xa,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,c,l,u,new Se)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,c,l,u,new Se)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,c,l,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new W,materialIndex:0};zi.getNormal(ma,ga,xa,f.normal),h.face=f,h.barycoord=u}return h}var Me=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function g(x,m,p,_,y,S,E,A,I,w,M){let v=S/I,T=E/w,B=S/2,O=E/2,H=A/2,k=I+1,J=w+1,he=0,te=0,be=new W;for(let $=0;$<J;$++){let Z=$*T-O;for(let Ie=0;Ie<k;Ie++){let Ae=Ie*v-B;be[x]=Ae*_,be[m]=Z*y,be[p]=H,l.push(be.x,be.y,be.z),be[x]=0,be[m]=0,be[p]=A>0?1:-1,h.push(be.x,be.y,be.z),u.push(Ie/I),u.push(1-$/w),he+=1}}for(let $=0;$<w;$++)for(let Z=0;Z<I;Z++){let Ie=f+Z+k*$,Ae=f+Z+k*($+1),ge=f+(Z+1)+k*($+1),F=f+(Z+1)+k*$;c.push(Ie,Ae,F),c.push(Ae,ge,F),te+=6}a.addGroup(d,te,M),d+=te,f+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function P0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var ed={clone:Ws,merge:pn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=P0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fo=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new W,Yu=new Se,Zu=new Se,fn=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Zu),t.subVectors(Zu,Yu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,dr=1,Xa=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new fn(fr,dr,e,t);r.layers=this.layers,this.add(r);let o=new fn(fr,dr,e,t);o.layers=this.layers,this.add(o);let a=new fn(fr,dr,e,t);a.layers=this.layers,this.add(a);let c=new fn(fr,dr,e,t);c.layers=this.layers,this.add(c);let l=new fn(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},po=class extends on{constructor(e=[],t=Vs,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Zi});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===Ms&&(t.minFilter=ri),new Xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ct=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Wi=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},jt=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new W,Ar=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},an=class extends oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr,Jr=new W,mr=new W,gr=new W,xr=new Se,Kr=new Se,td=new et,Ma=new W,jr=new W,Sa=new W,$u=new Se,ih=new Se,Ju=new Se,Qt=class extends bt{constructor(e=new an){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mo(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Ar(n,3,0,!1)),pr.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new Se(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),td.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ba(Ma.set(-.5,-.5,0),gr,o,mr,s,r),ba(jr.set(.5,-.5,0),gr,o,mr,s,r),ba(Sa.set(.5,.5,0),gr,o,mr,s,r),$u.set(0,0),ih.set(1,0),Ju.set(1,1);let a=e.ray.intersectTriangle(Ma,jr,Sa,!1,Jr);if(a===null&&(ba(jr.set(-.5,.5,0),gr,o,mr,s,r),ih.set(0,1),a=e.ray.intersectTriangle(Ma,Sa,jr,!1,Jr),a===null))return;let c=e.ray.origin.distanceTo(Jr);c<e.near||c>e.far||t.push({distance:c,point:Jr.clone(),uv:zi.getInterpolation(Jr,Ma,jr,Sa,$u,ih,Ju,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ba(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Kr.x=r*xr.x-s*xr.y,Kr.y=s*xr.x+r*xr.y):Kr.copy(xr),i.copy(e),i.x+=Kr.x,i.y+=Kr.y,i.applyMatrix4(td)}var Ya=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,c,l=dn,h=dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new et,Ku=new et,wa=[],ju=new zn,N0=new et,Qr=new Fe,eo=new vi,en=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),ju.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),eo.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Ku.multiplyMatrices(n,vr),Qr.matrixWorld=Ku,Qr.raycast(e,wa);for(let o=0,a=wa.length;o<a;o++){let c=wa[o];c.instanceId=r,c.object=this,t.push(c)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ya(new Float32Array(s*this.count),s,this.count,Ic,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new W,F0=new W,B0=new at,mi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sh.subVectors(n,t).cross(F0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||B0.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new vi,O0=new Se(.5,.5),Ta=new W,gs=class{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],y=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,p-g,E-_).normalize(),s[1].setComponents(l+o,d+h,p+g,E+_).normalize(),s[2].setComponents(l+a,d+u,p+x,E+y).normalize(),s[3].setComponents(l-a,d-u,p-x,E-y).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,d-f,p-m,E-S).normalize();else if(s[4].setComponents(l-c,d-f,p-m,E-S).normalize(),t===si)s[5].setComponents(l+c,d+f,p+m,E+S).normalize();else if(t===ao)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=O0.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Za=new W,$a=new W,Qu=new et,to=new Tr,Ea=new vi,rh=new W,ef=new W,Ja=class extends bt{constructor(e=new it,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Za.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Za.distanceTo($a);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Qu.copy(s).invert(),to.copy(e.ray).applyMatrix4(Qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),y=Aa(this,e,to,c,p,_,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Aa(this,e,to,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Aa(this,e,to,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Aa(this,e,to,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Aa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Za.fromBufferAttribute(a,s),$a.fromBufferAttribute(a,r),t.distanceSqToSegment(Za,$a,rh,ef)>n)return;rh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rh);if(!(l<e.near||l>e.far))return{distance:l,point:ef.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var tf=new W,nf=new W,go=class extends Ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)tf.fromBufferAttribute(t,s),nf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tf.distanceTo(nf);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xi=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sf=new et,ph=new Tr,Ca=new vi,Ra=new W,xs=class extends bt{constructor(e=new it,t=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;sf.copy(s).invert(),ph.copy(e.ray).applyMatrix4(sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Ra.fromBufferAttribute(u,m),rf(Ra,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ra.fromBufferAttribute(u,g),rf(Ra,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rf(i,e,t,n,s,r,o){let a=ph.distanceSqToPoint(i);if(a<t){let c=new W;ph.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xo=class extends on{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=dn,this.minFilter=dn,this.generateMipmaps=!1,this.needsUpdate=!0}};var vo=class extends on{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yo=class extends on{constructor(e,t,n=Ss,s,r,o,a=dn,c=dn,l,h=Mr,u=1){if(h!==Mr&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_o=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class i extends it{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,x=s+1,m=new W,p=new W;for(let _=0;_<=g;_++){let y=0,S=0,E=0,A=0;if(_<=n){let M=_/n,v=M*Math.PI/2;S=-h-e*Math.cos(v),E=e*Math.sin(v),A=-e*Math.cos(v),y=M*u}else if(_<=n+r){let M=(_-n)/r;S=-h+M*t,E=e,A=0,y=u+M*f}else{let M=(_-n-r)/n,v=M*Math.PI/2;S=h+e*Math.sin(v),E=e*Math.cos(v),A=e*Math.sin(v),y=u+f+M*u}let I=Math.max(0,Math.min(1,y/d)),w=0;_===0?w=.5/s:_===g&&(w=-.5/s);for(let M=0;M<=s;M++){let v=M/s,T=v*Math.PI*2,B=Math.sin(T),O=Math.cos(T);p.x=-E*O,p.y=S,p.z=E*B,a.push(p.x,p.y,p.z),m.set(-E*O,A,E*B),m.normalize(),c.push(m.x,m.y,m.z),l.push(v+w,I)}if(_>0){let M=(_-1)*x;for(let v=0;v<s;v++){let T=M+v,B=M+v+1,O=_*x+v,H=_*x+v+1;o.push(T,B,O),o.push(B,H,O)}}}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},yi=class i extends it{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new W,h=new Se;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pe=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function _(){let S=new W,E=new W,A=0,I=(t-e)/n;for(let w=0;w<=r;w++){let M=[],v=w/r,T=v*(t-e)+e;for(let B=0;B<=s;B++){let O=B/s,H=O*c+a,k=Math.sin(H),J=Math.cos(H);E.x=T*k,E.y=-v*n+m,E.z=T*J,u.push(E.x,E.y,E.z),S.set(k,I,J).normalize(),f.push(S.x,S.y,S.z),d.push(O,1-v),M.push(g++)}x.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){let v=x[M][w],T=x[M+1][w],B=x[M+1][w+1],O=x[M][w+1];(e>0||M!==0)&&(h.push(v,T,O),A+=3),(t>0||M!==r-1)&&(h.push(T,B,O),A+=3)}l.addGroup(p,A,0),p+=A}function y(S){let E=g,A=new Se,I=new W,w=0,M=S===!0?e:t,v=S===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let T=g;for(let B=0;B<=s;B++){let H=B/s*c+a,k=Math.cos(H),J=Math.sin(H);I.x=M*J,I.y=m*v,I.z=M*k,u.push(I.x,I.y,I.z),f.push(0,v,0),A.x=k*.5+.5,A.y=J*.5*v+.5,d.push(A.x,A.y),g++}for(let B=0;B<s;B++){let O=E+B,H=T+B;S===!0?h.push(H,H+1,O):h.push(H+1,H,O),w+=3}l.addGroup(p,w,S===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qt=class i extends Pe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ka=class i extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new W,S=new W,E=new W;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],S),d(t[A+2],E),c(y,S,E,_)}function c(_,y,S,E){let A=E+1,I=[];for(let w=0;w<=A;w++){I[w]=[];let M=_.clone().lerp(S,w/A),v=y.clone().lerp(S,w/A),T=A-w;for(let B=0;B<=T;B++)B===0&&w===A?I[w][B]=M:I[w][B]=M.clone().lerp(v,B/T)}for(let w=0;w<A;w++)for(let M=0;M<2*(A-w)-1;M++){let v=Math.floor(M/2);M%2===0?(f(I[w][v+1]),f(I[w+1][v]),f(I[w][v])):(f(I[w][v+1]),f(I[w+1][v+1]),f(I[w+1][v]))}}function l(_){let y=new W;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(_),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function h(){let _=new W;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let S=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(S,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],S=o[_+2],E=o[_+4],A=Math.max(y,S,E),I=Math.min(y,S,E);A>.9&&I<.1&&(y<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let S=_*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function g(){let _=new W,y=new W,S=new W,E=new W,A=new Se,I=new Se,w=new Se;for(let M=0,v=0;M<r.length;M+=9,v+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),S.set(r[M+6],r[M+7],r[M+8]),A.set(o[v+0],o[v+1]),I.set(o[v+2],o[v+3]),w.set(o[v+4],o[v+5]),E.copy(_).add(y).add(S).divideScalar(3);let T=m(E);x(A,v+0,_,T),x(I,v+2,y,T),x(w,v+4,S,T)}}function x(_,y,S,E){E<0&&_.x===1&&(o[y]=_.x-1),S.x===0&&S.z===0&&(o[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Se:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,c=new et;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rr=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends Rr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ia=new W,oh=new Gh,ah=new Gh,ch=new Gh,kn=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ia.subVectors(s[0],s[1]).add(s[0]),l=Ia);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),oh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),ah.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),ch.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ah.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ch.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(oh.calc(c),ah.calc(c),ch.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function of(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function z0(i,e){let t=1-i;return t*t*e}function G0(i,e){return 2*(1-i)*i*e}function k0(i,e){return i*i*e}function io(i,e,t,n){return z0(i,e)+G0(i,t)+k0(i,n)}function V0(i,e){let t=1-i;return t*t*t*e}function H0(i,e){let t=1-i;return 3*t*t*i*e}function W0(i,e){return 3*(1-i)*i*i*e}function X0(i,e){return i*i*i*e}function so(i,e,t,n,s){return V0(i,e)+H0(i,t)+W0(i,n)+X0(i,s)}var Mo=class extends yn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(e,s.x,r.x,o.x,a.x),so(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends yn{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(e,s.x,r.x,o.x,a.x),so(e,s.y,r.y,o.y,a.y),so(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends yn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends yn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends yn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(io(e,s.x,r.x,o.x),io(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends yn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(io(e,s.x,r.x,o.x),io(e,s.y,r.y,o.y),io(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qi=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(of(a,c.x,l.x,h.x,u.x),of(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:kn,CubicBezierCurve:Mo,CubicBezierCurve3:Qa,EllipseCurve:Rr,LineCurve:So,LineCurve3:ec,QuadraticBezierCurve:bo,QuadraticBezierCurve3:wo,SplineCurve:qi}),nc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new tc[s.type]().fromJSON(s))}return this}},Yi=class extends nc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new So(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bo(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Mo(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qi(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Rr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vt=class extends Yi{constructor(e){super(e),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Yi().fromJSON(s))}return this}};function q0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=nd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=K0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return To(r,o,t,a,c,l,0),o}function nd(i,e,t,n,s){let r;if(s===cp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=af(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=af(o/n|0,i[o],i[o+1],r);return r&&Ir(r,r.next)&&(Ao(r),r=r.next),r}function Gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(i,e,t,n,s,r,o){if(!i)return;!o&&r&&np(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Z0(i,n,s,r):Y0(i)){e.push(c.i,i.i,l.i),Ao(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=$0(Gs(i),e),To(i,e,t,n,s,r,2)):o===2&&J0(i,e,t,n,s,r):To(Gs(i),e,t,n,s,r,1);break}}}function Y0(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&no(s,a,r,c,o,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Z0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=mh(d,g,e,t,n),_=mh(x,m,e,t,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=p&&S&&S.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&no(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&no(a,h,c,u,l,f,S.x,S.y)&&Nt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&no(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&no(a,h,c,u,l,f,S.x,S.y)&&Nt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function $0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ir(n,s)&&sd(n,t,t.next,s)&&Eo(n,s)&&Eo(s,n)&&(e.push(n.i,t.i,s.i),Ao(t),Ao(t.next),t=i=s),t=t.next}while(t!==i);return Gs(t)}function J0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rp(o,a)){let c=rd(o,a);o=Gs(o,o.next),c=Gs(c,c.next),To(o,e,t,n,s,r,0),To(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function K0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=nd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(sp(l))}s.sort(j0);for(let r=0;r<s.length;r++)t=Q0(s[r],t);return t}function j0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Q0(i,e){let t=ep(i,e);if(!t)return e;let n=rd(t,i);return Gs(n,n.next),Gs(t,t.next)}function ep(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&id(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Eo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&tp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function tp(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function np(i,e,t,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ip(s)}function ip(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function id(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function no(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&id(i,e,t,n,s,r,o,a)}function rp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!op(i,e)&&(Eo(i,e)&&Eo(e,i)&&ap(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Ir(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function sd(i,e,t,n){let s=Da(Nt(i,e,t)),r=Da(Nt(i,e,n)),o=Da(Nt(t,n,i)),a=Da(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Pa(i,t,e)||r===0&&Pa(i,n,e)||o===0&&Pa(t,i,n)||a===0&&Pa(t,e,n))}function Pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Da(i){return i>0?1:i<0?-1:0}function op(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Eo(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rd(i,e){let t=gh(i.i,i.x,i.y),n=gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function af(i,e,t,n){let s=gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xh=class{static triangulate(e,t,n=2){return q0(e,t,n)}},xi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];cf(e),lf(n,e);let o=e.length;t.forEach(cf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,lf(n,t[c]);let a=xh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function cf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var tn=class i extends it{constructor(e=new Vt([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:lp,y,S=!1,E,A,I,w;p&&(y=p.getSpacedPoints(h),S=!0,f=!1,E=p.computeFrenetFrames(h,!1),A=new W,I=new W,w=new W),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(l),v=M.shape,T=M.holes;if(!xi.isClockWise(v)){v=v.reverse();for(let ne=0,ce=T.length;ne<ce;ne++){let X=T[ne];xi.isClockWise(X)&&(T[ne]=X.reverse())}}function O(ne){let X=10000000000000001e-36,K=ne[0];for(let ve=1;ve<=ne.length;ve++){let ye=ve%ne.length,we=ne[ye],$e=we.x-K.x,Ke=we.y-K.y,L=$e*$e+Ke*Ke,b=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(K.x),Math.abs(K.y)),j=X*b*b;if(L<=j){ne.splice(ye,1),ve--;continue}K=we}}O(v),T.forEach(O);let H=T.length,k=v;for(let ne=0;ne<H;ne++){let ce=T[ne];v=v.concat(ce)}function J(ne,ce,X){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ce,X)}let he=v.length;function te(ne,ce,X){let K,ve,ye,we=ne.x-ce.x,$e=ne.y-ce.y,Ke=X.x-ne.x,L=X.y-ne.y,b=we*we+$e*$e,j=we*L-$e*Ke;if(Math.abs(j)>Number.EPSILON){let C=Math.sqrt(b),z=Math.sqrt(Ke*Ke+L*L),U=ce.x-$e/C,oe=ce.y+we/C,ae=X.x-L/z,Te=X.y+Ke/z,N=((ae-U)*L-(Te-oe)*Ke)/(we*L-$e*Ke);K=U+we*N-ne.x,ve=oe+$e*N-ne.y;let V=K*K+ve*ve;if(V<=2)return new Se(K,ve);ye=Math.sqrt(V/2)}else{let C=!1;we>Number.EPSILON?Ke>Number.EPSILON&&(C=!0):we<-Number.EPSILON?Ke<-Number.EPSILON&&(C=!0):Math.sign($e)===Math.sign(L)&&(C=!0),C?(K=-$e,ve=we,ye=Math.sqrt(b)):(K=we,ve=$e,ye=Math.sqrt(b/2))}return new Se(K/ye,ve/ye)}let be=[];for(let ne=0,ce=k.length,X=ce-1,K=ne+1;ne<ce;ne++,X++,K++)X===ce&&(X=0),K===ce&&(K=0),be[ne]=te(k[ne],k[X],k[K]);let $=[],Z,Ie=be.concat();for(let ne=0,ce=H;ne<ce;ne++){let X=T[ne];Z=[];for(let K=0,ve=X.length,ye=ve-1,we=K+1;K<ve;K++,ye++,we++)ye===ve&&(ye=0),we===ve&&(we=0),Z[K]=te(X[K],X[ye],X[we]);$.push(Z),Ie=Ie.concat(Z)}let Ae;if(m===0)Ae=xi.triangulateShape(k,T);else{let ne=[],ce=[];for(let X=0;X<m;X++){let K=X/m,ve=d*Math.cos(K*Math.PI/2),ye=g*Math.sin(K*Math.PI/2)+x;for(let we=0,$e=k.length;we<$e;we++){let Ke=J(k[we],be[we],ye);pe(Ke.x,Ke.y,-ve),K===0&&ne.push(Ke)}for(let we=0,$e=H;we<$e;we++){let Ke=T[we];Z=$[we];let L=[];for(let b=0,j=Ke.length;b<j;b++){let C=J(Ke[b],Z[b],ye);pe(C.x,C.y,-ve),K===0&&L.push(C)}K===0&&ce.push(L)}}Ae=xi.triangulateShape(ne,ce)}let ge=Ae.length,F=g+x;for(let ne=0;ne<he;ne++){let ce=f?J(v[ne],Ie[ne],F):v[ne];S?(I.copy(E.normals[0]).multiplyScalar(ce.x),A.copy(E.binormals[0]).multiplyScalar(ce.y),w.copy(y[0]).add(I).add(A),pe(w.x,w.y,w.z)):pe(ce.x,ce.y,0)}for(let ne=1;ne<=h;ne++)for(let ce=0;ce<he;ce++){let X=f?J(v[ce],Ie[ce],F):v[ce];S?(I.copy(E.normals[ne]).multiplyScalar(X.x),A.copy(E.binormals[ne]).multiplyScalar(X.y),w.copy(y[ne]).add(I).add(A),pe(w.x,w.y,w.z)):pe(X.x,X.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let ce=ne/m,X=d*Math.cos(ce*Math.PI/2),K=g*Math.sin(ce*Math.PI/2)+x;for(let ve=0,ye=k.length;ve<ye;ve++){let we=J(k[ve],be[ve],K);pe(we.x,we.y,u+X)}for(let ve=0,ye=T.length;ve<ye;ve++){let we=T[ve];Z=$[ve];for(let $e=0,Ke=we.length;$e<Ke;$e++){let L=J(we[$e],Z[$e],K);S?pe(L.x,L.y+y[h-1].y,y[h-1].x+X):pe(L.x,L.y,u+X)}}}P(),q();function P(){let ne=s.length/3;if(f){let ce=0,X=he*ce;for(let K=0;K<ge;K++){let ve=Ae[K];ue(ve[2]+X,ve[1]+X,ve[0]+X)}ce=h+m*2,X=he*ce;for(let K=0;K<ge;K++){let ve=Ae[K];ue(ve[0]+X,ve[1]+X,ve[2]+X)}}else{for(let ce=0;ce<ge;ce++){let X=Ae[ce];ue(X[2],X[1],X[0])}for(let ce=0;ce<ge;ce++){let X=Ae[ce];ue(X[0]+he*h,X[1]+he*h,X[2]+he*h)}}n.addGroup(ne,s.length/3-ne,0)}function q(){let ne=s.length/3,ce=0;ie(k,ce),ce+=k.length;for(let X=0,K=T.length;X<K;X++){let ve=T[X];ie(ve,ce),ce+=ve.length}n.addGroup(ne,s.length/3-ne,1)}function ie(ne,ce){let X=ne.length;for(;--X>=0;){let K=X,ve=X-1;ve<0&&(ve=ne.length-1);for(let ye=0,we=h+m*2;ye<we;ye++){let $e=he*ye,Ke=he*(ye+1),L=ce+K+$e,b=ce+ve+$e,j=ce+ve+Ke,C=ce+K+Ke;Ce(L,b,j,C)}}}function pe(ne,ce,X){c.push(ne),c.push(ce),c.push(X)}function ue(ne,ce,X){Be(ne),Be(ce),Be(X);let K=s.length/3,ve=_.generateTopUV(n,s,K-3,K-2,K-1);D(ve[0]),D(ve[1]),D(ve[2])}function Ce(ne,ce,X,K){Be(ne),Be(ce),Be(K),Be(ce),Be(X),Be(K);let ve=s.length/3,ye=_.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);D(ye[0]),D(ye[1]),D(ye[3]),D(ye[1]),D(ye[2]),D(ye[3])}function Be(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function D(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new tc[s.type]().fromJSON(s)),new i(n,e.options)}},lp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Se(r,o),new Se(a,c),new Se(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Se(o,1-c),new Se(l,1-u),new Se(f,1-g),new Se(x,1-p)]:[new Se(a,1-c),new Se(h,1-u),new Se(d,1-g),new Se(m,1-p)]}};function hp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vs=class i extends Ka{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cn=class i extends it{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new W,f=new Se,d=new W,g=new W,x=new W,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=t;_++){let y=n+_*h*s,S=Math.sin(y),E=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*S,u.y=e[A].y,u.z=e[A].x*E,o.push(u.x,u.y,u.z),f.x=_/t,f.y=A/(e.length-1),a.push(f.x,f.y);let I=c[3*A+0]*S,w=c[3*A+1],M=c[3*A+0]*E;l.push(I,w,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let S=y+_*e.length,E=S,A=S+e.length,I=S+e.length+1,w=S+1;r.push(E,A,w),r.push(I,w,A)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var mt=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let y=0;y<l;y++){let S=y*u-r;g.push(S,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,S=_+l*(p+1),E=_+1+l*(p+1),A=_+1+l*p;d.push(y,S,A),d.push(S,E,A)}this.setIndex(d),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Co=class i extends it{constructor(e=new Vt([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;xi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];xi.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=xi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],y=_[0]+u,S=_[1]+u,E=_[2]+u;n.push(y,S,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return up(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function up(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var st=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new W,f=new W,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,S=0;p===0&&o===0?S=.5/t:p===n&&c===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){let A=E/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+S,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=h[p][_+1],S=h[p][_],E=h[p+1][_],A=h[p+1][_+1];(p!==0||o>0)&&d.push(y,S,A),(p!==n-1||c<Math.PI)&&d.push(S,E,A)}this.setIndex(d),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class i extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new W,u=new W,f=new W;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vn=class i extends it{constructor(e=new wo(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,l=new Se,h=new W,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),p()}function m(y){h=e.getPointAt(y/t,h);let S=o.normals[y],E=o.binormals[y];for(let A=0;A<=s;A++){let I=A/s*Math.PI*2,w=Math.sin(I),M=-Math.cos(I);c.x=M*S.x+w*E.x,c.y=M*S.y+w*E.y,c.z=M*S.z+w*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let S=1;S<=s;S++){let E=(s+1)*(y-1)+(S-1),A=(s+1)*y+(S-1),I=(s+1)*y+S,w=(s+1)*(y-1)+S;g.push(E,A,w),g.push(A,I,w)}}function _(){for(let y=0;y<=t;y++)for(let S=0;S<=s;S++)l.x=y/t,l.y=S/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var rt=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ro=class extends rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ic=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function La(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=e,a=2*t-n;break;case fh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uh:o=e,c=2*n-t;break;case fh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,S=d*m-d*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[l+E]+y*o[c+E]+S*o[u+E];return r}},oc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},ac=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&fp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=za;var ys=class extends Rn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ro;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};cc.prototype.ValueTypeName="color";var lc=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};lc.prototype.ValueTypeName="number";var hc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)kt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Io=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Rn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ro;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};uc.prototype.ValueTypeName="vector";var Na={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},fc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},od=new fc,Pr=class{constructor(e){this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=new WeakMap,dc=class extends Pr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Na.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=yr.get(o);u===void 0&&(u=[],yr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Sr("img");function c(){h(),t&&t(this);let u=yr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}yr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Na.remove(`image:${e}`);let f=yr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Na.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Po=class extends Pr{constructor(e){super(e)}load(e,t,n,s){let r=new on,o=new dc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Do=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ci=class extends Do{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lh=new et,hf=new W,uf=new W,vh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Lo=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends vh{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Uo=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var pc=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kh="\\[\\]\\.:\\/",dp=new RegExp("["+kh+"]","g"),Vh="[^"+kh+"]",pp="[^"+kh.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",Vh),gp=/(WCOD+)?/.source.replace("WCOD",pp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),yp=new RegExp("^"+mp+gp+xp+vp+"$"),_p=["material","materials","bones","map"],_h=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=_h;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);function Hh(i,e,t,n){let s=Mp(n);switch(t){case Ph:return i*e;case Ic:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case Lh:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case Lc:return i*e*4/s.components*s.byteLength;case Bo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Bc:return Math.max(i,16)*Math.max(e,8)/4;case Uc:case Fc:return Math.max(i,8)*Math.max(e,8)/2;case Oc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mp(i){switch(i){case li:case Ah:return{byteLength:1,components:1};case Dr:case Ch:case Lr:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case Ss:case Ac:case hi:return{byteLength:4,components:1};case Rh:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Id(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ep(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",s1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p1=`#ifdef USE_GRADIENTMAP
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
}`,m1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v1=`uniform bool receiveShadow;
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
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w1=`PhysicalMaterial material;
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
#endif`,T1=`struct PhysicalMaterial {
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
}`,E1=`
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F1=`#if defined( USE_POINTS_UV )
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
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`#ifdef USE_MORPHTARGETS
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
#endif`,H1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$1=`#ifdef USE_NORMALMAP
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
#endif`,J1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,um=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Um=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,Qm=`#define TOON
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
}`,e2=`uniform float size;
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
}`,t2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 color;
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
}`,s2=`uniform float rotation;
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
}`,r2=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Ap,alphahash_pars_fragment:Cp,alphamap_fragment:Rp,alphamap_pars_fragment:Ip,alphatest_fragment:Pp,alphatest_pars_fragment:Dp,aomap_fragment:Lp,aomap_pars_fragment:Up,batching_pars_vertex:Np,batching_vertex:Fp,begin_vertex:Bp,beginnormal_vertex:Op,bsdfs:zp,iridescence_fragment:Gp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:Zp,color_vertex:$p,common:Jp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:e1,emissivemap_fragment:t1,emissivemap_pars_fragment:n1,colorspace_fragment:i1,colorspace_pars_fragment:s1,envmap_fragment:r1,envmap_common_pars_fragment:o1,envmap_pars_fragment:a1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:y1,envmap_vertex:l1,fog_vertex:h1,fog_pars_vertex:u1,fog_fragment:f1,fog_pars_fragment:d1,gradientmap_pars_fragment:p1,lightmap_pars_fragment:m1,lights_lambert_fragment:g1,lights_lambert_pars_fragment:x1,lights_pars_begin:v1,lights_toon_fragment:_1,lights_toon_pars_fragment:M1,lights_phong_fragment:S1,lights_phong_pars_fragment:b1,lights_physical_fragment:w1,lights_physical_pars_fragment:T1,lights_fragment_begin:E1,lights_fragment_maps:A1,lights_fragment_end:C1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:I1,logdepthbuf_pars_vertex:P1,logdepthbuf_vertex:D1,map_fragment:L1,map_pars_fragment:U1,map_particle_fragment:N1,map_particle_pars_fragment:F1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:O1,morphinstance_vertex:z1,morphcolor_vertex:G1,morphnormal_vertex:k1,morphtarget_pars_vertex:V1,morphtarget_vertex:H1,normal_fragment_begin:W1,normal_fragment_maps:X1,normal_pars_fragment:q1,normal_pars_vertex:Y1,normal_vertex:Z1,normalmap_pars_fragment:$1,clearcoat_normal_fragment_begin:J1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:j1,iridescence_pars_fragment:Q1,opaque_fragment:em,packing:tm,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:om,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:lm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:fm,skinning_pars_vertex:dm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:gm,specularmap_pars_fragment:xm,tonemapping_fragment:vm,tonemapping_pars_fragment:ym,transmission_fragment:_m,transmission_pars_fragment:Mm,uv_pars_fragment:Sm,uv_pars_vertex:bm,uv_vertex:wm,worldpos_vertex:Tm,background_vert:Em,background_frag:Am,backgroundCube_vert:Cm,backgroundCube_frag:Rm,cube_vert:Im,cube_frag:Pm,depth_vert:Dm,depth_frag:Lm,distanceRGBA_vert:Um,distanceRGBA_frag:Nm,equirect_vert:Fm,equirect_frag:Bm,linedashed_vert:Om,linedashed_frag:zm,meshbasic_vert:Gm,meshbasic_frag:km,meshlambert_vert:Vm,meshlambert_frag:Hm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:Zm,meshphong_frag:$m,meshphysical_vert:Jm,meshphysical_frag:Km,meshtoon_vert:jm,meshtoon_frag:Qm,points_vert:e2,points_frag:t2,shadow_vert:n2,shadow_frag:i2,sprite_vert:s2,sprite_frag:r2},ke={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Si={basic:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:pn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:pn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:pn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:pn([ke.points,ke.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:pn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:pn([ke.common,ke.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:pn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:pn([ke.sprite,ke.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:pn([ke.common,ke.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:pn([ke.lights,ke.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Si.physical={uniforms:pn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var cl={r:0,b:0,g:0},Xs=new vn,o2=new et;function a2(i,e,t,n,s,r,o){let a=new Oe(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function x(y){let S=!1,E=g(y);E===null?p(a,c):E&&E.isColor&&(p(E,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,S){let E=g(S);E&&(E.isCubeTexture||E.mapping===No)?(h===void 0&&(h=new Fe(new Me(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Ws(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xs.copy(S.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o2.makeRotationFromEuler(Xs)),h.material.toneMapped=dt.getTransfer(E.colorSpace)!==yt,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Fe(new mt(2,2),new Ft({name:"BackgroundMaterial",uniforms:Ws(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=dt.getTransfer(E.colorSpace)!==yt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(cl,zh(i)),n.buffers.color.setClear(cl.r,cl.g,cl.b,S,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:_}}function c2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,T,B,O,H){let k=!1,J=u(O,B,T);r!==J&&(r=J,l(r.object)),k=d(v,O,B,H),k&&g(v,O,B,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,S(v,T,B,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,T,B){let O=B.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let k=H[T.id];k===void 0&&(k={},H[T.id]=k);let J=k[O];return J===void 0&&(J=f(c()),k[O]=J),J}function f(v){let T=[],B=[],O=[];for(let H=0;H<t;H++)T[H]=0,B[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:B,attributeDivisors:O,object:v,attributes:{},index:null}}function d(v,T,B,O){let H=r.attributes,k=T.attributes,J=0,he=B.getAttributes();for(let te in he)if(he[te].location>=0){let $=H[te],Z=k[te];if(Z===void 0&&(te==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),te==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),$===void 0||$.attribute!==Z||Z&&$.data!==Z.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function g(v,T,B,O){let H={},k=T.attributes,J=0,he=B.getAttributes();for(let te in he)if(he[te].location>=0){let $=k[te];$===void 0&&(te==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),te==="instanceColor"&&v.instanceColor&&($=v.instanceColor));let Z={};Z.attribute=$,$&&$.data&&(Z.data=$.data),H[te]=Z,J++}r.attributes=H,r.attributesNum=J,r.index=O}function x(){let v=r.newAttributes;for(let T=0,B=v.length;T<B;T++)v[T]=0}function m(v){p(v,0)}function p(v,T){let B=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;B[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),H[v]!==T&&(i.vertexAttribDivisor(v,T),H[v]=T)}function _(){let v=r.newAttributes,T=r.enabledAttributes;for(let B=0,O=T.length;B<O;B++)T[B]!==v[B]&&(i.disableVertexAttribArray(B),T[B]=0)}function y(v,T,B,O,H,k,J){J===!0?i.vertexAttribIPointer(v,T,B,H,k):i.vertexAttribPointer(v,T,B,O,H,k)}function S(v,T,B,O){x();let H=O.attributes,k=B.getAttributes(),J=T.defaultAttributeValues;for(let he in k){let te=k[he];if(te.location>=0){let be=H[he];if(be===void 0&&(he==="instanceMatrix"&&v.instanceMatrix&&(be=v.instanceMatrix),he==="instanceColor"&&v.instanceColor&&(be=v.instanceColor)),be!==void 0){let $=be.normalized,Z=be.itemSize,Ie=e.get(be);if(Ie===void 0)continue;let Ae=Ie.buffer,ge=Ie.type,F=Ie.bytesPerElement,P=ge===i.INT||ge===i.UNSIGNED_INT||be.gpuType===Ac;if(be.isInterleavedBufferAttribute){let q=be.data,ie=q.stride,pe=be.offset;if(q.isInstancedInterleavedBuffer){for(let ue=0;ue<te.locationSize;ue++)p(te.location+ue,q.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<te.locationSize;ue++)m(te.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let ue=0;ue<te.locationSize;ue++)y(te.location+ue,Z/te.locationSize,ge,$,ie*F,(pe+Z/te.locationSize*ue)*F,P)}else{if(be.isInstancedBufferAttribute){for(let q=0;q<te.locationSize;q++)p(te.location+q,be.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let q=0;q<te.locationSize;q++)m(te.location+q);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let q=0;q<te.locationSize;q++)y(te.location+q,Z/te.locationSize,ge,$,Z*F,Z/te.locationSize*q*F,P)}}else if(J!==void 0){let $=J[he];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(te.location,$);break;case 3:i.vertexAttrib3fv(te.location,$);break;case 4:i.vertexAttrib4fv(te.location,$);break;default:i.vertexAttrib1fv(te.location,$)}}}}_()}function E(){w();for(let v in n){let T=n[v];for(let B in T){let O=T[B];for(let H in O)h(O[H].object),delete O[H];delete T[B]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let T=n[v.id];for(let B in T){let O=T[B];for(let H in O)h(O[H].object),delete O[H];delete T[B]}delete n[v.id]}function I(v){for(let T in n){let B=n[T];if(B[v.id]===void 0)continue;let O=B[v.id];for(let H in O)h(O[H].object),delete O[H];delete B[v.id]}}function w(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function l2(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function h2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Hn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let w=I===Lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==li&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==hi&&!w)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:E,maxSamples:A}}function u2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mi,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,y=_*4,S=p.clippingState||null;c.value=S,S=h(g,f,y,d);for(let E=0;E!==y;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,S=d;y!==x;++y,S+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function f2(i){let e=new WeakMap;function t(o,a){return a===wc?o.mapping=Vs:a===Tc&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Tc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new qa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Br=4,ad=[.125,.215,.35,.446,.526,.582],Zs=20,Wh=new Lo,cd=new Oe,Xh=null,qh=0,Yh=0,Zh=!1,Ys=(1+Math.sqrt(5))/2,Fr=1/Ys,ld=[new W(-Ys,Fr,0),new W(Ys,Fr,0),new W(-Fr,0,Ys),new W(Fr,0,Ys),new W(0,Ys,-Fr),new W(0,Ys,Fr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],d2=new W,bi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=d2}=r;Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xh,qh,Yh),this._renderer.xr.enabled=Zh,e.scissorTest=!1,ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Lr,format:Hn,colorSpace:zs,depthBuffer:!1},s=hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p2(r)),this._blurMaterial=m2(r,e,t)}return s}_compileMaterial(e){let t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,Wh)}_sceneToCubeUV(e,t,n,s,r){let c=new fn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(cd),u.toneMapping=Ji,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Gn({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new Fe(new Me,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(cd),p=!0);for(let y=0;y<6;y++){let S=y%3;S===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):S===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let E=this._cubeSize;ll(s,S*E,y>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ll(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ld[(s-r-1)%ld.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Fe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Zs;m>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zs}`);let p=[],_=0;for(let I=0;I<Zs;++I){let w=I/x,M=Math.exp(-w*w/2);p.push(M),I===0?_+=M:I<m&&(_+=2*M)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let S=this._sizeLods[s],E=3*S*(s>y-Br?s-y+Br:0),A=4*(this._cubeSize-S);ll(t,E,A,3*S,2*S),c.setRenderTarget(t),c.render(u,Wh)}};function p2(i){let e=[],t=[],n=[],s=i,r=i-Br+1+ad.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Br?c=ad[o-i+Br-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),y=new Float32Array(m*g*d),S=new Float32Array(p*g*d);for(let A=0;A<d;A++){let I=A%3*2/3-1,w=A>2?0:-1,M=[I,w,0,I+2/3,w,0,I+2/3,w+1,0,I,w,0,I+2/3,w+1,0,I,w+1,0];_.set(M,x*g*A),y.set(f,m*g*A);let v=[A,A,A,A,A,A];S.set(v,p*g*A)}let E=new it;E.setAttribute("position",new St(_,x)),E.setAttribute("uv",new St(y,m)),E.setAttribute("faceIndex",new St(S,p)),e.push(E),s>Br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hd(i,e,t){let n=new On(i,e,t);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ll(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function m2(i,e,t){let n=new Float32Array(Zs),s=new W(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function ud(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function fd(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function g2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===wc||c===Tc,h=c===Vs||c===Hs;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new bi(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new bi(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function x2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v2(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,S=_.length;y<S;y+=3){let E=_[y+0],A=_[y+1],I=_[y+2];f.push(E,A,A,I,I,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,S=_.length/3-1;y<S;y+=3){let E=y+0,A=y+1,I=y+2;f.push(E,A,A,I,I,E)}}else return;let m=new(Oh(f)?uo:ho)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function y2(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function M2(i,e,t){let n=new WeakMap,s=new Et;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let S=a.attributes.position.count*y,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*E*4*u),I=new co(A,S,E,u);I.type=hi,I.needsUpdate=!0;let w=y*4;for(let v=0;v<u;v++){let T=m[v],B=p[v],O=_[v],H=S*E*4*v;for(let k=0;k<T.count;k++){let J=k*w;d===!0&&(s.fromBufferAttribute(T,k),A[H+J+0]=s.x,A[H+J+1]=s.y,A[H+J+2]=s.z,A[H+J+3]=0),g===!0&&(s.fromBufferAttribute(B,k),A[H+J+4]=s.x,A[H+J+5]=s.y,A[H+J+6]=s.z,A[H+J+7]=0),x===!0&&(s.fromBufferAttribute(O,k),A[H+J+8]=s.x,A[H+J+9]=s.y,A[H+J+10]=s.z,A[H+J+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new Se(S,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function S2(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Pd=new on,dd=new yo(1,1),Dd=new co,Ld=new Wa,Ud=new po,pd=[],md=[],gd=new Float32Array(16),xd=new Float32Array(9),vd=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pd[s];if(r===void 0&&(r=new Float32Array(s),pd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fl(i,e){let t=md[e];t===void 0&&(t=new Int32Array(e),md[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function b2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function T2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function E2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function A2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),Jt(t,n)}}function C2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;xd.set(n),i.uniformMatrix3fv(this.addr,!1,xd),Jt(t,n)}}function R2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;gd.set(n),i.uniformMatrix4fv(this.addr,!1,gd),Jt(t,n)}}function I2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function P2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function D2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function L2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function U2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function N2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function F2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function O2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dd.compareFunction=Nh,r=dd):r=Pd,t.setTexture2D(e||r,s)}function z2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ld,s)}function G2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ud,s)}function k2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dd,s)}function V2(i){switch(i){case 5126:return b2;case 35664:return w2;case 35665:return T2;case 35666:return E2;case 35674:return A2;case 35675:return C2;case 35676:return R2;case 5124:case 35670:return I2;case 35667:case 35671:return P2;case 35668:case 35672:return D2;case 35669:case 35673:return L2;case 5125:return U2;case 36294:return N2;case 36295:return F2;case 36296:return B2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return k2}}function H2(i,e){i.uniform1fv(this.addr,e)}function W2(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function X2(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function q2(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Y2(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z2(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $2(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J2(i,e){i.uniform1iv(this.addr,e)}function K2(i,e){i.uniform2iv(this.addr,e)}function j2(i,e){i.uniform3iv(this.addr,e)}function Q2(i,e){i.uniform4iv(this.addr,e)}function e3(i,e){i.uniform1uiv(this.addr,e)}function t3(i,e){i.uniform2uiv(this.addr,e)}function n3(i,e){i.uniform3uiv(this.addr,e)}function i3(i,e){i.uniform4uiv(this.addr,e)}function s3(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Pd,r[o])}function r3(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ld,r[o])}function o3(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ud,r[o])}function a3(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dd,r[o])}function c3(i){switch(i){case 5126:return H2;case 35664:return W2;case 35665:return X2;case 35666:return q2;case 35674:return Y2;case 35675:return Z2;case 35676:return $2;case 5124:case 35670:return J2;case 35667:case 35671:return K2;case 35668:case 35672:return j2;case 35669:case 35673:return Q2;case 5125:return e3;case 36294:return t3;case 36295:return n3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return s3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return o3;case 36289:case 36303:case 36311:case 36292:return a3}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V2(t.type)}},Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c3(t.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function yd(i,e){i.seq.push(e),i.map[e.id]=e}function l3(i,e,t){let n=i.name,s=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),o=$h.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yd(t,l===void 0?new Jh(a,i,e):new Kh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new jh(a),yd(t,u)),t=u}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);l3(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var h3=37297,u3=0;function f3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Md=new at;function d3(i){dt._getMatrix(Md,dt.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case oo:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+f3(i.getShaderSource(e),a)}else return r}function p3(i,e){let t=d3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function m3(i,e){let t;switch(e){case Uf:t="Linear";break;case Nf:t="Reinhard";break;case Ff:t="Cineon";break;case bc:t="ACESFilmic";break;case Of:t="AgX";break;case zf:t="Neutral";break;case Bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new W;function g3(){dt.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function v3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ko(i){return i!==""}function bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(_3,S3)}var M3=new Map;function S3(i,e){let t=ot[e];if(t===void 0){let n=M3.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}var b3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(i){return i.replace(b3,w3)}function w3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function T3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function E3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Hs:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function A3(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function C3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Th:e="ENVMAP_BLENDING_MULTIPLY";break;case Df:e="ENVMAP_BLENDING_MIX";break;case Lf:e="ENVMAP_BLENDING_ADD";break}return e}function R3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function I3(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=T3(t),l=E3(t),h=A3(t),u=C3(t),f=R3(t),d=x3(t),g=v3(r),x=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),p.length>0&&(p+=`
`)):(m=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),p=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ji?m3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,p3("linearToOutputTexel",t.outputColorSpace),g3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=Qh(o),o=bd(o,t),o=wd(o,t),a=Qh(a),a=bd(a,t),a=wd(a,t),o=Td(o),a=Td(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,S=_+p+a,E=_d(s,s.VERTEX_SHADER,y),A=_d(s,s.FRAGMENT_SHADER,S);s.attachShader(x,E),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(T){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(E)||"",H=s.getShaderInfoLog(A)||"",k=B.trim(),J=O.trim(),he=H.trim(),te=!0,be=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,A);else{let $=Sd(s,E,"vertex"),Z=Sd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+$+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(J===""||he==="")&&(be=!1);be&&(T.diagnostics={runnable:te,programLog:k,vertexShader:{log:J,prefix:m},fragmentShader:{log:he,prefix:p}})}s.deleteShader(E),s.deleteShader(A),w=new Or(s,x),M=y3(s,x)}let w;this.getUniforms=function(){return w===void 0&&I(this),w};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,h3)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var P3=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=P3++,this.code=e,this.usedTimes=0}};function D3(i,e,t,n,s,r,o){let a=new lo,c=new eu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,T,B,O){let H=B.fog,k=O.geometry,J=M.isMeshStandardMaterial?B.environment:null,he=(M.isMeshStandardMaterial?t:e).get(M.envMap||J),te=he&&he.mapping===No?he.image.height:null,be=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=$!==void 0?$.length:0,Ie=0;k.morphAttributes.position!==void 0&&(Ie=1),k.morphAttributes.normal!==void 0&&(Ie=2),k.morphAttributes.color!==void 0&&(Ie=3);let Ae,ge,F,P;if(be){let gt=Si[be];Ae=gt.vertexShader,ge=gt.fragmentShader}else Ae=M.vertexShader,ge=M.fragmentShader,c.update(M),F=c.getVertexShaderID(M),P=c.getFragmentShaderID(M);let q=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),pe=O.isInstancedMesh===!0,ue=O.isBatchedMesh===!0,Ce=!!M.map,Be=!!M.matcap,D=!!he,ne=!!M.aoMap,ce=!!M.lightMap,X=!!M.bumpMap,K=!!M.normalMap,ve=!!M.displacementMap,ye=!!M.emissiveMap,we=!!M.metalnessMap,$e=!!M.roughnessMap,Ke=M.anisotropy>0,L=M.clearcoat>0,b=M.dispersion>0,j=M.iridescence>0,C=M.sheen>0,z=M.transmission>0,U=Ke&&!!M.anisotropyMap,oe=L&&!!M.clearcoatMap,ae=L&&!!M.clearcoatNormalMap,Te=L&&!!M.clearcoatRoughnessMap,N=j&&!!M.iridescenceMap,V=j&&!!M.iridescenceThicknessMap,Y=C&&!!M.sheenColorMap,le=C&&!!M.sheenRoughnessMap,me=!!M.specularMap,re=!!M.specularColorMap,Le=!!M.specularIntensityMap,G=z&&!!M.transmissionMap,se=z&&!!M.thicknessMap,xe=!!M.gradientMap,Ue=!!M.alphaMap,Ee=M.alphaTest>0,_e=!!M.alphaHash,He=!!M.extensions,nt=Ji;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(nt=i.toneMapping);let vt={shaderID:be,shaderType:M.type,shaderName:M.name,vertexShader:Ae,fragmentShader:ge,defines:M.defines,customVertexShaderID:F,customFragmentShaderID:P,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ue,batchingColor:ue&&O._colorsTexture!==null,instancing:pe,instancingColor:pe&&O.instanceColor!==null,instancingMorph:pe&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:zs,alphaToCoverage:!!M.alphaToCoverage,map:Ce,matcap:Be,envMap:D,envMapMode:D&&he.mapping,envMapCubeUVHeight:te,aoMap:ne,lightMap:ce,bumpMap:X,normalMap:K,displacementMap:f&&ve,emissiveMap:ye,normalMapObjectSpace:K&&M.normalMapType===Hf,normalMapTangentSpace:K&&M.normalMapType===Uh,metalnessMap:we,roughnessMap:$e,anisotropy:Ke,anisotropyMap:U,clearcoat:L,clearcoatMap:oe,clearcoatNormalMap:ae,clearcoatRoughnessMap:Te,dispersion:b,iridescence:j,iridescenceMap:N,iridescenceThicknessMap:V,sheen:C,sheenColorMap:Y,sheenRoughnessMap:le,specularMap:me,specularColorMap:re,specularIntensityMap:Le,transmission:z,transmissionMap:G,thicknessMap:se,gradientMap:xe,opaque:M.transparent===!1&&M.blending===Bs&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Ee,alphaHash:_e,combine:M.combine,mapUv:Ce&&x(M.map.channel),aoMapUv:ne&&x(M.aoMap.channel),lightMapUv:ce&&x(M.lightMap.channel),bumpMapUv:X&&x(M.bumpMap.channel),normalMapUv:K&&x(M.normalMap.channel),displacementMapUv:ve&&x(M.displacementMap.channel),emissiveMapUv:ye&&x(M.emissiveMap.channel),metalnessMapUv:we&&x(M.metalnessMap.channel),roughnessMapUv:$e&&x(M.roughnessMap.channel),anisotropyMapUv:U&&x(M.anisotropyMap.channel),clearcoatMapUv:oe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:V&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:le&&x(M.sheenRoughnessMap.channel),specularMapUv:me&&x(M.specularMap.channel),specularColorMapUv:re&&x(M.specularColorMap.channel),specularIntensityMapUv:Le&&x(M.specularIntensityMap.channel),transmissionMapUv:G&&x(M.transmissionMap.channel),thicknessMapUv:se&&x(M.thicknessMap.channel),alphaMapUv:Ue&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(K||Ke),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Ce||Ue),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Ie,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ce&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:ye&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ut,flipSided:M.side===Zt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)v.push(T),v.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(_(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function _(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function S(M){let v=g[M.type],T;if(v){let B=Si[v];T=ed.clone(B.uniforms)}else T=M.uniforms;return T}function E(M,v){let T;for(let B=0,O=h.length;B<O;B++){let H=h[B];if(H.cacheKey===v){T=H,++T.usedTimes;break}}return T===void 0&&(T=new I3(i,v,M,r),h.push(T)),T}function A(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function I(M){c.remove(M)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:w}}function L3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||U3),n.length>1&&n.sort(f||Ad),s.length>1&&s.sort(f||Ad)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function N3(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Cd,i.set(n,[o])):s>=r.length?(o=new Cd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function F3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Oe};break;case"SpotLight":t={position:new W,direction:new W,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function B3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O3=0;function z3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G3(i){let e=new F3,t=B3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new et,o=new et;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,y=0,S=0,E=0,A=0,I=0;l.sort(z3);for(let M=0,v=l.length;M<v;M++){let T=l[M],B=T.color,O=T.intensity,H=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=B.r*O,u+=B.g*O,f+=B.b*O;else if(T.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(T.sh.coefficients[J],O);I++}else if(T.isDirectionalLight){let J=e.get(T);if(J.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let he=T.shadow,te=t.get(T);te.shadowIntensity=he.intensity,te.shadowBias=he.bias,te.shadowNormalBias=he.normalBias,te.shadowRadius=he.radius,te.shadowMapSize=he.mapSize,n.directionalShadow[d]=te,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=T.shadow.matrix,_++}n.directional[d]=J,d++}else if(T.isSpotLight){let J=e.get(T);J.position.setFromMatrixPosition(T.matrixWorld),J.color.copy(B).multiplyScalar(O),J.distance=H,J.coneCos=Math.cos(T.angle),J.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),J.decay=T.decay,n.spot[x]=J;let he=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,he.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[x]=he.matrix,T.castShadow){let te=t.get(T);te.shadowIntensity=he.intensity,te.shadowBias=he.bias,te.shadowNormalBias=he.normalBias,te.shadowRadius=he.radius,te.shadowMapSize=he.mapSize,n.spotShadow[x]=te,n.spotShadowMap[x]=k,S++}x++}else if(T.isRectAreaLight){let J=e.get(T);J.color.copy(B).multiplyScalar(O),J.halfWidth.set(T.width*.5,0,0),J.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=J,m++}else if(T.isPointLight){let J=e.get(T);if(J.color.copy(T.color).multiplyScalar(T.intensity),J.distance=T.distance,J.decay=T.decay,T.castShadow){let he=T.shadow,te=t.get(T);te.shadowIntensity=he.intensity,te.shadowBias=he.bias,te.shadowNormalBias=he.normalBias,te.shadowRadius=he.radius,te.shadowMapSize=he.mapSize,te.shadowCameraNear=he.camera.near,te.shadowCameraFar=he.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=J,g++}else if(T.isHemisphereLight){let J=e.get(T);J.skyColor.copy(T.color).multiplyScalar(O),J.groundColor.copy(T.groundColor).multiplyScalar(O),n.hemi[p]=J,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==_||w.numPointShadows!==y||w.numSpotShadows!==S||w.numSpotMaps!==E||w.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,w.directionalLength=d,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=_,w.numPointShadows=y,w.numSpotShadows=S,w.numSpotMaps=E,w.numLightProbes=I,n.version=O3++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(y.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Rd(i){let e=new G3(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function k3(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rd(i),e.set(s,[a])):r>=o.length?(a=new Rd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var V3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H3=`uniform sampler2D shadow_pass;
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
}`;function W3(i,e,t){let n=new gs,s=new Se,r=new Se,o=new Et,a=new ic({depthPacking:Vf}),c=new sc,l={},h=t.maxTextureSize,u={[Vi]:Zt,[Zt]:Vi,[ut]:ut},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:V3,fragmentShader:H3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(A,I,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Zi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=p!==Mi&&this.type===Mi,H=p===Mi&&this.type!==Mi;for(let k=0,J=A.length;k<J;k++){let he=A[k],te=he.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let be=te.getFrameExtents();if(s.multiply(be),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/be.x),s.x=r.x*be.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/be.y),s.y=r.y*be.y,te.mapSize.y=r.y)),te.map===null||O===!0||H===!0){let Z=this.type!==Mi?{minFilter:dn,magFilter:dn}:{};te.map!==null&&te.map.dispose(),te.map=new On(s.x,s.y,Z),te.map.texture.name=he.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let $=te.getViewportCount();for(let Z=0;Z<$;Z++){let Ie=te.getViewport(Z);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),B.viewport(o),te.updateMatrices(he,Z),n=te.getFrustum(),S(I,w,te.camera,he,this.type)}te.isPointLightShadow!==!0&&this.type===Mi&&_(te,w),te.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,T)};function _(A,I){let w=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new On(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,w,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,w,d,x,null)}function y(A,I,w,M){let v=null,T=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)v=T;else if(v=w.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let B=v.uuid,O=I.uuid,H=l[B];H===void 0&&(H={},l[B]=H);let k=H[O];k===void 0&&(k=v.clone(),H[O]=k,I.addEventListener("dispose",E)),v=k}if(v.visible=I.visible,v.wireframe=I.wireframe,M===Mi?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=w}return v}function S(A,I,w,M,v){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Mi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let O=e.update(A),H=A.material;if(Array.isArray(H)){let k=O.groups;for(let J=0,he=k.length;J<he;J++){let te=k[J],be=H[te.materialIndex];if(be&&be.visible){let $=y(A,be,M,v);A.onBeforeShadow(i,A,I,w,O,$,te),i.renderBufferDirect(w,null,O,$,A,te),A.onAfterShadow(i,A,I,w,O,$,te)}}}else if(H.visible){let k=y(A,H,M,v);A.onBeforeShadow(i,A,I,w,O,k,null),i.renderBufferDirect(w,null,O,k,A,null),A.onAfterShadow(i,A,I,w,O,k,null)}}let B=A.children;for(let O=0,H=B.length;O<H;O++)S(B[O],I,w,M,v)}function E(A){A.target.removeEventListener("dispose",E);for(let w in l){let M=l[w],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var X3={[gc]:xc,[vc]:Mc,[yc]:Sc,[Os]:_c,[xc]:gc,[Mc]:vc,[Sc]:yc,[_c]:Os};function q3(i,e){function t(){let G=!1,se=new Et,xe=null,Ue=new Et(0,0,0,0);return{setMask:function(Ee){xe!==Ee&&!G&&(i.colorMask(Ee,Ee,Ee,Ee),xe=Ee)},setLocked:function(Ee){G=Ee},setClear:function(Ee,_e,He,nt,vt){vt===!0&&(Ee*=nt,_e*=nt,He*=nt),se.set(Ee,_e,He,nt),Ue.equals(se)===!1&&(i.clearColor(Ee,_e,He,nt),Ue.copy(se))},reset:function(){G=!1,xe=null,Ue.set(-1,0,0,0)}}}function n(){let G=!1,se=!1,xe=null,Ue=null,Ee=null;return{setReversed:function(_e){if(se!==_e){let He=e.get("EXT_clip_control");_e?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),se=_e;let nt=Ee;Ee=null,this.setClear(nt)}},getReversed:function(){return se},setTest:function(_e){_e?q(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(_e){xe!==_e&&!G&&(i.depthMask(_e),xe=_e)},setFunc:function(_e){if(se&&(_e=X3[_e]),Ue!==_e){switch(_e){case gc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case Mc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=_e}},setLocked:function(_e){G=_e},setClear:function(_e){Ee!==_e&&(se&&(_e=1-_e),i.clearDepth(_e),Ee=_e)},reset:function(){G=!1,xe=null,Ue=null,Ee=null,se=!1}}}function s(){let G=!1,se=null,xe=null,Ue=null,Ee=null,_e=null,He=null,nt=null,vt=null;return{setTest:function(gt){G||(gt?q(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(gt){se!==gt&&!G&&(i.stencilMask(gt),se=gt)},setFunc:function(gt,Li,pi){(xe!==gt||Ue!==Li||Ee!==pi)&&(i.stencilFunc(gt,Li,pi),xe=gt,Ue=Li,Ee=pi)},setOp:function(gt,Li,pi){(_e!==gt||He!==Li||nt!==pi)&&(i.stencilOp(gt,Li,pi),_e=gt,He=Li,nt=pi)},setLocked:function(gt){G=gt},setClear:function(gt){vt!==gt&&(i.clearStencil(gt),vt=gt)},reset:function(){G=!1,se=null,xe=null,Ue=null,Ee=null,_e=null,He=null,nt=null,vt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,y=null,S=null,E=null,A=null,I=new Oe(0,0,0),w=0,M=!1,v=null,T=null,B=null,O=null,H=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,he=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(te)[1]),J=he>=1):te.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),J=he>=2);let be=null,$={},Z=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Ae=new Et().fromArray(Z),ge=new Et().fromArray(Ie);function F(G,se,xe,Ue){let Ee=new Uint8Array(4),_e=i.createTexture();i.bindTexture(G,_e),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<xe;He++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(se+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return _e}let P={};P[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),P[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),P[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Os),X(!1),K(Mh),q(i.CULL_FACE),ne(Zi);function q(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ie(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function pe(G,se){return u[G]!==se?(i.bindFramebuffer(G,se),u[G]=se,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function ue(G,se){let xe=d,Ue=!1;if(G){xe=f.get(se),xe===void 0&&(xe=[],f.set(se,xe));let Ee=G.textures;if(xe.length!==Ee.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,He=Ee.length;_e<He;_e++)xe[_e]=i.COLOR_ATTACHMENT0+_e;xe.length=Ee.length,Ue=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(xe)}function Ce(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let Be={[ds]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};Be[xf]=i.MIN,Be[vf]=i.MAX;let D={[yf]:i.ZERO,[_f]:i.ONE,[Mf]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[bf]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Cf]:i.CONSTANT_COLOR,[Rf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(G,se,xe,Ue,Ee,_e,He,nt,vt,gt){if(G===Zi){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),G!==pf){if(G!==m||gt!==M){if((p!==ds||S!==ds)&&(i.blendEquation(i.FUNC_ADD),p=ds,S=ds),gt)switch(G){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,y=null,E=null,A=null,I.set(0,0,0),w=0,m=G,M=gt}return}Ee=Ee||se,_e=_e||xe,He=He||Ue,(se!==p||Ee!==S)&&(i.blendEquationSeparate(Be[se],Be[Ee]),p=se,S=Ee),(xe!==_||Ue!==y||_e!==E||He!==A)&&(i.blendFuncSeparate(D[xe],D[Ue],D[_e],D[He]),_=xe,y=Ue,E=_e,A=He),(nt.equals(I)===!1||vt!==w)&&(i.blendColor(nt.r,nt.g,nt.b,vt),I.copy(nt),w=vt),m=G,M=!1}function ce(G,se){G.side===ut?ie(i.CULL_FACE):q(i.CULL_FACE);let xe=G.side===Zt;se&&(xe=!xe),X(xe),G.blending===Bs&&G.transparent===!1?ne(Zi):ne(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ue=G.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ye(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(G){v!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),v=G)}function K(G){G!==ff?(q(i.CULL_FACE),G!==T&&(G===Mh?i.cullFace(i.BACK):G===df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),T=G}function ve(G){G!==B&&(J&&i.lineWidth(G),B=G)}function ye(G,se,xe){G?(q(i.POLYGON_OFFSET_FILL),(O!==se||H!==xe)&&(i.polygonOffset(se,xe),O=se,H=xe)):ie(i.POLYGON_OFFSET_FILL)}function we(G){G?q(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function $e(G){G===void 0&&(G=i.TEXTURE0+k-1),be!==G&&(i.activeTexture(G),be=G)}function Ke(G,se,xe){xe===void 0&&(be===null?xe=i.TEXTURE0+k-1:xe=be);let Ue=$[xe];Ue===void 0&&(Ue={type:void 0,texture:void 0},$[xe]=Ue),(Ue.type!==G||Ue.texture!==se)&&(be!==xe&&(i.activeTexture(xe),be=xe),i.bindTexture(G,se||P[G]),Ue.type=G,Ue.texture=se)}function L(){let G=$[be];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function C(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function z(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function U(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function N(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(G){Ae.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Ae.copy(G))}function le(G){ge.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ge.copy(G))}function me(G,se){let xe=l.get(se);xe===void 0&&(xe=new WeakMap,l.set(se,xe));let Ue=xe.get(G);Ue===void 0&&(Ue=i.getUniformBlockIndex(se,G.name),xe.set(G,Ue))}function re(G,se){let Ue=l.get(se).get(G);c.get(se)!==Ue&&(i.uniformBlockBinding(se,Ue,G.__bindingPointIndex),c.set(se,Ue))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},be=null,$={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,y=null,S=null,E=null,A=null,I=new Oe(0,0,0),w=0,M=!1,v=null,T=null,B=null,O=null,H=null,Ae.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ie,bindFramebuffer:pe,drawBuffers:ue,useProgram:Ce,setBlending:ne,setMaterial:ce,setFlipSided:X,setCullFace:K,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:we,activeTexture:$e,bindTexture:Ke,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:j,texImage2D:N,texImage3D:V,updateUBOMapping:me,uniformBlockBinding:re,texStorage2D:ae,texStorage3D:Te,texSubImage2D:C,texSubImage3D:z,compressedTexSubImage2D:U,compressedTexSubImage3D:oe,scissor:Y,viewport:le,reset:Le}}function Y3(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return d?new OffscreenCanvas(L,b):Sr("canvas")}function x(L,b,j){let C=1,z=Ke(L);if((z.width>j||z.height>j)&&(C=j/Math.max(z.width,z.height)),C<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let U=Math.floor(C*z.width),oe=Math.floor(C*z.height);u===void 0&&(u=g(U,oe));let ae=b?g(U,oe):u;return ae.width=U,ae.height=oe,ae.getContext("2d").drawImage(L,0,0,U,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+U+"x"+oe+")."),ae}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,b,j,C,z=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let U=b;if(b===i.RED&&(j===i.FLOAT&&(U=i.R32F),j===i.HALF_FLOAT&&(U=i.R16F),j===i.UNSIGNED_BYTE&&(U=i.R8)),b===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(U=i.R8UI),j===i.UNSIGNED_SHORT&&(U=i.R16UI),j===i.UNSIGNED_INT&&(U=i.R32UI),j===i.BYTE&&(U=i.R8I),j===i.SHORT&&(U=i.R16I),j===i.INT&&(U=i.R32I)),b===i.RG&&(j===i.FLOAT&&(U=i.RG32F),j===i.HALF_FLOAT&&(U=i.RG16F),j===i.UNSIGNED_BYTE&&(U=i.RG8)),b===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(U=i.RG8UI),j===i.UNSIGNED_SHORT&&(U=i.RG16UI),j===i.UNSIGNED_INT&&(U=i.RG32UI),j===i.BYTE&&(U=i.RG8I),j===i.SHORT&&(U=i.RG16I),j===i.INT&&(U=i.RG32I)),b===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(U=i.RGB8UI),j===i.UNSIGNED_SHORT&&(U=i.RGB16UI),j===i.UNSIGNED_INT&&(U=i.RGB32UI),j===i.BYTE&&(U=i.RGB8I),j===i.SHORT&&(U=i.RGB16I),j===i.INT&&(U=i.RGB32I)),b===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),j===i.UNSIGNED_INT&&(U=i.RGBA32UI),j===i.BYTE&&(U=i.RGBA8I),j===i.SHORT&&(U=i.RGBA16I),j===i.INT&&(U=i.RGBA32I)),b===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),b===i.RGBA){let oe=z?oo:dt.getTransfer(C);j===i.FLOAT&&(U=i.RGBA32F),j===i.HALF_FLOAT&&(U=i.RGBA16F),j===i.UNSIGNED_BYTE&&(U=oe===yt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function S(L,b){let j;return L?b===null||b===Ss||b===Ur?j=i.DEPTH24_STENCIL8:b===hi?j=i.DEPTH32F_STENCIL8:b===Dr&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ss||b===Ur?j=i.DEPTH_COMPONENT24:b===hi?j=i.DEPTH_COMPONENT32F:b===Dr&&(j=i.DEPTH_COMPONENT16),j}function E(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==dn&&L.minFilter!==ri?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function A(L){let b=L.target;b.removeEventListener("dispose",A),w(b),b.isVideoTexture&&h.delete(b)}function I(L){let b=L.target;b.removeEventListener("dispose",I),v(b)}function w(L){let b=n.get(L);if(b.__webglInit===void 0)return;let j=L.source,C=f.get(j);if(C){let z=C[b.__cacheKey];z.usedTimes--,z.usedTimes===0&&M(L),Object.keys(C).length===0&&f.delete(j)}n.remove(L)}function M(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let j=L.source,C=f.get(j);delete C[b.__cacheKey],o.memory.textures--}function v(L){let b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(b.__webglFramebuffer[C]))for(let z=0;z<b.__webglFramebuffer[C].length;z++)i.deleteFramebuffer(b.__webglFramebuffer[C][z]);else i.deleteFramebuffer(b.__webglFramebuffer[C]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[C])}else{if(Array.isArray(b.__webglFramebuffer))for(let C=0;C<b.__webglFramebuffer.length;C++)i.deleteFramebuffer(b.__webglFramebuffer[C]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let C=0;C<b.__webglColorRenderbuffer.length;C++)b.__webglColorRenderbuffer[C]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[C]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let j=L.textures;for(let C=0,z=j.length;C<z;C++){let U=n.get(j[C]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),n.remove(j[C])}n.remove(L)}let T=0;function B(){T=0}function O(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function H(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function k(L,b){let j=n.get(L);if(L.isVideoTexture&&we(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let C=L.image;if(C===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(C.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(j,L,b);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+b)}function J(L,b){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){P(j,L,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+b)}function he(L,b){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){P(j,L,b);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+b)}function te(L,b){let j=n.get(L);if(L.version>0&&j.__version!==L.version){q(j,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+b)}let be={[ps]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},$={[dn]:i.NEAREST,[Gf]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[Ec]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},Z={[Wf]:i.NEVER,[Jf]:i.ALWAYS,[Xf]:i.LESS,[Nh]:i.LEQUAL,[qf]:i.EQUAL,[$f]:i.GEQUAL,[Yf]:i.GREATER,[Zf]:i.NOTEQUAL};function Ie(L,b){if(b.type===hi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ri||b.magFilter===Ec||b.magFilter===Fo||b.magFilter===Ms||b.minFilter===ri||b.minFilter===Ec||b.minFilter===Fo||b.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,be[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,be[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,be[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,$[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,$[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==Fo&&b.minFilter!==Ms||b.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ae(L,b){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",A));let C=b.source,z=f.get(C);z===void 0&&(z={},f.set(C,z));let U=H(b);if(U!==L.__cacheKey){z[U]===void 0&&(z[U]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),z[U].usedTimes++;let oe=z[L.__cacheKey];oe!==void 0&&(z[L.__cacheKey].usedTimes--,oe.usedTimes===0&&M(b)),L.__cacheKey=U,L.__webglTexture=z[U].texture}return j}function ge(L,b,j){return Math.floor(Math.floor(L/j)/b)}function F(L,b,j,C){let U=L.updateRanges;if(U.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,j,C,b.data);else{U.sort((V,Y)=>V.start-Y.start);let oe=0;for(let V=1;V<U.length;V++){let Y=U[oe],le=U[V],me=Y.start+Y.count,re=ge(le.start,b.width,4),Le=ge(Y.start,b.width,4);le.start<=me+1&&re===Le&&ge(le.start+le.count-1,b.width,4)===re?Y.count=Math.max(Y.count,le.start+le.count-Y.start):(++oe,U[oe]=le)}U.length=oe+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),N=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let V=0,Y=U.length;V<Y;V++){let le=U[V],me=Math.floor(le.start/4),re=Math.ceil(le.count/4),Le=me%b.width,G=Math.floor(me/b.width),se=re,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Le,G,se,xe,j,C,b.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,N)}}function P(L,b,j){let C=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(C=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(C=i.TEXTURE_3D);let z=Ae(L,b),U=b.source;t.bindTexture(C,L.__webglTexture,i.TEXTURE0+j);let oe=n.get(U);if(U.version!==oe.__version||z===!0){t.activeTexture(i.TEXTURE0+j);let ae=dt.getPrimaries(dt.workingColorSpace),Te=b.colorSpace===Wn?null:dt.getPrimaries(b.colorSpace),N=b.colorSpace===Wn||ae===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let V=x(b.image,!1,s.maxTextureSize);V=$e(b,V);let Y=r.convert(b.format,b.colorSpace),le=r.convert(b.type),me=y(b.internalFormat,Y,le,b.colorSpace,b.isVideoTexture);Ie(C,b);let re,Le=b.mipmaps,G=b.isVideoTexture!==!0,se=oe.__version===void 0||z===!0,xe=U.dataReady,Ue=E(b,V);if(b.isDepthTexture)me=S(b.format===Nr,b.type),se&&(G?t.texStorage2D(i.TEXTURE_2D,1,me,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,me,V.width,V.height,0,Y,le,null));else if(b.isDataTexture)if(Le.length>0){G&&se&&t.texStorage2D(i.TEXTURE_2D,Ue,me,Le[0].width,Le[0].height);for(let Ee=0,_e=Le.length;Ee<_e;Ee++)re=Le[Ee],G?xe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,Y,le,re.data):t.texImage2D(i.TEXTURE_2D,Ee,me,re.width,re.height,0,Y,le,re.data);b.generateMipmaps=!1}else G?(se&&t.texStorage2D(i.TEXTURE_2D,Ue,me,V.width,V.height),xe&&F(b,V,Y,le)):t.texImage2D(i.TEXTURE_2D,0,me,V.width,V.height,0,Y,le,V.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,me,Le[0].width,Le[0].height,V.depth);for(let Ee=0,_e=Le.length;Ee<_e;Ee++)if(re=Le[Ee],b.format!==Hn)if(Y!==null)if(G){if(xe)if(b.layerUpdates.size>0){let He=Hh(re.width,re.height,b.format,b.type);for(let nt of b.layerUpdates){let vt=re.data.subarray(nt*He/re.data.BYTES_PER_ELEMENT,(nt+1)*He/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,nt,re.width,re.height,1,Y,vt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,re.width,re.height,V.depth,Y,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,me,re.width,re.height,V.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,re.width,re.height,V.depth,Y,le,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,me,re.width,re.height,V.depth,0,Y,le,re.data)}else{G&&se&&t.texStorage2D(i.TEXTURE_2D,Ue,me,Le[0].width,Le[0].height);for(let Ee=0,_e=Le.length;Ee<_e;Ee++)re=Le[Ee],b.format!==Hn?Y!==null?G?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,Y,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,me,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?xe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,Y,le,re.data):t.texImage2D(i.TEXTURE_2D,Ee,me,re.width,re.height,0,Y,le,re.data)}else if(b.isDataArrayTexture)if(G){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,me,V.width,V.height,V.depth),xe)if(b.layerUpdates.size>0){let Ee=Hh(V.width,V.height,b.format,b.type);for(let _e of b.layerUpdates){let He=V.data.subarray(_e*Ee/V.data.BYTES_PER_ELEMENT,(_e+1)*Ee/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,V.width,V.height,1,Y,le,He)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,Y,le,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,V.width,V.height,V.depth,0,Y,le,V.data);else if(b.isData3DTexture)G?(se&&t.texStorage3D(i.TEXTURE_3D,Ue,me,V.width,V.height,V.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,Y,le,V.data)):t.texImage3D(i.TEXTURE_3D,0,me,V.width,V.height,V.depth,0,Y,le,V.data);else if(b.isFramebufferTexture){if(se)if(G)t.texStorage2D(i.TEXTURE_2D,Ue,me,V.width,V.height);else{let Ee=V.width,_e=V.height;for(let He=0;He<Ue;He++)t.texImage2D(i.TEXTURE_2D,He,me,Ee,_e,0,Y,le,null),Ee>>=1,_e>>=1}}else if(Le.length>0){if(G&&se){let Ee=Ke(Le[0]);t.texStorage2D(i.TEXTURE_2D,Ue,me,Ee.width,Ee.height)}for(let Ee=0,_e=Le.length;Ee<_e;Ee++)re=Le[Ee],G?xe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Y,le,re):t.texImage2D(i.TEXTURE_2D,Ee,me,Y,le,re);b.generateMipmaps=!1}else if(G){if(se){let Ee=Ke(V);t.texStorage2D(i.TEXTURE_2D,Ue,me,Ee.width,Ee.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,le,V)}else t.texImage2D(i.TEXTURE_2D,0,me,Y,le,V);m(b)&&p(C),oe.__version=U.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function q(L,b,j){if(b.image.length!==6)return;let C=Ae(L,b),z=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);let U=n.get(z);if(z.version!==U.__version||C===!0){t.activeTexture(i.TEXTURE0+j);let oe=dt.getPrimaries(dt.workingColorSpace),ae=b.colorSpace===Wn?null:dt.getPrimaries(b.colorSpace),Te=b.colorSpace===Wn||oe===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let N=b.isCompressedTexture||b.image[0].isCompressedTexture,V=b.image[0]&&b.image[0].isDataTexture,Y=[];for(let _e=0;_e<6;_e++)!N&&!V?Y[_e]=x(b.image[_e],!0,s.maxCubemapSize):Y[_e]=V?b.image[_e].image:b.image[_e],Y[_e]=$e(b,Y[_e]);let le=Y[0],me=r.convert(b.format,b.colorSpace),re=r.convert(b.type),Le=y(b.internalFormat,me,re,b.colorSpace),G=b.isVideoTexture!==!0,se=U.__version===void 0||C===!0,xe=z.dataReady,Ue=E(b,le);Ie(i.TEXTURE_CUBE_MAP,b);let Ee;if(N){G&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Le,le.width,le.height);for(let _e=0;_e<6;_e++){Ee=Y[_e].mipmaps;for(let He=0;He<Ee.length;He++){let nt=Ee[He];b.format!==Hn?me!==null?G?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,nt.width,nt.height,me,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,Le,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,nt.width,nt.height,me,re,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,Le,nt.width,nt.height,0,me,re,nt.data)}}}else{if(Ee=b.mipmaps,G&&se){Ee.length>0&&Ue++;let _e=Ke(Y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Le,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(V){G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Y[_e].width,Y[_e].height,me,re,Y[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Le,Y[_e].width,Y[_e].height,0,me,re,Y[_e].data);for(let He=0;He<Ee.length;He++){let vt=Ee[He].image[_e].image;G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,vt.width,vt.height,me,re,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,Le,vt.width,vt.height,0,me,re,vt.data)}}else{G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,me,re,Y[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Le,me,re,Y[_e]);for(let He=0;He<Ee.length;He++){let nt=Ee[He];G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,me,re,nt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,Le,me,re,nt.image[_e])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),U.__version=z.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ie(L,b,j,C,z,U){let oe=r.convert(j.format,j.colorSpace),ae=r.convert(j.type),Te=y(j.internalFormat,oe,ae,j.colorSpace),N=n.get(b),V=n.get(j);if(V.__renderTarget=b,!N.__hasExternalTextures){let Y=Math.max(1,b.width>>U),le=Math.max(1,b.height>>U);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,U,Te,Y,le,b.depth,0,oe,ae,null):t.texImage2D(z,U,Te,Y,le,0,oe,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,C,z,V.__webglTexture,0,ve(b)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,C,z,V.__webglTexture,U),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(L,b,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let C=b.depthTexture,z=C&&C.isDepthTexture?C.type:null,U=S(b.stencilBuffer,z),oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ve(b);ye(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,U,b.width,b.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,U,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,U,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,L)}else{let C=b.textures;for(let z=0;z<C.length;z++){let U=C[z],oe=r.convert(U.format,U.colorSpace),ae=r.convert(U.type),Te=y(U.internalFormat,oe,ae,U.colorSpace),N=ve(b);j&&ye(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,N,Te,b.width,b.height):ye(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,Te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=n.get(b.depthTexture);C.__renderTarget=b,(!C.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);let z=C.__webglTexture,U=ve(b);if(b.depthTexture.format===Mr)ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(b.depthTexture.format===Nr)ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Ce(L){let b=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let C=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),C){let z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,C.removeEventListener("dispose",z)};C.addEventListener("dispose",z),b.__depthDisposeCallback=z}b.__boundDepthTexture=C}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let C=L.texture.mipmaps;C&&C.length>0?ue(b.__webglFramebuffer[0],L):ue(b.__webglFramebuffer,L)}else if(j){b.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[C]),b.__webglDepthbuffer[C]===void 0)b.__webglDepthbuffer[C]=i.createRenderbuffer(),pe(b.__webglDepthbuffer[C],L,!1);else{let z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=b.__webglDepthbuffer[C];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,U)}}else{let C=L.texture.mipmaps;if(C&&C.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),pe(b.__webglDepthbuffer,L,!1);else{let z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,U)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(L,b,j){let C=n.get(L);b!==void 0&&ie(C.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ce(L)}function D(L){let b=L.texture,j=n.get(L),C=n.get(b);L.addEventListener("dispose",I);let z=L.textures,U=L.isWebGLCubeRenderTarget===!0,oe=z.length>1;if(oe||(C.__webglTexture===void 0&&(C.__webglTexture=i.createTexture()),C.__version=b.version,o.memory.textures++),U){j.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0){j.__webglFramebuffer[ae]=[];for(let Te=0;Te<b.mipmaps.length;Te++)j.__webglFramebuffer[ae][Te]=i.createFramebuffer()}else j.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){j.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)j.__webglFramebuffer[ae]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(oe)for(let ae=0,Te=z.length;ae<Te;ae++){let N=n.get(z[ae]);N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ye(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ae=0;ae<z.length;ae++){let Te=z[ae];j.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ae]);let N=r.convert(Te.format,Te.colorSpace),V=r.convert(Te.type),Y=y(Te.internalFormat,N,V,Te.colorSpace,L.isXRRenderTarget===!0),le=ve(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Y,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,j.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)ie(j.__webglFramebuffer[ae][Te],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te);else ie(j.__webglFramebuffer[ae],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let ae=0,Te=z.length;ae<Te;ae++){let N=z[ae],V=n.get(N),Y=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Y=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,V.__webglTexture),Ie(Y,N),ie(j.__webglFramebuffer,L,N,i.COLOR_ATTACHMENT0+ae,Y,0),m(N)&&p(Y)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,C.__webglTexture),Ie(ae,b),b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)ie(j.__webglFramebuffer[Te],L,b,i.COLOR_ATTACHMENT0,ae,Te);else ie(j.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,ae,0);m(b)&&p(ae),t.unbindTexture()}L.depthBuffer&&Ce(L)}function ne(L){let b=L.textures;for(let j=0,C=b.length;j<C;j++){let z=b[j];if(m(z)){let U=_(L),oe=n.get(z).__webglTexture;t.bindTexture(U,oe),p(U),t.unbindTexture()}}}let ce=[],X=[];function K(L){if(L.samples>0){if(ye(L)===!1){let b=L.textures,j=L.width,C=L.height,z=i.COLOR_BUFFER_BIT,U=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(L),ae=b.length>1;if(ae)for(let N=0;N<b.length;N++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let Te=L.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let N=0;N<b.length;N++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[N]);let V=n.get(b[N]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,j,C,0,0,j,C,z,i.NEAREST),c===!0&&(ce.length=0,X.length=0,ce.push(i.COLOR_ATTACHMENT0+N),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ce.push(U),X.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let N=0;N<b.length;N++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,oe.__webglColorRenderbuffer[N]);let V=n.get(b[N]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ve(L){return Math.min(s.maxSamples,L.samples)}function ye(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(L){let b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function $e(L,b){let j=L.colorSpace,C=L.format,z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==zs&&j!==Wn&&(dt.getTransfer(j)===yt?(C!==Hn||z!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),b}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=k,this.setTexture2DArray=J,this.setTexture3D=he,this.setTextureCube=te,this.rebindTextures=Be,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ye}function Z3(i,e){function t(n,s=Wn){let r,o=dt.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Ch)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Lr)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Dh)return i.RGB;if(n===Hn)return i.RGBA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===Lh)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Bo||n===Oo||n===zo||n===Go)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Nc||n===Fc||n===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oc||n===zc||n===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oc||n===zc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===Jc||n===Kc||n===jc||n===Qc||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J3=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:$3,fragmentShader:J3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new nu,p={},_=t.getContextAttributes(),y=null,S=null,E=[],A=[],I=new Se,w=null,M=new fn;M.viewport=new Et;let v=new fn;v.viewport=new Et;let T=[M,v],B=new pc,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let q=E[P];return q===void 0&&(q=new Er,E[P]=q),q.getTargetRaySpace()},this.getControllerGrip=function(P){let q=E[P];return q===void 0&&(q=new Er,E[P]=q),q.getGripSpace()},this.getHand=function(P){let q=E[P];return q===void 0&&(q=new Er,E[P]=q),q.getHandSpace()};function k(P){let q=A.indexOf(P.inputSource);if(q===-1)return;let ie=E[q];ie!==void 0&&(ie.update(P.inputSource,P.frame,l||o),ie.dispatchEvent({type:P.type,data:P.inputSource}))}function J(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",he);for(let P=0;P<E.length;P++){let q=A[P];q!==null&&(A[P]=null,E[P].disconnect(q))}O=null,H=null,m.reset();for(let P in p)delete p[P];e.setRenderTarget(y),d=null,f=null,u=null,s=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){a=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(P){l=P},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",J),s.addEventListener("inputsourceschange",he),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,pe=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?Nr:Mr,pe=_.stencil?Ur:Ss);let Ce={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new On(f.textureWidth,f.textureHeight,{format:Hn,type:li,depthTexture:new yo(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new On(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(P){for(let q=0;q<P.removed.length;q++){let ie=P.removed[q],pe=A.indexOf(ie);pe>=0&&(A[pe]=null,E[pe].disconnect(ie))}for(let q=0;q<P.added.length;q++){let ie=P.added[q],pe=A.indexOf(ie);if(pe===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=A.length){A.push(ie),pe=Ce;break}else if(A[Ce]===null){A[Ce]=ie,pe=Ce;break}if(pe===-1)break}let ue=E[pe];ue&&ue.connect(ie)}}let te=new W,be=new W;function $(P,q,ie){te.setFromMatrixPosition(q.matrixWorld),be.setFromMatrixPosition(ie.matrixWorld);let pe=te.distanceTo(be),ue=q.projectionMatrix.elements,Ce=ie.projectionMatrix.elements,Be=ue[14]/(ue[10]-1),D=ue[14]/(ue[10]+1),ne=(ue[9]+1)/ue[5],ce=(ue[9]-1)/ue[5],X=(ue[8]-1)/ue[0],K=(Ce[8]+1)/Ce[0],ve=Be*X,ye=Be*K,we=pe/(-X+K),$e=we*-X;if(q.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX($e),P.translateZ(we),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),ue[10]===-1)P.projectionMatrix.copy(q.projectionMatrix),P.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Ke=Be+we,L=D+we,b=ve-$e,j=ye+(pe-$e),C=ne*D/L*Ke,z=ce*D/L*Ke;P.projectionMatrix.makePerspective(b,j,C,z,Ke,L),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function Z(P,q){q===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(q.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let q=P.near,ie=P.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),B.near=v.near=M.near=q,B.far=v.far=M.far=ie,(O!==B.near||H!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),O=B.near,H=B.far),B.layers.mask=P.layers.mask|6,M.layers.mask=B.layers.mask&3,v.layers.mask=B.layers.mask&5;let pe=P.parent,ue=B.cameras;Z(B,pe);for(let Ce=0;Ce<ue.length;Ce++)Z(ue[Ce],pe);ue.length===2?$(B,M,v):B.projectionMatrix.copy(M.projectionMatrix),Ie(P,B,pe)};function Ie(P,q,ie){ie===null?P.matrix.copy(q.matrixWorld):(P.matrix.copy(ie.matrixWorld),P.matrix.invert(),P.matrix.multiply(q.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(q.projectionMatrix),P.projectionMatrixInverse.copy(q.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=ka*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(P){c=P,f!==null&&(f.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(P){return p[P]};let Ae=null;function ge(P,q){if(h=q.getViewerPose(l||o),g=q,h!==null){let ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let pe=!1;ie.length!==B.cameras.length&&(B.cameras.length=0,pe=!0);for(let D=0;D<ie.length;D++){let ne=ie[D],ce=null;if(d!==null)ce=d.getViewport(ne);else{let K=u.getViewSubImage(f,ne);ce=K.viewport,D===0&&(e.setRenderTargetTextures(S,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(S))}let X=T[D];X===void 0&&(X=new fn,X.layers.enable(D),X.viewport=new Et,T[D]=X),X.matrix.fromArray(ne.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ne.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ce.x,ce.y,ce.width,ce.height),D===0&&(B.matrix.copy(X.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),pe===!0&&B.cameras.push(X)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(ie[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ie.length;D++){let ne=ie[D].camera;if(ne){let ce=p[ne];ce||(ce=new _o,p[ne]=ce);let X=u.getCameraImage(ne);ce.sourceTexture=X}}}}for(let ie=0;ie<E.length;ie++){let pe=A[ie],ue=E[ie];pe!==null&&ue!==void 0&&ue.update(pe,q,l||o)}Ae&&Ae(P,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let F=new Id;F.setAnimationLoop(ge),this.setAnimationLoop=function(P){Ae=P},this.dispose=function(){}}},qs=new vn,K3=new et;function j3(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,S=_.envMapRotation;y&&(m.envMap.value=y,qs.copy(S),qs.x*=-1,qs.y*=-1,qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),m.envMapRotation.value.setFromMatrix4(K3.makeRotationFromEuler(qs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q3(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let S=y.program;n.uniformBlockBinding(_,S)}function l(_,y){let S=s[_.id];S===void 0&&(g(_),S=h(_),s[_.id]=S,_.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(_,E);let A=e.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let y=u();_.__bindingPointIndex=y;let S=i.createBuffer(),E=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,I=S.length;A<I;A++){let w=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,v=w.length;M<v;M++){let T=w[M];if(d(T,A,M,E)===!0){let B=T.__offset,O=Array.isArray(T.value)?T.value:[T.value],H=0;for(let k=0;k<O.length;k++){let J=O[k],he=x(J);typeof J=="number"||typeof J=="boolean"?(T.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,B+H,T.__data)):J.isMatrix3?(T.__data[0]=J.elements[0],T.__data[1]=J.elements[1],T.__data[2]=J.elements[2],T.__data[3]=0,T.__data[4]=J.elements[3],T.__data[5]=J.elements[4],T.__data[6]=J.elements[5],T.__data[7]=0,T.__data[8]=J.elements[6],T.__data[9]=J.elements[7],T.__data[10]=J.elements[8],T.__data[11]=0):(J.toArray(T.__data,H),H+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,S,E){let A=_.value,I=y+"_"+S;if(E[I]===void 0)return typeof A=="number"||typeof A=="boolean"?E[I]=A:E[I]=A.clone(),!0;{let w=E[I];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return E[I]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function g(_){let y=_.uniforms,S=0,E=16;for(let I=0,w=y.length;I<w;I++){let M=Array.isArray(y[I])?y[I]:[y[I]];for(let v=0,T=M.length;v<T;v++){let B=M[v],O=Array.isArray(B.value)?B.value:[B.value];for(let H=0,k=O.length;H<k;H++){let J=O[H],he=x(J),te=S%E,be=te%he.boundary,$=te+be;S+=be,$!==0&&E-$<he.storage&&(S+=E-$),B.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=he.storage}}}let A=S%E;return A>0&&(S+=E-A),_.__size=S,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ul=class{constructor(e={}){let{canvas:t=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,E=!1;this._outputColorSpace=rn;let A=0,I=0,w=null,M=-1,v=null,T=new Et,B=new Et,O=null,H=new Oe(0),k=0,J=t.width,he=t.height,te=1,be=null,$=null,Z=new Et(0,0,J,he),Ie=new Et(0,0,J,he),Ae=!1,ge=new gs,F=!1,P=!1,q=new et,ie=new W,pe=new Et,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Be(){return w===null?te:1}let D=n;function ne(R,Q){return t.getContext(R,Q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),D===null){let Q="webgl2";if(D=ne(Q,R),D===null)throw ne(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ce,X,K,ve,ye,we,$e,Ke,L,b,j,C,z,U,oe,ae,Te,N,V,Y,le,me,re,Le;function G(){ce=new x2(D),ce.init(),me=new Z3(D,ce),X=new h2(D,ce,e,me),K=new q3(D,ce),X.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),ve=new _2(D),ye=new L3,we=new Y3(D,ce,K,ye,X,me,ve),$e=new f2(S),Ke=new g2(S),L=new Ep(D),re=new c2(D,L),b=new v2(D,L,ve,re),j=new S2(D,b,L,ve),V=new M2(D,X,we),ae=new u2(ye),C=new D3(S,$e,Ke,ce,X,re,ae),z=new j3(S,ye),U=new N3,oe=new k3(ce),N=new a2(S,$e,Ke,K,j,d,c),Te=new W3(S,j,X),Le=new Q3(D,ve,X,K),Y=new l2(D,ce,ve),le=new y2(D,ce,ve),ve.programs=C.programs,S.capabilities=X,S.extensions=ce,S.properties=ye,S.renderLists=U,S.shadowMap=Te,S.state=K,S.info=ve}G();let se=new iu(S,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(R){R!==void 0&&(te=R,this.setSize(J,he,!1))},this.getSize=function(R){return R.set(J,he)},this.setSize=function(R,Q,fe=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,he=Q,t.width=Math.floor(R*te),t.height=Math.floor(Q*te),fe===!0&&(t.style.width=R+"px",t.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(J*te,he*te).floor()},this.setDrawingBufferSize=function(R,Q,fe){J=R,he=Q,te=fe,t.width=Math.floor(R*fe),t.height=Math.floor(Q*fe),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,Q,fe,de){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,Q,fe,de),K.viewport(T.copy(Z).multiplyScalar(te).round())},this.getScissor=function(R){return R.copy(Ie)},this.setScissor=function(R,Q,fe,de){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,Q,fe,de),K.scissor(B.copy(Ie).multiplyScalar(te).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){K.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){be=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,fe=!0){let de=0;if(R){let ee=!1;if(w!==null){let De=w.texture.format;ee=De===Lc||De===Dc||De===Pc}if(ee){let De=w.texture.type,Ve=De===li||De===Ss||De===Dr||De===Ur||De===Cc||De===Rc,Xe=N.getClearColor(),We=N.getClearAlpha(),Qe=Xe.r,tt=Xe.g,Je=Xe.b;Ve?(g[0]=Qe,g[1]=tt,g[2]=Je,g[3]=We,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Qe,x[1]=tt,x[2]=Je,x[3]=We,D.clearBufferiv(D.COLOR,0,x))}else de|=D.COLOR_BUFFER_BIT}Q&&(de|=D.DEPTH_BUFFER_BIT),fe&&(de|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),N.dispose(),U.dispose(),oe.dispose(),ye.dispose(),$e.dispose(),Ke.dispose(),j.dispose(),re.dispose(),Le.dispose(),C.dispose(),se.dispose(),se.removeEventListener("sessionstart",pi),se.removeEventListener("sessionend",Tu),Is.stop()};function xe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=ve.autoReset,Q=Te.enabled,fe=Te.autoUpdate,de=Te.needsUpdate,ee=Te.type;G(),ve.autoReset=R,Te.enabled=Q,Te.autoUpdate=fe,Te.needsUpdate=de,Te.type=ee}function Ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function _e(R){let Q=R.target;Q.removeEventListener("dispose",_e),He(Q)}function He(R){nt(R),ye.remove(R)}function nt(R){let Q=ye.get(R).programs;Q!==void 0&&(Q.forEach(function(fe){C.releaseProgram(fe)}),R.isShaderMaterial&&C.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,fe,de,ee,De){Q===null&&(Q=ue);let Ve=ee.isMesh&&ee.matrixWorld.determinant()<0,Xe=r0(R,Q,fe,de,ee);K.setMaterial(de,Ve);let We=fe.index,Qe=1;if(de.wireframe===!0){if(We=b.getWireframeAttribute(fe),We===void 0)return;Qe=2}let tt=fe.drawRange,Je=fe.attributes.position,ht=tt.start*Qe,_t=(tt.start+tt.count)*Qe;De!==null&&(ht=Math.max(ht,De.start*Qe),_t=Math.min(_t,(De.start+De.count)*Qe)),We!==null?(ht=Math.max(ht,0),_t=Math.min(_t,We.count)):Je!=null&&(ht=Math.max(ht,0),_t=Math.min(_t,Je.count));let Ot=_t-ht;if(Ot<0||Ot===1/0)return;re.setup(ee,de,Xe,fe,We);let Ct,Tt=Y;if(We!==null&&(Ct=L.get(We),Tt=le,Tt.setIndex(Ct)),ee.isMesh)de.wireframe===!0?(K.setLineWidth(de.wireframeLinewidth*Be()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(ee.isLine){let je=de.linewidth;je===void 0&&(je=1),K.setLineWidth(je*Be()),ee.isLineSegments?Tt.setMode(D.LINES):ee.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else ee.isPoints?Tt.setMode(D.POINTS):ee.isSprite&&Tt.setMode(D.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let je=ee._multiDrawStarts,Lt=ee._multiDrawCounts,pt=ee._multiDrawCount,Tn=We?L.get(We).bytesPerElement:1,tr=ye.get(de).currentProgram.getUniforms();for(let En=0;En<pt;En++)tr.setValue(D,"_gl_DrawID",En),Tt.render(je[En]/Tn,Lt[En])}else if(ee.isInstancedMesh)Tt.renderInstances(ht,Ot,ee.count);else if(fe.isInstancedBufferGeometry){let je=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Lt=Math.min(fe.instanceCount,je);Tt.renderInstances(ht,Ot,Lt)}else Tt.render(ht,Ot)};function vt(R,Q,fe){R.transparent===!0&&R.side===ut&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,sa(R,Q,fe),R.side=Vi,R.needsUpdate=!0,sa(R,Q,fe),R.side=ut):sa(R,Q,fe)}this.compile=function(R,Q,fe=null){fe===null&&(fe=R),p=oe.get(fe),p.init(Q),y.push(p),fe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),R!==fe&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let de=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let De=ee.material;if(De)if(Array.isArray(De))for(let Ve=0;Ve<De.length;Ve++){let Xe=De[Ve];vt(Xe,fe,ee),de.add(Xe)}else vt(De,fe,ee),de.add(De)}),p=y.pop(),de},this.compileAsync=function(R,Q,fe=null){let de=this.compile(R,Q,fe);return new Promise(ee=>{function De(){if(de.forEach(function(Ve){ye.get(Ve).currentProgram.isReady()&&de.delete(Ve)}),de.size===0){ee(R);return}setTimeout(De,10)}ce.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let gt=null;function Li(R){gt&&gt(R)}function pi(){Is.stop()}function Tu(){Is.start()}let Is=new Id;Is.setAnimationLoop(Li),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(R){gt=R,se.setAnimationLoop(R),R===null?Is.stop():Is.start()},se.addEventListener("sessionstart",pi),se.addEventListener("sessionend",Tu),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(Q),Q=se.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,Q,w),p=oe.get(R,y.length),p.init(Q),y.push(p),q.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ge.setFromProjectionMatrix(q,si,Q.reversedDepth),P=this.localClippingEnabled,F=ae.init(this.clippingPlanes,P),m=U.get(R,_.length),m.init(),_.push(m),se.enabled===!0&&se.isPresenting===!0){let De=S.xr.getDepthSensingMesh();De!==null&&Dl(De,Q,-1/0,S.sortObjects)}Dl(R,Q,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(be,$),Ce=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ce&&N.addToRenderList(m,R),this.info.render.frame++,F===!0&&ae.beginShadows();let fe=p.state.shadowsArray;Te.render(fe,R,Q),F===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=m.opaque,ee=m.transmissive;if(p.setupLights(),Q.isArrayCamera){let De=Q.cameras;if(ee.length>0)for(let Ve=0,Xe=De.length;Ve<Xe;Ve++){let We=De[Ve];Au(de,ee,R,We)}Ce&&N.render(R);for(let Ve=0,Xe=De.length;Ve<Xe;Ve++){let We=De[Ve];Eu(m,R,We,We.viewport)}}else ee.length>0&&Au(de,ee,R,Q),Ce&&N.render(R),Eu(m,R,Q);w!==null&&I===0&&(we.updateMultisampleRenderTarget(w),we.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(S,R,Q),re.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],F===!0&&ae.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Dl(R,Q,fe,de){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ge.intersectsSprite(R)){de&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);let Ve=j.update(R),Xe=R.material;Xe.visible&&m.push(R,Ve,Xe,fe,pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ge.intersectsObject(R))){let Ve=j.update(R),Xe=R.material;if(de&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),pe.copy(Ve.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(Xe)){let We=Ve.groups;for(let Qe=0,tt=We.length;Qe<tt;Qe++){let Je=We[Qe],ht=Xe[Je.materialIndex];ht&&ht.visible&&m.push(R,Ve,ht,fe,pe.z,Je)}}else Xe.visible&&m.push(R,Ve,Xe,fe,pe.z,null)}}let De=R.children;for(let Ve=0,Xe=De.length;Ve<Xe;Ve++)Dl(De[Ve],Q,fe,de)}function Eu(R,Q,fe,de){let ee=R.opaque,De=R.transmissive,Ve=R.transparent;p.setupLightsView(fe),F===!0&&ae.setGlobalState(S.clippingPlanes,fe),de&&K.viewport(T.copy(de)),ee.length>0&&ia(ee,Q,fe),De.length>0&&ia(De,Q,fe),Ve.length>0&&ia(Ve,Q,fe),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Au(R,Q,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new On(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Lr:li,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let De=p.state.transmissionRenderTarget[de.id],Ve=de.viewport||T;De.setSize(Ve.z*S.transmissionResolutionScale,Ve.w*S.transmissionResolutionScale);let Xe=S.getRenderTarget(),We=S.getActiveCubeFace(),Qe=S.getActiveMipmapLevel();S.setRenderTarget(De),S.getClearColor(H),k=S.getClearAlpha(),k<1&&S.setClearColor(16777215,.5),S.clear(),Ce&&N.render(fe);let tt=S.toneMapping;S.toneMapping=Ji;let Je=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),F===!0&&ae.setGlobalState(S.clippingPlanes,de),ia(R,fe,de),we.updateMultisampleRenderTarget(De),we.updateRenderTargetMipmap(De),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let _t=0,Ot=Q.length;_t<Ot;_t++){let Ct=Q[_t],Tt=Ct.object,je=Ct.geometry,Lt=Ct.material,pt=Ct.group;if(Lt.side===ut&&Tt.layers.test(de.layers)){let Tn=Lt.side;Lt.side=Zt,Lt.needsUpdate=!0,Cu(Tt,fe,de,je,Lt,pt),Lt.side=Tn,Lt.needsUpdate=!0,ht=!0}}ht===!0&&(we.updateMultisampleRenderTarget(De),we.updateRenderTargetMipmap(De))}S.setRenderTarget(Xe,We,Qe),S.setClearColor(H,k),Je!==void 0&&(de.viewport=Je),S.toneMapping=tt}function ia(R,Q,fe){let de=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,De=R.length;ee<De;ee++){let Ve=R[ee],Xe=Ve.object,We=Ve.geometry,Qe=Ve.group,tt=Ve.material;tt.allowOverride===!0&&de!==null&&(tt=de),Xe.layers.test(fe.layers)&&Cu(Xe,Q,fe,We,tt,Qe)}}function Cu(R,Q,fe,de,ee,De){R.onBeforeRender(S,Q,fe,de,ee,De),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(S,Q,fe,de,R,De),ee.transparent===!0&&ee.side===ut&&ee.forceSinglePass===!1?(ee.side=Zt,ee.needsUpdate=!0,S.renderBufferDirect(fe,Q,de,ee,R,De),ee.side=Vi,ee.needsUpdate=!0,S.renderBufferDirect(fe,Q,de,ee,R,De),ee.side=ut):S.renderBufferDirect(fe,Q,de,ee,R,De),R.onAfterRender(S,Q,fe,de,ee,De)}function sa(R,Q,fe){Q.isScene!==!0&&(Q=ue);let de=ye.get(R),ee=p.state.lights,De=p.state.shadowsArray,Ve=ee.state.version,Xe=C.getParameters(R,ee.state,De,Q,fe),We=C.getProgramCacheKey(Xe),Qe=de.programs;de.environment=R.isMeshStandardMaterial?Q.environment:null,de.fog=Q.fog,de.envMap=(R.isMeshStandardMaterial?Ke:$e).get(R.envMap||de.environment),de.envMapRotation=de.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",_e),Qe=new Map,de.programs=Qe);let tt=Qe.get(We);if(tt!==void 0){if(de.currentProgram===tt&&de.lightsStateVersion===Ve)return Iu(R,Xe),tt}else Xe.uniforms=C.getUniforms(R),R.onBeforeCompile(Xe,S),tt=C.acquireProgram(Xe,We),Qe.set(We,tt),de.uniforms=Xe.uniforms;let Je=de.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=ae.uniform),Iu(R,Xe),de.needsLights=a0(R),de.lightsStateVersion=Ve,de.needsLights&&(Je.ambientLightColor.value=ee.state.ambient,Je.lightProbe.value=ee.state.probe,Je.directionalLights.value=ee.state.directional,Je.directionalLightShadows.value=ee.state.directionalShadow,Je.spotLights.value=ee.state.spot,Je.spotLightShadows.value=ee.state.spotShadow,Je.rectAreaLights.value=ee.state.rectArea,Je.ltc_1.value=ee.state.rectAreaLTC1,Je.ltc_2.value=ee.state.rectAreaLTC2,Je.pointLights.value=ee.state.point,Je.pointLightShadows.value=ee.state.pointShadow,Je.hemisphereLights.value=ee.state.hemi,Je.directionalShadowMap.value=ee.state.directionalShadowMap,Je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Je.spotShadowMap.value=ee.state.spotShadowMap,Je.spotLightMatrix.value=ee.state.spotLightMatrix,Je.spotLightMap.value=ee.state.spotLightMap,Je.pointShadowMap.value=ee.state.pointShadowMap,Je.pointShadowMatrix.value=ee.state.pointShadowMatrix),de.currentProgram=tt,de.uniformsList=null,tt}function Ru(R){if(R.uniformsList===null){let Q=R.currentProgram.getUniforms();R.uniformsList=Or.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function Iu(R,Q){let fe=ye.get(R);fe.outputColorSpace=Q.outputColorSpace,fe.batching=Q.batching,fe.batchingColor=Q.batchingColor,fe.instancing=Q.instancing,fe.instancingColor=Q.instancingColor,fe.instancingMorph=Q.instancingMorph,fe.skinning=Q.skinning,fe.morphTargets=Q.morphTargets,fe.morphNormals=Q.morphNormals,fe.morphColors=Q.morphColors,fe.morphTargetsCount=Q.morphTargetsCount,fe.numClippingPlanes=Q.numClippingPlanes,fe.numIntersection=Q.numClipIntersection,fe.vertexAlphas=Q.vertexAlphas,fe.vertexTangents=Q.vertexTangents,fe.toneMapping=Q.toneMapping}function r0(R,Q,fe,de,ee){Q.isScene!==!0&&(Q=ue),we.resetTextureUnits();let De=Q.fog,Ve=de.isMeshStandardMaterial?Q.environment:null,Xe=w===null?S.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:zs,We=(de.isMeshStandardMaterial?Ke:$e).get(de.envMap||Ve),Qe=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,tt=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Je=!!fe.morphAttributes.position,ht=!!fe.morphAttributes.normal,_t=!!fe.morphAttributes.color,Ot=Ji;de.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ot=S.toneMapping);let Ct=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Tt=Ct!==void 0?Ct.length:0,je=ye.get(de),Lt=p.state.lights;if(F===!0&&(P===!0||R!==v)){let gn=R===v&&de.id===M;ae.setState(de,R,gn)}let pt=!1;de.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Lt.state.version||je.outputColorSpace!==Xe||ee.isBatchedMesh&&je.batching===!1||!ee.isBatchedMesh&&je.batching===!0||ee.isBatchedMesh&&je.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&je.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&je.instancing===!1||!ee.isInstancedMesh&&je.instancing===!0||ee.isSkinnedMesh&&je.skinning===!1||!ee.isSkinnedMesh&&je.skinning===!0||ee.isInstancedMesh&&je.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&je.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&je.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&je.instancingMorph===!1&&ee.morphTexture!==null||je.envMap!==We||de.fog===!0&&je.fog!==De||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ae.numPlanes||je.numIntersection!==ae.numIntersection)||je.vertexAlphas!==Qe||je.vertexTangents!==tt||je.morphTargets!==Je||je.morphNormals!==ht||je.morphColors!==_t||je.toneMapping!==Ot||je.morphTargetsCount!==Tt)&&(pt=!0):(pt=!0,je.__version=de.version);let Tn=je.currentProgram;pt===!0&&(Tn=sa(de,Q,ee));let tr=!1,En=!1,Xr=!1,Ut=Tn.getUniforms(),Nn=je.uniforms;if(K.useProgram(Tn.program)&&(tr=!0,En=!0,Xr=!0),de.id!==M&&(M=de.id,En=!0),tr||v!==R){K.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ut.setValue(D,"projectionMatrix",R.projectionMatrix),Ut.setValue(D,"viewMatrix",R.matrixWorldInverse);let Sn=Ut.map.cameraPosition;Sn!==void 0&&Sn.setValue(D,ie.setFromMatrixPosition(R.matrixWorld)),X.logarithmicDepthBuffer&&Ut.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Ut.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,En=!0,Xr=!0)}if(ee.isSkinnedMesh){Ut.setOptional(D,ee,"bindMatrix"),Ut.setOptional(D,ee,"bindMatrixInverse");let gn=ee.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ut.setValue(D,"boneTexture",gn.boneTexture,we))}ee.isBatchedMesh&&(Ut.setOptional(D,ee,"batchingTexture"),Ut.setValue(D,"batchingTexture",ee._matricesTexture,we),Ut.setOptional(D,ee,"batchingIdTexture"),Ut.setValue(D,"batchingIdTexture",ee._indirectTexture,we),Ut.setOptional(D,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ut.setValue(D,"batchingColorTexture",ee._colorsTexture,we));let Fn=fe.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&V.update(ee,fe,Tn),(En||je.receiveShadow!==ee.receiveShadow)&&(je.receiveShadow=ee.receiveShadow,Ut.setValue(D,"receiveShadow",ee.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Nn.envMap.value=We,Nn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&Q.environment!==null&&(Nn.envMapIntensity.value=Q.environmentIntensity),En&&(Ut.setValue(D,"toneMappingExposure",S.toneMappingExposure),je.needsLights&&o0(Nn,Xr),De&&de.fog===!0&&z.refreshFogUniforms(Nn,De),z.refreshMaterialUniforms(Nn,de,te,he,p.state.transmissionRenderTarget[R.id]),Or.upload(D,Ru(je),Nn,we)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Or.upload(D,Ru(je),Nn,we),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Ut.setValue(D,"center",ee.center),Ut.setValue(D,"modelViewMatrix",ee.modelViewMatrix),Ut.setValue(D,"normalMatrix",ee.normalMatrix),Ut.setValue(D,"modelMatrix",ee.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let gn=de.uniformsGroups;for(let Sn=0,Ll=gn.length;Sn<Ll;Sn++){let Ps=gn[Sn];Le.update(Ps,Tn),Le.bind(Ps,Tn)}}return Tn}function o0(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function a0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,Q,fe){let de=ye.get(R);de.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),ye.get(R.texture).__webglTexture=Q,ye.get(R.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:fe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){let fe=ye.get(R);fe.__webglFramebuffer=Q,fe.__useDefaultFramebuffer=Q===void 0};let c0=D.createFramebuffer();this.setRenderTarget=function(R,Q=0,fe=0){w=R,A=Q,I=fe;let de=!0,ee=null,De=!1,Ve=!1;if(R){let We=ye.get(R);if(We.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(D.FRAMEBUFFER,null),de=!1;else if(We.__webglFramebuffer===void 0)we.setupRenderTarget(R);else if(We.__hasExternalTextures)we.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Je=R.depthTexture;if(We.__boundDepthTexture!==Je){if(Je!==null&&ye.has(Je)&&(R.width!==Je.image.width||R.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(R)}}let Qe=R.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ve=!0);let tt=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[Q])?ee=tt[Q][fe]:ee=tt[Q],De=!0):R.samples>0&&we.useMultisampledRTT(R)===!1?ee=ye.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?ee=tt[fe]:ee=tt,T.copy(R.viewport),B.copy(R.scissor),O=R.scissorTest}else T.copy(Z).multiplyScalar(te).floor(),B.copy(Ie).multiplyScalar(te).floor(),O=Ae;if(fe!==0&&(ee=c0),K.bindFramebuffer(D.FRAMEBUFFER,ee)&&de&&K.drawBuffers(R,ee),K.viewport(T),K.scissor(B),K.setScissorTest(O),De){let We=ye.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Q,We.__webglTexture,fe)}else if(Ve){let We=Q;for(let Qe=0;Qe<R.textures.length;Qe++){let tt=ye.get(R.textures[Qe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,fe,We)}}else if(R!==null&&fe!==0){let We=ye.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,We.__webglTexture,fe)}M=-1},this.readRenderTargetPixels=function(R,Q,fe,de,ee,De,Ve,Xe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(We=We[Ve]),We){K.bindFramebuffer(D.FRAMEBUFFER,We);try{let Qe=R.textures[Xe],tt=Qe.format,Je=Qe.type;if(!X.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-de&&fe>=0&&fe<=R.height-ee&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe),D.readPixels(Q,fe,de,ee,me.convert(tt),me.convert(Je),De))}finally{let Qe=w!==null?ye.get(w).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,Q,fe,de,ee,De,Ve,Xe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(We=We[Ve]),We)if(Q>=0&&Q<=R.width-de&&fe>=0&&fe<=R.height-ee){K.bindFramebuffer(D.FRAMEBUFFER,We);let Qe=R.textures[Xe],tt=Qe.format,Je=Qe.type;if(!X.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.bufferData(D.PIXEL_PACK_BUFFER,De.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe),D.readPixels(Q,fe,de,ee,me.convert(tt),me.convert(Je),0);let _t=w!==null?ye.get(w).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,_t);let Ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jf(D,Ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,De),D.deleteBuffer(ht),D.deleteSync(Ot),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,fe=0){let de=Math.pow(2,-fe),ee=Math.floor(R.image.width*de),De=Math.floor(R.image.height*de),Ve=Q!==null?Q.x:0,Xe=Q!==null?Q.y:0;we.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,fe,0,0,Ve,Xe,ee,De),K.unbindTexture()};let l0=D.createFramebuffer(),h0=D.createFramebuffer();this.copyTextureToTexture=function(R,Q,fe=null,de=null,ee=0,De=null){De===null&&(ee!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=ee,ee=0):De=0);let Ve,Xe,We,Qe,tt,Je,ht,_t,Ot,Ct=R.isCompressedTexture?R.mipmaps[De]:R.image;if(fe!==null)Ve=fe.max.x-fe.min.x,Xe=fe.max.y-fe.min.y,We=fe.isBox3?fe.max.z-fe.min.z:1,Qe=fe.min.x,tt=fe.min.y,Je=fe.isBox3?fe.min.z:0;else{let Fn=Math.pow(2,-ee);Ve=Math.floor(Ct.width*Fn),Xe=Math.floor(Ct.height*Fn),R.isDataArrayTexture?We=Ct.depth:R.isData3DTexture?We=Math.floor(Ct.depth*Fn):We=1,Qe=0,tt=0,Je=0}de!==null?(ht=de.x,_t=de.y,Ot=de.z):(ht=0,_t=0,Ot=0);let Tt=me.convert(Q.format),je=me.convert(Q.type),Lt;Q.isData3DTexture?(we.setTexture3D(Q,0),Lt=D.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(we.setTexture2DArray(Q,0),Lt=D.TEXTURE_2D_ARRAY):(we.setTexture2D(Q,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Q.unpackAlignment);let pt=D.getParameter(D.UNPACK_ROW_LENGTH),Tn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),tr=D.getParameter(D.UNPACK_SKIP_PIXELS),En=D.getParameter(D.UNPACK_SKIP_ROWS),Xr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,tt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Je);let Ut=R.isDataArrayTexture||R.isData3DTexture,Nn=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){let Fn=ye.get(R),gn=ye.get(Q),Sn=ye.get(Fn.__renderTarget),Ll=ye.get(gn.__renderTarget);K.bindFramebuffer(D.READ_FRAMEBUFFER,Sn.__webglFramebuffer),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ll.__webglFramebuffer);for(let Ps=0;Ps<We;Ps++)Ut&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(R).__webglTexture,ee,Je+Ps),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(Q).__webglTexture,De,Ot+Ps)),D.blitFramebuffer(Qe,tt,Ve,Xe,ht,_t,Ve,Xe,D.DEPTH_BUFFER_BIT,D.NEAREST);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||ye.has(R)){let Fn=ye.get(R),gn=ye.get(Q);K.bindFramebuffer(D.READ_FRAMEBUFFER,l0),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,h0);for(let Sn=0;Sn<We;Sn++)Ut?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fn.__webglTexture,ee,Je+Sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fn.__webglTexture,ee),Nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,De,Ot+Sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,De),ee!==0?D.blitFramebuffer(Qe,tt,Ve,Xe,ht,_t,Ve,Xe,D.COLOR_BUFFER_BIT,D.NEAREST):Nn?D.copyTexSubImage3D(Lt,De,ht,_t,Ot+Sn,Qe,tt,Ve,Xe):D.copyTexSubImage2D(Lt,De,ht,_t,Qe,tt,Ve,Xe);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Nn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Lt,De,ht,_t,Ot,Ve,Xe,We,Tt,je,Ct.data):Q.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,De,ht,_t,Ot,Ve,Xe,We,Tt,Ct.data):D.texSubImage3D(Lt,De,ht,_t,Ot,Ve,Xe,We,Tt,je,Ct):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,De,ht,_t,Ve,Xe,Tt,je,Ct.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,De,ht,_t,Ct.width,Ct.height,Tt,Ct.data):D.texSubImage2D(D.TEXTURE_2D,De,ht,_t,Ve,Xe,Tt,je,Ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,tr),D.pixelStorei(D.UNPACK_SKIP_ROWS,En),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xr),De===0&&Q.generateMipmaps&&D.generateMipmap(Lt),K.unbindTexture()},this.initRenderTarget=function(R){ye.get(R).__webglFramebuffer===void 0&&we.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?we.setTextureCube(R,0):R.isData3DTexture?we.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?we.setTexture2DArray(R,0):we.setTexture2D(R,0),K.unbindTexture()},this.resetState=function(){A=0,I=0,w=null,K.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var zt={};Pu(zt,{AV:()=>Mn,GL_AV:()=>ru,RODA:()=>ui,RUIDO:()=>At,V:()=>ln,agua:()=>Xo,arvore:()=>ng,aviao:()=>qn,bosque:()=>Ks,caixas:()=>Ri,ceu:()=>Ai,chao:()=>ji,clamp:()=>Xn,comAv:()=>Bd,cortina:()=>sg,fachada:()=>Ci,fatias:()=>ml,fumaca:()=>bs,funde:()=>gl,junta:()=>Ht,luz:()=>_n,luzGuia:()=>Ho,mat:()=>$s,mergeGeometries:()=>wt,mix:()=>eg,mt:()=>Ei,palmeiras:()=>au,pinta:()=>Ti,pista:()=>cu,planta:()=>ig,poeSombra:()=>Wo,pontos:()=>Js,predio:()=>Qi,quadras:()=>Yn,recebeSombra:()=>ou,silhueta:()=>Fd,sm:()=>Vo,sombra:()=>qo,sorte:()=>Ki,tela:()=>xt});function wt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new it,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Nd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Nd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new St(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ln=(...i)=>new W(...i),Xn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Vo=(i,e,t)=>(t=Xn((t-i)/(e-i)),t*t*(3-2*t)),eg=(i,e,t)=>i+(e-i)*t,Ki=i=>()=>((i=Math.imul(i^i>>>15,2246822519)^Math.imul(i^i>>>13,3266489917))>>>0)/4294967296,$s=(i,e={})=>new rt({color:i,roughness:.7,metalness:0,...e}),xt=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new vo(n);return s.colorSpace=rn,s.anisotropy=8,s},At=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;{let i="shadowmap_pars_fragment",e=ot[i],t=e.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),n=e.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",t);t>0&&n>t&&(ot[i]=e.slice(0,t)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,sf=fract(sp),sb=(floor(sp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(tx.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,sb+tx,shadowCoord.z),sf.x),sf.y);
`+e.slice(n))}function Ti(i,e,t){i=i.index?i.toNonIndexed():i,t&&i.applyMatrix4(t),i.deleteAttribute("uv"),i.computeVertexNormals();let n=new Oe(e),s=i.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r.set([n.r,n.g,n.b],o*3);return i.setAttribute("color",new St(r,3)),i}var Ei=(i=0,e=0,t=0,n=0,s=0,r=0,o=1)=>new et().compose(ln(i,e,t),new kt().setFromEuler(new vn(n,s,r)),Array.isArray(o)?ln(...o):ln(o,o,o)),Ht=(i,e={})=>new Fe(wt(i),new rt({vertexColors:!0,roughness:.75,...e}));function dl(i){let e=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],t=e.length,n=[],s=[];i.forEach(a=>e.forEach(([c,l])=>{let h=c*a.c,u=l*a.e;n.push(...a.v?[a.x+u,a.y,a.z-h]:[a.x,a.y+u,a.z-h])}));for(let a=0;a<i.length-1;a++)for(let c=0;c<t;c++){let l=a*t+c,h=a*t+(c+1)%t;s.push(l,h,l+t,h,h+t,l+t)}let r=(i.length-1)*t;for(let a=1;a<t-1;a++)s.push(r,r+a,r+a+1,0,a+1,a);let o=new it;return o.setAttribute("position",new Ge(n,3)),o.setIndex(s),o.computeVertexNormals(),o}var pl=()=>pl.t??=xt(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.25,"#ffffffb0"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,64,64)}),_n=(i,e=.1)=>{let t=new Qt(new an({map:pl(),color:i,blending:$i,transparent:!0,depthWrite:!1}));return t.scale.setScalar(e),t};function qn({ca:i="#205B5B",cb:e="#E2AE53",nome:t="SAES",q:n=1}={}){let s=new ct,r=56,o=2.1,a=.13,c=v=>{let T=Xn(v/.13),B=Xn((1-v)/.3);return a*Math.pow(Math.sin(Math.PI/2*T),.62)*(1-.93*Math.pow(1-B,1.7))},l=[];for(let v=0;v<=r;v++){let T=v/r;l.push(new Se(Math.max(8e-4,c(1-T)),-o/2+o*T))}let h=new cn(l,40);h.rotateX(Math.PI/2);let u=h.attributes.position;for(let v=0;v<u.count;v++){let T=(u.getZ(v)+o/2)/o;T<.3&&u.setY(v,u.getY(v)+Math.pow(1-T/.3,1.6)*.085)}h.computeVertexNormals();let f=xt(1024*n,2560*n,(v,T,B)=>{v.scale(n,n),T/=n,B/=n,v.fillStyle="#f7f8f8",v.fillRect(0,0,T,B),v.fillStyle="#c9d2d4",v.fillRect(0,0,T*.09,B),v.fillRect(T*.91,0,T*.09,B);for(let O of[1,-1]){let H=k=>T*(O>0?k:1-k);v.fillStyle=i,v.beginPath(),v.moveTo(H(.15),B*.2),v.lineTo(H(.2),B*.12),v.lineTo(H(.205),B),v.lineTo(H(.1),B),v.fill(),v.fillStyle=e,v.fillRect(Math.min(H(.21),H(.223)),B*.13,T*.013,B),v.fillStyle="#1b2b33";for(let k=0;k<44;k++)k===13||k===30||(v.beginPath(),v.roundRect(H(.303)-11,B*(.17+k*.0148),22,17,7),v.fill());v.strokeStyle="#9aa8ab",v.lineWidth=3;for(let k of[.125,.36,.61,.83])v.strokeRect(Math.min(H(.24),H(.34)),B*k,T*.1,B*.022);v.save(),v.translate(H(.375),B*.235),v.rotate(O*Math.PI/2),v.fillStyle=i,v.font='700 118px "Exo 2","Trebuchet MS",sans-serif',v.textAlign=O>0?"left":"right",v.textBaseline="middle",v.fillText(t,0,0),v.restore()}v.fillStyle="#0f1d24";for(let[O,H]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]])v.beginPath(),v.moveTo(T*O,B*.058),v.lineTo(T*H,B*.058),v.lineTo(T*(H+(H>.5?-.006:.006)*0),B*.082),v.lineTo(T*O,B*.082),v.fill()}),d=new Fe(h,new rt({map:f,roughness:.28,metalness:.05}));s.add(d);let g=$s("#eef1f2",{roughness:.35,metalness:.1}),x=$s(i,{roughness:.35}),m=$s(e,{roughness:.35,metalness:.2}),p=$s("#20282c",{roughness:.6}),_=$s("#aeb9bd",{roughness:.3,metalness:.6}),y=(v,T,B=s)=>{let O=new Fe(v,T);return B.add(O),O},S=[],E=[];for(let v of[1,-1]){let T=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*v,y:-.045,z:.13,c:.4,e:.05},{x:1.02*v,y:.03,z:-.27,c:.15,e:.02},{x:1.07*v,y:.045,z:-.31,c:.11,e:.014}];y(dl(v>0?T:T.map(Ae=>Ae)),g).material.side=ut,y(dl([{x:1.07*v,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*v,y:.17,z:-.4,c:.06,e:.01,v:1}]),m).material.side=ut,y(dl([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*v,y:.13,z:-.95,c:.1,e:.012}]),g);let B=new ct;B.position.set(.34*v,-.045,-.25),B.rotation.y=.3*v;let O=y(new Me(.52,.012,.1),g,B);O.position.z=-.05,s.add(B),S.push(B);let H=new ct;H.position.set(.4*v,-.015,-.12),H.rotation.y=.32*v;let k=y(new Me(.3,.008,.07),_,H);k.position.z=-.035,s.add(H),E.push(H);let J=new ct;J.position.set(.36*v,-.135,.2),s.add(J);let he=[[0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(Ae=>new Se(...Ae)),te=new cn(he,28);te.rotateX(Math.PI/2),y(te,x,J).material.side=ut;let be=y(new Yt(.066,.009,10,28),_,J);be.position.z=.147;let $=new ct;$.position.z=.12;for(let Ae=0;Ae<14;Ae++){let ge=y(new Me(.012,.052,.004),_,$);ge.position.set(-Math.sin(Ae*.4488)*.03,Math.cos(Ae*.4488)*.03,0),ge.rotation.z=Ae*.4488,ge.rotateY(.6)}y(new qt(.018,.04,12).rotateX(Math.PI/2),m,$);let Z=y(new yi(.058,24),p,J);Z.position.z=.105,J.add($),(s.userData.fans??=[]).push($),y(new Me(.012,.075,.26),g,J).position.set(0,.085,-.04)}for(let[v,T,B]of[[0,.3,x],[.3,.42,m]]){let O=H=>({x:0,y:.09+H,z:-.6-H*.72,c:.32-H*.36,e:.03-H*.03,v:1});y(dl([O(v),O(T)]),B).material.side=ut}let A=new ct;s.add(A);let I=(v,T,B,O)=>{let H=y(new Pe(O,O,.026,18).rotateZ(Math.PI/2),p,A);H.position.set(v,T,B),y(new Pe(O*.5,O*.5,.028,12).rotateZ(Math.PI/2),_,A).position.copy(H.position)};for(let v of[1,-1]){y(new Pe(.012,.012,.15,8),_,A).position.set(.17*v,-.145,-.1);for(let O of[-.022,.022])for(let H of[-.055,-.145])I(.17*v+O,-.212,H,.032);y(new Me(.05,.012,.1),_,A).position.set(.17*v,-.212,-.1)}y(new Pe(.009,.009,.13,8),_,A).position.set(0,-.16,.7),I(-.018,-.218,.7,.026),I(.018,-.218,.7,.026);let w=[_n("#ff4038",.12),_n("#35e07a",.12),_n("#fff",.2),_n("#ff3b30",.13),_n("#fff3d0",.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((v,T)=>{w[T].position.set(...v),s.add(w[T])}),s.traverse(v=>{v.isMesh&&(v.castShadow=!0)}),s.userData.estado=(v,{gear:T=0,flap:B=0,spoil:O=0,farol:H=0}={})=>{A.visible=T>.02,A.scale.set(1,Math.max(.02,T),1),A.position.y=(1-T)*-.05,S.forEach(k=>k.rotation.x=-B*.55),E.forEach(k=>k.rotation.x=O*.95),s.userData.fans.forEach(k=>k.rotation.z=v*23),w[2].visible=v*1.1%1<.09,w[3].visible=(v+.4)*1.1%1<.1,w[4].visible=H>.1};let M=new ct;return M.add(s),M.userData=s.userData,M}var ui=.244;function Ai(i,e,t,n,s){let r=new Ft({side:Zt,depthWrite:!1,uniforms:{a:{value:new Oe(i)},b:{value:new Oe(e)},c:{value:new Oe(t)},s:{value:n},k:{value:new Oe(s)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:At+`varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new Fe(new st(900,40,24),r);return o.frustumCulled=!1,o.renderOrder=5,o}var Mn={p:{value:new Et(0,99,-99,0)},r:{value:new Et(0,99,-99,0)},s:{value:null},l:{value:ln(0,1,0)},e:{value:3.3}},Fd=()=>Mn.s.value??=xt(256,256,(i,e)=>{i.fillStyle="#000",i.fillRect(0,0,e,e),i.filter="blur(1.6px)",i.fillStyle="#fff",i.translate(128,128),i.beginPath(),i.ellipse(0,0,8.5,98,0,0,7),i.fill();for(let t of[1,-1])i.beginPath(),i.moveTo(0,-26),i.lineTo(t*100,22),i.lineTo(t*102,34),i.lineTo(t*26,24),i.lineTo(0,30),i.fill(),i.beginPath(),i.moveTo(0,76),i.lineTo(t*37,92),i.lineTo(t*37,99),i.lineTo(0,96),i.fill(),i.beginPath(),i.ellipse(t*34,-12,6.5,14,0,0,7),i.fill()}),ru=`uniform vec4 avP,avR;uniform sampler2D avS;uniform vec3 avL;uniform float avE;float silh(vec2 d,float a,float e){float c=cos(a),s=sin(a);vec2 q=vec2(d.x*c-d.y*s,-(d.x*s+d.y*c))/e+.5;return any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))?0.:texture2D(avS,vec2(q.x,1.-q.y)).r;}
float sombraAv(vec3 w){return w.y>avP.y-.7?0.:silh(w.xz+avL.xz*((avP.y-w.y)/avL.y)-avP.xz,avP.w,avE);}float reflAv(vec3 w,vec3 R){return R.y<.02?0.:silh(w.xz+R.xz*((avR.y-w.y)/R.y)-avR.xz,avR.w,3.1);}`,Bd=i=>{i.uniforms.avP=Mn.p,i.uniforms.avR=Mn.r,i.uniforms.avS=Mn.s,i.uniforms.avL=Mn.l,i.uniforms.avE=Mn.e},ou=i=>{let e=new Set;i.traverse(t=>{if(t.isMesh)for(let n of[].concat(t.material)){if(!n.isMeshStandardMaterial||e.has(n))continue;e.add(n);let s=n.onBeforeCompile,r=n.customProgramCacheKey(),o=Object.hasOwn(n,"customProgramCacheKey");n.onBeforeCompile=function(a,c){if(s?.call(n,a,c),a.fragmentShader.includes("avP"))return;Bd(a),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 avW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
avW=(modelMatrix*w).xyz;}`);let l=!a.fragmentShader.includes("#include <aomap_fragment>");a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 avW;`+ru),a.fragmentShader=l?a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=1.-.55*sombraAv(avW);
#include <opaque_fragment>`):a.fragmentShader.replace("#include <aomap_fragment>",`{float sb=1.-.80*sombraAv(avW);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;reflectedLight.indirectDiffuse*=mix(1.,sb,.5);reflectedLight.indirectSpecular*=mix(1.,sb,.8);}
#include <aomap_fragment>`)},n.customProgramCacheKey=()=>(o?r:s?.toString()||"")+"_av"}})},Ho=(i,e,t,n=0,s=0)=>{i.updateMatrixWorld();let r=e.clone().project(i),o=ln(Xn(r.x+(i.aspect>.8?.24:0),-.6,.6),Xn(Math.min(t,r.y-.26),-.84,0),.5).unproject(i).sub(i.position),a=o.y<-1e-4?(n-i.position.y)/o.y:1e4,c=Math.hypot(o.x,o.z),l=Xn(c*a,s,60)/c;return ln(e.x-i.position.x-o.x*l,e.y-n,e.z-i.position.z-o.z*l).divideScalar(e.y-n)},Wo=(i,e,t,n=3.3)=>{Fd(),Mn.e.value=n,Mn.p.value.set(i.x,i.y,i.z,e),Mn.l.value.copy(t)};function Xo(i,e,t,n,s,r){let o=new Ft({uniforms:{t:{value:0},f:{value:new Oe(i)},r:{value:new Oe(e)},s:{value:t},k:{value:new Oe(n)},n:{value:new Oe(s)},l:{value:r},avP:Mn.p,avR:Mn.r,avS:Mn.s,avL:Mn.l,avE:Mn.e},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:At+ru+`varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);float sb=sombraAv(w+vec3(N.x,0.,N.z)*.5);q*=1.-.52*sb;q+=(1.-sb)*(k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12);q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return new Fe(new mt(1800,1800).rotateX(-Math.PI/2),o)}function ji(i,e,t,n,s=0){let r=new Vt(new qi(i.map(l=>new Se(l[0],-l[1]))).getPoints(i.length*7)),o=new tn(r,{depth:e,bevelEnabled:!0,bevelSize:1.1,bevelThickness:e*.6,bevelSegments:2,curveSegments:4});o.rotateX(-Math.PI/2),o.translate(0,s-e*1.6,0);let a=$s(t,{roughness:1});a.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xyz;`),l.uniforms.ld={value:new Oe(n)},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;uniform vec3 ld;`+At).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep(`+(s-e*.42).toFixed(3)+","+(s-e*.03).toFixed(3)+",wq.y));")},a.customProgramCacheKey=()=>"chao"+e+"_"+s;let c=new Fe(o,a);return c.receiveShadow=!0,c}function Od(){return Od.t??=xt(2048,512,i=>{let e=[["CAF\xC9","#1f4a3a","#f4ead2"],["BOOKS","#6b1f24","#f6e2b0"],["FASHION","#17181a","#ffffff"],["DELI","#c23a1e","#fff6dd"],["FLOWERS","#3d6b3a","#ffe9f0"],["PIZZA","#a81c22","#fff"],["ELECTRONICS","#123a6b","#dff0ff"],["BAKERY","#8a5a2a","#fff3da"]],t=Ki(21);e.forEach(([n,s,r],o)=>{let a=o*256;i.save(),i.beginPath(),i.rect(a,0,256,512),i.clip(),i.fillStyle=s,i.fillRect(a,0,256,120),i.fillStyle="#0003",i.fillRect(a,104,256,16),i.fillStyle=r,i.font="700 62px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,a+128,56,224);let c=i.createLinearGradient(0,120,0,512);c.addColorStop(0,"#f6dfae"),c.addColorStop(.5,"#c99f66"),c.addColorStop(1,"#6b4c2e"),i.fillStyle=o===6?"#1b2a3a":o===2?"#d9d3c8":c,i.fillRect(a,120,256,392),i.fillStyle="#fff4cf";for(let h=0;h<5;h++)i.beginPath(),i.arc(a+28+h*50,146,8,0,7),i.fill(),i.fillRect(a+27+h*50,120,2,22);let l=(h,u,f,d)=>{i.fillStyle=d,i.beginPath(),i.roundRect(h-f*.13,u-f*.8,f*.26,f*.8,f*.1),i.fill(),i.fillStyle="#8a5c42",i.beginPath(),i.arc(h,u-f*.9,f*.1,0,7),i.fill()};if(o===1||o===6||o===7||o===3)for(let h=0;h<3;h++){let u=236+h*82;i.fillStyle=o===6?"#0c141c":"#5a3c22",i.fillRect(a+10,u,236,8);for(let f=0;f<14;f++){let d=22+t()*34,g=11+t()*4;if(o===6){if(f%3)continue;i.fillStyle=["#58c4ff","#ff7a5c","#8affc1","#ffd86b"][f/3&3],i.fillRect(a+14+f*16.6,u-46,42,34),i.fillStyle="#fff6",i.fillRect(a+18+f*16.6,u-42,16,8)}else o===7?(i.fillStyle=["#d99a4e","#b9742c","#eec27f"][f%3],i.beginPath(),i.ellipse(a+22+f*16.4,u-9,10,9,0,0,7),i.fill()):(i.fillStyle=`hsl(${t()*360|0} ${o===3?70:42}% ${36+t()*26}%)`,i.fillRect(a+14+f*16.4,u-d,g,d))}}if(o===2)for(let h=0;h<4;h++){let u=a+40+h*58;i.fillStyle=["#7b2f2b","#20406e","#e0b04a","#205B5B"][h],i.beginPath(),i.moveTo(u-20,300),i.lineTo(u+20,300),i.lineTo(u+15,372),i.lineTo(u+25,440),i.lineTo(u-25,440),i.lineTo(u-15,372),i.fill(),i.fillStyle="#b9b2a6",i.fillRect(u-4,276,8,26),i.beginPath(),i.arc(u,266,13,0,7),i.fill(),i.fillRect(u-3,440,6,46)}if(o===4)for(let h=0;h<70;h++)i.fillStyle=["#e24a68","#ffd23f","#f6f1ff","#c13fd0","#ff8a3d"][h%5],i.beginPath(),i.arc(a+14+t()*228,330+t()*130,6+t()*9,0,7),i.fill(),h%4===0&&(i.fillStyle="#3f7a35",i.fillRect(a+14+t()*228,360+t()*100,5,40));if(o===0||o===5){for(let h=0;h<3;h++)i.fillStyle="#4a2f1c",i.fillRect(a+26+h*80,402,48,7),i.fillRect(a+47+h*80,408,6,74);for(let h=0;h<5;h++)l(a+30+h*49,470+h%2*14,150,["#2f4a6b","#7b2f2b","#51603e","#23282d","#c9b48c"][h])}else for(let h=0;h<2;h++)l(a+70+h*110,500,170,["#2a2e35","#6b3c34"][h]);i.fillStyle="#0004",i.fillRect(a,488,256,24),i.restore()})})}function Ci(i={value:.3},{esc:e=1,sol:t=ln(-.7,.4,-.5),tinta:n="#ffc987",loja:s=0}={}){let r=new rt({roughness:.86,metalness:0});return r.onBeforeCompile=o=>{o.uniforms.uL=i,o.uniforms.uT={value:new Oe(n)},o.uniforms.uS={value:t.clone().normalize()},o.uniforms.uE={value:e},o.uniforms.uJ={value:s},s&&(o.uniforms.uV={value:Od()}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${s?"uniform sampler2D uV;":""}${At}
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
totalEmissiveRadiance+=cAce*ace*1.15;`).replace("#include <aomap_fragment>","{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}")},r.customProgramCacheKey=()=>"fachada"+(s?1:0),r}function Ri(i,e){let t=new en(new Me(1,1,1),e,i.length),n=new bt,s=new Oe;return i.forEach((r,o)=>{n.position.set(r.x,r.y+r.h/2,r.z),n.rotation.set(0,r.r||0,0),n.scale.set(r.w,r.h,r.d),n.updateMatrix(),t.setMatrixAt(o,n.matrix),t.setColorAt(o,s.set(r.c))}),t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,t}function ml(i,e,t,n=s=>s.z){let s=new ct,r=new Map;return i.forEach(o=>{let a=Math.floor(n(o)/e);r.has(a)||r.set(a,[]),r.get(a).push(o)}),[...r.keys()].sort((o,a)=>o-a).forEach(o=>{let a=t(r.get(o).sort((c,l)=>n(c)-n(l)));for(let c of[].concat(a))c.computeBoundingSphere?.(),c.frustumCulled=!0,s.add(c)}),s}var tg=new Gn({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2}),Yn=(i,e,t=10,n=!0)=>ml(i,t,s=>{let r=Ri(s,e);if(!n)return r;let o=new en(r.geometry,tg,s.length);return o.instanceMatrix=r.instanceMatrix,o.renderOrder=-1,[r,o]});function Qi(i,e,t,n,s,r,o,a,c,l=0,h=1,u=0){let f=u,d=r,g=o,x=Math.cos(l),m=Math.sin(l),p=(M,v)=>[n+M*x+v*m,s-M*m+v*x],_=(M,v,T,B,O,H,k)=>{let[J,he]=p(M,v);e.push({x:J,y:T,z:he,w:B,d:O,h:H,c:k,r:l})},y=new Oe(c),S=y.b>y.r+.012,E=S?a>9*h&&t()>.6?2:1:a>9*h?3:a>5*h?2:1,A=S?"#59656a":"#"+y.clone().lerp(new Oe("#e8e0d0"),.45).getHexString();for(let M=0;M<E;M++){let v=E===1?a:a*[.56,.28,.16][M]/(E===2?.84:1);i.push({x:n,y:f,z:s,w:d,d:g,h:v,c,r:l}),f+=v,S||(_(0,0,f-.1*h,d+.15*h,g+.15*h,.07*h,A),_(0,0,f-.03*h,d+.23*h,g+.23*h,.05*h,A));for(let T of[1,-1])_(T*(d/2-.03*h),0,f,.06*h,g,.16*h,A),_(0,T*(g/2-.03*h),f,d,.06*h,.16*h,A);M<E-1&&(d*=.78,g*=.78)}let I=e.length,w=t();_(d*.12,-g*.1,f,d*.4,g*.36,(.3+w*.35)*h,"#8d8a83");for(let M=0;M<3;M++)_((t()-.5)*d*.7,(t()-.5)*g*.7,f,(.16+t()*.2)*h,(.14+t()*.16)*h,(.1+t()*.14)*h,t()>.5?"#a7adac":"#767c7d");w>.6&&_(-d*.22,g*.2,f,d*.18,g*.18,.36*h,"#6d7a7c"),a>8*h&&w>.35&&(_(0,0,f,.05*h,.05*h,a*.15,"#c5cccd"),_(0,0,f,.12*h,.12*h,a*.05,"#aab2b3"));for(let M=I+1;M<e.length;M++)e[M].mi=1;return f}var bs=()=>bs.t??=xt(128,128,i=>{let e=i.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"#fffc"),e.addColorStop(.5,"#fff5"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,128,128)});function gl(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map,n=[];i.traverseVisible(r=>{if(r.isMesh&&!r.isInstancedMesh&&!Array.isArray(r.material)){let o=(r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone()).applyMatrix4(e.clone().multiply(r.matrixWorld));for(let l of Object.keys(o.attributes))["position","normal","uv","color"].includes(l)||o.deleteAttribute(l);let a=r.material,c=a.map?a.uuid:[a.color?.getHex(),a.roughness,a.metalness,a.side,a.vertexColors,a.emissive?.getHex(),!!o.attributes.uv].join();t.has(c)||t.set(c,{m:a,l:[]}),t.get(c).l.push(o)}else r.isSprite&&n.push(r)});let s=new ct;for(let{m:r,l:o}of t.values()){let a=new Fe(wt(o),r);a.castShadow=a.receiveShadow=!0,s.add(a)}for(let r of n){let o=new Qt(r.material);r.getWorldPosition(o.position).applyMatrix4(e),o.scale.copy(r.scale),s.add(o)}return s.position.copy(i.position),s.quaternion.copy(i.quaternion),s.scale.copy(i.scale),s}function au(i){let e=xt(256,64,(c,l,h)=>{let u=Ki(4);c.strokeStyle="#cfd6a8",c.lineWidth=3,c.beginPath(),c.moveTo(0,h/2),c.lineTo(l-6,h/2),c.stroke();for(let f=0;f<60;f++){let d=f/60,g=(h/2-2)*Math.sin(Math.PI*Math.min(1,.12+d*.92))**.6,x=150+u()*90|0;c.strokeStyle=`rgb(${x},${x},${x})`,c.lineWidth=2.6;for(let m of[1,-1])c.beginPath(),c.moveTo(d*l,h/2),c.quadraticCurveTo(d*l+9,h/2+m*g*.5,d*l+20,h/2+m*g),c.stroke()}}),t=[],n=[],s=[],r=Ki(5);for(let c=0;c<24;c++){let l=c*2.399,h=.95-1.55*(c/24)+r()*.12,u=[];for(let f=0;f<=5;f++){let d=f/5,g=1.12*d;u.push(ln(g*Math.cos(h*(1-d*.6)),g*Math.sin(h)*.75-.7*d*d*d,0))}for(let f=0;f<5;f++)for(let d of[1,-1]){let g=u[f],x=u[f+1],m=.115,p=(S,E,A)=>{let I=ln(S.x,S.y-Math.abs(A)*.42,A*m).applyAxisAngle(ln(0,1,0),l);t.push(I.x+.02,I.y+2.02,I.z);let w=ln(-.25,1,A*.5).applyAxisAngle(ln(0,1,0),l).normalize();n.push(w.x,w.y,w.z),s.push(E,.5+A*.5)},_=f/5,y=(f+1)/5;p(g,_,0),p(x,y,0),p(x,y,d),p(g,_,0),p(x,y,d),p(g,_,d)}}let o=new it;o.setAttribute("position",new Ge(t,3)),o.setAttribute("normal",new Ge(n,3)),o.setAttribute("uv",new Ge(s,2));let a=[];for(let c=0;c<9;c++){let l=c*.225,h=.058-.0022*c+.012*(c===0);a.push(Ti(new Pe(h*.9,h*1.06,.225,8),c%2?"#8f7a5c":"#9b8767",Ei(.02*Math.sin(l),l+.112,0)))}for(let c=0;c<6;c++)a.push(Ti(new st(.05,6,5),"#7a5a2c",Ei(Math.cos(c)*.07,1.95,Math.sin(c)*.07)));return ml(i,24,c=>[[o,new rt({map:e,alphaTest:.4,side:ut,roughness:.8,color:"#a6c574"})],[wt(a),new rt({vertexColors:!0,roughness:.95})]].map(([l,h])=>{let u=new en(l,h,c.length),f=new bt;return c.forEach(([d,g,x,m],p)=>{f.position.set(d,g,x),f.rotation.set(.04*Math.sin(p*3),p*2.4,.05*Math.cos(p*5)),f.scale.setScalar(m),f.updateMatrix(),u.setMatrixAt(p,f.matrix)}),u.castShadow=!0,u}),c=>c[2])}function ng(){return wt([Ti(new Pe(.05,.08,.6,6),"#6b5238",Ei(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([i,e,t,n],s)=>Ti(new vs(n,1),["#3d6b35","#4b7c3c","#457438","#568744"][s],Ei(i,e,t,s,s*2,0,[1,.86,1])))])}function ig(i,e){let t=new en(i,new rt({vertexColors:!0,roughness:.95,side:ut}),e.length),n=new bt;return e.forEach(([s,r,o,a],c)=>{n.position.set(s,r,o),n.rotation.y=c*2.4,n.scale.setScalar(a),n.updateMatrix(),t.setMatrixAt(c,n.matrix)}),t.castShadow=!0,t.frustumCulled=!1,t}function cu(i,e,t){let n=new ct,s=new rt({roughness:.8});s.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float bor,pin;${At}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(i/2).toFixed(1)}-abs(wq.y),W=${(e/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));`)},s.customProgramCacheKey=()=>"pista"+i+"_"+e;let r=new Fe(new mt(e,i).rotateX(-Math.PI/2),s);r.receiveShadow=!0,n.add(r),t.forEach((u,f)=>{let d=xt(256,512,(x,m,p)=>{x.fillStyle="#d6d4cc",x.font="700 300px Arial,sans-serif",x.textAlign="center",x.save(),x.translate(m/2,p*.82),x.scale(.72,1.75),x.fillText(u,0,0),x.restore();let _=Ki(f+4);x.globalCompositeOperation="destination-out";for(let y=0;y<900;y++)x.fillStyle=`rgba(0,0,0,${_()*.35})`,x.fillRect(_()*m,_()*p,2+_()*5,4+_()*26)}),g=new Fe(new mt(1.9,3.6).rotateX(-Math.PI/2),new rt({map:d,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));g.position.set(0,.004,(f?1:-1)*(i/2-8.4)),g.rotation.y=f?0:Math.PI,g.receiveShadow=!0,n.add(g)});let o=[],a=[],c=new Oe,l=[];for(let u=-i/2;u<=i/2;u+=3.4)for(let f of[1,-1]){let d=f*(e/2+.16);l.push(Ti(new Pe(.018,.026,.07,8),"#d8a024",Ei(d,.035,u))),o.push(d,.085,u),c.set(u>i*.36?"#ffb347":"#ffe9bf"),a.push(c.r,c.g,c.b)}for(let u=0;u<9;u++)for(let[f,d]of[[-i/2-.3,"#3dff8f"],[i/2+.3,"#ff4438"]])o.push((u-4)*e/8,.07,f),c.set(d),a.push(c.r,c.g,c.b);n.add(Ht(l));let h=new it;return h.setAttribute("position",new Ge(o,3)),h.setAttribute("color",new Ge(a,3)),n.add(new xs(h,new Xi({size:.17,map:pl(),vertexColors:!0,transparent:!0,blending:$i,depthWrite:!1}))),n}var Js=(i,e)=>{let t=new it;t.setAttribute("position",new Ge(new Float32Array(i*3),3)),t.setAttribute("color",new Ge(new Float32Array(i*3),3));let n=new xs(t,new Xi({size:e,map:pl(),vertexColors:!0,transparent:!0,blending:$i,depthWrite:!1}));return n.frustumCulled=!1,n};function sg(){let i=new Ft({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new Oe("#eef4f5")}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:At+`varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));
#include <colorspace_fragment>
}`}),e=new jt;return e.add(new Fe(new mt(2,2),i)),e.children[0].frustumCulled=!1,{s:e,m:i}}function qo(i,e,t,n,s=2048){let r=new _i(e,t);r.castShadow=!0,r.shadow.mapSize.set(s,s);let o=r.shadow.camera;return o.left=o.bottom=-34,o.right=o.top=34,o.near=1,o.far=160,r.shadow.bias=-6e-4,r.shadow.normalBias=.05,r.userData.dir=n.clone(),r.userData.segue=a=>{r.target.position.copy(a),r.position.copy(a).addScaledVector(r.userData.dir,80),r.target.updateMatrixWorld()},r}function Ks({cores:i=["#b5541c","#d08a1f","#c9a227","#8a9a34","#5e7f33","#a83c1a","#4c7030"],longeZ:e=164,fatia:t=8}={}){let n=xt(256,256,(x,m)=>{let p=Ki(77);for(let _=0;_<95;_++){let y=Math.sqrt(p())*104,S=p()*6.3,E=135+p()*85|0;x.save(),x.translate(128+Math.cos(S)*y,128+Math.sin(S)*y),x.rotate(p()*6.3),x.fillStyle=`rgb(${E},${E},${E})`,x.beginPath(),x.moveTo(-23,0),x.quadraticCurveTo(0,-19,24,0),x.quadraticCurveTo(0,19,-23,0),x.fill(),x.restore()}}),s=[],r=[],o=[],a=[],c=Ki(19),l=[];for(let x=0;x<9;x++){let m=x*2.4,p=x?.24+.09*(x%3):0;l.push([Math.cos(m)*p,.68+x%4*.13,Math.sin(m)*p,.21+.06*(x*7%4)/3])}for(let x=0;x<117;x++){let m=l[x%9],p=c()*2-1,_=c()*6.3,y=Math.sqrt(1-p*p),S=ln(y*Math.cos(_),p*.8,y*Math.sin(_)).normalize(),E=ln(m[0],m[1],m[2]).addScaledVector(S,m[3]*(.72+c()*.35)),A=ln(c()-.5,c()-.5,c()-.5).normalize(),I=A.clone().cross(S).normalize(),w=S.clone().cross(I).addScaledVector(S,(c()-.5)*1.2).normalize(),M=.135+c()*.05,v=Xn(.55+(E.y-.55)*.75,.45,1),T=E.clone().sub(ln(0,.72,0)).normalize().lerp(S,.45).normalize();for(let[B,O]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let H=E.clone().addScaledVector(I,B*M).addScaledVector(w,O*M);s.push(H.x,H.y,H.z),r.push(T.x,T.y,T.z),o.push((B+1)/2,(O+1)/2),a.push(v,v,v)}}let h=new it;h.setAttribute("position",new Ge(s,3)),h.setAttribute("normal",new Ge(r,3)),h.setAttribute("uv",new Ge(o,2)),h.setAttribute("color",new Ge(a,3));let u=new it;{let x=s.length/3,m=[];for(let p=0;p<x;p+=18)for(let _=0;_<6;_++)m.push(p+_);for(let[p,_,y]of[["position",s,3],["normal",r,3],["uv",o,2],["color",a,3]]){let S=[];for(let E=0;E<m.length;E+=6){let A=[0,1,2].map(I=>(_[m[E]*y+I]+_[m[E+2]*y+I])/2);for(let I=0;I<6;I++)for(let w=0;w<y;w++){let M=_[m[E+I]*y+w];S.push(p==="position"?A[w]+(M-A[w])*1.4:M)}}u.setAttribute(p,new Ge(S,y))}}let f=wt(l.map((x,m)=>Ti(new vs(x[3]*.56,1),"#5f5f5f",Ei(x[0],x[1],x[2],m,m*2)))),d=wt([Ti(new Pe(.02,.042,.62,7),"#54412f",Ei(0,.31,0)),Ti(new Pe(.01,.02,.36,5),"#54412f",Ei(.09,.6,0,0,0,-.6)),Ti(new Pe(.01,.02,.36,5),"#54412f",Ei(-.08,.62,.04,.3,0,.6))]),g=[1,2,0].map(x=>{let m=new rt({vertexColors:!0,roughness:.95,...x===1?{map:n,alphaTest:.42,side:ut}:{}});return x===1&&(m.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.24;
#include <opaque_fragment>`)}),m});return x=>ml(x,t,m=>{let p=[],_=new bt,y=new Oe;return[[h,1],[f,2],[d,0]].forEach(([S,E],A)=>{if(E===2&&Math.abs(m[0][2]-148)<10)return;let I=new en(E===1&&m[0][2]>e?u:S,g[A],m.length);m.forEach((w,M)=>{_.position.set(w[0],w[1],w[2]),_.rotation.y=M*2.4,_.scale.set(w[3],w[3]*(.9+M%5*.07),w[3]),_.updateMatrix(),I.setMatrixAt(M,_.matrix),E&&I.setColorAt(M,y.set(i[w[4]??(M*7+(M>>3))%7]).multiplyScalar(.75+M%4*.1))}),I.castShadow=I.receiveShadow=!0,p.push(I)}),p},m=>m[2])}var{V:rg,mt:mn,pinta:og,mat:xl,mix:mx}=zt,lu=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},vl=At+"float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n3(vec3 p){p+=57.;vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}";function ag(){let i=new rt({color:"#fff",roughness:.72,metalness:.18,envMapIntensity:.7});return i.defines={PATINA:1},i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float oc;varying float vO;varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=oc;oP=position;oN=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform mat3 normalMatrix;varying float vO;varying vec3 oP,oN;`+vl+"float esc,rel;").replace("#include <color_fragment>",`
 {float g=n3(oP*2.3),f=n3(oP*vec3(9.,2.2,9.)),k=n3(oP*31.);esc=smoothstep(.50,.72,n3(oP*vec3(13.,.9,13.)+3.)*.75+f*.28);float ex=clamp(oN.y*.5+.5,0.,1.);
 vec3 a=vec3(.335,.560,.480),b=vec3(.505,.705,.615),c=vec3(.150,.285,.250),d=vec3(.215,.130,.075);vec3 p=mix(a,b,smoothstep(.3,.72,g*.6+ex*.45));p=mix(p,c,esc*.62*(1.-ex*.55));p*=.86+.28*k;
 p=mix(d*.75,p,smoothstep(.10,.50,vO+.12*(k-.5)));float ch=min(abs(fract(oP.y*2.1+.13*sin(atan(oP.x,oP.z)*2.))-.5),.5);p*=1.-.10*(1.-smoothstep(0.,.018,abs(ch-.49)));diffuseColor.rgb=p*mix(.34,1.,vO);rel=k;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float e=.014;vec3 gr=vec3(n3((oP+vec3(e,0,0))*24.),n3((oP+vec3(0,e,0))*24.),n3((oP+vec3(0,0,e))*24.))-n3(oP*24.);normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*.32);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.86,.52,vO*(1.-esc*.5));`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.35,1.,vO);reflectedLight.indirectSpecular*=vO;")},i}var cg=i=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,t=new Float32Array(e).fill(.92);return i.setAttribute("oc",new St(t,1)),i};function Gr(i,e=[.62,.34],t=1){let n=xl(i,{roughness:.95});return n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`+vl).replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 A=abs(oN);float u=A.x>A.z?oP.z:oP.x;vec2 B=vec2(${e[0]},${e[1]}),p=vec2(u,oP.y)/B;p.x+=.5*mod(floor(p.y),2.);vec2 g=fract(p),fw=fwidth(p)+1e-4;float j=A.y>.6?0.:max(1.-smoothstep(.035,.035+fw.y*1.5,min(g.y,1.-g.y)),1.-smoothstep(.02,.02+fw.x*1.5,min(g.x,1.-g.x)));j*=1.-smoothstep(.3,.9,max(fw.x,fw.y));
 float h=h2(floor(p)+2.);diffuseColor.rgb*=(.80+.24*h)*(.84+.3*n3(oP*6.))*(1.-.42*j)*(.9+.16*n3(oP*38.));diffuseColor.rgb*=1.-.30*smoothstep(.45,.8,n3(oP*vec3(5.,.7,5.)));}`)},n.customProgramCacheKey=()=>"pedra"+e,n}function yl(){let i=new ct,e=window.ESTATUA,t=ag(),n=new ct;n.position.y=8.05,i.add(n);let s=(m,p,_=n)=>{let y=new Fe(m,p);return y.castShadow=y.receiveShadow=!0,_.add(y),y};{let m=lu(e.p,Int16Array),p=lu(e.n,Int8Array),_=m.length/3,y=new Float32Array(_*3),S=new Float32Array(_*3),E=new Float32Array(_);for(let I=0;I<_;I++){for(let w=0;w<3;w++)y[I*3+w]=m[I*3+w]/4e3,S[I*3+w]=p[I*4+w]/127;E[I]=p[I*4+3]/127}let A=new it;A.setAttribute("position",new St(y,3)),A.setAttribute("normal",new St(S,3)),A.setAttribute("oc",new St(E,1)),A.setIndex(new St(lu(e.i,Uint16Array),1)),s(A,t)}let r=[],o=(m,p)=>{m=cg(m),p&&m.applyMatrix4(p),r.push(m)};{let m=[[.268,0],[.3,.008],[.303,.03],[.29,.04],[.3,.105],[.318,.115],[.322,.14],[.302,.15],[.272,.145],[.268,0]].map(_=>new Se(..._)),p=mn(0,5.155,-.035,-.13);o(new cn(m,56,-2,4),p);for(let _=0;_<7;_++){let y=(_-3)*.4,S=new qt(.036,.7,4,1);S.scale(1,1,.55),S.translate(0,.35,0),o(S,p.clone().multiply(mn(Math.sin(y*1.1)*.27,.09+Math.cos(y)*.03,.03+.21*Math.cos(y*1.1),.38*Math.cos(y),0,-y*1.02)))}}{let m=[[0,-.42],[.022,-.4],[.05,-.36],[.03,-.31],[.044,-.27],[.05,-.05],[.058,.08],[.046,.14],[.075,.2],[.12,.27],[.17,.3],[.205,.31],[.212,.34],[.175,.352],[.12,.355],[.12,.47],[.14,.49],[.14,.515],[0,.52]].map(w=>new Se(...w)),p=new cn(m,40),_=p.attributes.position;for(let w=0;w<_.count;w++){let M=_.getY(w);if(M>-.28&&M<.09){let v=Math.atan2(_.getZ(w),_.getX(w)),T=1+.1*Math.cos(v*12);_.setX(w,_.getX(w)*T),_.setZ(w,_.getZ(w)*T)}}p.computeVertexNormals();let y=mn(-.872,5.8,.125,.07,0,.05);o(p,y),o(new Yt(.2,.0075,6,40).rotateX(Math.PI/2),y.clone().multiply(mn(0,.43,0)));for(let w=0;w<26;w++)o(new Pe(.0045,.0045,.09,5),y.clone().multiply(mn(Math.cos(w*.2417)*.2,.385,Math.sin(w*.2417)*.2)));let S=new st(1,44,40),E=S.attributes.position;for(let w=0;w<E.count;w++){let M=rg().fromBufferAttribute(E,w),v=(M.y+1)/2,T=Math.atan2(M.z,M.x),B=Math.sin(Math.PI*Math.pow(v,.62))*.145*(1+.2*Math.sin(T*5+v*7)*(.3+v)),O=.05*v*v;E.setXYZ(w,Math.cos(T+v*1.1)*B+O,v*.52*(1+.1*Math.sin(T*3+1)*v),Math.sin(T+v*1.1)*B)}S.computeVertexNormals(),S.applyMatrix4(y.clone().multiply(mn(0,.5,0)));let A=s(S,new rt({color:"#ffbf45",metalness:1,roughness:.24,emissive:"#ff9a1f",emissiveIntensity:.55,envMapIntensity:1.6})),I=_n("#ffb54a",1.25);I.material.opacity=.5,I.position.set(-.88,6.52,.15),n.add(I),i.userData.chama=I}{let m=xt(420,640,(S,E,A)=>{S.fillStyle="#808080",S.fillRect(0,0,E,A),S.strokeStyle="#5a5a5a",S.lineWidth=10,S.strokeRect(22,22,E-44,A-44),S.fillStyle="#3c3c3c",S.textAlign="center",S.font='700 74px Georgia,"Times New Roman",serif',["JULY","IV","MDCC","LXXVI"].forEach((I,w)=>S.fillText(I,E/2,170+w*116))});m.colorSpace=Wn;let p=new rt({color:"#7fb09d",roughness:.75,metalness:.15,map:m.clone(),bumpMap:m,bumpScale:-3});p.map.colorSpace=Wn,p.color.multiplyScalar(1.75);let _=xl("#79ab99",{roughness:.8}),y=s(new Me(.56,.86,.085),[_,_,_,_,p,_]);y.position.set(.6,3.52,.7),y.rotation.set(-.24,.3,-.1)}let a=s(wt(r.map(m=>{for(let p of Object.keys(m.attributes))["position","normal","oc"].includes(p)||m.deleteAttribute(p);return m})),t),c=Gr("#cdbb9d",[.52,.27]),l=Gr("#ddceb2",[1.1,.5]),h=xl("#3b332a",{roughness:1}),u=(m,p,_,y=c,S=m)=>{let E=new Me(m,p,S);return E.translate(0,_+p/2,0),s(E,y,i)};{let m=new Pe(2.29068,2.828,3,4,6);m.rotateY(Math.PI/4);let p=m.toNonIndexed();p.computeVertexNormals(),p.translate(0,1.5+1.5,0),s(p,c,i)}u(4.5,.34,1.2,l),u(4.1,.22,1.54,l),u(3.55,.2,4.5,l),u(3.2,.28,4.7,l),u(2.62,1.75,4.98),u(3.35,.16,6.73,l),u(3.55,.2,6.89,l),u(2.7,.42,7.09,l),u(2.15,.34,7.51,l),u(1.95,.2,7.85,l);let f=[],d=[],g=[];for(let m=0;m<4;m++){let p=new et().makeRotationY(m*Math.PI/2),_=(y,S,E)=>{let A=og(y,E,p.clone().multiply(S));d.push(A)};for(let y=0;y<4;y++)_(new Pe(.115,.135,1.62,14),mn(-1.02+y*.68,5.86,1.42),"#d9caae");for(let y=0;y<4;y++)_(new Me(.34,.1,.34),mn(-1.02+y*.68,6.69,1.42),"#e2d4ba"),_(new Me(.36,.1,.36),mn(-1.02+y*.68,5.03,1.42),"#e2d4ba");for(let y=0;y<3;y++)_(new Me(.4,1.4,.08),mn(-.68+y*.68,5.8,1.29),"#2b2620");_(new Me(.62,1.15,.14),mn(0,3.4,1.8,-.13),"#2b2620"),_(new Pe(.31,.31,.14,20,1,!1,0,Math.PI).rotateX(-Math.PI/2).rotateZ(Math.PI/2),mn(0,3.97,1.725,-.13),"#2b2620");for(let y of[-1,1])_(new Me(.14,1.3,.2),mn(y*.4,3.42,1.82,-.13),"#e0d2b8");for(let y=0;y<9;y++)_(new Pe(.075,.075,.05,12).rotateX(Math.PI/2),mn(-1.28+y*.32,4.6,1.79),"#b9a888");for(let y=0;y<15;y++)_(new Pe(.03,.045,.3,8),mn(-1.6+y*.2285,7.24,1.66),"#d9caae");_(new Me(3.5,.07,.14),mn(0,7.42,1.66),"#e4d7be")}let x=Ht(d,{roughness:.92});x.castShadow=x.receiveShadow=!0,i.add(x);{let m=(_,y)=>{let S=[];for(let E=0;E<22;E++){let A=E%2?_:y,I=E/22*6.2832;S.push(new Se(Math.cos(I)*A,Math.sin(I)*A))}return new Vt(S)},p=(_,y,S,E,A)=>{let I=new tn(m(_,y),{depth:S,bevelEnabled:!1});I.rotateX(-Math.PI/2),I.translate(0,E,0);let w=I.index?I.toNonIndexed():I;return w.computeVertexNormals(),s(w,A,i)};p(4.35,5.9,.95,0,Gr("#a89679",[.7,.24])),p(4.45,6.02,.12,.95,l),p(4.05,5.5,.05,1.03,xl("#6f8a4e",{roughness:1})),u(5.4,.2,1.02,l)}return i}var{V:nn,mix:Yo,mat:In,mt:Gt,pinta:It,sorte:lg}=zt,hu=(i,e,t="",n="")=>(i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;float mo;`+At+t).replace("#include <color_fragment>",e).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+n)},i.customProgramCacheKey=()=>e+n,i),Zo=(i,e,t,n,s,r=.02)=>{let o=new Fe(new mt(i,e).rotateX(-Math.PI/2),s);return o.position.set(t,r,n),o.receiveShadow=!0,o};function fi(i,e,t=.034){let n=new kn(i.map(c=>nn(c[0],0,c[1])),!1,"catmullrom",.35),s=i.length*14,r=[],o=[];for(let c=0;c<=s;c++){let l=n.getPoint(c/s),h=n.getTangent(c/s);if(r.push(l.x-h.z*e,t,l.z+h.x*e,l.x+h.z*e,t,l.z-h.x*e),c<s){let u=c*2;o.push(u,u+1,u+2,u+1,u+3,u+2)}}let a=new it;return a.setAttribute("position",new Ge(r,3)),a.setIndex(o),a}function _l(i,e,t,n){let s=cu(150,4.4,n?.num||["22","04"]);s.position.set(0,.03,49),i.add(s);let r=hu(In("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.19,.19,.185)*(.8+.4*fbm(wq*1.1));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.35*(1.-smoothstep(0.,.012,abs(fbm(wq*.7+8.)-.5)))*(1.-smoothstep(.02,.08,f));mo=0.;float s=-26.-wq.y;if(s>0.&&abs(wq.x)<2.2){float k=abs(fract((s-abs(wq.x)*.9)/1.5)-.5)*1.5;c=mix(c,vec3(.70,.47,.05),(1.-smoothstep(.13-f*.5,.13+f*.5,k))*.85);}diffuseColor.rgb=c;}");i.add(Zo(6,156.5,0,48.6,r,.021));let o=hu(In("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.150,.152,.155)*(.8+.4*fbm(wq*.9+4.));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.28*exp(-pow((abs(wq.x-7.4)-.2)/.12,2.))*n2(vec2(wq.x*20.,wq.y*.4));mo=0.;diffuseColor.rgb=c;}");i.add(Zo(2.5,122,7.4,52,o,.022));for(let c of[10,40,72])i.add(Zo(5.4,2.5,4.4,c,o,.0225));let a=hu(In("#fff"),"{float f=length(fwidth(wq));vec2 p=wq/1.15,g=fract(p),w=fwidth(p);float j=max(1.-smoothstep(.012,.012+w.x*1.2,min(g.x,1.-g.x)),1.-smoothstep(.012,.012+w.y*1.2,min(g.y,1.-g.y)))*(1.-smoothstep(.2,.7,max(w.x,w.y)));vec3 c=vec3(.40,.395,.375)*(.84+.18*h2(floor(p)))*(.80+.36*fbm(wq*1.4));c*=1.+.22*(n2(wq*55.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.5*j;float o=smoothstep(.60,.80,fbm(wq*1.9+11.));c*=1.-.45*o;mo=o;c*=1.-.25*smoothstep(.45,.75,n2(wq*vec2(1.1,8.)))*n2(wq*.6);diffuseColor.rgb=c;}","","roughnessFactor=mix(.88,.45,mo);");i.add(Zo(6.6,50,11.7,37,a,.024));{let c=[],l=[],h=[];c.push(fi([[7.4,-8],[7.4,20],[7.4,60],[7.4,112]],.028),fi([[0,4],[1,7],[4,10],[6.4,11],[7.4,14]],.024),fi([[0,34],[1,37],[4,40],[6.4,41],[7.4,44]],.024),fi([[0,66],[1,69],[4,72],[6.4,73],[7.4,76]],.024));for(let f of[-1,1])c.push(fi([[7.4+f*1.12,-8],[7.4+f*1.12,50],[7.4+f*1.12,112]],.016));let u=[20,28,36,44,52];for(let f of u)c.push(fi([[7.4,f-3],[7.8,f-1],[9.4,f],[12.4,f]],.022));for(let f of[2.85,2.95,3.12,3.22])for(let d of[10,40,72])c.push(fi([[f,d-1.2],[f,d],[f,d+1.2]],.018));for(let f of[24,32,40,48])for(let d=0;d<9;d++)h.push(fi([[9.3+d*.5,f],[9.5+d*.5,f],[9.6+d*.5,f]],.014));l.push(fi([[13.55,13],[13.55,37],[13.55,61]],.014),fi([[13.95,13],[13.95,37],[13.95,61]],.014));for(let f=13;f<61;f+=.7)l.push(fi([[13.75,f],[13.75,f+.15],[13.75,f+.3]],.009));for(let[f,d]of[[c,"#d9a21b"],[l,"#e9e8e2"],[h,"#b8352a"]]){let g=wt(f);g.computeVertexNormals();let x=new Fe(g,In(d,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ut}));x.receiveShadow=!0,i.add(x)}}{let g=[],x=[],m=[],p=(F,P)=>{let q=(F-13.55)/4.6;return n?1.42+.34*Math.sin(q*1.9+.5)+.05*Math.cos((P-13)/48*Math.PI*32):1.34+.42*Math.sin(q*2.5+.25)+.17*Math.cos((P-13)/48*Math.PI*16)*(1-q*.55)};for(let F=0;F<=96;F++)for(let P=0;P<=14;P++){let q=Yo(12.4,61.6,F/96),ie=Yo(13.45,18.2,P/14);g.push(ie,p(ie,q),q),x.push(F/96*24,P/14)}for(let F=0;F<96;F++)for(let P=0;P<14;P++){let q=F*15+P;m.push(q,q+14+1,q+1,q+1,q+14+1,q+14+2)}let _=new it;_.setAttribute("position",new Ge(g,3)),_.setAttribute("uv",new Ge(x,2)),_.setIndex(m),_.computeVertexNormals();let y=xt(256,512,(F,P,q)=>{F.fillStyle="#eef0ee",F.fillRect(0,0,P,q),F.fillStyle="#d3d8d8";for(let ie=0;ie<8;ie++)F.fillRect(ie*32,0,2,q);F.fillStyle="#8fa9b3",F.fillRect(100,q*.1,56,q*.62),F.fillStyle="#e8ecec";for(let ie=0;ie<12;ie++)F.fillRect(100,q*(.1+ie*.055),56,3);F.fillStyle="#E2AE53",F.fillRect(0,0,P,12)});y.wrapS=ps;let S=new Fe(_,new rt({map:y,roughness:.38,metalness:.25,side:ut}));S.castShadow=S.receiveShadow=!0,i.add(S);let E=_.clone();E.translate(0,.055,0);let A=new Fe(E,S.material);A.castShadow=!0,i.add(A);let I=F=>xt(4096,256,(P,q,ie)=>{let pe=lg(12);P.fillStyle=F?"#000":"#26343a",P.fillRect(0,0,q,ie);let ue=P.createLinearGradient(0,0,0,ie);F?(ue.addColorStop(0,"#5a3c1c"),ue.addColorStop(.4,"#8a5f30"),ue.addColorStop(1,"#4a3018")):(ue.addColorStop(0,"#4b555a"),ue.addColorStop(1,"#39424a")),P.fillStyle=ue,P.fillRect(0,0,q,ie);for(let Ce=0;Ce<64;Ce++){let Be=Ce*64;P.fillStyle=F?"#ffdca0":"#fff";for(let D=0;D<4;D++)P.fillRect(Be+10+D*2,14+D*15,44-D*6,3);P.fillStyle=F?"#3a2814":"#c9c4b8",P.fillRect(Be+28,60,7,ie)}for(let Ce=0;Ce<26;Ce++){let Be=pe()*q,D=["#205B5B","#8c1d2c","#1f4f8f","#E2AE53"][Ce%4];P.fillStyle=D,P.fillRect(Be,96,90,20),P.fillStyle=F?"#ffe9c4":"#fff",P.fillRect(Be+8,102,60,7),P.fillStyle=F?"#1a4a6a":"#0d2836",P.fillRect(Be+110,92,44,28),P.fillStyle="#7fd0ff";for(let ne=0;ne<4;ne++)P.fillRect(Be+114,96+ne*6,20+pe()*14,2)}for(let Ce=0;Ce<420;Ce++){let Be=pe()*q,D=30+pe()*9,ne=ie-14-pe()*26;P.fillStyle=F?"#120c06":["#2a2e35","#6b3c34","#3c506b","#9a8a6d","#51603e"][Ce%5],P.beginPath(),P.roundRect(Be,ne-D,9,D,4),P.fill(),P.beginPath(),P.arc(Be+4.5,ne-D-4,4,0,7),P.fill()}P.fillStyle=F?"#2a1c0e":"#5b5f60",P.fillRect(0,ie-13,q,13)}),w=new rt({map:I(0),emissiveMap:I(1),emissive:"#fff",emissiveIntensity:1.15,roughness:.1,metalness:.35,envMapIntensity:.9}),M=[],v=[],T=[];for(let F=0;F<=96;F++){let P=Yo(13,61,F/96),q=p(14.3,P);if(M.push(14.3,0,P,14.3+-.22,q,P),v.push(F/96,0,F/96,1),F<96){let ie=F*2;T.push(ie,ie+2,ie+1,ie+1,ie+2,ie+3)}}let B=new it;if(B.setAttribute("position",new Ge(M,3)),B.setAttribute("uv",new Ge(v,2)),B.setIndex(T),B.computeVertexNormals(),B.attributes.normal.getX(0)>0){for(let P=0;P<T.length;P+=3){let q=T[P];T[P]=T[P+1],T[P+1]=q}B.setIndex(T),B.computeVertexNormals()}let O=new Fe(B,w);O.receiveShadow=!0,i.add(O),t.push(F=>w.emissiveIntensity=.55+F*1.5);let H=[],k=(F,P,q,ie,pe,ue,Ce,Be=0,D=0)=>H.push(It(new Me(F,P,q),ie,Gt(pe,ue,Ce,D,0,Be)));for(let F=0;F<=96;F++){let P=Yo(13,61,F/96),q=p(14.3,P);k(.03,q,.018,"#e6eaea",14.3-.115,q/2,P,.11+.05)}for(let F of[.3,.62,.94])k(.02,.018,48,"#dfe4e4",14.3-F*.155,F,74/2);for(let F=0;F<=16;F++){let P=Yo(13.4,60.6,F/16),q=p(13.75,P);H.push(It(new Pe(.035,.045,.75,10),"#f2f3f1",Gt(13.98,.375,P)));for(let ie of[1,-1]){let pe=nn(13.98,.73,P),ue=nn(13.72,q,P+ie*.75),Ce=ue.clone().sub(pe);H.push(It(new Pe(.018,.03,Ce.length(),8),"#f2f3f1",new et().compose(pe.add(ue).multiplyScalar(.5),new kt().setFromUnitVectors(nn(0,1,0),Ce.normalize()),nn(1,1,1))))}}k(3.4,1,.06,"#dfe3e1",16,.5,13),k(3.4,1,.06,"#dfe3e1",16,.5,61),k(.05,1.2,48,"#cfd5d5",17.7,.6,74/2),k(.25,.34,48,"#8d9698",14.3-.03,.05,74/2);let J=[["#1d3f73","#c9d6e6","AURORA"],["#205B5B","#E2AE53","SAES"],["#8c1d2c","#e8c07a","LUMEN"],["#c65d1e","#20323c","NORTE"],["#205B5B","#E2AE53","SAES"]];[20,28,36,44,52].forEach((F,P)=>{let ie=(ne,ce,X,K,ve)=>{let ye=ce.clone().sub(ne),we=new et().makeRotationFromEuler(new vn(0,-Math.atan2(ye.z,ye.x),0)).setPosition(ne.add(ce).multiplyScalar(.5));H.push(It(new Me(ye.length(),K,X),ve,we))};H.push(It(new Pe(.24,.24,.32,18),"#d9dedd",Gt(13.85,.34,F-1.6)),It(new Pe(.06,.06,.3,10),"#8b9395",Gt(13.85,.12,F-1.6)),It(new Pe(.27,.27,.03,18),"#205B5B",Gt(13.85,.34+.17,F-1.6))),k(.5,.2,.2,"#cfd5d4",14.05,.34,F-1.6);let pe=nn(13.85,.34,F-1.6),ue=nn(12.95,.34,F-.98),Ce=nn(12.12,.34-.01,F-.4);ie(pe.clone(),ue.clone(),.21,.2,"#e9ecea"),ie(ue.clone().lerp(pe,.1),Ce.clone(),.17,.165,"#cdd4d4"),ie(pe.clone().add(nn(0,.03,0)),ue.clone().add(nn(0,.03,0)),.214,.055,"#2b3d45"),ie(ue.clone().add(nn(0,.03,0)),Ce.clone().add(nn(0,.03,0)),.174,.045,"#2b3d45"),ie(ue.clone().add(nn(0,.103,0)),Ce.clone().add(nn(0,.085,0)),.12,.012,"#205B5B");for(let ne=0;ne<4;ne++)k(.05,.2,.2,ne%2?"#3a4042":"#565d60",12.08,.34,F-.36+ne*.045);k(.03,.32,.03,"#99a1a3",12.55,.17,F-.7),k(.03,.32,.03,"#99a1a3",12.45,.17,F-.62),k(.14,.03,.05,"#d79a16",12.5,.06,F-.66);for(let ne of[-.06,.06])H.push(It(new Pe(.035,.035,.03,12).rotateX(Math.PI/2),"#15181a",Gt(12.5+ne,.036,F-.66)));let Be=(ne,ce,X=.022)=>{for(let K of[1,-1])H.push(It(new Pe(X,X,.016,10).rotateX(Math.PI/2),"#121416",Gt(ne,X,ce+K*.05)))};k(.2,.05,.12,"#e2a91c",12.72,.055,F),k(.07,.05,.1,"#22292c",12.74,.1,F),Be(12.66,F),Be(12.78,F),k(.24,.01,.01,"#c0392b",12.52,.06,F);for(let ne=0;ne<4;ne++){let ce=11.95-ne*.19,X=F+.62;k(.15,.012,.1,"#5d6467",ce,.045,X),Be(ce-.045,X,.016),Be(ce+.045,X,.016),k(.005,.1,.1,"#c9cfd0",ce+.07,.1,X);for(let K=0;K<4;K++)k(.05,.032,.04,["#7a2f2a","#2a4a6e","#3a3a3a","#8a7a4a"][(K+ne)%4],ce-.035+K%2*.06,.068+(K>1?.033:0),X-.02+K%2*.03)}if(k(.13,.05,.09,"#e8ecea",12.16,.055,F+.62),k(.05,.05,.085,"#205B5B",12.15,.095,F+.62),Be(12.12,F+.62,.018),Be(12.2,F+.62,.018),k(.34,.018,.07,"#3a4144",11.62,.13,F+.3,0,.35),k(.22,.04,.08,"#e2a91c",11.62,.045,F+.42),Be(11.56,F+.42,.018),Be(11.68,F+.42,.018),P%2){k(.16,.15,.36,"#f2f3f0",11.25,.27,F-.62),k(.163,.03,.37,"#205B5B",11.25,.25,F-.62),k(.15,.03,.4,"#4a5154",11.25,.06,F-.62),k(.13,.09,.09,"#e8ecea",11.25,.11,F-.86);for(let ne of[1,-1])k(.012,.2,.012,"#7d8588",11.25+ne*.05,.14,F-.6+ne*.05,0,.6)}else H.push(It(new Pe(.065,.065,.46,16).rotateX(Math.PI/2),"#e9ecec",Gt(10.75,.135,F+.95))),k(.12,.03,.62,"#c0392b",10.75,.055,F+.9),k(.12,.1,.11,"#c0392b",10.75,.1,F+.62);for(let ne=0;ne<6;ne++)H.push(It(new qt(.016,.045,8),"#ff6a1a",Gt([10,10,10.9,10.9,12.55,12.9][ne],.045,F+[1.12,-1.12,.42,-.42,.25,-.25][ne])));for(let ne=0;ne<5;ne++){let ce=11.4+e()*1.3,X=F+(e()-.5)*1.7;H.push(It(new Pe(.011,.013,.05,6),ne%2?"#ff7a1a":"#d7e021",Gt(ce,.066,X)),It(new Pe(.009,.009,.045,6),"#1f2a38",Gt(ce,.022,X)),It(new st(.0095,7,6),"#e8e4da",Gt(ce,.102,X)))}let D=qn({ca:J[P][0],cb:J[P][1],nome:J[P][2],q:.5});D.position.set(11.3,ui,F),D.rotation.y=Math.PI/2,D.userData.estado(.3+P*.17,{gear:1}),i.add(gl(D))});let he=xt(2048,n?352:160,(F,P,q)=>{F.clearRect(0,0,P,q),F.fillStyle="#fff",F.textAlign="center",F.textBaseline="middle",n?(F.fillStyle="#133838",F.beginPath(),F.roundRect(6,6,P-12,q-12,46),F.fill(),F.fillStyle="#E2AE53",F.fillRect(60,q-44,P-120,10),F.fillStyle="#fff",F.font='700 138px "Exo 2",Arial,sans-serif',F.fillText(n.nome,P/2,q*.3,P-120),F.font='600 104px "Exo 2",Arial,sans-serif',F.fillText(n.sub,P/2,q*.66,P-120)):(F.font='700 128px "Exo 2",Arial,sans-serif',F.fillText("WELCOME TO NEW YORK",P/2,q/2))}),te=new rt({map:he,emissiveMap:he,emissive:"#fff",emissiveIntensity:.35,transparent:!0,alphaTest:.3,color:"#fff",side:ut,roughness:.5}),be=new Fe(new mt(n?10.6:10.5,n?1.82:.82),te);be.position.set(13.75,n?2.72:2.24,33),be.rotation.y=-Math.PI/2,i.add(be),k(.03,.03,10.6,"#8b9395",13.79,1.84,33),k(.03,.03,10.6,"#8b9395",13.79,2.05,33);for(let F=0;F<15;F++)k(.02,.62,.02,"#8b9395",13.8,1.86,27.8+F*.745);t.push(F=>te.emissiveIntensity=.25+F*1.1);for(let F=0;F<11;F++){let P=15+F*4.3;k(.5,.22,.8,"#b5bcbd",16.6,1.72,P),k(.3,.16,.4,"#8f989a",16.6,1.86,P+.1)}for(let F of[16,24,32,40,48,56]){H.push(It(new Pe(.022,.045,3,10),"#aab2b4",Gt(13.2,1.5,F))),k(.06,.05,.55,"#7e878a",13.2,3,F);for(let q=0;q<5;q++)k(.05,.07,.075,"#fff3d2",13.15,2.98,F-.2+q*.1,.5);let P=_n("#ffe8bd",.9);P.position.set(13.1,2.98,F),i.add(P),t.push(q=>P.material.opacity=.15+q*.8)}let $=(F,P,q={})=>{let ie=new Fe(new cn(F.map(pe=>new Se(...pe)),28),In(P,{roughness:.6,...q}));return ie.position.set(16.2,0,66),ie.castShadow=ie.receiveShadow=!0,i.add(ie),ie};$([[0,0],[.95,0],[.95,.55],[.52,.6],[.4,1.6],[.36,4.6],[.52,5.3],[.86,5.75],[.92,5.8],[.92,5.95],[.8,5.96]],"#eceae3"),$([[.8,5.98],[1.04,6.62]],"#1d3a44",{roughness:.06,metalness:.75,side:ut,emissive:"#ffb860",emissiveIntensity:.1,envMapIntensity:1.5}),$([[1.1,6.62],[1.13,6.68],[1.08,6.8],[.5,6.92],[0,6.94]],"#f3f2ed"),$([[1.12,6.66],[1.145,6.7],[1.12,6.74]],"#E2AE53");for(let F=0;F<14;F++){let P=F*.4488,q=nn(16.2+Math.cos(P)*.81,5.98,66+Math.sin(P)*.81),ie=nn(16.2+Math.cos(P)*1.05,6.62,66+Math.sin(P)*1.05),pe=ie.clone().sub(q);H.push(It(new Pe(.012,.012,pe.length(),5),"#e8ebea",new et().compose(q.clone().add(ie).multiplyScalar(.5),new kt().setFromUnitVectors(nn(0,1,0),pe.normalize()),nn(1,1,1))),It(new Pe(.006,.006,.12,5),"#c9cfd0",Gt(16.2+Math.cos(P)*1,5.98,66+Math.sin(P)*1)))}H.push(It(new Yt(1,.007,6,40).rotateX(Math.PI/2),"#c9cfd0",Gt(16.2,6.04,66)),It(new Pe(1,.86,.05,28),"#d9d8d1",Gt(16.2,5.95,66)),It(new st(.24,18,14),"#f6f6f3",Gt(16.5,7.12,65.8)),It(new Pe(.012,.02,1.5,6),"#d5dada",Gt(15.9,7.6,66.2)),It(new Pe(.008,.012,1,6),"#c0392b",Gt(16.1,7.4,66.5)));for(let F=0;F<9;F++)k(.02,.16,.1,"#22343c",15.83-0,1.4+F*.38,66);{let P=new Vt;P.moveTo(-2.6,0),P.lineTo(-2.6,.9),P.quadraticCurveTo(0,2.5,2.6,.9),P.lineTo(2.6,0);let q=new Yi;q.moveTo(-2.1,0),q.lineTo(-2.1,.85),q.quadraticCurveTo(0,1.75,2.1,.85),q.lineTo(2.1,0);let ie=new Fe(new tn(P,{depth:3.2,bevelEnabled:!1,curveSegments:20}),In("#d8dedd",{roughness:.5,metalness:.3}));ie.rotation.y=-Math.PI/2,ie.position.set(17.2,.02,78),ie.scale.z=1,ie.castShadow=!0,i.add(ie);let pe=new Fe(new Co(new Vt(q.getPoints(20))),In("#161c1f"));pe.rotation.y=-Math.PI/2,pe.position.set(13.985,.03,78),i.add(pe);let ue=new Fe(new mt(4.6,.1),In("#205B5B"));ue.rotation.y=-Math.PI/2,ue.position.set(13.98,.98,78),i.add(ue);let Ce=qn({q:.5});Ce.scale.setScalar(.9),Ce.position.set(12.9,ui*.9,78+.1),Ce.rotation.y=-Math.PI/2,Ce.userData.estado(.7,{gear:1}),i.add(gl(Ce)),i.add(Zo(6,6.4,11.6,78,a,.0235))}let Z=(F,P,q,ie,pe,ue)=>{let Ce=xt(256,96,(ne,ce,X)=>{ne.fillStyle=P,ne.fillRect(0,0,ce,X),ne.fillStyle=q,ne.font="700 76px Arial",ne.textAlign="center",ne.textBaseline="middle",ne.fillText(F,ce/2,X/2+5,ce-20)}),Be=new rt({map:Ce,emissiveMap:Ce,emissive:"#fff",emissiveIntensity:.45}),D=new Fe(new Me(ue,.2,.04),[In("#222"),In("#222"),In("#222"),In("#222"),Be,Be]);D.position.set(ie,.17,pe),D.rotation.y=-Math.PI/2-.35,D.castShadow=!0,i.add(D);for(let ne of[1,-1])k(.02,.08,.02,"#777",ie,.04,pe+ne*ue*.3)};Z("A","#15181a","#ffd23a",3.4,12,.26),Z(n?.placa||"22-04","#b3221c","#fff",3.4,8.1,.5),Z("A 2","#15181a","#ffd23a",3.4,42.2,.4),Z(n?.placa||"22-04","#b3221c","#fff",3.4,37.9,.5),Z("B \u2192","#ffd23a","#15181a",5.8,26,.4);for(let F=0;F<4;F++){k(.24,.13,.18,"#e07a1f",-3.5-F*.5,.12,-8),k(.02,.08,.02,"#777",-3.5-F*.5,.04,-8);let P=_n(F<2?"#fff":"#ff4438",.55);P.position.set(-3.5-F*.5,.14,-8.12),i.add(P)}{H.push(It(new Pe(.015,.02,.95,8),"#d9dddd",Gt(4.9,.475,21)));for(let F=0;F<5;F++)H.push(It(new Pe(.095-F*.013,.108-F*.013,.17,14,1,!0).rotateZ(Math.PI/2),F%2?"#f7f5ef":"#ff6a1a",Gt(4.9-.12-F*.168,.93-F*.018,21,0,0,.1)))}for(let F=0;F<13;F++)k(.03,.26,.03,F%2?"#e9e6df":"#c0392b",(F-6)*.24,.13,126.5),k(.12,.02,.25,"#c0392b",(F-6)*.24,.26,126.5);H.push(It(new Pe(.03,.04,1.7,6),"#c0392b",Gt(-4.4,.85,20)));for(let F=0;F<4;F++)k(.05,.1,.35,"#f3f1ea",-4.4,.7+F*.28,20);k(.4,.3,.5,"#c0392b",-4.9,.15,20.4);let Ie=Ht(H,{roughness:.55,metalness:.08});Ie.castShadow=Ie.receiveShadow=!0,i.add(Ie);let Ae=Js(120,.16),ge=Ae.geometry.attributes;for(let F=0;F<120;F++){let P=F%2?1:-1;ge.position.setXYZ(F,7.4+P*1.3,.07,-7+(F>>1)*2),ge.color.setXYZ(F,.12,.3,1)}i.add(Ae)}}function zd(i,e,t){let n=new qi([...i,i[0]].map(c=>new Se(...c))),s=620,r=new en(new vs(.5,0),In("#fff",{roughness:1,flatShading:!0}),s),o=new bt,a=new Oe;for(let c=0;c<s;c++){let l=n.getPoint(c/s),h=.45+t()*.75;o.position.set(l.x+(t()-.5)*1.2,e+(t()-.5)*.3,l.y+(t()-.5)*1.2),o.rotation.set(t()*6,t()*6,t()*6),o.scale.set(h,h*.7,h*.9),o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,a.set(["#8b8175","#6f675e","#a0968a","#5d5750"][c%4]))}return r.receiveShadow=!0,r.frustumCulled=!1,r}var{V:$o,mat:Jo,mt:es,pinta:ts}=zt;function Ml(i){let e=new ct,t=[],n=[],s=0,r="#d6cab4",o=[];for(let[h,u,f]of[[7.4,5.6,3.6],[6.2,4.8,4.4],[4.9,3.9,15],[4,3.3,3.6],[3.1,2.7,2.2]]){t.push({x:0,y:s,z:0,w:h,d:u,h:f,c:r});for(let d of[1,-1]){let g=Math.round(h/.62),x=Math.round(u/.62);for(let m=0;m<=g;m++)n.push({x:-h/2+h*m/g,y:s,z:d*(u/2+.03),w:.12,d:.1,h:f+.1,c:"#e6dcc8"});for(let m=0;m<=x;m++)n.push({x:d*(h/2+.03),y:s,z:-u/2+u*m/x,w:.1,d:.12,h:f+.1,c:"#e6dcc8"})}s+=f,n.push({x:0,y:s-.05,z:0,w:h+.2,d:u+.2,h:.16,c:"#e6ddcb"})}for(let[h,u,f]of[[2.1,.7,"#b9c2c4"],[1.7,.8,"#cfd6d7"]])n.push({x:0,y:s,z:0,w:h,d:h*.88,h:u,c:f}),s+=u;let a=[[.82,0],[.8,.5],[.62,.7],[.6,2.1],[.66,2.2],[.5,2.5],[.3,3],[.16,3.2],[.13,4.2],[.07,4.3],[.05,7.6],[0,7.7]].map(h=>new Se(...h)),c=new Fe(new cn(a,16),Jo("#c3cbcd",{metalness:.75,roughness:.32}));c.position.y=s,c.castShadow=!0,e.add(c);for(let h=0;h<4;h++)n.push({x:Math.cos(h*1.571)*.62,y:s,z:Math.sin(h*1.571)*.62,w:.16,d:.16,h:2.2,c:"#e8edee"});let l=_n("#ffd9a0",2.2);return l.material.opacity=.45,l.position.y=s+1.4,e.add(l),e.add(Ri(t,i),Ri(n,Jo("#fff",{roughness:.75}))),{G:e,h:s+7.7}}function Sl(i){let e=new ct,t=[],n=[],s=0;for(let[l,h,u]of[[5.4,5.2,4.6],[4.4,4.2,3.4],[3.7,3.5,10.4]]){t.push({x:0,y:s,z:0,w:l,d:h,h:u,c:"#d4d2ca"}),s+=u,n.push({x:0,y:s-.05,z:0,w:l+.16,d:h+.16,h:.14,c:"#ece8dd"});for(let f of[1,-1])for(let d of[1,-1])n.push({x:f*l/2,y:s-u,z:d*h/2,w:.34,d:.34,h:u+.1,c:"#e9e6dc"})}let r=new rt({color:"#dfe5e6",metalness:.95,roughness:.2,vertexColors:!0,envMapIntensity:1.25}),o=[],a=[];for(let l of[1,-1])for(let h of[1,-1])o.push(ts(new qt(.12,.7,6),"#e8eced",es(l*2.05,s-.1,h*1.95,h*1.1,0,-l*1.1)));for(let l=0;l<6;l++){let h=3.45*Math.pow(.735,l),u=s+[0,1.05,2,2.82,3.52,4.1][l],f=h*.62;for(let d=0;d<2;d++){let g=new Vt;g.moveTo(-h/2,0),g.lineTo(-h/2,f*.35),g.absellipse(0,f*.35,h/2,f*1.25,Math.PI,0,!0),g.lineTo(h/2,0);let x=new tn(g,{depth:h*.94,bevelEnabled:!1,curveSegments:16});x.translate(0,0,-h*.47),o.push(ts(x,l%2?"#cfd6d8":"#f2f5f5",es(0,u,0,0,d*Math.PI/2)))}for(let d=0;d<4;d++)for(let g=0;g<5;g++){let x=(g-2)*.52;a.push(ts(new qt(h*.052,h*.19,3).scale(1,1,.3),"#ffe2a6",new et().makeRotationY(d*Math.PI/2).multiply(es(Math.sin(x)*h*.36,u+f*.35+Math.cos(x)*f*.92,h*.475,0,0,-x))))}}o.push(ts(new Pe(.03,.32,4.2,8),"#f4f6f6",es(0,s+6.6,0)));let c=new Fe(wt(o),r);return c.castShadow=!0,e.add(c,new Fe(wt(a),new rt({color:"#403420",emissive:"#ffd98a",emissiveIntensity:1.5}))),e.add(Ri(t,i),Ri(n,Jo("#fff",{roughness:.7}))),{G:e,h:s+8.7}}function bl(){let i=new ct,e=2.9,t=26,n=[],s=[],r=[],o=(...g)=>{let x=$o(...g[1]).sub($o(...g[0])).cross($o(...g[2]).sub($o(...g[0]))).normalize();x.dot($o(g[0][0]+g[1][0]+g[2][0],0,g[0][2]+g[1][2]+g[2][2]))<0&&(g.reverse(),x.negate()),g.forEach(m=>{n.push(...m),s.push(x.x,x.y,x.z)})},a=[[-e,0,-e],[e,0,-e],[e,0,e],[-e,0,e]],c=e*.72*1.414,l=[[0,t,-c],[c,t,0],[0,t,c],[-c,t,0]];for(let g=0;g<4;g++){let x=(g+1)%4;o(a[g],l[g],a[x]),o(a[x],l[g],l[x])}let h=new it;h.setAttribute("position",new Ge(n,3)),h.setAttribute("normal",new Ge(s,3));let u=Jo("#8fb2c2",{metalness:.9,roughness:.1,envMapIntensity:1.35,side:ut});u.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+At).replace("#include <color_fragment>",`#include <color_fragment>
float fy=oP.y/.36,wy=fwidth(fy);diffuseColor.rgb*=mix(1.,.62,(1.-smoothstep(.1,.1+wy*1.5,min(fract(fy),1.-fract(fy))))*(1.-smoothstep(.3,.9,wy)));float hx=(abs(oP.x)+abs(oP.z)*1.37)/.3;vec2 pa=floor(vec2(hx,fy));diffuseColor.rgb*=.86+.26*h2(pa);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+(vec3(h2(pa),h2(pa+3.),h2(pa+7.))-.5)*.03);`)};let f=new Fe(h,u);f.castShadow=!0;let d=[{x:0,y:t,z:0,w:2.5,d:2.5,h:.5,c:"#dfe5e6",r:.785},{x:0,y:t+.5,z:0,w:.5,d:.5,h:1,c:"#c9d2d4"},{x:0,y:t+1.5,z:0,w:.16,d:.16,h:6,c:"#e8edee"},{x:0,y:0,z:0,w:6.2,d:6.2,h:1.6,c:"#aebfc6"}];return i.add(f,Ri(d,Jo("#fff",{metalness:.3,roughness:.4}))),{G:i,h:t+7.5}}var wl=()=>{let i=[ts(new Pe(.33,.35,.62,14),"#7f5c40",es(0,.86,0)),ts(new qt(.4,.3,14),"#5a4636",es(0,1.32,0)),ts(new Pe(.36,.36,.04,12),"#4b4f50",es(0,.54,0))];for(let e of[.68,.86,1.04])i.push(ts(new Pe(.352,.356,.022,14),"#3f3a36",es(0,e,0)));for(let e=0;e<4;e++)i.push(ts(new Me(.04,.56,.04),"#4b4f50",es(Math.cos(e*1.571+.785)*.27,.27,Math.sin(e*1.571+.785)*.27)));return wt(i)};var{V:Ne,mt:Re,pinta:hg,mat:Gd,mix:yx,clamp:Tl}=zt,kd=(i,e,t)=>{let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s.set([e,t],r*2);return i.setAttribute("pt",new St(s,2)),i},ft=(i,e,t,n=0,s=0)=>kd(hg(i,e,t),n,s),qe=(i,e,t,n=0,s=0)=>{i=i.index?i.toNonIndexed():i,t&&i.applyMatrix4(t);for(let c of Object.keys(i.attributes))["position","normal"].includes(c)||i.deleteAttribute(c);let r=new Oe(e),o=i.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a.set([r.r,r.g,r.b],c*3);return i.setAttribute("color",new St(a,3)),kd(i,n,s)},Bt=(i,e,t,n,s=6,r=0,o=t)=>{let a=e.clone().sub(i);return qe(new Pe(o,t,a.length(),s),n,new et().compose(i.clone().add(e).multiplyScalar(.5),new kt().setFromUnitVectors(Ne(0,1,0),a.normalize()),Ne(1,1,1)),r)};function Zn(i,e=!0){let t=i[0].p.length,n=[],s=[];i.forEach(h=>h.p.forEach(([u,f])=>n.push(u,f,h.z)));for(let h=0;h<i.length-1;h++)for(let u=0;u<t;u++){let f=h*t+u,d=h*t+(u+1)%t;s.push(f,f+t,d,d,f+t,d+t)}if(e)for(let[h,u]of[[0,1],[(i.length-1)*t,0]])for(let f=1;f<t-1;f++)u?s.push(h,h+f,h+f+1):s.push(h,h+f+1,h+f);let r=new it;r.setAttribute("position",new Ge(n,3)),r.setIndex(s),r.computeVertexNormals();let o=r.attributes.position,a=r.attributes.normal,c=0,l=Ne();for(let h=0;h<o.count;h++)l.add(Ne().fromBufferAttribute(o,h));l.divideScalar(o.count);for(let h=0;h<o.count;h++)c+=(o.getX(h)-l.x)*a.getX(h)+(o.getY(h)-l.y)*a.getY(h);if(c<0){let h=r.index.array;for(let u=0;u<h.length;u+=3){let f=h[u];h[u]=h[u+1],h[u+1]=f}r.computeVertexNormals()}return r}var Vd=(i,e,t,n=.012,s=.24)=>{let r=t-e;return[[-i*.86,e],[-i,e+r*.22],[-i*1.01,e+r*.62],[-i*.97,t-r*s*.55],[-i*.86,t],[-i*.4,t+n*.8],[0,t+n],[i*.4,t+n*.8],[i*.86,t],[i*.97,t-r*s*.55],[i*1.01,e+r*.62],[i,e+r*.22],[i*.86,e]]},jo=(i,e)=>ft(new yi(.5,18).rotateX(-Math.PI/2),"#0b0c0e",Re(0,.0035,0,0,0,0,[i*1.22,1,e*1.16]),1),Pn="#ffffff",Pi="#0c1318",kr="#c3cbce",ns="#121517";function El(i){let e=[jo(.145,.32)],t=i==="suv",n=t?.06:.057,s=t?.066:.054,r=t?.108:.087,o=.14,a=(d,g,x,m=0,p=0)=>e.push(ft(d,g,x,m,p)),c=(d,g,x,m,p,_,y,S=0,E=0,A=0,I=0)=>a(new Me(d,g,x),m,Re(p,_,y,A,I,0),S,E),l=[[-o,.8,.034,s-.014],[-o+.006,.93,.026,s-.004],[-o*.8,1,.02,s],[-.075,1,.018,s+.003],[0,1,.018,s+.003],[.062,1,.018,s+.001],[.095,1,.019,s-.005],[.12,.97,.022,s-.012],[.133,.9,.026,s-.02],[o,.74,.032,s-.028]];e.push(qe(Zn(l.map(([d,g,x,m])=>({z:d,p:Vd(n*g,x,m,.004)}))),Pn));let h=t?[[-.132,.86,s,s+.004],[-.118,.83,s,r-.01],[-.104,.8,s,r-.002],[-.03,.8,s,r],[.024,.79,s,r-.005],[.046,.84,s,s+.022],[.068,.9,s,s+.003]]:[[-.112,.86,s,s+.003],[-.09,.82,s,s+.016],[-.062,.76,s,r-.004],[-.02,.76,s,r],[.02,.76,s,r-.004],[.046,.83,s,s+.018],[.074,.9,s,s+.002]];e.push(qe(Zn(h.map(([d,g,x,m])=>{let p=n*g,_=p*(1-.16*Tl((m-s)/(r-s)));return{z:d,p:[[-p,x],[-(p+_)/2-.001,(x+m)/2],[-_,m-.003],[-_*.82,m],[0,m+.0015],[_*.82,m],[_,m-.003],[(p+_)/2+.001,(x+m)/2],[p,x]]}})),Pi));let u=t?[[-.112,r-.003],[-.1,r+.001],[-.03,r+.003],[.018,r+5e-4],[.028,r-.006]]:[[-.064,r-.004],[-.052,r+5e-4],[-.02,r+.003],[.012,r+.001],[.024,r-.005]],f=n*(t?.68:.645);e.push(qe(Zn(u.map(([d,g])=>({z:d,p:[[-f,g-.004],[-f*.98,g],[-f*.6,g+.0022],[0,g+.003],[f*.6,g+.0022],[f*.98,g],[f,g-.004]]}))),Pn));for(let d of[1,-1]){let g=(x,m,p)=>Ne(d*n*p,m,x);e.push(Bt(g(.07,s+.001,.9),g(.023,r-.004,.67),.0026,Pn,5),Bt(g(t?-.126:-.106,s+.002,.86),g(t?-.11:-.062,r-.004,.67),.0034,Pn,5),Bt(g(-.016,s+.001,.95),g(-.016,r-.003,.67),.0028,Pi,5)),t&&e.push(Bt(g(-.075,s+.001,.92),g(-.075,r-.003,.68),.003,Pn,5),Bt(Ne(d*n*.62,r+.007,-.1),Ne(d*n*.62,r+.007,.012),.0018,kr,5));for(let x of[.058,-.016,-.078])c(.0012,s*.62,.0012,"#0a0b0c",d*n*1.012,s*.62,x,1);c(.0016,.0016,.16,"#0a0b0c",d*n*1.01,s-.002,-.01,1);for(let x of[-.004,-.066])c(.003,.0026,.012,kr,d*n*1.016,s-.01,x);c(.004,.006,.2,ns,d*n*.97,.021,0,1),e.push(qe(new st(.0085,8,6),Pn,Re(d*(n+.01),s+.008,.046,0,0,0,[.9,.75,.6]))),c(.008,.002,.003,ns,d*(n+.003),s+.005,.047,1),e.push(qe(new st(.01,8,6),"#fff4d8",Re(d*n*.66,s-.021,.1335,0,d*.35,0,[1.15,.55,.5]),0,2.4),qe(new st(.011,8,6),"#ff2a18",Re(d*n*.76,s-.012,-.1375,0,0,0,[1,.52,.42]),0,1.5)),c(.016,.0022,.002,"#ffffff",d*n*.7,s-.0285,.1385,0,1.2),e.push(qe(new Pe(.0035,.0035,.012,8).rotateX(Math.PI/2),"#8b9295",Re(d*n*.55,.026,-.14)));for(let x of[.088,-.086]){let p=d*(n-.004);e.push(qe(new Yt(.0225-.006,.0066,7,20).rotateY(Math.PI/2),"#0d0e10",Re(p,.0225,x),1),qe(new Pe(.0225*.68,.0225*.68,.006,18).rotateZ(Math.PI/2),"#3a4044",Re(p+d*.001,.0225,x),.4),qe(new Yt(.0225+.0035,.0032,6,18,Math.PI).rotateY(Math.PI/2),"#08090a",Re(d*n*1,.0225+.001,x),1),qe(new Pe(.0045,.0045,.009,8).rotateZ(Math.PI/2),kr,Re(p+d*.002,.0225,x)));for(let _=0;_<5;_++)c(.0045,.0225*1.18,.0036,kr,p+d*.0035,.0225,x,0,0,_*Math.PI/5);e.push(qe(new Pe(.0225+.002,.0225+.002,.02,16).rotateZ(Math.PI/2),"#050607",Re(d*(n-.016),.0225+.002,x),1))}}c(n*1.02,.011,.003,ns,0,s-.026,.1395,.5);for(let d=0;d<3;d++)c(n*1,.0012,.0036,kr,0,s-.03+d*.0036,.1398);c(n*1.35,.01,.004,ns,0,.029,.137,1),c(n*1.3,.01,.004,ns,0,.03,-.139,1),c(.03,.011,.002,"#e8dfb8",0,.036,-.1412),c(.028,.009,.002,"#e8dfb8",0,.033,.1412);for(let d of[1,-1])e.push(Bt(Ne(d*.004,s+.0045,.071),Ne(d*.004+.026*(d>0?1:.7),s+.01,.063),8e-4,ns,4,1));if(i==="taxi"){c(.04,.013,.016,"#fff3cf",0,r+.0105,-.018,0,.9),c(.044,.004,.02,ns,0,r+.004,-.018,1);for(let d of[1,-1]){for(let g=0;g<20;g++)c(.001,.0048,.0048,g%2?"#0b0c0e":"#f7f4e8",d*n*1.017,s*.6+(g%2?.0024:-.0024),-.062+(g>>1)*.0096+(g%2,0),.5);a(new Me(.0012,.013,.034),"#0b0c0e",Re(d*n*1.0165,s*.8,-.04),.5)}}return wt(e)}function Al(i){let e=[jo(.14,.31)],t=i==="suv",n=t?.064:.053,s=t?.108:.088,r=(o,a,c)=>e.push(ft(Zn(o.map(([l,h,u,f=1])=>({z:l,p:[[-a*f,h],[-a*f,u],[a*f,u],[a*f,h]]}))),c));r([[-.139,.026,n-.01,.95],[-.12,.02,n],[.06,.02,n],[.125,.022,n-.013],[.139,.03,n-.024,.85]],.057,Pn),r(t?[[-.126,n,n+.004,.9],[-.108,n,s],[.022,n,s],[.062,n,n+.002,.95]]:[[-.108,n,n+.002,.9],[-.058,n,s],[.018,n,s],[.07,n,n+.002,.95]],.046,Pi),e.push(ft(new Me(.078,.004,t?.12:.074),Pn,Re(0,s+.001,t?-.044:-.02)));for(let o of[1,-1]){for(let a of[.088,-.086])e.push(ft(new Pe(.022,.022,.012,7).rotateZ(Math.PI/2),"#0c0d0f",Re(o*.054,.022,a),1));e.push(ft(new Me(.022,.009,.004),"#fff2cf",Re(o*.04,n-.019,.139),0,2.4),ft(new Me(.022,.009,.004),"#ff2a18",Re(o*.043,n-.013,-.1405),0,1.5))}return i==="taxi"&&e.push(ft(new Me(.04,.013,.016),"#fff3cf",Re(0,s+.01,-.018),0,.9)),wt(e)}function Qo(i){let e=(t,n,s,r,o,a,c=0)=>ft(new Me(t,n,s),r,Re(0,o,a),0,c);return wt(i==="onibus"?[e(.15,.155,.73,Pn,.1,0),e(.153,.055,.66,Pi,.118,0)]:[e(.112,.038,.276,Pn,.038,0),e(.094,.03,.15,Pi,.068,-.02),e(.08,.006,.085,Pn,.086,-.022),e(.09,.008,.004,"#ff2a18",.045,-.139,1.2),e(.09,.008,.004,"#fff2cf",.036,.139,1.6)])}function Hd(){let i=(e,t,n,s,r)=>ft(new Me(e,t,n),s,Re(0,r,0));return wt([i(.018,.05,.012,Ko,.025),i(.034,.042,.018,is,.07),i(.014,.018,.015,ws,.1015)])}function uu(i){let e=[jo(.18,.78)],t=(s,r,o,a,c,l,h,u=0,f=0)=>e.push(ft(new Me(s,r,o),a,Re(c,l,h),u,f)),n=.075;if(i){e.push(qe(Zn([[-.365,.9,.03,.168],[-.355,1,.024,.178],[0,1,.022,.18],[.345,1,.024,.18],[.362,.95,.028,.172]].map(([s,r,o,a])=>({z:s,p:Vd(n*r,o,a,.004,.1)}))),Pn));for(let s of[1,-1]){t(.002,.062,.655,Pi,s*(n+.0012),.118,-.01);for(let r=0;r<9;r++)t(.0035,.064,.006,"#d9dee0",s*(n+.001),.118,-.33+r*.08);t(.0025,.02,.7,"#1f5fa8",s*(n+.0012),.066,0),t(.0028,.004,.7,"#f3f5f5",s*(n+.0014),.078,0),t(.003,.004,.7,"#0b0c0e",s*(n+8e-4),.148,0,1);for(let r of[.215,-.2])e.push(qe(new Yt(.018,.0085,7,18).rotateY(Math.PI/2),"#0d0e10",Re(s*(n-.006),.0265,r),1),qe(new Pe(.016,.016,.01,12).rotateZ(Math.PI/2),"#a9b0b3",Re(s*(n-.004),.0265,r)),qe(new Yt(.031,.004,6,16,Math.PI).rotateY(Math.PI/2),"#08090a",Re(s*(n-0),.026,r),1));e.push(Bt(Ne(s*n,.15,.358),Ne(s*(n+.02),.128,.375),.0018,ns,5,1)),t(.01,.022,.004,ns,s*(n+.02),.12,.375,1)}for(let s of[.29,-.05])t(.003,.115,.056,"#0a1015",-(n+.002),.09,s),t(.0035,.115,.002,kr,-(n+.0025),.09,s);t(.126,.075,.004,Pi,0,.112,.3625),t(.11,.016,.005,"#170d04",0,.163,.361);for(let s=0;s<9;s++)t(.007,.009,.002,"#ffab33",-.042+s*.0105,.163,.3645,0,2);t(.09,.028,.24,"#dfe4e5",0,.19,-.08),t(.07,.018,.12,"#cdd4d6",0,.189,.18),t(.118,.05,.004,Pi,0,.125,-.3655),t(.1,.03,.004,"#8d969a",0,.055,-.366,1)}else{t(.15,.155,.73,Pn,0,.1,0);for(let s of[1,-1]){t(.002,.062,.65,Pi,s*.0757,.118,0),t(.002,.018,.7,"#1f5fa8",s*.0757,.066,0);for(let r of[.215,-.2])e.push(ft(new Pe(.026,.026,.016,7).rotateZ(Math.PI/2),"#0c0d0f",Re(s*.069,.026,r),1))}t(.126,.075,.004,Pi,0,.112,.3665),t(.09,.014,.005,"#ffab33",0,.162,.3665,0,1.6)}for(let s of[1,-1])t(.022,.01,.005,"#fff2cf",s*.055,.05,.366,0,2.4),t(.016,.02,.005,"#ff2a18",s*.06,.06,-.368,0,1.5);return wt(e)}var ws="#c68f6c",Ko="#ffff00",is="#ffffff";function fu(i,e=!0){let t=[],n=e?8:4,s=(o,a,c)=>new Pe(o,a,c,n),r=(o,a,c,l=0)=>t.push(qe(new st(o,e?10:5,e?8:4),c,a,l));t.push(jo(.034,.034));for(let o of[1,-1])t.push(qe(s(.0075,.0058,.028),Ko,Re(o*.0078,.04,0),o),qe(s(.0058,.0046,.026),Ko,Re(o*.0078,.0165,0),o),ft(new Me(.0085,.006,.019),"#1a1512",Re(o*.0078,.0035,.004),o)),t.push(qe(s(.0052,.0044,.022),is,Re(o*.0178,.0725,0,0,0,o*.13),-o*2),qe(s(.0044,.0036,.022),is,Re(o*.0197,.0525,.001,-.12,0,o*.05),-o*2)),r(.0043,Re(o*.0203,.0405,.003),ws,-o*2),e&&r(.0062,Re(o*.016,.0835,0),is);return t.push(qe(s(.0142,.012,.036),is,Re(0,.066,0,0,0,0,[1,1,.66]))),r(.0142,Re(0,.0835,0,0,0,0,[1,.42,.66]),is),t.push(qe(s(.004,.0046,.01),ws,Re(0,.092,0))),r(.0086,Re(0,.1025,.0012,0,0,0,[.88,1.15,1]),ws),t.push(qe(new st(.0093,e?10:5,e?7:4,0,6.3,0,1.8),i?"#2a1a12":"#4a3524",Re(0,.1043,-.0012,-.3,0,0,[.95,1.06,1.04]))),i?(t.push(ft(new Me(.006,.016,.02),"#7a3b26",Re(.0235,.047,.002)),qe(s(.0142,.0195,.026),is,Re(0,.04,0,0,0,0,[1,1,.74]))),e&&(r(.0072,Re(0,.1005,-.0085,0,0,0,[1,1.5,.7]),"#2a1a12"),t.push(Bt(Ne(.0235,.055,.002),Ne(.012,.086,0),9e-4,"#7a3b26",4)))):e&&t.push(ft(new Me(.018,.024,.009),"#2c3b34",Re(0,.069,-.013))),wt(t)}function du(i=!0){let e=[jo(.03,.12)],t="#b3262b",n=.0195,s=i?22:10;for(let a of[.0335,-.0335])if(e.push(qe(new Yt(n,.0017,5,s).rotateY(Math.PI/2),"#101214",Re(0,n+.001,a))),i)for(let c=0;c<6;c++)e.push(ft(new Me(6e-4,n*2,6e-4),"#c9cfd1",Re(0,n+.001,a,c*Math.PI/6)));let r=(a,c)=>Ne(0,a,c),o=(a,c,l=.0014)=>e.push(Bt(a,c,l,"#ffffff",5));o(r(.0205,-.0335),r(.0215,-.004)),o(r(.0205,-.0335),r(.046,-.013)),o(r(.0215,-.004),r(.05,-.0145)),o(r(.0215,-.004),r(.047,.0215)),o(r(.046,-.013),r(.049,.0205)),o(r(.0205,.0335),r(.055,.0195)),e.push(ft(new Me(.008,.003,.016),"#15181a",Re(0,.0515,-.0155)),Bt(Ne(-.0135,.0575,.0185),Ne(.0135,.0575,.0185),.0013,"#15181a",5));for(let a of[1,-1])e.push(Bt(Ne(a*.006,.056,-.012),Ne(a*.0065,.04,.007),.0066,Ko,6,a,.0054),Bt(Ne(a*.0065,.04,.007),Ne(a*.0065,.019,-.001),.005,Ko,6,a,.004),ft(new Me(.007,.004,.015),"#f1f1ee",Re(a*.0065,.0165,.002),a),Bt(Ne(a*.0135,.084,0),Ne(a*.013,.0595,.0165),.0048,is,6,0,.0036),qe(new st(.004,6,5),ws,Re(a*.013,.0585,.0178)));return e.push(Bt(Ne(0,.055,-.013),Ne(0,.086,-.001),.0118,is,8,0,.0135),qe(new st(.0084,9,7),ws,Re(0,.1005,.005,0,0,0,[.88,1.12,1])),qe(new st(.0098,9,6,0,6.3,0,1.6),t,Re(0,.103,.003,-.12,0,0,[.92,.95,1.18]))),wt(e)}var Ii=i=>{let e=[],{ca:t="#7b2f2b",cc:n="#2a3442",cab:s="#2f2018",pe:r=ws,sent:o=0,saia:a=0,incl:c=0,joelho:l=0,bE:h=Ne(.03,.05,.02),bD:u=Ne(-.03,.05,.02),cabI:f=0}=i,d=o?.022:l?.03:.05,g=8,x=(y,S,E,A,I)=>e.push(Bt(y,S,E,A,g,0,I)),m=Ne(0,d,0),p=Ne(Math.sin(c)*.034,d+.034,0);for(let y of[1,-1]){let S=Ne(y*.0075,d,0);if(o){let E=Ne(y*.0085,d+.002,.026);x(S,E,.007,n,.0058),x(E,Ne(y*.0085,.004,.03),.0055,n,.0044),e.push(ft(new Me(.008,.005,.017),"#1a1512",Re(y*.0085,.003,.034)))}else if(l){let E=y>0?Ne(.009,.028,.022):Ne(-.0085,.004,-.002);x(S,E,.007,n,.0056),x(E,y>0?Ne(.009,.003,.022):Ne(-.0085,.005,-.026),.0054,n,.0044)}else x(S,Ne(y*.0078,.026,.001),.0072,n,.0058),x(Ne(y*.0078,.026,.001),Ne(y*.0078,.005,0),.0056,n,.0045),e.push(ft(new Me(.0085,.006,.018),"#1a1512",Re(y*.0078,.003,.004)))}x(m,p,.0122,t,.0142),e.push(qe(new st(.0142,9,7),t,Re(p.x,p.y,p.z,0,0,0,[1,.42,.68]))),a&&e.push(qe(new Pe(.0125,.021,.032,g),t,Re(0,d-.01,0)));for(let[y,S]of[[1,h],[-1,u]]){let E=p.clone().add(Ne(y*.0155,-.002,0)),A=E.clone().lerp(S,.5).add(Ne(y*.004,-.004,-.003));x(E,A,.0052,t,.0046),x(A,S,.0044,t,.0036),e.push(qe(new st(.0042,6,5),r,Re(S.x,S.y,S.z)))}let _=p.clone().add(Ne(Math.sin(f+c)*.017,.0195,.001));return x(p,_,.0044,r),e.push(qe(new st(.0088,10,8),r,Re(_.x,_.y,_.z,0,0,0,[.88,1.14,1])),qe(new st(.0095,10,7,0,6.3,0,1.85),s,Re(_.x,_.y+.0018,_.z-.0014,-.3,0,-f,[.96,1.05,1.05]))),a&&e.push(qe(new st(.0085,8,6),s,Re(_.x,_.y-.007,_.z-.0055,0,0,0,[1,1.6,.6]))),wt(e)},pu={banco(){return[Ii({sent:1,ca:"#2f4a6b",bE:Ne(.03,.052,-.004),bD:Ne(-.012,.03,.02),cabI:.18}).applyMatrix4(Re(-.017,.022,0)),Ii({sent:1,saia:1,ca:"#c9403a",cc:"#c68f6c",cab:"#5a3216",incl:-.16,cabI:-.35,bE:Ne(.012,.03,.02),bD:Ne(-.018,.04,.016)}).applyMatrix4(Re(.017,.022,0))]},abraco(){return[Ii({ca:"#51603e",bE:Ne(.012,.066,.03),bD:Ne(-.012,.06,.03)}).applyMatrix4(Re(0,0,-.013)),Ii({saia:1,ca:"#e0b04a",cc:"#c68f6c",cab:"#2a1a12",bE:Ne(.013,.084,.028),bD:Ne(-.013,.084,.028)}).applyMatrix4(Re(0,0,.013,0,Math.PI,0,.94))]},pedido(){let i=(e,t,n)=>{let s=new Vt;return s.moveTo(0,-.022),s.bezierCurveTo(-.034,.004,-.02,.026,0,.01),s.bezierCurveTo(.02,.026,.034,.004,0,-.022),[qe(new tn(s,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:3,curveSegments:10}),n,Re(e,t,-.004)),Bt(Ne(e,t-.022,0),Ne(.008,.058,.034),5e-4,"#eee",3)]};return[Ii({joelho:1,ca:"#23282d",cc:"#23282d",bE:Ne(.006,.058,.032),bD:Ne(-.006,.054,.03)}).applyMatrix4(Re(0,0,-.03)),Ii({saia:1,ca:"#f2f0ea",cc:"#c68f6c",cab:"#7a4a20",bE:Ne(.008,.088,.018),bD:Ne(-.008,.088,.018)}).applyMatrix4(Re(0,0,.03,0,Math.PI,0,.95)),...i(.03,.15,"#e0202c"),...i(-.012,.172,"#e85a70")]},piquenique(){let i=[];for(let e=0;e<7;e++)for(let t=0;t<6;t++)i.push(ft(new Me(.022,.002,.022),(e+t)%2?"#f4efe4":"#c22f2f",Re((e-3)*.022,.003,(t-2.5)*.022)));return i.push(ft(new Me(.026,.016,.018),"#9c6b36",Re(.045,.012,.02)),Bt(Ne(.034,.02,.02),Ne(.056,.02,.02),.001,"#7a5128",4),qe(new st(.005,8,6),"#d22b2b",Re(.01,.009,.01)),qe(new st(.005,8,6),"#7fae3a",Re(-.002,.009,.018)),qe(new Pe(.003,.004,.018,7),"#2f5a3a",Re(.022,.012,-.012))),i.push(Ii({sent:1,ca:"#d9d4c8",cc:"#33506e",bE:Ne(.018,.032,.024),bD:Ne(-.018,.032,.024)}).applyMatrix4(Re(-.045,-.014,-.01,0,.9,0)),Ii({sent:1,saia:1,ca:"#7a4f9a",cc:"#c68f6c",cab:"#c79a4b",bE:Ne(.014,.034,.024),bD:Ne(-.02,.028,.01)}).applyMatrix4(Re(.02,-.014,-.045,0,-.3,0))),i},barco(){let i=[qe(Zn([[-.12,.55,.018],[-.1,.85,.008],[-.03,1,.004],[.05,.95,.004],[.1,.55,.01],[.13,.08,.024]].map(([e,t,n])=>({z:e,p:[[-.04*t,.04],[-.034*t,n+.008],[0,n],[.034*t,n+.008],[.04*t,.04]]}))),"#8c5a30")];for(let e of[-.05,.035])i.push(ft(new Me(.066,.004,.018),"#b98a55",Re(0,.03,e)));i.push(Ii({sent:1,ca:"#e8e4da",cc:"#2d4560",bE:Ne(.03,.046,.03),bD:Ne(-.03,.046,.03)}).applyMatrix4(Re(0,.008,-.052)),Ii({sent:1,saia:1,ca:"#d1495b",cc:"#c68f6c",cab:"#3a2416",bE:Ne(.012,.03,.018),bD:Ne(-.012,.03,.018)}).applyMatrix4(Re(0,.008,.042,0,Math.PI,0)));for(let e of[1,-1])i.push(Bt(Ne(e*.03,.054,-.022),Ne(e*.11,.012,-.03),.0016,"#c99c62",5),ft(new Me(.022,.002,.01),"#c99c62",Re(e*.112,.011,-.03)));return i}},Vr=i=>{let e=new Fe(wt(i.map(t=>{t=t.index?t.toNonIndexed():t;for(let n of Object.keys(t.attributes))["position","normal","color"].includes(n)||t.deleteAttribute(n);return t})),new rt({vertexColors:!0,roughness:.75}));return e.castShadow=e.receiveShadow=!0,e};function Wd(){let i=new ct,e=[];for(let f=0;f<=40;f++){let d=f/40*Math.PI,g=Math.sin(d)*(1+.16*Math.cos(d))+0,x=-Math.cos(d)*.92+.16*Math.exp(-Math.pow(g/.34,2))*(d<1.57?1:-2.1);e.push(new Se(Math.max(0,g),x))}let t=new cn(e,48),n=t.attributes.position;for(let f=0;f<n.count;f++){let d=n.getX(f),g=n.getY(f),x=n.getZ(f),m=Math.atan2(x,d),p=1+.03*Math.cos(m*5)*(1-(g+1)/2*.7);n.setXYZ(f,d*p,g-.05*Math.cos(m*5)*Tl(-g),x*p)}t.computeVertexNormals();let s=new Ro({color:"#c4101c",roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3});s.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+At).replace("#include <color_fragment>",`#include <color_fragment>
{float a=atan(oP.z,oP.x),r=length(oP.xz);float f=n2(vec2(a*9.,oP.y*1.4))*.6+n2(vec2(a*26.,oP.y*2.))*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.42,.06),smoothstep(.55,.85,f)*.34);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.50,.08),(1.-smoothstep(.10,.42,r))*step(.3,oP.y)*.8);}`)};let r=new Fe(t,s);r.scale.setScalar(.4),r.position.y=.6,r.castShadow=!0,i.add(r);let o=[],a=new kn([Ne(0,.86,0),Ne(.012,.96,0),Ne(.05,1.06,.01)]);o.push(qe(new Vn(a,8,.017,7),"#4a3018"));let c=new Vt;c.moveTo(0,0),c.quadraticCurveTo(.1,.1,.26,.02),c.quadraticCurveTo(.13,-.09,0,0);let l=new tn(c,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});o.push(qe(l,"#4d8b2c",Re(.022,.98,0,-.35,-.2,.42)));for(let[f,d,g,x]of[[.5,.05,0,"#b9b2a4"],[.42,.05,.05,"#cdc6b8"],[.33,.14,.1,"#5b5f61"],[.36,.025,.235,"#cdc6b8"]])o.push(qe(new Pe(f,f,d,40),x,Re(0,g+d/2,0)));i.add(Vr(o));let h=xt(1024,150,(f,d,g)=>{f.fillStyle="#4a4e50",f.fillRect(0,0,d,g),f.fillStyle="#f0c669",f.font='700 92px "Exo 2",Georgia,serif',f.textAlign="center",f.textBaseline="middle",f.fillText("THE BIG APPLE",d/2,g/2-8,d*.8),f.font='600 26px "Exo 2",Georgia,serif',f.fillText("NEW YORK CITY",d/2,g-22)}),u=new Fe(new Pe(.332,.332,.135,40,1,!0,-1.15,2.3),new rt({map:h,roughness:.45,metalness:.3}));return u.position.y=.17,i.add(u),i}function Xd(i,e){let t=new ct,n=new ct;t.add(n);let s=[],r="#E2AE53",o="#205B5B",a="#f5f4ef",c=(w,M,v,T=0)=>({z:w,p:Array.from({length:12},(B,O)=>{let H=O/12*6.2832;return[Math.cos(H)*M,T+Math.sin(H)*v]})});s.push(qe(Zn([c(.62,.05,.055),c(.58,.095,.1),c(.4,.115,.125),c(.24,.12,.13,.01),c(.05,.12,.15,.03),c(-.18,.105,.13,.025),c(-.55,.055,.075,.03),c(-.92,.018,.035,.045)]),a)),s.push(qe(Zn([c(.18,.1,.02,.15),c(.1,.105,.09,.155),c(-.05,.105,.1,.155),c(-.2,.095,.05,.145),c(-.27,.07,.01,.12)]),"#16262e"));let l=(w,M,v,T,B)=>{let O=new ai(.5,1,4,14).rotateZ(Math.PI/2);O.scale(w/2,v,M),s.push(qe(O,B,T))};l(2.35,.34,.04,Re(0,.262,.02),r),l(.86,.2,.022,Re(0,.065,-.86),r);{let w=new Vt;w.moveTo(0,0),w.lineTo(.26,0),w.lineTo(.02,.3),w.lineTo(-.1,.3),w.quadraticCurveTo(-.1,.1,-.06,0),s.push(qe(new tn(w,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),o,Re(.01,.07,-.9,0,-Math.PI/2)))}for(let w of[1,-1])s.push(Bt(Ne(w*.1,-.05,.08),Ne(w*.68,.245,.04),.01,a,6),Bt(Ne(w*.08,-.09,.1),Ne(w*.26,-.27,.12),.013,a,6),qe(new Yt(.045,.022,7,16).rotateY(Math.PI/2),"#15181a",Re(w*.275,-.28,.12)),ft(new Me(.004,.035,.8),o,Re(w*.114,0,.02,0,w*-.04))),s.push(ft(new Me(.42,.006,.05),o,Re(w*.85,.283,.02)));s.push(Bt(Ne(0,-.07,.5),Ne(0,-.26,.52),.012,a,6),qe(new Yt(.036,.018,7,14).rotateY(Math.PI/2),"#15181a",Re(0,-.27,.52)),qe(new qt(.045,.11,14).rotateX(Math.PI/2),o,Re(0,0,.675)));let h=Vr(s);h.material.roughness=.35,n.add(h);let u=new ct;u.position.z=.655;for(let w of[0,Math.PI]){let M=new Fe(new Me(.045,.36,.012),Gd("#23282a"));M.position.set(-Math.sin(w)*.18,Math.cos(w)*.18,0),M.rotation.z=w,M.rotateY(.5),u.add(M)}let f=new Fe(new yi(.37,32),new Gn({color:"#dfe6e8",transparent:!0,opacity:.2,side:ut,depthWrite:!1}));f.position.z=.67,n.add(u,f);let d=2,g=8.8,x=1.22,m=xt(4096,568,(w,M,v)=>{w.fillStyle="#fdfcf7",w.fillRect(0,0,M,v),w.fillStyle=o,w.fillRect(0,0,M,26),w.fillRect(0,v-26,M,26),w.fillStyle=r,w.fillRect(0,26,M,9),w.fillRect(0,v-35,M,9),w.textBaseline="middle",w.textAlign="center",w.fillStyle=o,w.font='800 262px "Exo 2","Trebuchet MS",sans-serif',w.fillText(i,M/2,v*.345,M*.95),w.fillStyle="#b3701a",w.font='700 196px "Exo 2","Trebuchet MS",sans-serif',w.fillText(e,M/2,v*.725,M*.9)});m.anisotropy=16;let p=new mt(g,x,72,6),_=new Fe(p,new rt({map:m,side:ut,roughness:.8,emissive:"#fff",emissiveMap:m,emissiveIntensity:.16}));_.rotation.y=Math.PI/2,_.position.z=-(.95+d+g/2),t.add(_);let y=new Gn({color:"#39444a"}),S=(w,M)=>{let v=M.clone().sub(w),T=new Fe(new Pe(.006,.006,v.length(),4),y);T.position.copy(w).add(M).multiplyScalar(.5),T.quaternion.setFromUnitVectors(Ne(0,1,0),v.normalize()),t.add(T)};S(Ne(0,.03,-.92),Ne(0,0,-.95-d+.5)),S(Ne(0,0,-.95-d+.5),Ne(0,x/2,-.95-d)),S(Ne(0,0,-.95-d+.5),Ne(0,-x/2,-.95-d));let E=new Fe(new Pe(.018,.018,x+.12,8),Gd("#8a9498"));E.position.z=-.95-d,t.add(E);let A=p.attributes.position,I=A.array.slice();return t.userData={av:n,passo(w){u.rotation.z=w*41,n.rotation.z=Math.sin(w*1.3)*.05,n.position.y=Math.sin(w*1.9)*.03;for(let M=0;M<A.count;M++){let v=(I[M*3]+g/2)/g,T=.25+.75*(1-v);A.setZ(M,Math.sin(v*13+w*4.6)*.085*(1.2-v)+Math.sin(v*27+w*7+I[M*3+1])*.022),A.setY(M,I[M*3+1]+Math.sin(v*8+w*3.1)*.05*(1.1-v)-.1*(1-v)*(1-v))}A.needsUpdate=!0,p.computeVertexNormals()}},t}function js(i="#f6f7f5",e="#205B5B",t=1){let n=new ct,s=new ct,r=[],o=[[-.5,.9,.02],[-.46,1,-.03],[-.2,1,-.07],[.1,.94,-.07],[.32,.68,-.03],[.46,.36,.04],[.56,.03,.13]],a=(g,x,m)=>[[-.19*g,m],[-.175*g,(x+m)/2+.02],[-.1*g,x+.03],[0,x],[.1*g,x+.03],[.175*g,(x+m)/2+.02],[.19*g,m]];r.push(qe(Zn(o.map(([g,x,m])=>({z:g,p:a(x,m,.115+.05*Tl((g+.1)/.6))}))),i)),r.push(qe(Zn(o.map(([g,x])=>{let m=.115+.05*Tl((g+.1)/.6),p=.194*x;return{z:g*1.004,p:[[-p,m-.03],[-p*1.02,m],[-p*.94,m+.006],[p*.94,m+.006],[p*1.02,m],[p,m-.03]]}})),e)),r.push(ft(new Me(.27,.03,.36),"#d9c7a5",Re(0,.105,-.24))),r.push(qe(Zn([[.02,.86,.13],[.12,.8,.155],[.3,.5,.172],[.44,.2,.17]].map(([g,x,m])=>({z:g,p:[[-.17*x,.12],[-.15*x,m],[0,m+.018],[.15*x,m],[.17*x,.12]]}))),i));let c=[];for(let g of[1,-1])r.push(Bt(Ne(g*.135,.14,.05),Ne(g*.105,.215,-.02),.004,"#cfd6d8",5));r.push(qe(Zn([[-.03,.98,.215],[.055,1.18,.145]].map(([g,x,m])=>({z:g,p:[[-.105*x,m],[-.05*x,m+.004],[0,m+.006],[.05*x,m+.004],[.105*x,m],[.105*x,m-.006],[-.105*x,m-.006]]}))),"#16303a"));for(let g of[-.07,.07])r.push(ft(new Me(.085,.05,.08),"#f3efe6",Re(g,.14,-.12)),ft(new Me(.085,.075,.02),"#b8322a",Re(g,.18,-.165)));r.push(ft(new Me(.24,.05,.09),"#f3efe6",Re(0,.14,-.36)),ft(new Me(.24,.07,.02),"#b8322a",Re(0,.17,-.41)),qe(new ai(.045,.05,4,10),"#23282b",Re(0,.17,-.54)),ft(new Me(.035,.18,.05),"#23282b",Re(0,.05,-.55))),r.push(Bt(Ne(.14,.12,-.46),Ne(.14,.34,-.48),.004,"#d9dee0",5));for(let g=0;g<5;g++)r.push(ft(new Me(.003,.012,.1),g%2?"#fff":"#B22234",Re(.14,.285+g*.012,-.535)));r.push(ft(new Me(.0035,.032,.045),"#2f3266",Re(.14,.319,-.508)));for(let[g,x,m,p]of[[.07,-.12,"#e0b04a","#2a1a12"],[-.07,-.12,"#1f5e5e","#6b4423"],[.05,-.34,"#c9403a","#1f1510"]])r.push(qe(new ai(.03,.05,4,8),m,Re(g,.205,x)),qe(new st(.021,9,7),ws,Re(g,.275,x)),qe(new st(.0225,9,6,0,6.3,0,1.7),p,Re(g,.279,x-.004,-.3)));let l=Vr(r);l.material.roughness=.28,s.add(l),n.add(s);let h={t:{value:0},f:{value:1}},u=new Fe(new mt(1,1,1,24).rotateX(-Math.PI/2),new Ft({transparent:!0,depthWrite:!1,uniforms:h,vertexShader:"varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);vec3 p=vec3(position.x*(.42+k*k*2.4+k*1.5),.0,-.36-k*6.2);v.y=1.-k;v.y=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,p.y,-.36-(position.z+.5)*6.2,1.);v.y=position.z+.5;}",fragmentShader:At+`varying vec2 v;uniform float t,f;void main(){float k=v.y,x=abs(v.x);float n=fbm(vec2(v.x*5.,k*13.+t*3.4)),m=n2(vec2(v.x*21.,k*52.+t*13.));float c=(1.-smoothstep(.10+.16*k,.32+.22*k,x))*(1.-k*.55)*smoothstep(.28,.62,n+.22*(1.-k));float b=smoothstep(.70,.86,x)*(1.-smoothstep(.93,1.,x))*smoothstep(.25,.6,n+.12);float a=(c*.95+b*.85*(1.-k))*(1.-smoothstep(.55,1.,k))*(.72+.4*m);gl_FragColor=vec4(vec3(.93,.96,.97),clamp(a*f,0.,.95));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));{let g=u.geometry,x=g.attributes.position;u.material.vertexShader="varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*(.36+k*2.3),0.,-.30-k*6.4,1.);}"}u.position.y=.02,n.add(u);let f=bs(),d=[];for(let g=0;g<14;g++){let x=new Qt(new an({map:f,color:"#f4fafb",transparent:!0,depthWrite:!1}));n.add(x),d.push(x)}return n.scale.setScalar(t),n.userData.passo=g=>{h.t.value=g,s.rotation.x=-.09+Math.sin(g*7.3)*.022,s.position.y=.03+Math.sin(g*7.3+.8)*.016,d.forEach((x,m)=>{let p=(g*2.1+m*.37)%1,_=m%2?1:-1;x.position.set(_*(.13+p*.34),.03+.24*p*(1-p)*2.4,.14-p*.75-m%3*.1),x.scale.setScalar(.07+p*.24),x.material.opacity=.62*(1-p)})},n}var{V:bn,sm:wn,mix:Dn,clamp:wx,mat:Cl,sorte:fg,mt:Ts,pinta:Di}=zt,ea=4.4;function mu(i){let e=xt(1140,600,i||(l=>{for(let h=0;h<13;h++)l.fillStyle=h%2?"#fff":"#B22234",l.fillRect(0,h*600/13,1140,47);l.fillStyle="#2f3266",l.fillRect(0,0,456,323),l.fillStyle="#fff";for(let h=0;h<9;h++)for(let u=0;u<(h%2?5:6);u++){let f=38+(h%2?38:0)+u*76,d=32.3+h*32.3;l.beginPath();for(let g=0;g<10;g++){let x=-1.5708+g*.6283,m=g%2?6.5:16;l.lineTo(f+Math.cos(x)*m,d+Math.sin(x)*m)}l.fill()}})),t=new mt(5.4,2.84,36,10);t.translate(2.7,0,0);let n=new Fe(t,new rt({map:e,side:ut,roughness:.85}));n.castShadow=!0;let s=new ct,r=new Fe(new Pe(.05,.08,10,10),Cl("#e8ecec",{metalness:.5,roughness:.3})),o=new Fe(new st(.13,12,10),Cl("#E2AE53",{metalness:.7,roughness:.25}));r.position.y=5,o.position.y=10.05,n.position.set(.06,8.4,0),s.add(r,o,n);let a=t.attributes.position,c=a.array.slice();return s.userData.vento=l=>{for(let h=0;h<a.count;h++){let u=c[h*3],f=u/5.4;a.setZ(h,Math.sin(u*1.9-l*5.2)*.34*f+Math.sin(u*3.7-l*7+c[h*3+1])*.09*f),a.setY(h,c[h*3+1]-f*f*.25+Math.sin(u*1.4-l*4)*.06*f)}a.needsUpdate=!0,t.computeVertexNormals()},s}function qd(i){let e=new jt,t=bn(-.72,.3,-.42).normalize(),n="#edc7a8";e.fog=new Wi(n,95,430);let s=["#2c62a8","#a8b6cc",n,t,"#ffcf8c"],r=Ai(...s);e.add(r);let o=Xo("#123f55","#a9b7c6",t,"#ffd9a0",n,300);o.position.y=-.9,e.add(o);{let $=new jt;$.add(Ai("#2c62a8","#a8b6cc","#8a7466",t,"#ffd08a")),e.environment=new bi(i).fromScene($,0,.1,2e3).texture,e.environmentIntensity=.75}e.add(new ci("#bcd3ee","#6b5a4a",.75));let a=qo(t,"#ffc98a",3.6,t);e.add(a,a.target);let c=fg(29);e.add(ji([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],.8,"#74844a","#8d8371",0)),e.add(ji([[56,-96],[66,-112],[92,-104],[118,-60],[126,30],[128,140],[112,190],[80,176],[64,110],[57,40],[52,-40]],1.3,"#6f7466","#8b8175",.3)),e.add(ji([[25,-46],[33,-52],[42,-48],[45,-39],[38,-31],[28,-34]],.9,"#5f8147","#a39681",.05));let l=[];_l(e,c,l),e.add(zd([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],-.62,c));{let $=Js(66,.5),Z=$.geometry.attributes;for(let Ae=0;Ae<66;Ae++){let ge=Ae/6|0,F=Ae%6;Z.position.setXYZ(Ae,(F-2.5)*.55,.15,-28-ge*3.4),Z.color.setXYZ(Ae,1,.95,.8)}e.add($);let Ie=[];for(let Ae=0;Ae<11;Ae++)Ie.push({x:0,y:-.06,z:-28-Ae*3.4,w:3.1,d:.22,h:.1,c:"#8b8f8c"},{x:-1.1,y:-1.2,z:-28-Ae*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"},{x:1.1,y:-1.2,z:-28-Ae*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"});e.add(Ri(Ie,Cl("#fff")))}let h=yl();h.position.set(35,.05,-41),h.rotation.y=-2.2,h.scale.setScalar(.95),e.add(h);let u=[],f=[],d=["#b9a48a","#cbb79a","#8f7563","#a4aaa9","#d8cdb8","#7f8f95","#a36f56","#94a7ae"],g=$=>Math.exp(-(($+42)**2)/900)*17+Math.exp(-(($-62)**2)/2300)*19,x=[[78,58],[74,26],[73,-44]],m=($,Z)=>$>58+Math.max(0,(Z-60)*.09)+Math.max(0,-(Z+70)*.25)&&$<118&&Z>-98&&Z<172;for(let $=-98;$<172;$+=5.1)for(let Z=58;Z<118;Z+=5.6){if(!m(Z,$)||x.some(ge=>Math.hypot(ge[0]-Z,ge[1]-$)<5.2)||$>92&&$<128&&Z>74&&Z<90)continue;let Ie=(Z-58)/60,Ae=(2.6+c()*3+g($)*(.28+c()*.85))*(1-.35*Ie)*(Z<63?.62:1);Qi(u,f,c,Z+c()*.7,$+c()*.6,3.3+c()*1.1,3+c()*1.1,Ae,d[c()*8|0])}let p={value:.2},_=Ci(p,{sol:t,loja:0});{let $=(Z,Ie,Ae,ge)=>{Z.G.position.set(Ie,.3,Ae),Z.G.scale.setScalar(ge),e.add(Z.G)};$(Ml(_),78,58,1),$(Sl(_),74,26,1),$(bl(),73,-44,1)}for(let $ of[Yn(u,_,30),Yn(f,Cl("#fff",{roughness:.8}),30,!1)])$.traverse(Z=>Z.castShadow=!1),e.add($);{let $=u.filter((Ae,ge)=>Ae.h<7&&ge%7===0).slice(0,46),Z=new en(wl(),new rt({vertexColors:!0}),$.length),Ie=new et;$.forEach((Ae,ge)=>Z.setMatrixAt(ge,Ie.makeTranslation(Ae.x-.7,Ae.y+Ae.h,Ae.z+.6))),Z.frustumCulled=!1,e.add(Z)}{let $="#a88e70",Z=[],F=[44,20],P=new ct,q=ue=>{for(let Ce of[-1.7,0,1.7])Z.push(Di(new Me(1.5,11,.8),$,Ts(ue,4.6,Ce)));Z.push(Di(new Me(1.7,1.4,4.6),$,Ts(ue,10.6,0)),Di(new Me(2,.4,5),"#c3ab8a",Ts(ue,11.4,0)),Di(new Me(1.7,.7,4.6),$,Ts(ue,3.6,0)))};q(-13),q(13),Z.push(Di(new Me(72,.34,3.7),"#5c6063",Ts(0,3.4,0)));let ie=(ue,Ce,Be,D,ne,ce)=>{let X=[];for(let K=0;K<=22;K++){let ve=K/22;X.push(bn(Dn(ue,Be,ve),Dn(Ce,D,ve)-ne*4*ve*(1-ve),ce))}Z.push(Di(new Vn(new kn(X),22,.075,5),"#3d4446"));for(let K=1;K<22;K++){let ve=X[K];ve.y>3.7&&Z.push(Di(new Me(.035,ve.y-3.5,.035),"#4c5356",Ts(ve.x,(ve.y+3.5)/2,ce)))}};for(let ue of[-1.7,1.7])ie(-13,11.4,13,11.4,7,ue),ie(-36,3.6,-13,11.4,1.6,ue),ie(13,11.4,36,3.6,1.6,ue);let pe=Ht(Z);pe.castShadow=!0,P.add(pe),P.position.set(30,-.2,138),P.rotation.y=.12,e.add(P),e.userData.ponte=P}{let $=[];for(let Z=0;Z<120;Z++)$.push([Dn(75,89,c()),.3,Dn(93,127,c()),1.1+c()*.9]);for(let Z=0;Z<60;Z++)$.push([Dn(28,41,c()),.05,Dn(-47,-36,c()),.8+c()*.5]);for(let Z=0;Z<150;Z++)$.push([56.6+c()*1.6+Math.max(0,(Z/150*230-90-60)*.09),.3,-60+Z/150*210,.8+c()*.5]);for(let Z=0;Z<50;Z++)$.push([-10-c()*4,0,-10+Z*2.4,.7+c()*.5]);e.add(Ks({cores:["#5e7f33","#c9a227","#4c7030","#b5541c","#6f8a3a","#d08a1f","#557a34"],longeZ:-999,fatia:26})($.filter(Z=>!(Z[1]===.05&&Math.hypot(Z[0]-35,Z[2]+41)<6.6))))}let y=mu();y.position.set(9.4,0,17),y.scale.setScalar(.82),y.rotation.y=2.75,e.add(y);let S=150,E=Js(S,.62),A=Js(26,1.5),I=u.filter($=>$.y+$.h>19).slice(0,26),w=[];for(let $=0;$<7;$++){let Z=[Di(new Me(1.2,.5,3.4),$%2?"#d9772f":"#e9ecea"),Di(new Me(.95,.5,2.3),"#f7f5ee",Ts(0,.5,-.1)),Di(new Me(.7,.3,1),"#205B5B",Ts(0,.9,.4))],Ie=Ht(Z);Ie.position.set(25+c()*24,-.6,-50+$*26),e.add(Ie),w.push(Ie)}e.add(E,A);let M=[[js("#f6f7f5","#205B5B",1.25),23.5,-74,13,0],[js("#16323c","#E2AE53",1.1),30,40,-9,Math.PI]];for(let[$]of M)$.traverse(Z=>Z.castShadow=!1),e.add($);let v=qn();e.add(v);let T=[],B=bn(-.02,.5,-.8).normalize(),O=new Oe("#ffd7a2"),H=new Oe("#ffc98a"),k=new Oe("#dccdbd"),J=new Oe(n),he=xt(128,128,$=>{let Z=$.createRadialGradient(64,64,4,64,64,64);Z.addColorStop(0,"#fffc"),Z.addColorStop(.5,"#fff5"),Z.addColorStop(1,"#fff0"),$.fillStyle=Z,$.fillRect(0,0,128,128)});for(let $=0;$<26;$++){let Z=new Qt(new an({map:he,color:"#e9e2d8",transparent:!0,depthWrite:!1}));Z.visible=!1,e.add(Z),T.push({s:Z,l:$%2?1:-1,a:c(),b:c(),d:$/26*.42})}let te=34,be=$=>{let Z=ea-$;if(Z>0)return[bn(Math.sin(Z*.9)*Z*Z*.16,ui+.03+3.1*(Math.sqrt(Z*Z+.5)-.7071),-te*Z),Z];let Ie=-Z;return[bn(0,ui+.03,Ie<2.6?te*Ie-5*Ie*Ie:te*2.6-33.8+8*(Ie-2.6)),Z]};return{S:e,aviao:v,quadro($,Z,Ie,Ae){{let X=wn(.2,2.6,$);a.userData.dir.copy(B).lerp(t,X).normalize(),a.color.copy(O).lerp(H,X),a.intensity=Dn(4,3.6,X)}M.forEach(([X,K,ve,ye,we])=>{X.position.set(K+Math.sin($*.7+ve)*1.1,-.82,ve+ye*$),X.rotation.y=we+Math.cos($*.7+ve)*.06,X.userData.passo(Ie)});let[ge,F]=be($);v.position.copy(ge);let P=F>0?Dn(.05,.115,wn(1.1,.12,F)):.115*(1-wn(.28,1.15,-F)),q=.115*wn(0,.25,-F)*0;v.rotation.set(-P,F>0?-Math.cos(F*.9)*F*.012:0,F>0?Math.sin(F*1.7)*.05*wn(.2,1.2,F):0),F<=0&&(v.position.y+=.1*Math.sin(P)-ui*(1-Math.cos(P))-.1*Math.sin(P)*0,v.position.y=ui*Math.cos(P)+.03-.1*Math.sin(P)),v.userData.estado(Ie,{gear:1,flap:1,spoil:wn(.05,.3,-F),farol:1}),T.forEach(X=>{let K=(-F-X.d)/1.15;if(X.s.visible=K>0&&K<1,X.s.visible){let ve=te*X.d-5*X.d*X.d;X.s.position.set(.17*X.l+(X.a-.5)*.5*K,.09+K*.55*X.b,ve-.1+K*(1.4+X.a*2)),X.s.scale.setScalar(.22+K*1.25),X.s.material.opacity=.62*(1-K)*(1-X.d*1.2)}});let ie=ge.clone().add(bn(-4.4,2.5,-9.6)),pe=bn(-5.9,1.05,ge.z+3.1),ue=wn(ea-1.55,ea-.25,$),Ce=wn(ea+1.25,ea+2.5,$);Z.position.copy(ie).lerp(pe,ue);let Be=ge.clone().add(bn(9,1.4,15)).lerp(bn(ge.x+2.2,Ae?2.45:1.5,ge.z-.4),ue);Z.position.lerp(bn(-7.5,3.2,ge.z-5),Ce),Be.lerp(Ae?bn(ge.x+3.2,2.9,ge.z+2.4):bn(13,6.4,ge.z+9),Ce),Ae&&ue>0&&(Z.position.x+=.7*ue);{let X=wn(5.7,7.7,$),K=74*X*X;Z.position.y+=K,Z.position.z-=10*X,Be.lerp(bn(ge.x+10*X,Math.max(.5,Be.y*(1-X)),ge.z+4+22*X),wn(0,.5,X))}Z.up.set(0,1,0),Z.lookAt(Be);{let X=a.userData.dir,K=wn(1.3,3.6,v.position.y),ve=X.clone().divideScalar(X.y);K>0&&ve.lerp(Ho(Z,v.position,-.62,-.9),K),Wo(v.position,v.rotation.y,ve,Dn(3.3,5.8,K))}F<0&&F>-.4&&(Z.position.y+=Math.sin(F*70)*.018*(1+F/.4));{let X=wn(.2,4.8,$);p.value=Dn(.06,.24,X),l.forEach(K=>K(X))}{let X=wn(-.7,2.7,$)*(1-wn(6.1,7.4,$));e.fog.near=Dn(10,95,X),e.fog.far=Dn(74,430,X),o.material.uniforms.l.value=Dn(62,300,X),e.fog.color.copy(k).lerp(J,X),r.material.uniforms.c.value.copy(e.fog.color),o.material.uniforms.n.value.copy(e.fog.color)}y.userData.vento(Ie),o.material.uniforms.t.value=Ie,r.position.copy(Z.position),a.userData.segue(ge),w.forEach((X,K)=>{X.position.z+=K%2?.012:-.01});let D=E.geometry.attributes,ne=e.userData.ponte;for(let X=0;X<S;X++){let K=X%2?1:-1,ve=((X*.0731+Ie*.028*K)%1+1)%1;if(X<100){let ye=-70+ve*230;D.position.setXYZ(X,55.6+(K>0?.5:0)+Math.max(0,(ye-60)*.09),.75,ye)}else{let ye=bn(-36+ve*72,3.85,K*.8).applyMatrix4(ne.matrixWorld);D.position.setXYZ(X,ye.x,ye.y,ye.z)}K>0?D.color.setXYZ(X,1,.24,.14):D.color.setXYZ(X,1,.9,.66)}D.position.needsUpdate=D.color.needsUpdate=!0;let ce=A.geometry.attributes;I.forEach((X,K)=>{let ve=(Ie*.7+K*.37)%1<.45?1:.05;ce.position.setXYZ(K,X.x,X.y+X.h+.5,X.z),ce.color.setXYZ(K,ve,ve*.16,ve*.1)}),ce.position.needsUpdate=ce.color.needsUpdate=!0}}}var ta={us:[[-7471,4500,-7443,4500,-7401,4500,-7360,4500,-7318,4500,-7277,4501,-7235,4501,-7193,4501,-7152,4501,-7142,4520,-7133,4529,-7120,4526,-7106,4531,-7093,4529,-7080,4540,-7071,4550,-7059,4564,-7047,4571,-7033,4587,-7030,4606,-7025,4625,-7007,4644,-7004,4657,-7001,4671,-6987,4684,-6972,4699,-6963,4708,-6947,4724,-6936,4735,-6924,4746,-6905,4743,-6905,4727,-6894,4721,-6867,4725,-6848,4729,-6836,4734,-6824,4735,-6810,4728,-6793,4717,-6781,4708,-6780,4694,-6780,4678,-6780,4662,-6779,4634,-6779,4621,-6779,4604,-6778,4589,-6780,4577,-6770,4567,-6753,4561,-6741,4557,-6750,4547,-6744,4534,-6740,4521,-6727,4519,-6712,4517,-6708,4499,-6701,4487,-6719,4467,-6737,4470,-6756,4465,-6765,4456,-6779,4459,-6791,4445,-6801,4440,-6812,4449,-6824,4452,-6837,4445,-6852,4438,-6853,4426,-6872,4434,-6879,4445,-6876,4457,-6885,4449,-6896,4443,-6906,4417,-6914,4404,-6935,4400,-6948,4391,-6962,4388,-6976,4386,-6993,4380,-7006,4383,-7018,4377,-7027,4367,-7036,4348,-7052,4335,-7064,4314,-7078,4294,-7083,4283,-7074,4267,-7061,4265,-7075,4257,-7087,4250,-7104,4233,-7082,4227,-7062,4204,-7055,4194,-7052,4180,-7030,4173,-7013,4177,-7e3,4183,-7009,4198,-7023,4207,-7011,4208,-6998,4196,-6994,4181,-6995,4168,-7040,4163,-7066,4153,-7067,4171,-7097,4155,-7117,4149,-7120,4164,-7131,4172,-7143,4163,-7144,4145,-7177,4133,-7193,4134,-7207,4133,-7227,4129,-7248,4128,-7285,4127,-7302,4122,-7318,4118,-7358,4102,-7378,4088,-7391,4082,-7387,4106,-7392,4122,-7391,4100,-7403,4076,-7415,4067,-7426,4053,-7405,4043,-7396,4033,-7400,4017,-7405,3992,-7408,3979,-7407,3999,-7418,3973,-7426,3961,-7441,3955,-7443,3939,-7458,3932,-7464,3921,-7480,3900,-7492,3894,-7490,3915,-7505,3921,-7523,3928,-7535,3934,-7552,3949,-7547,3971,-7535,3983,-7515,3987,-7507,3998,-7517,3989,-7532,3986,-7547,3978,-7559,3964,-7557,3948,-7541,3928,-7539,3909,-7531,3897,-7518,3882,-7508,3872,-7519,3859,-7504,3850,-7505,3838,-7514,3830,-7529,3813,-7560,3763,-7570,3752,-7581,3743,-7585,3730,-7593,3715,-7600,3726,-7597,3740,-7589,3762,-7579,3776,-7566,3795,-7585,3797,-7580,3809,-7593,3817,-7588,3832,-7601,3832,-7621,3836,-7629,3849,-7620,3862,-7600,3860,-7617,3871,-7628,3877,-7617,3885,-7633,3891,-7624,3901,-7614,3908,-7624,3919,-7615,3932,-7598,3937,-7587,3951,-7601,3957,-7608,3947,-7621,3938,-7635,3939,-7640,3925,-7657,3927,-7649,3916,-7647,3903,-7652,3890,-7654,3874,-7650,3853,-7642,3842,-7657,3844,-7665,3854,-7641,3827,-7633,3814,-7646,3817,-7659,3823,-7677,3826,-7687,3839,-7700,3844,-7715,3840,-7724,3849,-7714,3865,-7702,3878,-7716,3868,-7726,3860,-7731,3840,-7711,3837,-7691,3820,-7665,3813,-7647,3801,-7635,3796,-7626,3785,-7630,3772,-7644,3767,-7679,3794,-7694,3810,-7707,3817,-7692,3803,-7671,3781,-7655,3767,-7630,3757,-7625,3743,-7640,3739,-7645,3727,-7676,3751,-7661,3732,-7650,3725,-7633,3715,-7634,3701,-7646,3703,-7660,3714,-7670,3722,-7701,3732,-7725,3733,-7700,3727,-7677,3718,-7663,3705,-7651,3696,-7640,3689,-7624,3695,-7600,3691,-7594,3677,-7589,3666,-7576,3623,-7556,3588,-7573,3610,-7581,3627,-7589,3657,-7599,3647,-7587,3627,-7582,3611,-7595,3621,-7615,3628,-7615,3615,-7627,3619,-7638,3613,-7648,3603,-7668,3607,-7673,3623,-7672,3603,-7661,3594,-7636,3595,-7621,3599,-7607,3597,-7607,3579,-7598,3590,-7585,3596,-7576,3584,-7578,3565,-7597,3551,-7610,3538,-7628,3537,-7644,3541,-7653,3551,-7674,3543,-7689,3546,-7704,3553,-7660,3533,-7661,3515,-7678,3499,-7707,3515,-7697,3502,-7674,3494,-7646,3499,-7644,3484,-7662,3477,-7673,3471,-7689,3470,-7705,3470,-7725,3461,-7738,3469,-7740,3455,-7752,3445,-7765,3436,-7775,3428,-7786,3415,-7793,3394,-7792,3407,-7801,3391,-7841,3392,-7858,3387,-7884,3372,-7914,3341,-7920,3324,-7923,3336,-7923,3318,-7942,3304,-7959,3300,-7974,3282,-7993,3281,-7994,3267,-8012,3259,-8027,3254,-8046,3252,-8064,3251,-8047,3242,-8058,3229,-8065,3240,-8080,3245,-8077,3230,-8076,3214,-8088,3207,-8092,3194,-8105,3189,-8110,3175,-8119,3167,-8126,3154,-8129,3137,-8137,3117,-8145,3109,-8150,3091,-8150,3073,-8138,3027,-8134,3014,-8125,2979,-8110,2946,-8090,2905,-8056,2856,-8057,2843,-8059,2827,-8053,2807,-8046,2790,-8061,2818,-8062,2832,-8061,2852,-8066,2838,-8073,2852,-8077,2863,-8081,2876,-8082,2864,-8075,2838,-8069,2827,-8023,2721,-8012,2708,-8005,2681,-8004,2657,-8011,2613,-8013,2583,-8022,2574,-8030,2562,-8033,2543,-8048,2523,-8074,2516,-8086,2518,-8101,2513,-8117,2523,-8097,2522,-8106,2534,-8123,2558,-8134,2573,-8157,2589,-8172,2598,-8181,2615,-8187,2643,-8190,2660,-8201,2654,-8208,2670,-8207,2689,-8218,2694,-8229,2687,-8244,2706,-8262,2740,-8272,2750,-8252,2768,-8243,2777,-8245,2790,-8258,2796,-8261,2778,-8274,2771,-8284,2785,-8275,2824,-8266,2849,-8265,2877,-8277,2905,-8329,2945,-8370,2993,-8404,3010,-8431,3006,-8436,2993,-8455,2990,-8480,2977,-8497,2975,-8519,2971,-8532,2968,-8541,2977,-8536,2988,-8550,2998,-8568,3012,-8564,3024,-8575,3017,-8618,3033,-8645,3040,-8624,3043,-8637,3048,-8653,3047,-8668,3040,-8697,3037,-8720,3034,-8699,3043,-8700,3057,-8712,3054,-8725,3040,-8748,3029,-8762,3026,-8800,3023,-8779,3029,-8786,3041,-8792,3056,-8801,3069,-8808,3057,-8812,3042,-8825,3036,-8869,3035,-8882,3041,-8905,3037,-8923,3033,-8944,3022,-8959,3017,-8996,3027,-9005,3035,-9023,3038,-9033,3028,-9041,3014,-9028,3006,-9e3,3006,-8989,3013,-8977,3014,-8982,3001,-8963,2990,-8956,3e3,-8940,3005,-8936,2992,-8946,2979,-8959,2972,-8969,2965,-8958,2949,-8925,2933,-8912,2925,-8902,2914,-8914,2905,-8933,2900,-8939,2910,-8952,2925,-8967,2932,-8979,2933,-8988,2946,-9016,2954,-9005,2943,-9007,2930,-9014,2914,-9030,2926,-9050,2930,-9068,2915,-9100,2919,-9129,2929,-9115,2932,-9124,2946,-9151,2956,-9167,2975,-9182,2975,-9202,2980,-9213,2970,-9226,2956,-9267,2960,-9279,2963,-9295,2971,-9317,2978,-9339,2978,-9370,2977,-9383,2972,-9381,2985,-9379,2998,-9394,2981,-9389,2969,-9410,2967,-9457,2948,-9476,2938,-9453,2955,-9473,2954,-9473,2966,-9483,2975,-9493,2968,-9499,2953,-9489,2937,-9502,2926,-9514,2917,-9527,2896,-9539,2890,-9565,2875,-9585,2864,-9602,2859,-9618,2850,-9601,2863,-9627,2866,-9645,2859,-9656,2868,-9653,2849,-9656,2837,-9677,2842,-9681,2822,-9693,2822,-9709,2816,-9707,2799,-9717,2788,-9738,2787,-9729,2767,-9738,2742,-9748,2732,-9768,2739,-9748,2724,-9752,2705,-9753,2691,-9749,2676,-9744,2649,-9721,2607,-9715,2596,-9728,2594,-9744,2589,-9759,2598,-9780,2604,-9808,2606,-9828,2611,-9838,2618,-9860,2624,-9877,2634,-9901,2640,-9917,2656,-9923,2676,-9930,2688,-9944,2704,-9944,2717,-9950,2729,-9949,2747,-9960,2764,-9976,2773,-9989,2787,-1e4,2805,-10011,2817,-10022,2824,-10033,2843,-10040,2861,-10055,2882,-10064,2897,-10076,2918,-10093,2931,-10102,2940,-10130,2963,-10138,2974,-10151,2977,-10175,2978,-10199,2980,-10216,2983,-10234,2987,-10248,2977,-10261,2975,-10273,2964,-10283,2944,-10288,2931,-10296,2919,-10309,2904,-10326,2900,-10342,2907,-10366,2921,-10385,2929,-10399,2932,-10411,2939,-10422,2948,-10440,2957,-10450,2968,-10462,2985,-10468,2999,-10468,3013,-10483,3045,-10492,3058,-10510,3072,-10527,3081,-10552,3098,-10581,3124,-10602,3140,-10615,3145,-10626,3154,-10635,3168,-10644,3176,-10667,3177,-10689,3177,-10711,3177,-10733,3177,-10755,3178,-10777,3178,-10799,3178,-10821,3178,-10821,3155,-10822,3133,-10857,3133,-10892,3133,-10927,3133,-10963,3133,-10998,3133,-11034,3133,-11069,3133,-11104,3133,-11152,3147,-11199,3162,-11246,3177,-11294,3192,-11341,3206,-11389,3221,-11436,3236,-11484,3251,-11472,3272,-11512,3268,-11541,3266,-11570,3264,-11598,3262,-11627,3260,-11656,3258,-11684,3255,-11713,3253,-11718,3269,-11727,3281,-11726,3294,-11732,3310,-11747,3330,-11779,3354,-11795,3362,-11808,3372,-11826,3376,-11841,3374,-11851,3402,-11883,3402,-11914,3411,-11927,3426,-11941,3434,-11961,3442,-11985,3441,-12005,3447,-12040,3446,-12056,3454,-12063,3467,-12062,3481,-12066,3495,-12063,3508,-12086,3521,-12086,3536,-12102,3548,-12114,3561,-12128,3568,-12134,3579,-12146,3593,-12167,3615,-12188,3633,-12192,3657,-12179,3673,-12188,3694,-12217,3699,-12240,3721,-12241,3737,-12250,3754,-12251,3777,-12239,3779,-12237,3766,-12223,3756,-12212,3748,-12216,3763,-12222,3773,-12233,3790,-12222,3804,-12209,3805,-12172,3803,-12157,3805,-12175,3808,-12188,3807,-12199,3812,-12215,3807,-12234,3814,-12248,3811,-12250,3795,-12252,3783,-12268,3790,-12287,3803,-12300,3799,-12298,3823,-12288,3812,-12299,3828,-12312,3845,-12329,3854,-12343,3868,-12370,3891,-12372,3911,-12382,3937,-12378,3952,-12383,3978,-12411,4010,-12433,4025,-12436,4037,-12437,4049,-12428,4071,-12420,4082,-12413,4097,-12414,4116,-12407,4138,-12412,4162,-12425,4179,-12421,4198,-12435,4212,-12441,4230,-12440,4258,-12454,4281,-12450,4294,-12435,4334,-12420,4342,-12424,4354,-12419,4365,-12413,4406,-12410,4433,-12407,4452,-12404,4465,-12406,4478,-12395,4540,-12393,4558,-12396,4584,-12395,4614,-12367,4618,-12352,4622,-12340,4616,-12322,4615,-12340,4622,-12365,4627,-12390,4627,-12407,4628,-12405,4649,-12391,4653,-12389,4666,-12407,4674,-12411,4686,-12384,4696,-12399,4698,-12411,4704,-12420,4721,-12431,4740,-12438,4766,-12446,4778,-12462,4790,-12470,4815,-12468,4829,-12443,4830,-12417,4824,-12398,4817,-12330,4812,-12316,4815,-12303,4808,-12286,4809,-12274,4801,-12266,4788,-12278,4774,-12305,4755,-12313,4744,-12303,4736,-12292,4742,-12307,4740,-12298,4756,-12281,4766,-12272,4776,-12261,4784,-12262,4771,-12259,4753,-12255,4741,-12260,4728,-12277,4722,-12281,4733,-12296,4724,-12303,4714,-12281,4715,-12263,4714,-12254,4728,-12242,4731,-12237,4753,-12241,4765,-12240,4778,-12233,4790,-12224,4801,-12235,4811,-12249,4813,-12247,4826,-12254,4841,-12266,4845,-12254,4849,-12251,4867,-12258,4878,-12272,4885,-12279,4899,-12226,4899,-12183,4899,-12141,4899,-12098,4899,-12056,4899,-12013,4899,-11970,4899,-11927,4899,-11885,4899,-11842,4899,-11800,4899,-11757,4899,-11714,4899,-11672,4899,-11629,4899,-11587,4899,-11544,4899,-11501,4899,-11458,4899,-11416,4899,-11373,4899,-11331,4899,-11288,4899,-11245,4899,-11203,4899,-11160,4899,-11117,4899,-11075,4899,-11032,4899,-10990,4899,-10947,4899,-10904,4899,-10861,4899,-10819,4899,-10776,4899,-10734,4899,-10691,4899,-10648,4899,-10606,4899,-10563,4899,-10521,4899,-10478,4899,-10435,4899,-10392,4899,-10350,4899,-10307,4899,-10265,4899,-10222,4899,-10179,4899,-10137,4899,-10094,4899,-10051,4899,-10009,4899,-9966,4899,-9924,4899,-9881,4899,-9838,4899,-9796,4899,-9753,4899,-9710,4899,-9668,4899,-9625,4899,-9582,4899,-9540,4899,-9516,4899,-9516,4920,-9515,4937,-9494,4935,-9486,4926,-9484,4912,-9481,4900,-9471,4886,-9462,4874,-9441,4870,-9406,4866,-9385,4861,-9371,4853,-9356,4854,-9338,4862,-9326,4863,-9305,4862,-9284,4857,-9258,4846,-9246,4837,-9235,4828,-9217,4834,-9200,4830,-9186,4820,-9165,4811,-9152,4806,-9139,4806,-9122,4811,-9104,4819,-9092,4821,-9080,4813,-9061,4811,-9032,4810,-9009,4812,-8999,4802,-8978,4802,-8955,4800,-8927,4802,-8906,4809,-8890,4816,-8861,4826,-8838,4830,-8816,4823,-8799,4816,-8775,4806,-8749,4796,-8721,4785,-8692,4774,-8667,4764,-8650,4757,-8623,4746,-8604,4738,-8584,4730,-8565,4722,-8546,4714,-8527,4706,-8507,4698,-8488,4690,-8483,4677,-8478,4664,-8467,4654,-8456,4646,-8444,4650,-8419,4655,-8412,4637,-8409,4623,-8398,4608,-8376,4611,-8362,4612,-8348,4602,-8359,4582,-8340,4573,-8318,4563,-8292,4552,-8276,4545,-8255,4535,-8251,4520,-8249,4508,-8245,4492,-8241,4474,-8237,4457,-8233,4439,-8228,4419,-8224,4402,-8220,4382,-8214,4357,-8231,4326,-8241,4307,-8249,4274,-8255,4262,-8275,4249,-8287,4239,-8300,4233,-8311,4225,-8314,4198,-8303,4183,-8287,4175,-8269,4168,-8244,4168,-8221,4178,-8197,4189,-8176,4199,-8151,4210,-8128,4221,-8103,4225,-8068,4230,-8025,4237,-8003,4244,-7976,4254,-7945,4265,-7917,4275,-7904,4280,-7891,4291,-7901,4300,-7907,4311,-7906,4328,-7917,4347,-7900,4353,-7885,4358,-7872,4362,-7846,4363,-7822,4363,-7788,4363,-7760,4363,-7727,4363,-7707,4363,-7682,4363,-7670,4378,-7659,4392,-7646,4406,-7625,4421,-7615,4430,-7602,4436,-7588,4442,-7540,4477,-7518,4490,-7500,4497,-7486,4500,-7471,4500,-7471,4500],[-7251,4099,-7229,4102,-7215,4105,-7200,4104,-7234,4089,-7256,4083,-7268,4079,-7319,4065,-7362,4060,-7377,4059,-7390,4057,-7380,4064,-7393,4060,-7396,4073,-7376,4083,-7364,4088,-7349,4092,-7328,4092,-7311,4096,-7283,4097,-7263,4099,-7237,4112,-7251,4099,-7251,4099],[-6819,4433,-6831,4432,-6830,4446,-6819,4436,-6819,4433],[-7554,3524,-7568,3521,-7554,3528,-7549,3548,-7551,3574,-7545,3556,-7551,3528,-7554,3524],[-11835,3339,-11847,3336,-11856,3344,-11839,3342,-11835,3339],[-12278,4867,-12290,4866,-12278,4867,-12278,4867],[-12257,4816,-12253,4803,-12237,4799,-12249,4798,-12260,4805,-12269,4817,-12267,4835,-12254,4832,-12269,4824,-12257,4816,-12257,4816]],br:[[-6688,122,-6662,99,-6643,82,-6619,76,-6600,81,-6581,94,-6564,97,-6552,84,-6555,69,-6541,79,-6526,93,-6510,111,-6491,122,-6473,125,-6458,137,-6441,145,-6420,153,-6407,177,-6401,193,-6384,198,-6368,205,-6346,214,-6337,234,-6359,243,-6392,245,-6403,258,-6404,280,-6414,301,-6422,321,-6423,349,-6428,366,-6457,390,-6467,401,-6482,423,-6467,424,-6453,414,-6426,414,-6412,407,-6402,393,-6375,393,-6360,392,-6338,394,-6314,376,-6297,359,-6276,367,-6274,394,-6261,404,-6247,414,-6215,410,-6182,420,-6156,429,-6137,443,-6121,451,-6104,452,-6091,469,-6074,477,-6063,489,-6063,508,-6074,520,-6058,519,-6041,521,-6024,526,-6010,519,-5999,508,-6001,491,-6003,474,-6013,460,-5996,450,-5974,442,-5974,423,-5962,402,-5960,382,-5973,367,-5983,346,-5987,328,-5995,309,-6e3,277,-5996,259,-5989,236,-5976,227,-5974,212,-5975,196,-5967,180,-5954,170,-5938,153,-5923,138,-5897,130,-5882,120,-5869,128,-5851,129,-5851,144,-5838,153,-5823,156,-5803,152,-5795,165,-5780,170,-5760,170,-5741,191,-5719,198,-5704,194,-5684,188,-5662,192,-5645,193,-5623,189,-5602,184,-5592,198,-5602,216,-5614,226,-5602,239,-5594,252,-5573,241,-5538,244,-5519,255,-5501,259,-5488,245,-5472,244,-5462,233,-5443,221,-5423,215,-5394,223,-5379,235,-5356,226,-5337,232,-5323,221,-5301,218,-5287,227,-5270,236,-5258,253,-5245,286,-5236,305,-5227,324,-5216,337,-5200,365,-5188,383,-5177,399,-5156,423,-5133,422,-5122,409,-5108,367,-5105,328,-5099,308,-5083,265,-5079,248,-5068,221,-5058,200,-5046,183,-5031,180,-5005,173,-4988,142,-4991,127,-4994,112,-5007,101,-5029,84,-5046,64,-5058,42,-5076,22,-5091,16,-5110,-3,-5128,-8,-5140,-39,-5155,-55,-5170,-76,-5172,-102,-5192,-118,-5198,-137,-5223,-136,-5256,-151,-5231,-156,-5195,-159,-5165,-140,-5130,-122,-5103,-103,-5090,-94,-5092,-112,-5083,-131,-5079,-149,-5068,-164,-5064,-182,-5040,-201,-5026,-192,-5012,-186,-4990,-187,-4972,-193,-4932,-173,-4940,-197,-4946,-219,-4955,-252,-4964,-266,-4946,-250,-4941,-234,-4921,-192,-4899,-183,-4871,-149,-4853,-157,-4835,-148,-4848,-132,-4845,-115,-4831,-104,-4820,-83,-4807,-71,-4788,-69,-4773,-71,-4756,-67,-4742,-77,-4727,-65,-4713,-75,-4694,-74,-4677,-84,-4662,-97,-4642,-103,-4622,-103,-4605,-110,-4578,-125,-4564,-135,-4546,-136,-4535,-157,-4533,-172,-4518,-151,-4503,-151,-4483,-167,-4472,-179,-4455,-195,-4458,-211,-4471,-224,-4452,-219,-4439,-227,-4452,-241,-4459,-257,-4464,-276,-4472,-314,-4444,-294,-4438,-274,-4431,-254,-4411,-249,-4419,-270,-4401,-264,-4386,-259,-4373,-252,-4345,-250,-4323,-239,-4294,-246,-4268,-259,-4225,-279,-4200,-281,-4172,-281,-4148,-292,-4132,-294,-4088,-287,-4047,-280,-4024,-281,-3997,-286,-3977,-299,-3961,-306,-3935,-320,-3902,-339,-3890,-350,-3869,-365,-3848,-372,-3836,-388,-3805,-422,-3779,-440,-3763,-459,-3730,-471,-3718,-491,-3696,-494,-3675,-505,-3659,-510,-3639,-508,-3616,-509,-3598,-505,-3555,-513,-3539,-525,-3524,-557,-3514,-592,-3509,-618,-3499,-639,-3493,-679,-3488,-700,-3481,-729,-3486,-753,-3487,-769,-3484,-787,-3489,-809,-3497,-841,-3516,-893,-3534,-923,-3560,-954,-3576,-970,-3589,-985,-3606,-1008,-3622,-1022,-3640,-1048,-3664,-1059,-3677,-1067,-3694,-1082,-3709,-1105,-3718,-1119,-3732,-1138,-3732,-1122,-3744,-1139,-3747,-1165,-3769,-1210,-3796,-1248,-3824,-1284,-3840,-1297,-3853,-1276,-3866,-1264,-3879,-1278,-3883,-1303,-3896,-1327,-3907,-1348,-3899,-1361,-3904,-1376,-3903,-1399,-3906,-1465,-3901,-1494,-3900,-1525,-3894,-1556,-3889,-1584,-3896,-1619,-3906,-1650,-3912,-1676,-3916,-1704,-3922,-1732,-3917,-1764,-3928,-1785,-3941,-1792,-3965,-1825,-3974,-1864,-3974,-1885,-3970,-1928,-3973,-1945,-3984,-1965,-4e3,-1974,-4014,-1997,-4020,-2021,-4032,-2043,-4039,-2057,-4060,-2078,-4079,-2091,-4096,-2124,-4105,-2150,-4099,-2192,-4112,-2208,-4158,-2224,-4198,-2258,-4199,-2274,-4204,-2295,-4258,-2294,-4283,-2297,-4302,-2294,-4307,-2277,-4323,-2275,-4320,-2294,-4337,-2300,-4353,-2305,-4374,-2307,-4390,-2310,-4368,-2301,-4386,-2291,-4405,-2294,-4437,-2300,-4464,-2306,-4467,-2321,-4495,-2338,-4521,-2358,-4542,-2369,-4553,-2381,-4584,-2376,-4663,-2411,-4687,-2424,-4714,-2449,-4759,-2478,-4783,-2495,-4799,-2504,-4802,-2524,-4820,-2542,-4840,-2527,-4848,-2544,-4865,-2544,-4851,-2552,-4854,-2582,-4862,-2618,-4875,-2627,-4865,-2641,-4868,-2661,-4862,-2688,-4860,-2706,-4860,-2726,-4864,-2756,-4861,-2783,-4862,-2808,-4869,-2831,-4880,-2844,-4902,-2870,-4927,-2887,-4950,-2908,-4975,-2936,-5004,-2980,-5030,-3043,-5062,-3090,-5075,-3107,-5092,-3126,-5115,-3148,-5146,-3170,-5180,-3190,-5192,-3199,-5204,-3212,-5206,-3191,-5189,-3187,-5168,-3178,-5145,-3156,-5127,-3148,-5117,-3134,-5116,-3112,-5098,-3109,-5094,-3090,-5077,-3081,-5072,-3043,-5055,-3032,-5093,-3037,-5104,-3026,-5123,-3012,-5116,-3036,-5129,-3059,-5128,-3075,-5146,-3091,-5151,-3111,-5172,-3124,-5193,-3134,-5199,-3149,-5212,-3170,-5220,-3189,-5217,-3209,-5227,-3232,-5251,-3288,-5265,-3314,-5276,-3327,-5292,-3340,-5337,-3374,-5352,-3368,-5353,-3350,-5353,-3317,-5339,-3301,-5321,-3282,-5316,-3268,-5336,-3258,-5349,-3250,-5365,-3230,-5375,-3210,-5388,-3199,-5410,-3190,-5437,-3175,-5448,-3162,-5459,-3149,-5490,-3139,-5504,-3128,-5526,-3122,-5535,-3109,-5545,-3096,-5560,-3085,-5576,-3099,-5595,-3108,-5600,-3084,-5610,-3071,-5641,-3045,-5672,-3019,-5694,-3010,-5712,-3015,-5721,-3028,-5738,-3028,-5755,-3026,-5740,-3003,-5730,-2986,-5709,-2972,-5694,-2959,-5677,-2942,-5667,-2929,-5657,-2914,-5639,-2900,-5632,-2885,-5610,-2865,-5602,-2853,-5591,-2840,-5573,-2839,-5573,-2820,-5558,-2812,-5541,-2804,-5524,-2790,-5506,-2784,-5491,-2771,-5483,-2755,-5466,-2753,-5448,-2746,-5433,-2742,-5420,-2729,-5404,-2724,-5384,-2712,-5376,-2698,-5373,-2681,-5372,-2644,-5367,-2629,-5375,-2608,-5387,-2575,-5401,-2558,-5415,-2552,-5433,-2557,-5450,-2561,-5461,-2543,-5447,-2522,-5445,-2507,-5441,-2487,-5431,-2453,-5428,-2431,-5432,-2413,-5437,-2397,-5453,-2385,-5472,-2385,-5493,-2395,-5508,-2400,-5529,-2400,-5544,-2387,-5546,-2369,-5554,-2352,-5553,-2336,-5556,-2315,-5562,-2296,-5563,-2274,-5571,-2259,-5575,-2241,-5591,-2231,-5607,-2228,-5625,-2227,-5640,-2209,-5655,-2214,-5670,-2223,-5694,-2227,-5714,-2222,-5733,-2222,-5757,-2218,-5772,-2210,-5788,-2214,-5798,-2201,-5795,-2185,-5792,-2170,-5794,-2155,-5787,-2136,-5783,-2113,-5786,-2092,-5789,-2075,-5799,-2059,-5803,-2042,-5812,-2029,-5807,-2011,-5789,-2002,-5803,-1983,-5807,-1962,-5797,-1942,-5788,-1923,-5780,-1908,-5773,-1892,-5772,-1873,-5764,-1848,-5757,-1828,-5759,-1812,-5766,-1795,-5778,-1767,-5783,-1751,-5799,-1751,-5821,-1736,-5835,-1728,-5842,-1708,-5846,-1691,-5848,-1670,-5835,-1649,-5834,-1634,-5850,-1633,-5896,-1631,-5943,-1630,-5983,-1628,-6018,-1627,-6021,-1590,-6022,-1574,-6024,-1548,-6038,-1532,-6053,-1514,-6027,-1509,-6030,-1462,-6037,-1442,-6046,-1426,-6043,-1410,-6042,-1394,-6051,-1379,-6072,-1367,-6091,-1356,-6108,-1349,-6141,-1353,-6158,-1352,-6179,-1353,-6194,-1341,-6210,-1324,-6226,-1314,-6253,-1306,-6269,-1300,-6284,-1295,-6296,-1285,-6307,-1267,-6325,-1271,-6347,-1260,-6369,-1248,-6394,-1253,-6426,-1248,-6442,-1244,-6451,-1225,-6469,-1215,-6483,-1203,-6499,-1198,-6504,-1183,-6518,-1175,-6521,-1158,-6532,-1144,-6537,-1129,-6537,-1111,-6534,-1089,-6540,-1071,-6545,-1051,-6531,-1025,-6532,-1003,-6531,-987,-6540,-971,-6556,-980,-6571,-977,-6593,-979,-6626,-983,-6648,-989,-6673,-998,-6711,-1027,-6728,-1032,-6742,-1039,-6758,-1051,-6772,-1068,-6799,-1067,-6816,-1079,-6827,-1093,-6840,-1102,-6862,-1111,-6878,-1104,-6900,-1099,-6923,-1096,-6946,-1095,-6967,-1095,-6984,-1093,-7007,-1098,-7022,-1105,-7039,-1106,-7053,-1095,-7064,-1084,-7064,-1059,-7064,-1036,-7064,-1018,-7064,-997,-7059,-977,-7059,-954,-7076,-957,-7088,-967,-7104,-982,-7124,-997,-7161,-1001,-7189,-1001,-7214,-1001,-7217,-984,-7227,-969,-7238,-951,-7260,-945,-7281,-941,-7301,-941,-7321,-941,-7309,-927,-7297,-912,-7307,-888,-7320,-872,-7336,-857,-7344,-843,-7355,-830,-7361,-814,-7372,-798,-7372,-783,-7390,-766,-7396,-751,-7385,-735,-7372,-726,-7381,-708,-7376,-691,-7350,-668,-7332,-658,-7318,-653,-7314,-634,-7320,-616,-7316,-593,-7307,-579,-7298,-563,-7292,-530,-7289,-512,-7270,-507,-7247,-490,-7235,-479,-7208,-464,-7194,-455,-7167,-449,-7144,-444,-7124,-439,-7097,-435,-7086,-423,-7072,-416,-7053,-417,-7034,-419,-7018,-430,-7e3,-433,-6991,-400,-6985,-366,-6980,-336,-6973,-302,-6967,-267,-6960,-231,-6955,-202,-6951,-178,-6948,-162,-6944,-142,-6942,-125,-6945,-109,-6952,-95,-6958,-80,-6959,-64,-6967,-48,-6983,-38,-7004,-20,-7007,2,-7007,19,-7006,45,-6999,59,-6981,61,-6964,66,-6947,73,-6933,66,-6917,64,-6917,80,-6922,96,-6936,106,-6952,106,-6972,106,-6985,131,-6985,154,-6985,171,-6965,174,-6947,176,-6932,172,-6912,172,-6891,172,-6868,172,-6844,172,-6824,172,-6824,190,-6808,186,-6793,175,-6771,192,-6761,204,-6746,212,-6732,203,-6721,184,-6712,170,-6709,140,-6709,121,-6688,122,-6688,122],[-4963,-23,-4940,-21,-4921,-16,-4879,-22,-4859,-23,-4839,-30,-4847,-53,-4852,-69,-4855,-85,-4862,-99,-4873,-113,-4883,-128,-4893,-148,-4909,-150,-4923,-160,-4941,-155,-4959,-171,-4975,-176,-4991,-176,-5007,-170,-5034,-176,-5051,-179,-5062,-164,-5072,-137,-5073,-113,-5058,-110,-5078,-101,-5078,-69,-5070,-53,-5069,-36,-5046,-16,-5025,-12,-4963,-23,-4963,-23],[-4974,27,-4984,1,-5e3,-3,-5029,3,-5027,23,-4988,30,-4974,27],[-5043,14,-5063,5,-5061,21,-5045,33,-5042,56,-5034,38,-5043,14,-5043,14],[-5183,-143,-5180,-120,-5168,-109,-5168,-86,-5155,-65,-5126,-54,-5116,-67,-5128,-102,-5146,-121,-5164,-134,-5183,-143,-5183,-143]],st:[[-11472,3272,-11452,3303,-11470,3336,-11453,3369,-11444,3403,-11413,3426,-11447,3471,-11461,3508,-11467,3545,-11471,3581,-11457,3615,-11424,3601,-11404,3639,-11405,3700,-11333,3700,-11254,3700,-11141,3700,-11049,3700,-10963,3700,-10904,3700,-10904,3555,-10904,3452,-10905,3400,-10905,3133,-10905,3133],[-8561,3498,-8547,3433,-8536,3375,-8519,3287,-8501,3252,-8506,3214,-8512,3173,-8509,3136,-8500,3100,-8438,3069,-8344,3064,-8270,3060,-8221,3057,-8195,3083,-8160,3073,-8144,3071],[-8840,3037,-8842,3087,-8844,3123,-8847,3189,-8837,3275,-8823,3389,-8814,3458,-8820,3500,-8766,3500,-8686,3499,-8640,3499,-8583,3499,-8547,3498,-8498,3499,-8432,3499,-8362,3499,-8311,3500,-8335,3474,-8300,3447,-8274,3421,-8246,3388,-8220,3363,-8192,3337,-8165,3309,-8143,3277,-8120,3247,-8111,3211,-8089,3203],[-8682,4176,-8579,4176,-8512,4176,-8480,4149,-8480,4030,-8481,3993,-8481,3955,-8482,3911,-8495,3878,-8535,3873,-8561,3844,-8591,3816,-8627,3806,-8659,3792,-8701,3792,-8738,3794,-8783,3788,-8798,3820,-8774,3848,-8749,3874,-8763,3910,-8753,3965,-8753,4e3,-8753,4046,-8753,4149,-8752,4171],[-10205,4e3,-10113,4e3,-10076,4e3,-9981,4e3,-9883,4e3,-9825,4e3,-9725,4e3,-9630,4e3,-9579,4e3,-9531,4e3,-9493,3989,-9511,3957,-9489,3929,-9461,3874,-9461,3804,-9462,3732,-9551,3700,-9622,3700,-9682,3700,-9761,3700,-9835,3700,-9928,3700,-9965,3700,-10020,3700,-10074,3700,-10149,3700,-10204,3699,-10204,3699],[-7070,4306,-7096,4333,-7099,4384,-7103,4466,-7108,4531,-7108,4531],[-7122,4171,-7180,4201,-7253,4203,-7301,4204,-7343,4205,-7339,4243,-7246,4273,-7174,4271,-7129,4270,-7090,4289,-7082,4287],[-9201,4671,-9229,4607,-9264,4593,-9289,4562,-9276,4529,-9275,4494,-9257,4460,-9223,4445,-9190,4427,-9158,4403,-9128,4384,-9195,4350,-9275,4350,-9317,4350,-9397,4350,-9462,4350,-9574,4350,-9645,4350,-9645,4454,-9645,4530,-9677,4552,-9658,4583,-9660,4622,-9675,4658,-9676,4693,-9684,4729,-9690,4769,-9707,4805,-9714,4840,-9715,4875,-9723,4900],[-7551,3969,-7513,3990,-7482,4013,-7506,4042,-7517,4078,-7497,4109,-7470,4136,-7391,4100,-7405,4069],[-8432,3499,-8402,3530,-8377,3556,-8337,3564,-8299,3577,-8263,3607,-8225,3613,-8191,3630,-8168,3659,-8118,3657,-8070,3656,-8029,3654,-7951,3654,-7851,3654,-7730,3654,-7692,3654,-7638,3655,-7587,3655,-7587,3655],[-7854,3385,-7887,3413,-7925,3445,-7967,3480,-8016,3481,-8080,3482,-8106,3506,-8162,3517,-8229,3520,-8266,3512,-8311,3500,-8311,3500],[-9656,4594,-9732,4593,-9799,4594,-9841,4594,-9932,4594,-10001,4594,-10065,4594,-10156,4594,-10200,4594,-10305,4595,-10367,4595,-10404,4595,-10404,4837,-10405,4900,-10405,4900],[-9462,3700,-9462,3650,-9455,3610,-9449,3573,-9444,3512,-9445,3469,-9447,3419,-9449,3364,-9483,3374,-9513,3394,-9554,3388,-9594,3389,-9630,3376,-9668,3391,-9704,3384,-9744,3382,-9784,3386,-9812,3408,-9849,3406,-9886,3416,-9921,3434,-9958,3442,-9993,3458,-1e4,3650,-10044,3650,-10108,3650,-10162,3650,-10225,3650,-10300,3650,-10300,3700,-10300,3700],[-7976,4227,-7887,4200,-7800,4200,-7713,4200,-7675,4200,-7635,4200,-7574,4200,-7536,4200,-7505,4175,-7490,4144,-7470,4136],[-7542,3980,-7579,3972,-7657,3972,-7699,3972,-7753,3972,-7838,3972,-7948,3972,-8008,3972,-8052,3972,-8052,4064,-8052,4198,-8052,4198],[-9645,4350,-9644,4312,-9659,4279,-9695,4272,-9731,4287,-9768,4284,-9813,4282,-9847,4295,-9890,4300,-9957,4300,-10012,4300,-10089,4300,-10163,4300,-10249,4300,-10300,4300,-10405,4300,-10406,4487,-10404,4575,-10404,4595],[-9449,3364,-9412,3355,-9404,3302,-9404,3199,-9380,3170,-9366,3136,-9352,3102,-9363,3068,-9377,3033,-9382,2992,-9384,2969],[-10653,3178,-10543,3200,-10453,3200,-10372,3200,-10307,3200,-10307,3304,-10305,3375,-10304,3525,-10304,3562,-10304,3632,-10300,3650],[-10405,4300,-10405,4100,-10405,4100],[-10905,4100,-10818,4100,-10763,4100,-10645,4100,-10572,4100,-10486,4100,-10405,4100,-10304,4100,-10256,4100,-10205,4100,-10205,4e3,-10205,3930,-10205,3805,-10204,3699,-10270,3700,-10373,3700,-10434,3699,-10500,3699,-10620,3699,-10687,3699,-10742,3700,-10825,3700,-10904,3700,-10904,3750,-10904,3816,-10906,3872,-10905,4050,-10905,4100,-10954,4100,-11005,4100,-11071,4100,-11105,4138,-11105,4200,-11105,4258,-11104,4366,-11105,4412,-11105,4462,-11105,4500,-11040,4499,-10980,4500,-10910,4501,-10827,4500,-10714,4500,-10657,4499,-10593,4499,-10537,4500,-10447,4500,-10406,4500,-10406,4500],[-7180,4201,-7179,4160,-7186,4132],[-7366,4098,-7354,4143,-7349,4205,-7349,4205],[-9531,4e3,-9556,4026,-9576,4059,-9517,4058,-9459,4057,-9403,4057,-9357,4058,-9264,4059,-9209,4060,-9173,4061,-9142,4038,-9149,4004,-9128,3967,-9101,3943,-9071,3916,-9041,3896,-9018,3864,-9037,3834,-9013,3806,-8980,3788,-8952,3764,-8952,3729,-8929,3699,-8916,3667,-8945,3646,-8960,3612,-9038,3600,-9011,3627,-9140,3650,-9256,3650,-9307,3650,-9387,3650,-9462,3650,-9462,3650],[-7948,3972,-7949,3921,-7914,3941,-7878,3962,-7842,3955,-7804,3964,-7775,3942,-7811,3931,-7846,3911,-7880,3887,-7909,3866,-7948,3846,-7981,3831,-8001,3799,-8025,3773,-8047,3742,-8086,3743,-8122,3724,-8168,3720,-8199,3745,-8229,3767,-8246,3798,-8257,3831,-8229,3858,-8214,3890,-8178,3892,-8168,3927,-8127,3939,-8094,3961,-8076,3995,-8060,4032,-8052,4064],[-9142,4038,-9112,4067,-9094,4101,-9107,4137,-9065,4147,-9034,4165,-9017,4196,-9043,4228,-8967,4251,-8879,4249,-8809,4250,-8780,4249],[-8803,3780,-8826,3746,-8842,3715,-8880,3719,-8917,3707,-8913,3698],[-8973,3600,-8996,3572,-9017,3542,-9021,3503,-9045,3474,-9066,3438,-9095,3414,-9103,3376,-9123,3344,-9112,3305,-9195,3301,-9251,3301,-9307,3302,-9404,3302,-9404,3302],[-12421,4200,-12366,4200,-12315,4201,-12263,4200,-12216,4201,-12145,4200,-12104,4199,-12033,4199,-12e3,4075,-12e3,4007,-12e3,3933,-11991,3893,-11949,3865,-11908,3836,-11850,3795,-11805,3763,-11738,3713,-11625,3628,-11541,3563,-11463,3500,-11463,3500],[-7505,3845,-7543,3845,-7579,3965,-7579,3972],[-9122,4350,-9115,4315,-9106,4274,-9071,4263,-9064,4251],[-9576,4059,-9583,4098,-9595,4134,-9612,4168,-9622,4203,-9641,4234,-9645,4249],[-8482,3911,-8444,3911,-8423,3883,-8385,3875,-8347,3868,-8305,3870,-8272,3856,-8260,3842],[-8197,3754,-8235,3727,-8272,3712,-8297,3686,-8331,3671,-8368,3660,-8427,3659,-8484,3661,-8529,3663,-8583,3662,-8633,3665,-8711,3664,-8785,3663,-8855,3650,-8900,3650,-8942,3650,-8942,3650],[-7524,3803,-7562,3799,-7567,3795],[-7712,3893,-7746,3908,-7772,3932,-7772,3932],[-8345,4173,-8436,4171,-8481,4170,-8481,4170],[-8500,3100,-8550,3100,-8589,3099,-8652,3099,-8700,3100,-8760,3100,-8740,3067,-8749,3032,-8752,3028],[-8759,4510,-8785,4534,-8781,4571,-8810,4592,-8850,4600,-8909,4614,-9012,4634,-9042,4657,-9042,4657],[-9031,3500,-8949,3499,-8893,3499,-8820,3500,-8820,3500],[-8953,3018,-8972,3049,-8977,3090,-9034,3100,-9083,3100,-9164,3100,-9155,3135,-9140,3171,-9116,3198,-9098,3230,-9103,3265,-9113,3298,-9117,3300],[-11105,4447,-11132,4472,-11170,4456,-11211,4452,-11247,4448,-11284,4442,-11313,4477,-11350,4495,-11369,4525,-11381,4560,-11420,4554,-11457,4564,-11441,4598,-11442,4639,-11464,4667,-11495,4686,-11520,4714,-11553,4730,-11573,4764,-11605,4798,-11605,4900,-11605,4900],[-7246,4273,-7243,4308,-7238,4348,-7218,4381,-7203,4413,-7180,4440,-7163,4475,-7150,4501],[-7334,4501,-7337,4466,-7331,4427,-7341,4393,-7340,4357,-7328,4290,-7326,4275],[-12355,4626,-12317,4619,-12281,4596,-12264,4561,-12227,4554,-12191,4565,-12153,4573,-12118,4561,-12069,4572,-12028,4572,-11980,4585,-11926,4594,-11840,4600,-11750,4600,-11692,4600,-11659,4578,-11668,4531,-11686,4498,-11710,4467,-11722,4429,-11693,4402,-11703,4200,-11762,4200,-11860,4199,-11921,4199,-12e3,4200,-12e3,4200],[-8368,3660,-8328,3660,-8270,3659,-8193,3659,-8168,3659],[-11405,3700,-11405,3776,-11405,3815,-11405,3868,-11405,4010,-11404,4077,-11404,4199,-11288,4200,-11219,4200,-11147,4200,-11105,4200,-11105,4200],[-11703,4900,-11703,4837,-11704,4752,-11704,4641,-11692,4600,-11692,4600],[-11404,4199,-11447,4200,-11503,4200,-11637,4200,-11703,4200,-11703,4200]],fr:[[4032,-1032,3952,-1090,3843,-1129,3783,-1127,3747,-1157,3678,-1160,3531,-1144,3456,-1152,3428,-1016,3394,-969,3276,-923,3219,-893,3156,-876,3116,-859,3074,-834,3020,-708,2962,-652,2942,-594,2952,-542,2934,-450,2975,-445,3012,-409,3050,-357,3074,-303,3047,-241,3081,-170,3042,-114,3187,-103,3390,-95,3770,-310,3777,-368,3920,-468,3920,-468],[-1702,2142,-1475,2150,-1422,2231,-1389,2369,-1250,2477,-1203,2603,-1139,2688,-1055,2699,-974,2686,-879,2712,-882,2766,-869,2588,-1197,2593,-1194,2337,-1288,2329,-1312,2277,-1293,2133,-1685,2133,-1706,2100],[-13054,5480,-12998,5528,-13001,5592,-13171,5655,-13273,5769,-13335,5841,-13427,5886,-13495,5927,-13547,5979,-13648,5946,-13745,5891,-13834,5956,-13904,6e3,-14001,6028,-14100,6031,-14099,6600,-14099,6971,-14099,6971],[-6714,4514,-6779,4570,-6779,4707,-6823,4735,-6891,4719,-6924,4745,-7e3,4669,-7030,4591,-7066,4546,-7108,4531,-7151,4501,-7335,4501,-7487,4500,-7532,4482,-7638,4410,-7682,4363,-7774,4363,-7872,4362,-7917,4347,-7892,4296,-8025,4237,-8128,4221,-8244,4167,-8303,4183,-8290,4243,-8243,4298,-8214,4357,-8234,4444,-8255,4535,-8359,4582,-8389,4612,-8414,4651,-8461,4644,-8488,4690,-8565,4722,-8646,4755,-8744,4794,-8838,4830,-8927,4802,-9083,4827,-9164,4814,-9261,4845,-9363,4861,-9433,4867,-9482,4939,-9516,4900,-9723,4900,-10065,4900,-10405,4900,-10705,4900,-11005,4900,-11300,4900,-11605,4900,-11703,4900,-12e3,4900,-12284,4900,-12284,4900],[-9714,2587,-9824,2606,-9902,2637,-9930,2684,-9952,2754,-10011,2811,-10046,2870,-10096,2938,-10166,2978,-10248,2976,-10311,2897,-10394,2927,-10446,2957,-10471,3012,-10504,3064,-10563,3108,-10614,3140,-10651,3175,-10824,3175,-10824,3134,-10904,3134,-11102,3133,-11331,3204,-11481,3252,-11599,3261,-11713,3253,-11713,3253],[4910,4640,4859,4656,4870,4708,4806,4774,4731,4772,4647,4839,4704,4915,4755,5045,4858,4988,4870,5060,5077,5169,5233,5172,5453,5103,5572,5062,5678,5104,5836,5106,5964,5055,5993,5084,6134,5080,6159,5127,5997,5196,6093,5245,6170,5298,6098,5366,6144,5401,6518,5435,6567,5460,6817,5497,6907,5538,7086,5517,7118,5413,7223,5438,7351,5404,7342,5349,7439,5355,7689,5449,7652,5418,7780,5340,8003,5087,8057,5139,8195,5081,8338,5107,8394,5089,8442,5031,8511,5012,8554,4969,8683,4983,8736,4922,8660,4855,8577,4846,8572,4745,8516,4700,8318,4733,8246,4554,8195,4532,7997,4492,8087,4318,8018,4292,8026,4235,7965,4250,7914,4286,7766,4296,7600,4299,7421,4330,7364,4309,7349,4250,7184,4285,7119,4270,7096,4227,7039,4208,6907,4138,6863,4067,6798,4114,6671,4117,6651,4199,6602,4199,6610,4300,6490,4373,6319,4365,6201,4350,6106,4441,6024,4478,5869,4550,5593,4500,5597,4131,5546,4126,5475,4204,5408,4232,5294,4212,5250,4178,5250,4178],[7096,4227,7042,4152,7116,4114,7187,4139,7305,4087,7178,4015,7101,4024,7060,4022,7067,4096,6933,4073,6901,4009,6854,3953,6770,3958,6744,3914,6818,3890,6839,3816,6783,3715,6707,3736,6652,3736,6654,3797,6522,3840,6417,3889,6352,3936,6238,4005,6188,4108,6046,4122,6008,4143,5997,4222,5863,4275,5779,4217,5693,4183,5709,4132,5597,4131,5597,4131],[14103,-912,14102,-586,14100,-260,14100,-260],[12497,-889,12509,-939,12509,-939],[10966,201,10983,134,11052,77,11116,98,11180,90,11238,141,11286,150,11381,122,11462,143,11513,282,11552,317,11587,431,11701,431,11788,414,11788,414],[-6696,-5490,-6756,-5487,-6863,-5487,-6863,-5264,-6863,-5264],[-6857,-5230,-6950,-5214,-7192,-5201,-7233,-5143,-7231,-5068,-7297,-5074,-7333,-5038,-7341,-4932,-7265,-4888,-7233,-4824,-7245,-4774,-7192,-4688,-7155,-4556,-7166,-4497,-7122,-4478,-7179,-4421,-7146,-4379,-7192,-4341,-7215,-4225,-7175,-4205,-7192,-4083,-7168,-3981,-7141,-3892,-7081,-3855,-7112,-3758,-7112,-3666,-7036,-3601,-7039,-3517,-6982,-3419,-6981,-3327,-7053,-3136,-6992,-3034,-7002,-2937,-6966,-2846,-6900,-2752,-6829,-2690,-6859,-2651,-6842,-2452,-6733,-2403,-6698,-2299,-6627,-2183,-6496,-2208,-6438,-2280,-6399,-2199,-6285,-2203,-6085,-2388,-6003,-2403,-5881,-2477,-5778,-2516,-5763,-2560,-5862,-2712,-5761,-2740,-5649,-2755,-5569,-2739,-5479,-2662,-5463,-2574,-5413,-2555,-5363,-2612,-5365,-2692,-5449,-2747,-5516,-2788,-5629,-2885,-5762,-3022,-5788,-3102,-5814,-3204,-5813,-3304,-5843,-3391,-5843,-3391],[-7037,-1835,-6986,-1809,-6959,-1758,-6910,-1826,-6897,-1898,-6844,-1940,-6876,-2037,-6822,-2149,-6783,-2287,-6711,-2274,-6711,-2274],[3074,-834,3035,-824,2900,-841,2845,-916,2867,-961,2850,-1079,2837,-1179,2934,-1236,2970,-1326,2894,-1325,2852,-1270,2815,-1227,2739,-1213,2716,-1161,2655,-1193,2575,-1178,2542,-1133,2478,-1124,2431,-1126,2391,-1093,2346,-1087,2284,-1102,2240,-1099,2221,-989,2188,-952,2180,-891,2195,-831,2175,-792,2173,-729,2051,-730,2009,-694,1942,-716,1917,-774,1846,-785,1747,-807,1709,-754,1657,-662,1633,-588,1338,-586,1274,-597,1232,-610,1232,-610],[1218,-579,1247,-525,1299,-478,1360,-450,1415,-451,1458,-497,1517,-434,1575,-386,1601,-354,1597,-271,1641,-174,1686,-123,1752,-74,1766,-6,1778,86,1790,174,1810,237,1839,290,1845,350,1854,420,1893,471,1947,503,2029,469,2093,432,2166,422,2240,403,2270,463,2330,461,2441,511,2481,490,2528,517,2640,515,2705,513,2798,441,2843,429,2916,439,2972,460,2995,417,3083,351,3077,234,3117,220,3085,185,3047,158,3009,106,2987,60,2982,-21,2959,-59,2958,-134,2929,-162,2926,-221,2903,-284,2928,-329,2934,-450,2934,-450],[4159,-168,4099,-86,4098,278,4186,392,4213,423,4277,425,4366,496,4496,500,4779,800,4849,884,4894,945,4894,997,4894,1098,4894,1139,4895,1141],[3390,-95,3389,11,3418,52,3467,118,3504,191,3459,305,3448,355,3400,425,3462,485,3530,551,3582,534,3582,478,3616,445,3686,445,3812,360,3867,362,3956,342,3985,384,4077,426,4117,392,4186,392,4186,392],[3841,1800,3790,1743,3717,1726,3685,1696,3675,1629,3632,1482,3643,1442,3627,1356,3587,1258,3526,1208,3483,1132,3473,1091,3426,1063,3396,958,3398,869,3396,946,3384,998,3321,1072,3309,1144,3321,1218,3274,1225,3207,1197,3240,1108,3185,1053,3135,981,3084,971,3e3,1029,2962,1008,2900,960,2797,940,2711,964,2648,955,2596,1014,2507,1027,2480,981,2454,892,2389,862,2457,823,2381,867,2346,895,2356,968,2355,1009,2298,1071,2287,1114,2251,1168,2250,1226,2229,1265,2230,1337,2218,1379,2251,1409,2257,1494,2302,1568,2389,1561,2384,1958,2385,2e3,2500,2e3,2500,2200,2902,2200,3290,2200,3687,2200,3687,2200],[2287,1114,2223,1097,2172,1057,2100,948,2006,901,1909,907,1891,863,1839,828,1797,789,1671,751,1629,775,1528,742,1512,838,1498,880,1455,897,1396,955,1417,1002,1463,992,1547,998,1492,1089,1496,1156,1490,1222,1450,1286,1460,1333,1396,1335,1396,1400,1354,1437,1397,1568,1525,1663,1530,1793,1569,1996,1590,2039,1549,2073,1510,2131,1485,2286,1586,2341,1985,2149,2384,1958,2384,1958],[-7171,1971,-7162,1917,-7194,1862,-7171,1804,-7171,1804],[2127,5519,2231,5502,2276,5486,2273,5433,2089,5431,1966,5443,1966,5443],[13078,4222,13063,4290,13114,4293,13129,4411,13103,4497,13188,4532,13310,4514,13377,4612,13411,4721,13450,4758,13502,4848,13337,4818,13251,4779,13099,4779,13058,4873,12940,4944,12766,4976,12729,5074,12694,5135,12656,5178,12595,5279,12507,5316,12357,5346,12224,5343,12100,5325,12018,5275,12073,5252,12074,5196,12018,5164,11928,5058,11929,5014,11788,4951,11668,4989,11549,4981,11496,5014,11436,5025,11290,4954,11158,4938,11066,4913,10940,4929,10847,4928,10787,4979,10689,5027,10589,5041,10462,5027,10368,5009,10226,5051,10207,5126,10089,5152,9998,5163,9886,5205,9783,5101,9823,5042,9726,4973,9581,4998,9482,5001,9415,5048,9311,5049,9223,5080,9071,5033,8880,4947,8775,4930,8736,4922,8736,4922],[4858,4181,4799,4141,4737,4122,4669,4183,4578,4209,4547,4250,4454,4271,4393,4255,4240,4322,4092,4338,4008,4355,3995,4344],[3822,4710,3826,4755,3877,4783,3974,4790,3967,4878,4008,4931,3859,4993,3801,4992,3739,5038,3662,5023,3536,5058,3502,5121,3422,5126,3439,5177,3375,5233,3272,5224,3216,5206,3154,5274,3130,5307,3230,5313,3269,5335,3173,5379,3138,5416,3076,5481,3088,5555,2990,5579,2937,5567,2818,5617,2786,5676,2777,5724,2729,5747,2772,5779,2742,5872,2813,5930,2798,5948],[2807,6050,3021,6178,3114,6236,3152,6287,3004,6355,3044,6420,2954,6495,3022,6581,2905,6694,2998,6770,2845,6836,2859,6907,2940,6916,3110,6956,3110,6956],[3344,4597,3441,4600,3486,4577,3501,4574],[2859,6907,2901,6977,2773,7016,2618,6983,2569,6909,2473,6865,2366,6889,2236,6884,2125,6937,2064,6911,2003,6907,1988,6841,1799,6857,1773,6801,1677,6801,1611,6730,1511,6619,1356,6479,1392,6444,1357,6405,1258,6407,1193,6313,1199,6180,1263,6129,1230,6012,1147,5943,1103,5886,1103,5886],[1635,-2858,1682,-2808,1722,-2836,1739,-2878,1784,-2886,1847,-2905,1900,-2897,1990,-2846,1990,-2477,2076,-2587,2067,-2648,2089,-2683,2161,-2673,2211,-2628,2258,-2598,2283,-2550,2331,-2527,2373,-2539,2421,-2567,2503,-2572,2567,-2549,2594,-2470,2649,-2462,2679,-2424,2712,-2358,2802,-2283,2943,-2209,2984,-2210,3032,-2227,3119,-2225,3167,-2366,3193,-2437,3175,-2548,3133,-2566,3095,-2602,3068,-2640,3128,-2729,3187,-2718,3207,-2673,3283,-2674,3283,-2674],[2898,-2896,2854,-2865,2807,-2885,2753,-2924,2700,-2988,2775,-3064,2829,-3023,2885,-3007,2932,-2926,2898,-2896,2898,-2896],[-8830,1850,-8885,1788,-9007,1782,-9100,1782,-9100,1725,-9145,1725,-9108,1692,-9071,1669,-9046,1607,-9175,1607,-9223,1525,-9220,1483,-9223,1454],[-5762,-3022,-5698,-3011,-5597,-3088,-5457,-3149,-5379,-3205,-5321,-3273,-5365,-3320,-5337,-3377,-5337,-3377],[-5463,-2574,-5443,-2516,-5429,-2457,-5429,-2402,-5465,-2384,-5503,-2400,-5552,-2357,-5561,-2266,-5647,-2209,-5688,-2228,-5794,-2209,-5787,-2073,-5817,-2018,-5795,-1940,-5767,-1896,-5750,-1817,-5774,-1755,-5828,-1727,-5839,-1688,-5824,-1630,-6016,-1626,-6054,-1509,-6026,-1465,-6050,-1378,-6108,-1348,-6171,-1349,-6213,-1320,-6280,-1300,-6320,-1263,-6432,-1246,-6540,-1157,-6532,-1090,-6544,-1051,-6534,-976,-6665,-993,-6717,-1031,-6805,-1071,-6879,-1104,-6953,-1095,-7009,-1112,-7055,-1101,-7048,-949,-7130,-1008,-7219,-1005,-7256,-952,-7323,-946,-7301,-903,-7357,-842,-7399,-752,-7372,-692,-7312,-663,-7322,-609,-7296,-574,-7289,-528,-7175,-459,-7093,-440,-6989,-430,-6944,-156,-6942,-112,-6958,-55,-7002,-19,-7002,54,-6945,71,-6980,109,-6982,172,-6787,169,-6754,204,-6726,172,-6706,113,-6633,72,-6555,79,-6461,133,-6420,149,-6408,192,-6337,220,-6427,250,-6441,313,-6437,380,-6482,406,-6389,402,-6309,377,-6208,416,-6097,454,-6060,492,-6021,524,-6011,458,-5954,396,-5982,361,-5997,276,-5972,225,-5965,179,-5903,132,-5854,127,-5811,151,-5766,168,-5734,195,-5678,186,-5600,182,-5607,222,-5557,242,-5510,252,-5452,231,-5409,211,-5378,238,-5342,205,-5294,212,-5256,250,-5225,324,-5166,416,-5166,416],[-5817,-2018,-5911,-1936,-6004,-1934,-6179,-1963,-6226,-2051,-6229,-2105,-6269,-2225,-6269,-2225],[-6959,-1758,-6896,-1650,-6939,-1566,-6916,-1532,-6934,-1495,-6895,-1445,-6893,-1360,-6888,-1290,-6867,-1256,-6953,-1095,-6953,-1095],[-8030,-340,-8019,-382,-8044,-443,-8003,-435,-7962,-445,-7921,-496,-7864,-455,-7845,-387,-7784,-300,-7664,-261,-7554,-156,-7524,-91,-7537,-15,-7444,-53,-7412,-100,-7366,-126,-7307,-231,-7233,-244,-7178,-217,-7141,-234,-7081,-226,-7005,-272,-7069,-374,-6989,-430,-6989,-430],[-7537,-15,-7580,9,-7629,42,-7742,39,-7767,83,-7886,138,-7886,138],[-7788,722,-7775,771,-7724,794,-7747,852,-7735,867],[-7133,1178,-7197,1161,-7223,1111,-7261,1082,-7291,1045,-7303,974,-7331,915,-7279,908,-7266,863,-7236,800,-7245,742,-7196,699,-7067,709,-7009,696,-6939,610,-6899,621,-6827,615,-6770,627,-6752,556,-6774,522,-6782,450,-6762,384,-6734,354,-6781,282,-6745,260,-6718,225,-6688,125,-6688,125],[-8296,822,-8283,863,-8293,907,-8293,948,-8255,957],[-8571,1109,-8490,1095,-8435,1100,-8389,1073,-8366,1094],[-8732,1298,-8688,1326,-8676,1375,-8631,1377,-8580,1384,-8516,1436,-8492,1479,-8445,1462,-8398,1475,-8349,1502,-8315,1500],[-8779,1338,-8772,1378,-8851,1385,-8884,1414,-8935,1442,-8923,1487,-8868,1535,-8822,1573,-8822,1573],[-9010,1374,-8972,1413,-8935,1442,-8935,1442],[-8914,1781,-8915,1702,-8923,1589,-8893,1589],[-5976,837,-6055,778,-6030,704,-6116,670,-6114,623,-6073,520,-6073,520],[-5715,597,-5731,507,-5792,481,-5805,406,-5760,333,-5715,277,-5654,190,-5654,190],[-5396,576,-5448,490,-5440,421,-5401,362,-5418,319,-5427,273,-5452,231,-5452,231],[251,5115,312,5078,359,5038,429,4991,480,4999,568,4953,619,4946,666,4920,810,4902,759,4833,747,4762,674,4754,604,4673,602,4627,650,4643,684,4599,710,4533,675,4503,701,4425,755,4413,744,4369,744,4369],[299,4247,183,4234,70,4280,34,4258,-150,4303,-190,4342,-190,4342],[2943,-2209,2879,-2164,2802,-2149,2773,-2085,2730,-2039,2616,-1929,2585,-1871,2526,-1774,2638,-1785,2705,-1794,2760,-1729,2847,-1647,2895,-1604,2952,-1565,3027,-1551,3117,-1586,3164,-1607,3233,-1639,3285,-1671,3285,-1798,3265,-1867,3261,-1942,3266,-2031,3224,-2112,3119,-2225,3119,-2225],[1990,-2477,1990,-2185,2088,-2181,2091,-1825,2166,-1822,2320,-1787,2358,-1828,2422,-1789,2508,-1766,2526,-1774],[1173,-1730,1222,-1711,1281,-1694,1346,-1697,1406,-1742,1826,-1731,1896,-1779,2138,-1793,2321,-1752,2404,-1730,2468,-1735,2508,-1758,2508,-1766],[-1646,1614,-1612,1646,-1562,1637,-1514,1659,-1458,1660,-1410,1630,-1344,1604,-1283,1530,-1217,1462,-1212,1399,-1193,1342,-1155,1314,-1151,1244,-1220,1247,-1322,1258,-1370,1259,-1555,1263,-1615,1255,-1668,1239,-1668,1239],[-1684,1315,-1593,1313,-1551,1328,-1514,1351,-1471,1330,-1428,1328,-1384,1351,-1438,1363,-1508,1388,-1563,1362,-1671,1360,-1671,1360],[-1217,1462,-1167,1539,-1065,1513,-1009,1533,-955,1549,-554,1550,-532,1620,-597,2064,-645,2496,-492,2497,-155,2279,182,2061,206,2014,268,1986,315,1969,316,1906,427,1916,427,1685,372,1618,364,1557,275,1541,138,1532,102,1497,38,1493,-26,1492,-107,1497,-200,1456,-297,1380,-352,1334,-401,1347,-443,1254,-522,1171,-547,1095,-541,1037,-582,1022,-620,1052,-667,1043,-762,1015,-803,1021,-834,1049,-841,1091,-838,1139,-879,1181,-913,1231,-957,1219,-1016,1184,-1059,1192,-1104,1221,-1146,1208,-1151,1244],[-869,2740,-492,2497,-492,2497],[187,614,162,683,167,913,142,983,108,1018,77,1047,90,1100,145,1155,194,1164,249,1223,361,1166,380,1073,360,1033,322,944,291,914,272,851,275,787,269,626,269,626],[1450,1286,1418,1248,1332,1356,1230,1304,1153,1333,1099,1339,1011,1328,952,1285,902,1283,780,1334,733,1310,682,1311,645,1349,544,1387,437,1375,397,1296,368,1255,361,1166,361,1166],[215,1194,218,1263,102,1285,99,1334,43,1399,30,1444,38,1493,38,1493],[427,1916,568,1960,857,2157,1200,2347,1358,2304,1414,2249,1485,2286,1485,2286],[1418,1248,1458,1209,1442,1157,1357,1080,1331,1016,1317,964,1275,872,1222,831,1207,780,1184,740,1175,698,1106,664,1050,706,952,645,876,548,850,477,850,477],[1528,742,1478,641,1446,545,1456,503,1495,421,1541,333,1586,301,1591,256,1594,173,1515,196,1434,223,1308,227,1236,219,1175,233,1128,226,965,228,965,228],[106,593,84,628,57,691,49,741,71,831,46,868,37,947,37,1019,-5,1071,90,1100,90,1100],[-286,500,-325,625,-298,738,-256,822,-283,964,-296,1039,-294,1096,-120,1101,-76,1094,2,1102,2,1102],[-541,1037,-496,1015,-433,961,-398,986,-351,990,-283,964,-283,964],[-771,436,-763,519,-757,571,-799,613,-860,647,-839,691,-849,740,-822,812,-783,858,-808,938,-831,979,-803,1021,-803,1021],[-844,769,-893,731,-941,753,-934,793,-975,854,-1023,841,-1050,872,-1062,927,-1084,969,-1112,1005,-1192,1005,-1243,984,-1271,934,-1325,890,-1325,890],[-1513,1104,-1469,1153,-1412,1168,-1374,1181,-1372,1225,-1370,1259],[-1144,679,-1115,740,-1069,794,-1023,841,-1023,841],[1845,350,1781,356,1713,373,1654,320,1601,227,1601,227],[2457,823,2512,783,2580,698,2621,655,2647,595,2721,555,2737,523],[1299,-478,1262,-444,1191,-504,1191,-504],[1109,-398,1186,-343,1148,-277,1182,-251,1249,-239,1258,-195,1311,-243,1399,-247,1430,-200,1443,-133,1432,-55,1384,4,1428,120,1328,131,1300,183,1308,227,1308,227],[949,101,1128,106,1128,226,1128,226],[3276,-923,3323,-968,3349,-1053,3311,-1161,3331,-1244,3299,-1278,3269,-1371,3322,-1397,3018,-1480,3027,-1551,3027,-1551],[2321,-1752,2256,-1690,2189,-1608,2193,-1290,2402,-1291,2408,-1219,2390,-1172,2402,-1124,2391,-1093],[3456,-1152,3428,-1228,3456,-1358,3527,-1389,3569,-1461,3577,-1590,3534,-1611,3503,-1680,3438,-1618,3431,-1548,3452,-1501,3446,-1461,3407,-1436,3322,-1397,3322,-1397],[3207,-2673,3198,-2629,3184,-2584,3184,-2584],[2903,-284,2963,-292,2994,-235,3047,-241,3047,-241],[3513,3309,3555,3326,3584,3287,3554,3239,3498,3187,3493,3135,3540,3149,3492,2950,3427,3122,3427,3122],[3600,3465,3645,3459,3661,3420,3607,3382,3582,3328,3582,3328],[3554,3239,3554,3178,3540,3149],[1149,3314,1143,3237,1095,3208,1064,3176,995,3138,1006,3096,997,3054,948,3031,906,3210,844,3251,761,3334,753,3410,814,3466,838,3548,822,3643,842,3695,842,3695],[-867,2766,-867,2884,-706,2958,-606,2973,-524,3e3,-486,3050,-369,3090,-365,3164,-307,3172,-262,3209,-131,3226,-113,3265,-173,3392,-179,3453,-217,3517,-217,3517],[948,3031,980,2942,986,2896,968,2814,976,2769,963,2714,971,2651,932,2609,991,2537,995,2494,1031,2438,1077,2456,1156,2410,1200,2347,1200,2347],[3572,3271,3683,3231,3879,3338,3920,3216,3700,3151,3800,3051,3750,3e3,3674,2987,3650,2951,3607,2920,3495,2936,3495,2936],[5607,2606,5626,2571],[5640,2493,5589,2492,5580,2427,5553,2393,5553,2353,5523,2311,5521,2271,5200,2300,5162,2401,5158,2424],[5139,2463,5081,2475,5081,2475],[4842,2855,4771,2853,4746,2900,4657,2910,4730,3006,4798,2998,4798,2998],[3879,3338,4101,3442,4138,3563,4129,3636,4184,3661,4235,3723,4278,3739,4394,3726,4429,3700,4477,3717,4542,3598,4608,3568,4615,3509,4565,3475,4542,3397,4611,3302,4734,3247,4785,3171,4768,3098,4802,3045,4857,2993,4857,2993],[4657,2910,4471,2918,4189,3119,4040,3189,3920,3216,3920,3216],[5311,1665,5278,1735,5200,1900,5500,2e3,5567,2200,5521,2271,5521,2271],[10258,1219,10235,1339,10299,1423,10428,1442,10522,1427,10604,1388,10650,1457,10738,1420,10761,1354,10749,1234,10581,1157,10625,1096,10520,1089,10433,1049,10433,1049],[10214,622,10181,581,10116,569,10108,621,10026,664,10009,646],[9855,993,9904,1096,9959,1189,9920,1280,9921,1327,9910,1383,9843,1462,9819,1512,9890,1618,9850,1684,9786,1757,9738,1845,9780,1863,9825,1971,9896,1975,9954,2019,10012,2042,10055,2011,10060,1951,10128,1946,10104,1841,10106,1751,10211,1811,10300,1796,10320,1831,10396,1824,10472,1743,10478,1644,10559,1557,10554,1472,10522,1427,10522,1427],[10012,2042,10033,2079,10118,2144,10180,2117,10165,2232,10217,2246,10275,2168,10320,2077,10444,2076,10482,1989,10418,1962,10390,1927,10509,1867,10593,1748,10656,1660,10731,1591,10756,1520,10738,1420,10738,1420],[9237,2067,9230,2148,9267,2204,9317,2228,9306,2270,9329,2304,9333,2408,9411,2385,9455,2467,9460,2516,9515,2600,9513,2657,9642,2726,9713,2708,9705,2770,9733,2826,9791,2834,9825,2775,9868,2751,9871,2674,9867,2592,9772,2508,9761,2390,9866,2406,9890,2314,9953,2295,9924,2212,9998,2174,10042,2156,10115,2185,10118,2144,10118,2144],[10217,2246,10271,2271,10350,2270,10448,2282,10533,2335,10581,2298,10672,2279,10657,2222,10704,2181,10805,2155,10805,2155],[12835,3861,12778,3830,12707,3826,12668,3781,12624,3784,12618,3775],[12426,3993,12508,4057,12618,4111,12687,4182,12734,4150,12821,4147,12805,4199,12960,4242,13e3,4298,13064,4240,13064,4240],[11668,4989,11619,4913,11548,4814,11574,4773,11631,4785,11729,4770,11806,4807,11887,4775,11977,4705,11887,4680,11742,4667,11672,4639,11598,4573,11446,4534,11346,4481,11243,4501,11187,4510,11135,4446,11167,4407,11113,4341,11041,4287,10924,4252,10774,4248,10613,4214,10496,4160,10452,4191,10331,4191,10183,4251,10085,4266,9952,4252,9745,4275,9635,4273,9576,4332,9531,4424,9469,4435,9348,4498,9213,4512,9095,4529,9059,4572,9097,4689,9028,4769,8885,4807,8802,4860,8775,4930,8775,4930],[9267,2204,9214,2363,9171,2299,9116,2350,9147,2407,9191,2413,9238,2498,9180,2515,9087,2513,8992,2527,8983,2596,8935,2602,8856,2645,8821,2577,8893,2524,8831,2487,8808,2450,8870,2423,8853,2363,8888,2288,8903,2206,8903,2206],[6818,2369,6884,2436,7104,2436,7084,2521,7028,2572,7017,2649,6951,2694,7062,2799,7178,2791,7282,2896,7345,2998,7442,3098,7441,3169,7526,3227,7445,3277,7410,3344,7375,3432,7424,3475,7576,3451,7687,3465,7784,3549,7891,3432,7881,3351,7921,3299,7918,3248,7846,3262,7874,3152,7972,3088,8111,3018,8048,2973,8009,2879,8106,2842,8200,2793,8330,2736,8467,2724,8525,2673,8602,2663,8723,2640,8806,2641,8817,2681,8804,2745,8812,2788,8873,2809,8881,2730,8974,2672,9037,2688,9122,2681,9203,2684,9211,2745,9170,2777,9250,2790,9341,2864,9457,2928,9541,2903,9612,2945,9659,2883,9625,2841,9733,2826,9733,2826],[8881,2730,8948,2804,9002,2830,9073,2806,9126,2804,9170,2777,9170,2777],[8111,3018,8152,3042,8233,3011,8334,2946,8390,2932,8424,2884,8501,2864,8582,2820,8695,2797,8812,2788,8812,2788],[6150,2508,6188,2624,6332,2676,6323,2722,6275,2738,6273,2826,6177,2870,6137,2930,6087,2983,6255,2932,6355,2947,6415,2934,6505,2947,6635,2989,6638,3074,6694,3130,6768,3130,6856,3171,6932,3190,6926,3250,6969,3311,7032,3336,6993,3402,7088,3399,7116,3435,7161,3515,7150,3565,7126,3607,7185,3651,7292,3672,7407,3684,7458,3702,7516,3713,7590,3667,7619,3590,7784,3549,7784,3549],[6783,3715,6886,3734,6952,3761,7012,3759,7038,3814,7081,3849,7135,3826,7154,3791,7145,3707,7184,3674,7219,3695,7264,3705,7326,3750,7395,3742,7498,3742,7516,3713],[6087,2983,6178,3074,6170,3138,6094,3155,6086,3218,6054,3298,6096,3353,6053,3368,6080,3440,6121,3565,6223,3527,6298,3540,6319,3586,6398,3601,6455,3631,6474,3711,6559,3730,6622,3739,6652,3736],[7101,4024,7065,3994,6956,4010,6946,3953,7055,3960,7178,3928,7368,3943,7393,3851,7486,3838,7498,3742,7498,3742],[8026,4235,7854,4158,7819,4119,7691,4107,7653,4043,7547,4056,7478,4037,7382,3989,7368,3943,7368,3943],[6121,3565,6112,3649,6038,3653,5923,3741,5844,3752,5733,3803,5662,3812,5618,3794,5551,3796,5480,3739,5392,3720,5392,3720],[4477,3717,4422,3797,4411,3943,4479,3971,4495,3934,4546,3887,4614,3874,4768,3951,4835,3929,4801,3879,4863,3827,4888,3832],[3615,3582,3669,3626,3674,3682,3817,3690,3870,3671,3952,3672,4068,3709,4121,3707,4235,3723,4235,3723],[4614,3874,4574,3932,4530,3947,4479,3971,4440,4e3,4366,4025,4375,4074,4497,4125,4556,4081,4589,4022,4561,3990,4604,3963,4648,3946,4651,3877,4651,3877],[2064,6911,2198,6862,2354,6794,2357,6640,2390,6601,2390,6601],[3179,5210,3093,5204,3056,5132,3016,5142,2926,5137,2862,5143,2824,5157,2746,5159,2634,5183,2533,5191,2455,5189,2401,5162,2353,5158,2351,5202,2320,5249,2380,5269,2353,5347,2348,5391,2445,5391,2554,5428,2577,5485,2659,5517,2649,5561,2710,5578,2818,5617,2818,5617],[2960,4529,2915,4546,2868,4530,2823,4549,2866,4594,2894,4626,2976,4635,2956,4693,2941,4735,2912,4785,2867,4812,2826,4816,2752,4847,2686,4837,2620,4822,2521,4789,2440,4798,2376,4799,2314,4810,2271,4788,2208,4842,2228,4883,2278,4903,2252,4948,2343,5031,2392,5043,2353,5158,2353,5158],[2256,4909,2161,4947,2089,4933,2042,4943,1982,4922,1932,4957,1891,4944,1839,4999,1765,5005,1687,5047,1618,5042,1549,5078,1502,5111,1461,5175,1444,5263,1407,5298,1412,5376,1412,5376],[2273,5433,2324,5422,2348,5391],[2271,4788,2210,4767,2163,4699,2102,4632,2022,4613,1960,4617,1883,4591,1846,4576,1763,4595,1688,4638,1637,4684,1620,4685],[1698,4812,1690,4772,1634,4771,1620,4685,1514,4666,1463,4643,1381,4651,1238,4677,1215,4711,1117,4694,1044,4689,993,4692,948,4710,960,4752,1040,4730,1142,4752,1214,4770,1262,4767,1303,4764,1288,4829,1360,4888,1434,4856,1490,4896,1603,4873,1650,4879,1696,4860,1698,4812,1749,4787,1870,4788,1918,4811,1966,4827,2024,4833,2080,4862,2187,4832,2208,4842],[2823,4549,2805,4595,2816,4637,2813,4681,2755,4741,2723,4783,2692,4812,2662,4822],[2856,4371,2797,4381,2724,4418,2607,4394,2557,4369,2410,4374,2333,4390,2266,4424,2246,4470,2156,4477,2148,4518,2087,4542,2022,4613,2022,4613],[2105,5603,2220,5634,2388,5627,2486,5637,2553,5610,2649,5561,2649,5561],[2431,5779,2517,5797,2560,5785,2646,5748,2729,5747,2729,5747],[1502,5111,1457,5100,1406,5093,1334,5073,1297,5048,1224,5027,1252,4955,1303,4931,1360,4888,1360,4888],[960,4752,852,4783,747,4762,747,4762],[619,4946,624,4990,616,5080,599,5185,659,5185,684,5223,709,5314,691,5348],[853,5496,928,5483,992,5498,992,5498],[2800,4201,2714,4214,2612,4183,2611,4133,2520,4123,2449,4158,2369,4131,2295,4134,2288,4200,2238,4232,2261,4290,2298,4321,2250,4364,2266,4424,2266,4424],[2612,4183,2660,4156,2629,4094,2606,4082],[2015,3963,2062,4011,2100,4058,2167,4093,2206,4115,2260,4113,2295,4134,2295,4134],[4155,4154,4262,4158,4358,4109,4358,4109],[1937,4188,1974,4269,2028,4232,2059,4186,2060,4109,2102,4084,2102,4084],[1883,4591,1907,4552,1939,4524,1901,4486,1855,4508,1786,4507,1700,4523,1653,4521,1596,4523,1575,4482,1624,4435,1691,4367,1730,4345,1767,4303,1856,4265,1845,4248],[1371,4550,1441,4547,1493,4547,1532,4573,1577,4624,1657,4650,1657,4650],[1044,4689,1036,4648,992,4631,918,4644,897,4604,849,4600,776,4582,727,4578,684,4599,684,4599],[568,4953,578,5009,604,5013],[331,5135,405,5127,497,5147,561,5104,616,5080,616,5080],[-903,4188,-867,4214,-826,4228,-801,4179,-742,4179,-667,4188,-639,4138,-685,4111,-686,4033,-707,3971,-750,3963,-710,3903,-737,3837,-703,3808,-754,3743,-745,3710],[-757,5513,-737,5460,-757,5406,-695,5407,-620,5387,-620,5387],[1381,4651,1370,4602,1394,4559,1394,4559],[4497,4125,4596,4112,4650,4106,4615,4172,4641,4186],[11421,453,11466,401,11487,435,11535,432,11540,495,11545,545,11545,545],[1696,4860,1754,4880,1791,4900,1840,4931,1885,4950,1885,4950],[4308,1270,4235,1254,4201,1287,4160,1345,4115,1377,4090,1412,4003,1452,3934,1453,3851,1451,3791,1496,3759,1421,3643,1442,3643,1442],[4278,1635,4322,1667,4312,1709,4338,1758,4379,1732,4522,1743,4637,1723,4700,1695,4747,1712,4818,1817,4912,1862,5200,1900,5200,1900],[3398,3506,3353,3504,3292,3509,3273,3514],[2500,2200,2500,2568,2500,2924,2470,3004,2496,3066,2480,3109,2517,3157,2517,3157],[3530,551,3471,659,3425,683,3408,723,3357,771,3295,778,3329,836,3382,838,3398,869],[4235,1254,4200,1210,4166,1163,4176,1105,4231,1103,4278,1093,4256,1057,4293,1002,4330,954,4368,918,4695,800,4779,800,4779,800],[4314,1146,4278,1093,4278,1093],[3042,-114,2982,-144,2958,-134],[3083,351,3125,378,3188,356,3269,379,3339,379,3400,425,3400,425],[1901,4486,1912,4442,1960,4404,1945,4357,1903,4343,1856,4265,1856,4265],[2059,4186,2135,4221,2192,4230,2238,4232,2238,4232],[2158,4225,2177,4268,2127,4291,2081,4327,2050,4288,1996,4311,1949,4335,1922,4352],[2026,4281,2007,4259]]};var{V:Qs,sm:Pt,mix:Hr,clamp:yu,mat:gu}=zt,Ln=(i,e,t=1)=>{let n=i*Math.PI/180,s=e*Math.PI/180;return Qs(Math.cos(n)*Math.sin(s),Math.sin(n),Math.cos(n)*Math.cos(s)).multiplyScalar(t)},Rl=(i,e,t)=>{let n=i.angleTo(e);return n<1e-4?i.clone():i.clone().multiplyScalar(Math.sin((1-t)*n)/Math.sin(n)).addScaledVector(e,Math.sin(t*n)/Math.sin(n))},Yd=(i,e,t)=>{class n extends yn{getPoint(r){return r=yu(r),Rl(i,e,r).multiplyScalar(1.012+t*Math.pow(Math.sin(Math.PI*r),1.2))}}return new n};function xu(i,e,t,n){let s=xt(512,320,o=>{o.fillStyle=n,o.beginPath(),o.roundRect(12,12,488,232,70),o.fill(),o.beginPath(),o.moveTo(120,230),o.lineTo(96,308),o.lineTo(214,236),o.fill(),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font='700 124px "Exo 2","Trebuchet MS",sans-serif',o.fillText(i,256,112),o.font="500 40px Poppins,sans-serif",o.fillText(e,256,198)}),r=new Qt(new an({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));return r.userData.k=[.24,.15],r}function vu(i){let e=new ct,t=xt(640,140,r=>{r.font='600 62px "Exo 2",sans-serif';let o=r.measureText(i).width+80;r.fillStyle="#133838e8",r.beginPath(),r.roundRect(320-o/2,16,o,100,50),r.fill(),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.fillText(i,320,68)}),n=new Qt(new an({map:t,transparent:!0,depthWrite:!1,toneMapped:!1})),s=new Qt(_n("#ffc45c").material);return e.add(s,n),e.userData={s:n,p:s},e}var dg=()=>{let i="#1b4d4d",e="#E2AE53",{pinta:t,mt:n}=zt;return Ht([t(new Pe(.42,.36,.32,24),i,n(0,-.2)),t(new Me(1.15,.07,1.15),i,n(0,0,0,0,.785)),t(new Pe(.015,.015,.5,6),e,n(.62,-.25)),t(new qt(.07,.2,10),e,n(.62,-.55)),t(new st(.05,10,8),e,n(0,.05)),t(new Me(.62,.015,.02),e,n(.31,.045))])},pg=()=>{let i=[],{pinta:e,mt:t}=zt;for(let n of[1,-1]){let s=(r,o,a=0)=>t(0,0,0,0,0,.22*n).multiply(t(r*n,o,a));i.push(e(new Me(.62,.05,.85),"#E2AE53",s(.3,-.05)),e(new Me(.56,.09,.77),"#fbfaf5",s(.29,.01)));for(let r=0;r<5;r++)i.push(e(new Me(.38,.006,.03),"#5a8f88",s(.3,.06,-.27+r*.13)))}return Ht(i)},mg=()=>{let{pinta:i,mt:e}=zt;return Ht([i(new Me(1,.62,.36),"#f3f4f2"),i(new Me(1.01,.22,.37),"#205B5B",e(0,-.05)),i(new Pe(.23,.25,.24,28),"#1b2a2e",e(0,0,.26,1.571)),i(new Yt(.2,.035,8,28),"#E2AE53",e(0,0,.38)),i(new Pe(.15,.15,.03,24),"#4d8ea6",e(0,0,.37,1.571)),i(new Me(.3,.14,.22),"#1b2a2e",e(0,.36))])},gg=()=>{let i=xt(360,500,s=>{s.fillStyle="#143f52",s.fillRect(0,0,360,500),s.strokeStyle=s.fillStyle="#E2AE53",s.lineWidth=7,s.beginPath(),s.arc(180,235,78,0,7),s.stroke(),s.beginPath(),s.ellipse(180,235,33,78,0,0,7),s.stroke(),s.beginPath(),s.moveTo(102,235),s.lineTo(258,235),s.stroke(),s.textAlign="center",s.font="600 42px Poppins,sans-serif",s.fillText("PASSPORT",180,415)}),e=gu("#fff",{map:i,roughness:.6}),t=gu("#143f52"),n=gu("#f3f0e6");return new Fe(new Me(.72,1,.09),[t,n,n,n,e,e])};function Zd(i,[e,t,n,s],r){let a=Math.round(1400*(s-n)/(t-e)*1.18),c=p=>(p-e)/(t-e)*1400,l=p=>(s-p)/(s-n)*a,h=xt(1400,a,p=>{let _=()=>{p.beginPath();for(let y of i){for(let S=0;S<y.length;S+=2)S?p.lineTo(c(y[S]/100),l(y[S+1]/100)):p.moveTo(c(y[0]/100),l(y[1]/100));p.closePath()}};p.save(),_(),p.clip(),r(p,1400,a),p.restore(),_(),p.lineJoin="round",p.strokeStyle="#ffe2a0",p.lineWidth=7,p.stroke()}),u=44,f=30,d=[],g=[],x=[];for(let p=0;p<=f;p++)for(let _=0;_<=u;_++){let y=Ln(Hr(n,s,p/f),Hr(e,t,_/u),1.0035);if(d.push(y.x,y.y,y.z),g.push(_/u,p/f),_<u&&p<f){let S=p*(u+1)+_;x.push(S,S+1,S+u+1,S+1,S+u+2,S+u+1)}}let m=new it;return m.setAttribute("position",new Ge(d,3)),m.setAttribute("uv",new Ge(g,2)),m.setIndex(x),m.computeVertexNormals(),new Fe(m,new rt({map:h,transparent:!0,opacity:0,depthWrite:!1,roughness:1,emissive:"#fff",emissiveMap:h,emissiveIntensity:.32}))}var xg=(i,e,t)=>{for(let r=0;r<13;r++)i.fillStyle=r%2?"#fff":"#B22234",i.fillRect(0,r*t/13,e,t/13+1);let n=e*.42,s=t*7/13;i.fillStyle="#2f3266",i.fillRect(0,0,n,s),i.fillStyle="#fff";for(let r=0;r<9;r++)for(let o=0;o<(r%2?5:6);o++){let a=n*(o*2+1+r%2)/12,c=s*(r+1)/10;i.beginPath();for(let l=0;l<10;l++){let h=-1.5708+l*.6283,u=l%2?6.5:16;i.lineTo(a+Math.cos(h)*u,c+Math.sin(h)*u)}i.fill()}},_u=(i,e,t)=>{i.fillStyle="#0a9a48",i.fillRect(0,0,e,t),i.fillStyle="#ffdf22",i.beginPath(),i.moveTo(e*.5,t*.1),i.lineTo(e*.93,t*.48),i.lineTo(e*.5,t*.86),i.lineTo(e*.07,t*.48),i.fill(),i.fillStyle="#123a86",i.beginPath(),i.arc(e*.5,t*.48,t*.17,0,7),i.fill(),i.strokeStyle="#fff",i.lineWidth=t*.028,i.save(),i.clip(),i.beginPath(),i.arc(e*.42,t*.86,t*.4,-2.2,-.6),i.stroke(),i.restore()};function $d(i,e){let t=new jt;t.background=new Oe("#06151b"),t.add(new ci("#e8f3f6","#23404a",1.5));let n=new _i("#fff3dc",2.6),s=Qs(-.75,.42,.55).normalize();n.position.copy(s).multiplyScalar(5),t.add(n);{let ge=[],F=[],P=Ki(7);for(let ie=0;ie<1500;ie++){let pe=Qs(P()-.5,P()-.5,P()-.5).normalize().multiplyScalar(26+P()*8);ge.push(pe.x,pe.y,pe.z);let ue=.25+P()**4*.75;F.push(ue,ue,ue*1.05)}let q=new it;q.setAttribute("position",new Ge(ge,3)),q.setAttribute("color",new Ge(F,3)),t.add(new xs(q,new Xi({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let r=new _i("#ffffff",1.7);t.add(r,r.target);let o=new et,a=new ct;t.add(a);let c={d:{value:e.dia},w:{value:e.agua},n:{value:e.nuvens},s:{value:s},g:{value:0},pt:{value:0}},l=new Fe(new st(1,128,80),new Ft({uniforms:c,vertexShader:"varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:At+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;void main(){vec3 c=texture2D(d,u).rgb;float a=smoothstep(.35,.75,texture2D(w,u).r);vec3 V=normalize(cameraPosition-W),M=normalize(N);
  c=pow(c,vec3(.8))*1.75;float ruga=fbm(u*vec2(900.,450.))*.6+fbm(u*vec2(2600.,1300.))*.4;c*=mix(1.,.72+.56*ruga,(1.-a)*pt*.75);c=mix(c,vec3(.018,.12,.2)+c*vec3(.42,.72,.86),a*.88);
  float dn=dot(M,s),l=smoothstep(-.25,.75,dn);vec3 o=c*(.2+.98*l);o*=1.-.34*texture2D(n,u+vec2(-.0016,.001)).r*g;vec3 H=normalize(s+V);o+=vec3(1.,.9,.7)*a*pow(max(dot(M,H),0.),400.)*.0;
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));l.rotation.y=-Math.PI/2,a.add(l);let h=new Fe(new st(1.011,96,60),new rt({color:"#fff",alphaMap:e.nuvens,transparent:!0,depthWrite:!1,roughness:1}));h.rotation.y=-Math.PI/2,a.add(h),a.add(new Fe(new st(1.14,64,40),new Ft({transparent:!0,side:Zt,depthWrite:!1,blending:$i,uniforms:{s:{value:s}},vertexShader:"varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}"})));let u=(ge,F,P)=>{let q=[];for(let ue of ge)for(let Ce=0;Ce<ue.length-2;Ce+=2){let Be=Ln(ue[Ce+1]/100,ue[Ce]/100,P),D=Ln(ue[Ce+3]/100,ue[Ce+2]/100,P);q.push(Be.x,Be.y,Be.z,D.x,D.y,D.z)}let ie=new it;ie.setAttribute("position",new Ge(q,3));let pe=new go(ie,new Cr({color:F,transparent:!0,opacity:.4,depthWrite:!1}));return a.add(pe),pe},f=u(ta.fr,"#fff3d6",1.0025),d=u(ta.st,"#fff",1.0045),g=Zd(ta.us,[-125.5,-66,24,50],xg),x=Zd(ta.br,[-74.5,-34,-34.2,5.6],_u);a.add(g,x);let m=Ln(-23.4,-46.5),p=Ln(40.7,-73.9),_=Yd(m,p,.13),y=280,S=new Vn(_,y,.0032,8),E=new Fe(S,new Gn({color:"#ffc65e",toneMapped:!1}));a.add(E);let A={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]},I=[[-22.9,-43.2,"Rio de Janeiro","BOS"],[4.7,-74,"Bogot\xE1","MIA"],[38.7,-9.1,"Lisboa","BOS"],[-8.8,13.2,"Luanda","NY"],[19.4,-99.1,"Ciudad de M\xE9xico","HOU"],[40.4,-3.7,"Madrid","MIA"],[-12,-77,"Lima","HOU"],[6.5,3.4,"Lagos","NY"],[51.5,-.1,"London","CHI"],[-34.6,-58.4,"Buenos Aires","MIA"],[14.7,-17.4,"Dakar","NY"],[48.9,2.3,"Paris","NY"],[10.5,-66.9,"Caracas","MIA"],[-1.3,36.8,"Nairobi","BOS"],[-33.4,-70.6,"Santiago","LA"],[41.9,12.5,"Roma","CHI"],[18.5,-69.9,"Santo Domingo","NY"],[33.6,-7.6,"Casablanca","BOS"],[-16.5,-68.1,"La Paz","HOU"],[52.5,13.4,"Berlin","NY"],[-33.9,18.4,"Cape Town","MIA"],[30,31.2,"Cairo","NY"]],w=.85,M=I.length*w,{pinta:v,mt:T}=zt,B=(ge,F)=>{let P=[];for(let ie of[1,-1])for(let pe of ie>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])P.push(ge[pe][0]*ie,ge[pe][1],ge[pe][2]);let q=new it;return q.setAttribute("position",new Ge(P,3)),q.setAttribute("uv",new Ge(new Float32Array(P.length/3*2),2)),v(q,F)},O=Ht([v(new ai(.14,1.75,6,14).rotateX(Math.PI/2),"#ffffff"),B([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],"#eef2f2"),B([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],"#eef2f2"),v(new Me(.03,.42,.26),"#E2AE53",T(0,.28,-.93,-.5)),v(new Pe(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",T(.36,-.12,.12)),v(new Pe(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",T(-.36,-.12,.12))],{side:ut,roughness:.4,emissive:"#ffffff",emissiveIntensity:.12}),H=I.map(([ge,F,P,q],ie)=>{let pe=Ln(ge,F),ue=Ln(...A[q]),Ce=pe.angleTo(ue),Be=Yd(pe,ue,.05+Ce*.2),D=ie%3===1?"#a9f0dc":ie%3===2?"#ffffff":"#ffc65e",ne=new Fe(new Vn(Be,80,.0042,6),new Ft({transparent:!0,depthWrite:!1,uniforms:{h:{value:0},o:{value:0},c:{value:new Oe(D)}},vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));
#include <colorspace_fragment>
}`})),ce=new Fe(O.geometry,O.material),X=vu(P);return X.position.copy(pe).multiplyScalar(1.006),a.add(ne,ce,X),{c:Be,m:ne,av:ce,et:X,dur:3.6+Ce*2.6}});function k(ge,F){H.forEach((P,q)=>{let ie=ge-q*w,pe=ie<0?-1:ie%M,ue=pe>=0&&pe<P.dur+1.6;if(P.m.visible=P.av.visible=P.et.visible=ue,!ue)return;let Ce=Pt(0,1,pe/P.dur)*.5+yu(pe/P.dur)*.5,Be=P.c.getPoint(Ce),D=P.c.getPoint(Math.min(1,Ce+.01)).sub(P.c.getPoint(Math.max(0,Ce-.01))).normalize(),ne=Be.clone().normalize(),ce=ne.clone().addScaledVector(D,-ne.dot(D)).normalize(),X=D.clone().cross(ce);P.m.material.uniforms.h.value=Ce,P.m.material.uniforms.o.value=1-Pt(P.dur,P.dur+1.6,pe),P.av.position.copy(Be),o.makeBasis(X.negate(),ce,D),P.av.quaternion.setFromRotationMatrix(o),P.av.scale.setScalar(.058*Pt(0,.5,pe)*(1-Pt(P.dur-.25,P.dur+.15,pe))+1e-4);let K=P.et.position.clone().normalize(),ve=Pt(.12,.4,K.dot(F.position.clone().normalize())),ye=Pt(0,.35,pe)*(1-Pt(1.9,2.6,pe))*ve,we=F.position.distanceTo(P.et.position);P.et.visible=ye>.01,P.et.userData.s.scale.set(.215*we,.047*we,1),P.et.userData.s.position.copy(K).multiplyScalar(.036*we),P.et.userData.s.material.opacity=ye,P.et.userData.p.scale.setScalar(.06*we*ye)})}let J=vu("S\xE3o Paulo"),he=vu("Nova York");J.position.copy(m).multiplyScalar(1.006),he.position.copy(p).multiplyScalar(1.006),a.add(J,he);let te=qn();a.add(te);let be=(ge,F,P)=>{let q=_.getPoint(ge),ie=_.getPoint(Math.min(1,ge+.01)).sub(q).normalize(),pe=q.clone().normalize(),ue=ie.clone().cross(pe).normalize();return q.addScaledVector(ue,F).addScaledVector(pe,P)},$=()=>innerWidth/innerHeight<.8,Z=[[xu("Ol\xE1","portugu\xEAs","#fff","#205B5B"),.24,-.17,.07,1],[gg(),.3,.17,.02,.1],[xu("Hola","espa\xF1ol","#133838","#E2AE53"),.42,.19,.07,1],[pg(),.48,-.17,.02,.1],[mg(),.57,.17,.01,.09],[xu("Hello","English","#133838","#fff"),.66,-.19,.07,1],[dg(),.73,.16,.03,.1]].map(([ge,F,P,q,ie])=>{a.add(ge);let pe=ue=>ge.position.copy(be(F,P*ue,q));return pe(1),{m:ge,t:F,e:ie,poe:pe,q:new kt().setFromUnitVectors(Qs(0,1,0),ge.position.clone().normalize())}}),Ie=ge=>{let F=_.getPoint(ge),P=_.getPoint(Math.min(1,ge+.004)).sub(_.getPoint(Math.max(0,ge-.004))).normalize(),q=F.clone().normalize(),ie=q.clone().addScaledVector(P,-q.dot(P)).normalize();return{p:F,f:P,r:q,up:ie,s:P.clone().cross(ie).normalize()}},Ae=Ln(39.5,-90,1);return{S:t,aviao:te,tamanho(){Z.forEach(ge=>ge.poe($()?.31:1))},quadro(ge,F,P,q=0,ie=0,pe=0,ue=0){let Ce=.05+.93*(Pt(0,5.7,ge)*.45+yu(ge/5.7)*.55),{p:Be,f:D,r:ne,up:ce,s:X}=Ie(Ce);S.setDrawRange(0,Math.floor(y*Ce)*48),te.visible=q<.02&&ue<.6,E.visible=ue<.75,te.position.copy(Be),o.makeBasis(X.clone().negate(),ce,D),te.quaternion.setFromRotationMatrix(o),te.rotateZ(Math.sin(ge*1.2)*.12),te.scale.setScalar(.055*(1-Pt(.15,.6,ue))*($()?.85:1)),te.userData.estado(P,{});for(let U of Z){let oe=Pt(U.t-.17,U.t-.08,Ce)*(1-Pt(U.t+.015,U.t+.07,Ce))*(1-q),ae=Math.max(1e-4,($()?.5:1)*oe);U.m.isSprite?U.m.scale.set(U.m.userData.k[0]*ae,U.m.userData.k[1]*ae,1):(U.m.scale.setScalar(U.e*ae),U.m.quaternion.copy(U.q),U.m.rotateY(P*.7+U.t*9),U.m.rotateX(.35)),U.m.visible=oe>.001}let K=Be.clone().addScaledVector(D,-.44).addScaledVector(ne,.29).addScaledVector(X,-.08),ve=$()?Ln(27,-82,2.15):Ln(24,-81,1.62),ye=Pt(3.5,5.6,ge),we=K.lerp(ve,ye),$e=innerWidth/innerHeight,Ke=-49-29*Math.cos((ie-2)*2*Math.PI/(M*2)+.55)-pe*30,L=Ln(17+3*Math.sin(ie*.12),Ke,$e>1.1?4.05:$e>.7?4.5:5.1),b=Pt(0,1,q),j=Be.clone().addScaledVector(D,.1).addScaledVector(ne,-.05).lerp(Rl(p,Ae.clone().normalize(),$()?.12:.55),ye),C=ne.clone().lerp(Qs(0,1,0),Math.max(b,ye)).normalize();if(b>0){let U=we.length();we=Rl(we.clone().normalize(),L.clone().normalize(),b).multiplyScalar(Hr(U,L.length(),b)),j.lerp(Qs(0,0,0),b)}if(ue>0){let U=Ln(39.6,-73.4),oe=Math.exp(Hr(Math.log(we.length()-1),Math.log(.085),ue));we=Rl(we.clone().normalize(),U,Pt(0,.8,ue)).multiplyScalar(1+oe),j.lerp(Ln(41.6,-74.2),Pt(0,.8,ue)),C.lerp(Qs(0,1,0),ue).normalize()}we.length()<1.05&&we.setLength(1.05),r.position.copy(we),r.target.position.copy(j),r.intensity=1.7*(1-b),F.up.copy(C),F.position.copy(we),F.lookAt(j);let z=we.length()-1;k(ie,F),E.material.opacity=(1-Pt(2.5,4.5,ie))*(1-Pt(.1,.7,ue)),E.material.transparent=!0,x.material.opacity=.8*(1-Pt(1.1,2.6,ge))*(1-q),g.material.opacity=Math.max(.92*Pt(2.7,4.3,ge)*(1-q),.55*q)*(1-Pt(.1,.75,ue)),d.material.opacity=.55*Math.max(Pt(3.2,4.6,ge)*(1-q),0),f.material.opacity=Hr(.42,.2,q),c.pt.value=1-Pt(.5,1.6,z),c.g.value=h.material.opacity=Hr(.3,.85,Pt(.25,2,z)),h.rotation.y=-Math.PI/2+P*.004;for(let[U,oe]of[[J,1-Pt(1.2,2.2,ge)],[he,Pt(3.4,4.4,ge)]]){let ae=U===he?Math.max(oe*(1-q),0):oe*(1-q),Te=F.position.distanceTo(U.position);U.visible=ae*(1-ue)>.01,U.userData.s.scale.set(.2*Te,.044*Te,1),U.userData.s.position.copy(U.position).normalize().multiplyScalar(.045*Te),U.userData.s.material.opacity=ae*(1-ue),U.userData.p.scale.setScalar((.055+.02*Math.sin(P*5))*Te)}return b}}}var{V:Es,sm:$n,mix:As,mat:Il,sorte:vg}=zt;function Jd(i){let e=new jt,t=Es(-.55,.62,-.3).normalize(),n="#d3e0e8",s=new Oe("#86aecb"),r=new Oe("#06151b"),o=["#2f78bd","#93bfe0",n].map(M=>new Oe(M));e.fog=new Wi(n,110,430);let a=Ai("#2f78bd","#93bfe0",n,t,"#ffe9bd");e.add(a);{let M=new bi(i),v=new jt;v.add(Ai("#2f78bd","#93bfe0","#8a9a84",t,"#ffe9bd")),e.environment=M.fromScene(v,0,.1,2e3).texture,e.environmentIntensity=.6}e.add(new ci("#dcebf6","#66704e",.9));let c=qo(t,"#fff0d2",3.1,t);e.add(c,c.target);let l=vg(11);{let M=Il("#fff",{roughness:1});M.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+At).replace("#include <color_fragment>",`{float f=length(fwidth(wq));vec3 g=mix(vec3(.13,.21,.055),vec3(.26,.32,.10),fbm(wq*.22));g*=.8+.35*n2(wq*4.)*(1.-smoothstep(.1,.5,f));
   vec2 r=vec2(wq.x*.94+wq.y*.34,-wq.x*.34+wq.y*.94);vec2 b=vec2(6.2,3.4),c=floor(r/b),u=fract(r/b)*b;float ru=1.-smoothstep(.30,.30+f,min(min(u.x,b.x-u.x),min(u.y,b.y-u.y)));vec2 l=floor(r/vec2(.62,.85));float h=h2(l),k=h2(c+7.);vec3 t=h<.42?vec3(.42,.20,.12):h<.62?vec3(.50,.47,.43):h<.80?vec3(.60,.58,.54):vec3(.30,.31,.32);t*=.7+.5*h2(l+3.);t=mix(t,vec3(.40,.33,.28),smoothstep(.25,.9,f));t=mix(t,vec3(.10,.17,.05),step(.86,k)*.9);t=mix(t,vec3(.20,.20,.205),ru);
   float d=max(abs(wq.x-2.)-23.,max(-70.-wq.y,wq.y-133.));diffuseColor.rgb=mix(g,t,smoothstep(-.4,.4,d));}`)},M.customProgramCacheKey=()=>"mancha";let v=new Fe(new mt(1500,1500).rotateX(-Math.PI/2),M);v.receiveShadow=!0,e.add(v)}let h=[];_l(e,l,h,{num:["28","10"],placa:"10-28",nome:"AEROPORTO INTERNACIONAL",sub:"DE S\xC3O PAULO, GUARULHOS"}),h.forEach(M=>M(.05));let u=mu(M=>_u(M,1140,600));u.position.set(9.6,0,31.8),u.scale.setScalar(.62),u.rotation.y=2.75,e.add(u);let f=()=>{let M=new rt({color:"#fff",roughness:1,envMapIntensity:.3});return M.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=(modelMatrix*vec4(position,1.)).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+vl).replace("#include <color_fragment>","{float b=n3(oP*.9),c=n3(oP*2.6);vec3 g=mix(vec3(.040,.085,.032),vec3(.095,.150,.058),b*.6+c*.4);g*=.6+.75*n3(oP*3.6);diffuseColor.rgb=g;}").replace("#include <normal_fragment_maps>","{float e=.12;vec3 p=oP*2.2;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*4.);}")},M.customProgramCacheKey=()=>"mata",M},d=f();{let v=new mt(520,120,150,30).rotateX(-Math.PI/2),T=v.attributes.position,B=(O,H)=>.62+.26*Math.sin(O*.013+H)+.16*Math.sin(O*.031+H*2.1)+.07*Math.sin(O*.083+H*3);for(let O=0;O<T.count;O++){let H=T.getX(O),k=T.getZ(O),J=1-Math.abs(k)/60;T.setY(O,Math.pow(Math.max(0,J),.8)*(6+21*B(H,1.3))+1.4*Math.sin(H*.31+k*.2)*J+1.1*Math.sin(k*.4-H*.17)*J-.6)}v.computeVertexNormals();for(let[O,H,k,J]of[[205,70,-Math.PI/2+.1,1],[300,120,-Math.PI/2-.05,1.55]]){let he=new Fe(v,d);he.position.set(O,0,H),he.rotation.y=k,he.scale.set(1,J,1),e.add(he)}}{let M=[],v=[],T=["#efeae0","#e2d8c8","#d9dcdc","#cfc3b2","#f4f2ec","#c9ced0","#e6cfb4","#b9a99a"],B=["#a4512f","#b8643c","#8f4a30","#c7b9a6","#9aa0a2"],O=(k,J)=>{let he=.35+l()*.5,te=.8+l()*.7,be=.8+l()*.7;v.push({x:k,y:0,z:J,w:te,d:be,h:he,c:T[l()*8|0],r:.35},{x:k,y:he,z:J,w:te+.12,d:be+.12,h:.1,c:B[l()*5|0],r:.35})};for(let k=0;k<900;k++){let J=27+l()*46,he=-70+l()*330;O(J,he)}for(let k=0;k<1100;k++){let J=-95+l()*122,he=146+l()*170;O(J,he)}for(let k=0;k<330;k++){let J=l(),he=62+l()*78,te=-90+J*330,be=Math.exp(-((te-30)**2)/2600)+.75*Math.exp(-((te-135)**2)/1800);Qi(M,v,l,he,te,2+l()*1.3,2+l()*1.3,3+l()*5+be*l()*13,T[l()*8|0],.35)}for(let k=0;k<120;k++){let J=-90+l()*150,he=175+l()*130;Qi(M,v,l,J,he,1.8+l(),1.8+l(),2+l()*5,T[l()*8|0],.35)}let H={value:.05};for(let k of[Yn(M,Ci(H,{sol:t}),40),Yn(v.filter(J=>!J.mi),Il("#fff",{roughness:.85}),40,!1)])k.traverse(J=>J.castShadow=!1),e.add(k)}let g=Il("#4a4e51",{roughness:.95}),x=(M,v,T,B)=>{let O=new Fe(new mt(T,B).rotateX(-Math.PI/2),g);O.position.set(M,.03,v),O.receiveShadow=!0,e.add(O)};x(23.2,40,1.5,420),x(24.9,40,1.5,420),x(0,139.2,420,1.5),x(0,140.9,420,1.5);let m=170,p=new en(new Me(.24,.15,.5).translate(0,.11,0),Il("#fff",{roughness:.35,metalness:.2}),m),_=new bt,y=new Oe,S=[];for(let M=0;M<m;M++)S.push([M%4,l(),4+l()*2.5]),p.setColorAt(M,y.set(["#f4f4f2","#22262a","#9aa1a5","#b3262b","#e9e6df","#2b4f86"][l()*6|0]));p.frustumCulled=!1,e.add(p);{let M=[];for(let T=0;T<150;T++)M.push([20.2+l()*1.6,0,-60+T*1.25+l(),.7+l()*.6]);for(let T=0;T<90;T++)M.push([-19-l()*3,0,-60+T*2.1+l(),.7+l()*.7]);for(let T=0;T<260;T++)M.push([27+l()*44,0,-70+l()*300,.7+l()*.6]);for(let T=0;T<200;T++)M.push([-80+l()*100,0,147+l()*130,.7+l()*.7]);let v=[];for(let T=0;T<16;T++)v.push([19.4,0,14+T*3,.6+l()*.2]);e.add(au(v),Ks({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:30})(M)),e.children.at(-1).traverse(T=>{T.isInstancedMesh&&!T.material.map&&(T.castShadow=!1)})}let E=[],A=bs();for(let M=0;M<34;M++){let v=new Qt(new an({map:A,color:M%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));v.visible=!1,v.position.set((l()-.5)*150,14+l()*34,105+l()*170),v.scale.set(16+l()*30,6+l()*10,1),v.userData.o=.35+l()*.4,e.add(v),E.push(v)}let I=qn();e.add(I);let w=M=>{let v=11+4*M+8.6*M*M,T=M-1.75,B=T>0?6.2*(Math.sqrt(T*T+.12)-.346):0,O=Math.max(0,M-2.35);return Es(0,ui+.03+B+9*O*O*O+5*O*O,v)};return{S:e,aviao:I,quadro(M,v,T,B){let O=w(M);I.position.copy(O),I.rotation.set(-($n(1.5,2.05,M)*.17+$n(1.9,2.8,M)*.07+$n(2.6,3.5,M)*.1),0,Math.sin(M*2)*.02*$n(1.9,2.4,M)),I.userData.estado(T,{gear:1-$n(2.35,3,M),flap:.5*(1-$n(2.6,3.4,M)),farol:1});let H=Es(-5.6,1.15,O.z+6.4-M*2.2),k=O.clone().add(Es(-7.2,2.2,-9.5)),J=$n(1.1,2.9,M),he=Es(As(O.x+1.2,O.x+5.5,J),As(1.45,O.y+2.6,J),As(O.z+.6,O.z+13,J)),te=$n(2.55,3.75,M),be=B?.85:1;B&&(H.set(-5.5,1.4,O.z+5-M*1.6),k.copy(O).add(Es(-5.6,2.4,-9.5)),he.set(As(0,O.x+1.4,J),As(1.9,O.y+1,J),As(O.z+.15,O.z+5,J))),v.position.copy(H).lerp(k,J).lerp(O.clone().add(Es(1.45,5.27,-8).divideScalar(be)),te),he.lerp(O.clone().add(Es(0,-.9,1.8).divideScalar(be)),te),v.up.set(0,1,0),v.lookAt(he);{let $=$n(2.7,4.3,M),Z=$n(2.6,4.05,M),Ie=a.material.uniforms;[Ie.a,Ie.b,Ie.c].forEach((Ae,ge)=>Ae.value.copy(o[ge]).lerp(r,$*[1,.9,.6][ge])),e.fog.color.copy(o[2]).lerp(s,Z),e.fog.near=As(110,22,Z),e.fog.far=As(430,120,Z),E.forEach(Ae=>{let ge=Ae.userData.o*$n(2.4,3.1,M)*$n(7,20,v.position.distanceTo(Ae.position));Ae.visible=ge>.01,Ae.material.opacity=ge})}S.forEach(([$,Z,Ie],Ae)=>{let ge=$%2?1:-1,F=((Z*400+ge*Ie*T*1.6)%400+400)%400-160;$<2?(_.position.set(ge>0?24.9:23.2,0,F),_.rotation.y=0):(_.position.set(F,0,ge>0?139.2:140.9),_.rotation.y=Math.PI/2),_.position[$<2?"x":"z"]+=Ae%8<4?.32:-.32,_.updateMatrix(),p.setMatrixAt(Ae,_.matrix)}),p.instanceMatrix.needsUpdate=!0,u.userData.vento(T),a.position.copy(v.position),c.userData.segue(O)}}}var{V:ze,sm:Cs,mix:di,clamp:Mu,mat:Wr,sorte:yg,mt:Ze,pinta:Ye}=zt,jd=20.6,Jn=.55,er=153.1,sn=68,Dt=141,Kn=212,rs=9,jn=5.2,_g=i=>sn+Math.round((i-sn)/jn)*jn;var Qd=1.5,ss=i=>Qd*(1-Cs(54,67,i)),Fx=`float deck(float z){return ${Qd.toFixed(2)}*(1.-smoothstep(54.,67.,z));}`,Mg="float cam1(float z){return -6.+2.6*sin(z*.16);}float cam2(float z){return 8.6+2.2*sin(z*.13+1.);}",bu=i=>-6+2.6*Math.sin(i*.16),wu=i=>8.6+2.2*Math.sin(i*.13+1),Kd=(i,e)=>{let t=(i-1.6)/5.4,n=(e-172)/12;return Math.hypot(t,n)-1-.18*Math.sin(Math.atan2(n,t)*3+1)-.08*Math.sin(Math.atan2(n,t)*7)},{AV:Bx,GL_AV:e0,comAv:t0,silhueta:Ox}=zt;function Su(i,e,{tipo:t=0,mata:n={},perto:s=6,meio:r=17,longe:o=70,raio:a=.2}={}){let c={value:0},l=new rt({vertexColors:!0,roughness:.6,...n}),h=e.length,u=new Oe,f=new ct;e.forEach(g=>{u.set(g.c),g.cr=[u.r,u.g,u.b],g.sa=Math.sin(g.a||0),g.ca=Math.cos(g.a||0),g.l??=1,g.f??=0,g.v??=0,g.s??=1,g.k??=0}),l.onBeforeCompile=g=>{t0(g),g.uniforms.uT=c,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA,iB,iK;attribute vec2 pt;uniform float uT;varying float vLuz,vFo;varying vec3 vW;`).replace("#include <beginnormal_vertex>","float gc=cos(iA.w),gs=sin(iA.w);mat2 gir=mat2(gc,-gs,gs,gc);vec3 objectNormal=normal;objectNormal.xz=gir*objectNormal.xz;").replace("#include <begin_vertex>",`vec3 transformed=position;vLuz=pt.y;vFo=${t?"1.":"pt.x"};
 ${t===1?"{float fa=uT*9.*iB.y+iB.x*40.,ab=abs(pt.x),pv=ab>1.5?.082:.052,sg=pt.x>0.?1.:-1.;if(ab>.5){float am=ab>1.5?-.55:.62,an=sin(fa)*sg*am*(iB.y>.5?1.:.05),dy=transformed.y-pv;float dob=ab<1.5&&transformed.y<.027?max(0.,sin(fa+1.2*sg))*.5*iB.y:0.;transformed.z+=-dy*sin(an)-dob*(.027-transformed.y);transformed.y=pv+dy*cos(an);}transformed.y+=abs(cos(fa))*.0022*iB.y;}":t===2?"if(abs(pt.x)>.5){float fa=uT*8.+iB.x*40.+(pt.x>0.?0.:3.1416),w=clamp((.056-transformed.y)/.037,0.,1.);transformed.z+=sin(fa)*.0085*w;transformed.y+=cos(fa)*.0085*w;}":""}
 transformed*=iB.z;transformed.xz=gir*transformed.xz;transformed+=iA.xyz;vW=transformed;`).replace("#include <color_vertex>",`vColor=color.rgb;if(color.r>.98&&color.b>.98)vColor.rgb=iK.rgb;${t?"else if(color.r>.98&&color.g>.98)vColor.rgb=fract(iK.rgb*3.7+iK.w)*vec3(.30,.30,.36)+.02;":""}`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vLuz,vFo;varying vec3 vW;`+e0).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.88,vFo);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-vFo;`).replace("#include <aomap_fragment>",`{float sb=1.-.92*sombraAv(vW);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;${t?"":"vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float rf=reflAv(vW,rw)*(1.-vFo);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.80,.84,.85),rf*.62);"}}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor*vLuz;`)},l.customProgramCacheKey=()=>"traf"+t;let d=i.map(g=>{let x=new Uo;for(let E in g.attributes)x.setAttribute(E,g.attributes[E]);g.index&&x.setIndex(g.index);let m=E=>{let A=new ms(new Float32Array(h*4),4);return A.setUsage(Fh),x.setAttribute(E,A),A},p=m("iA"),_=m("iB"),y=m("iK"),S=new Fe(x,l);return S.frustumCulled=!1,S.receiveShadow=!0,f.add(S),{g:x,A:p,B:_,Q:y,o:S,n:0}});return f.userData.passo=(g,x,m,p)=>{c.value=g;for(let w of d)w.n=0;let _=x.position.x,y=x.position.y,S=x.position.z,E=o*o,A=s*s,I=r*r;for(let w=0;w<h;w++){let M=e[w];if(p<1&&w*.618034%1>p)continue;let v=(M.f+M.v*g)%M.l,T=M.x+M.sa*v,B=M.z+M.ca*v,O=M.y||0,H=M.a||0;if(M.tp===1)O=ss(B);else if(M.tp>1){let F=M.tp===2?bu:wu,P=F(B+.1)-F(B);T+=F(B),H=Math.atan2(P*M.ca,.1*M.ca)}let k=T-_,J=O-y,he=B-S,te=k*k+J*J+he*he;if(te>E)continue;let be=!0;for(let F=0;F<5;F++){let P=m[F];if(P.normal.x*T+P.normal.y*(O+.05)+P.normal.z*B+P.constant<-a){be=!1;break}}if(!be)continue;let $=d[te>I?d.length-1:te>A?1:0],Z=$.n++*4,Ie=$.A.array,Ae=$.B.array,ge=$.Q.array;Ie[Z]=T,Ie[Z+1]=O,Ie[Z+2]=B,Ie[Z+3]=H,Ae[Z]=M.f,Ae[Z+1]=M.v>.001?1:0,Ae[Z+2]=M.s,Ae[Z+3]=0,ge[Z]=M.cr[0],ge[Z+1]=M.cr[1],ge[Z+2]=M.cr[2],ge[Z+3]=M.k}for(let w of d)if(w.g.instanceCount=w.n,w.o.visible=w.n>0,w.n)for(let M of[w.A,w.B,w.Q])M.clearUpdateRanges(),M.addUpdateRange(0,w.n*4),M.needsUpdate=!0},f}function Sg(){let i=Wr("#fff",{roughness:.9});i.onBeforeCompile=t=>{t0(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float molh;${e0}${At}float fx(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 fw=fwidth(wq)+1e-5;float u=mod(wq.x+${rs/2},${rs}.)-${rs/2},v=mod(wq.y-${sn}.+${jn/2},${jn})-${jn/2},f=max(fw.x,fw.y);bool cp=wq.y>${Dt}.&&wq.y<${Kn}.&&abs(wq.x)<17.;if(cp)v=9.;
 float av=1.-smoothstep(.95-f,.95+f,abs(u)),ru=1.-smoothstep(.30-f,.30+f,abs(v)),as=max(av,ru);float det=1.-smoothstep(.004,.03,f);
 vec3 a=vec3(.150,.150,.150)*(.80+.45*fbm(wq*1.7))*(1.+.35*(n2(wq*95.)-.5)*det);float rem=step(.80,n2(floor(wq*vec2(1.1,.45))+7.));a*=1.-.22*rem*step(.2,n2(wq*.7));a*=1.-.18*smoothstep(.42,.58,n2(wq*vec2(9.,.35)));
 molh=as*smoothstep(.52,.74,fbm(wq*.9+4.));
 float cz=av*ru,fa=0.;float gst=smoothstep(.25,.7,n2(wq*13.))*.5+.5;fa=max(fa,fx(abs(u)-.47,.011,fw.x)*step(.5,fract(wq.y*2.4))*step(.62,abs(v)));fa=max(fa,fx(abs(v)-.45,.085,fw.y)*step(.5,fract(wq.x*7.2))*av);fa=max(fa,fx(abs(u)-1.13,.10,fw.x)*step(.5,fract(wq.y*7.2))*ru);fa=max(fa,fx(abs(v)-.60,.016,fw.y)*av);
 vec3 c=mix(a,vec3(.70,.70,.67),fa*gst*as);float am=max(fx(abs(u)-.016,.006,fw.x),0.)*step(.62,abs(v))*av;c=mix(c,vec3(.72,.50,.06),am*gst);
 float bu=length(vec2(u-.29,mod(wq.y+1.1,2.6)-1.3));c=mix(c,vec3(.05)*(1.+step(.5,fract(bu*90.))),(1.-smoothstep(.028,.030+f,bu))*av);
 vec2 l=wq/.088,lw=fwidth(l),lg=fract(l);float ju=max(1.-smoothstep(.02,.03+lw.x,min(lg.x,1.-lg.x)),1.-smoothstep(.02,.03+lw.y,min(lg.y,1.-lg.y)))*(1.-smoothstep(.3,.8,max(lw.x,lw.y)));vec3 cal=vec3(.40,.385,.36)*(.80+.28*h2(floor(l*.5))*det+.24*fbm(wq*2.))*(1.-.35*ju);cal*=1.-.35*smoothstep(.72,.8,n2(wq*31.))*det;
 float mf=max(fx(abs(u)-.965,.016,fw.x)*step(.30,abs(v)),fx(abs(v)-.312,.014,fw.y)*step(.95,abs(u)));cal=mix(cal,vec3(.56,.55,.52),mf);c=mix(cal,c,as);c*=1.-.45*fx(abs(u)-.94,.02,fw.x)*step(.3,abs(v));diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.92,.16,molh);`).replace("#include <aomap_fragment>","{vec3 w3=vec3(wq.x,0.,wq.y);float sb=1.-.94*sombraAv(w3);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;reflectedLight.indirectDiffuse*=mix(.72,1.,sb);}")};let e=new Fe(new mt(96,176).rotateX(-Math.PI/2),i);return e.position.set(0,0,sn-1.4+88),e.receiveShadow=!0,e}function bg(){let i=Wr("#fff",{roughness:1});i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float ag;${At}${Mg}float lago(vec2 p){vec2 q=(p-vec2(1.6,172.))/vec2(5.4,12.);float a=atan(q.y,q.x);return length(q)-1.-.18*sin(a*3.+1.)-.08*sin(a*7.);}`).replace("#include <color_fragment>",`{float f=length(fwidth(wq));float g=fbm(wq*.55),h=n2(wq*26.);vec3 c=mix(vec3(.105,.170,.040),vec3(.235,.285,.075),g);c=mix(c,vec3(.36,.27,.09),smoothstep(.50,.78,fbm(wq*.8+9.))*.55);c*=.78+.44*h;c*=.94+.1*step(.5,fract((wq.x+wq.y*.6)*.55));float fo=step(.93,h2(floor(wq*22.)))*(1.-smoothstep(.01,.05,f));c=mix(c,vec3(.62,.30,.07),fo*.8);
 float d=min(abs(wq.x-cam1(wq.y))-.20,abs(wq.x-cam2(wq.y))-.20);d=min(d,abs(wq.y-155.-1.2*sin(wq.x*.35))-.16);d=min(d,abs(wq.y-191.-1.4*sin(wq.x*.3+2.))-.17);d=min(d,abs(length((wq-vec2(1.2,154.5))/vec2(1.,.8))-1.4)-.22);d=min(d,length(wq-vec2(1.2,154.5))-.62);d=min(d,max(abs(wq.x-.55)-.27,max(142.4-wq.y,wq.y-154.)));d=min(d,length(wq-vec2(1.57,149.))-.60);d=min(d,min(abs(abs(wq.x)-16.3)-.16,abs(wq.y-142.4)-.2));
 vec3 ca=vec3(.47,.43,.36)*(.85+.25*n2(wq*9.))*(1.-.12*step(.94,fract(wq.y*7.)));float cm=1.-smoothstep(-f,f+.01,d);c=mix(c,mix(vec3(.17,.12,.06),ca,cm),max(cm,1.-smoothstep(.02,.10,d)));
 float L=lago(wq);c=mix(c,vec3(.30,.25,.17)*(.7+.6*h),1.-smoothstep(.0,.035,L));ag=1.-smoothstep(-.004-f*.05,.004,L);c=mix(c,vec3(.022,.050,.046)+vec3(.03,.035,.02)*smoothstep(-.18,0.,L),ag);diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,.07,ag);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(ag>.0){vec2 e=vec2(n2(wq*7.)-.5,n2(wq*7.+9.)-.5)*.035;normal=normalize(mix(normal,normalize(normal+(viewMatrix*vec4(e.x,0.,e.y,0.)).xyz),ag));}`)};let e=new Fe(new mt(34,Kn-Dt).rotateX(-Math.PI/2),i);return e.position.set(0,.012,(Dt+Kn)/2),e.receiveShadow=!0,e}function wg(){let i=new ct,e=Gr("#b59b7c",[.34,.17]),t=[],n=[],s=22,r=46,o=1.3,a=new Vt([[-1.75,-1.6],[1.75,-1.6],[1.62,6.6],[-1.62,6.6]].map(m=>new Se(...m)));for(let m of[-.66,.66]){let p=new Yi,_=.5;p.moveTo(m-_,.95),p.lineTo(m+_,.95),p.lineTo(m+_,4.05),p.quadraticCurveTo(m+_*.95,4.75,m,5.25),p.quadraticCurveTo(m-_*.95,4.75,m-_,4.05),p.lineTo(m-_,.95),a.holes.push(p)}for(let m of[s,r]){let p=new tn(a,{depth:.95,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:10}),_=new Fe(p,e);_.position.set(0,0,m-.475),_.castShadow=_.receiveShadow=!0,i.add(_);for(let[y,S,E,A]of[[3.7,.16,1.35,6.6],[3.95,.14,1.55,6.76],[3.5,.3,1.2,6.9],[4,.5,1.5,.45],[4.5,1.1,2,-1.2]]){let I=new Fe(new Me(y,S,E),e);I.position.set(0,A+S/2,m),I.castShadow=I.receiveShadow=!0,i.add(I)}for(let y of[-1.55,0,1.55])for(let S of[1,-1]){let E=new Fe(new Me(.24,5.9,.18),e);E.position.set(y*.98,3.55,m+S*.53),E.castShadow=!0,i.add(E)}}let c=(m,p,_,y,S)=>{for(let E of[-o,o]){let A=[];for(let I=0;I<=30;I++){let w=I/30;A.push(ze(E,di(p,y,w)-S*4*w*(1-w),di(m,_,w)))}n.push(Ye(new Vn(new kn(A),40,.038,7),"#5d544c"));for(let I=1;I<60;I++){let w=di(m,_,I/60),M=I/60,v=di(p,y,M)-S*4*M*(1-M),T=ss(w)+.05;v>T+.06&&n.push(Ye(new Me(.009,v-T,.009),"#6a625a",Ze(E,(v+T)/2,w)))}}};c(s,6.7,r,6.7,4.75),c(7,1.55,s,6.7,.5),c(r,6.7,61,.9,.5);for(let m of[s,r])for(let p of[1,-1])for(let _ of[-o,o])for(let y=1;y<10;y++){let S=ze(_,6.6,m),E=ze(_,ss(m+p*y*.95)+.08,m+p*y*.95),A=E.clone().sub(S);n.push(Ye(new Pe(.006,.006,A.length(),4),"#6f675f",new et().compose(S.add(E).multiplyScalar(.5),new kt().setFromUnitVectors(ze(0,1,0),A.normalize()),ze(1,1,1))))}let l="#7d6a55";for(let m=6;m<67;m+=.62){let p=ss(m),_=ss(m+.62),y=Math.atan2(_-p,.62);for(let S of[-o,o,-.05,.05]){let E=Math.abs(S)>1;t.push(Ye(new Me(E?.03:.018,.02,.63),l,Ze(S,(p+_)/2+(E?.17:.07),m+.31,-y))),E&&t.push(Ye(new Me(.03,.03,.63),l,Ze(S,(p+_)/2+.02,m+.31,-y)),Ye(new Me(.014,.18,.018),l,Ze(S,p+.09,m)),Ye(new Me(.01,.012,.64),l,Ze(S,(p+_)/2+.09,m+.31,-y+.25)))}t.push(Ye(new Me(2.7,.07,.06),"#5c5046",Ze(0,p-.08,m)))}for(let m=9;m<62;m+=3.1)for(let p of[-1.24,1.24]){let _=ss(m);t.push(Ye(new Pe(.007,.01,.5,6),"#2f3a3a",Ze(p,_+.25,m)),Ye(new st(.024,8,6),"#fff0c8",Ze(p,_+.52,m)))}for(let m=58;m<66;m+=2.4)t.push(Ye(new Me(2.3,ss(m),.3),"#9b8468",Ze(0,ss(m)/2-.08,m)));let h=Ht(t,{roughness:.7}),u=Ht(n,{roughness:.5,metalness:.3});h.castShadow=u.castShadow=h.receiveShadow=!0,i.add(h,u);let f=new mt(2.62,62,1,124).rotateX(-Math.PI/2);f.translate(0,0,37);let d=f.attributes.position;for(let m=0;m<d.count;m++)d.setY(m,ss(d.getZ(m))+0);f.computeVertexNormals();let g=Wr("#fff",{roughness:.85,side:ut});g.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+At).replace("#include <color_fragment>","{vec2 f=fwidth(wq)+1e-5;float x=abs(wq.x);vec3 a=vec3(.12,.122,.126)*(.8+.4*fbm(wq*2.2))*(1.-.2*n2(wq*vec2(11.,.4)));float fa=(1.-smoothstep(.010,.010+f.x,abs(x-.47)))*step(.5,fract(wq.y*2.4))+(1.-smoothstep(.008,.008+f.x,abs(x-.93)))+(1.-smoothstep(.007,.007+f.x,abs(x-.10)));a=mix(a,vec3(.72,.71,.66),min(fa,1.)*.85);float jt=1.-smoothstep(.01,.01+f.y,abs(fract(wq.y/3.1)-.5)*3.1);a*=1.-.5*jt;vec3 md=vec3(.36,.27,.18)*(.75+.4*h2(vec2(floor(wq.y*14.),1.)))*(1.-.5*step(.92,fract(wq.y*14.)));diffuseColor.rgb=mix(a,md,smoothstep(.97,.975,x));}")};let x=new Fe(f,g);return x.receiveShadow=!0,i.add(x),i}function n0(i,e,t){let n=e||t,s=new jt,r=ze(-.02,.5,-.8).normalize(),o="#dfcdb8";s.fog=new Wi(o,60,300);let a=Ai("#2e6db3","#9dbbd8",o,r,"#ffdca6");s.add(a);let c=Xo("#15465a","#a3bccd",r,"#ffe2b0",o,230);c.position.set(0,-.9,60),s.add(c);{let C=new jt;C.add(Ai("#2e6db3","#a9c2da","#75695c",r,"#ffdca6")),s.environment=new bi(i).fromScene(C,0,.1,2e3).texture,s.environmentIntensity=.62}s.add(new ci("#d8e0ec","#7d6a55",.95));let l=new _i("#ffd7a2",4),h=e?2048:4096;l.castShadow=!0,l.shadow.mapSize.set(h,h),l.shadow.autoUpdate=!1,l.shadow.needsUpdate=!0,l.shadow.bias=-4e-4,l.shadow.normalBias=.035,l.target.position.set(0,0,95),l.position.copy(l.target.position).addScaledVector(r,160),s.add(l,l.target);{let C=l.shadow.camera,z=new et().lookAt(l.position,l.target.position,ze(0,1,0)).setPosition(l.position).invert(),U=new zn;for(let oe of[-20,22])for(let ae of[0,15])for(let Te of[0,196])U.expandByPoint(ze(oe,ae,Te).applyMatrix4(z));C.left=U.min.x,C.right=U.max.x,C.bottom=U.min.y,C.top=U.max.y,C.near=1,C.far=340}let u=yg(41),f=Wr("#fff",{roughness:.8});s.add(ji([[-20,-6],[-13,-9],[-6,-5],[-4.5,3],[-7,9],[-14,11],[-20,6]],.7,"#66874a","#a39681",.02));let d=yl();d.position.set(-13,0,2),d.scale.setScalar(.6),d.rotation.y=Math.PI+.36,s.add(d),s.add(ji([[-3,2],[3,-16],[40,-26],[70,-10],[74,20],[40,14],[14,10],[4,10],[-3,9]],.9,"#777566","#8b8175",0));let g=[],x=[],m=[],p=[],_=["#b9a48a","#cbb79a","#8f6250","#c2bcae","#d8cdb8","#7f94a0","#9c6650","#8aa3b2","#a98f72","#ded5c4"],y=.45,S=()=>_[u()*10|0];for(let C=0;C<70;C++){let z=6+u()*50,U=-12+u()*17;z<9&&U>-2||Qi(g,x,u,z,U,1.2+u(),1.2+u(),.8+u()*2.6,S(),0,y)}for(let C=0;C<(n?150:260);C++){let z=C%2?1:-1,U=z*(74+u()*50),oe=-40+u()*250;p.push({x:U,y:-.4,z:oe,w:3+u()*4,d:3+u()*5,h:1+u()*u()*9,c:S()})}for(let C of[1,-1])p.push({x:C*100,y:-1,z:90,w:60,d:300,h:.9,c:"#7f8168"});s.add(ji([[-46,64],[-30,63.5],[0,63],[30,63.5],[46,64],[49,100],[49,240],[-49,240],[-49,100]],1,"#777468","#8b8175",-.03),Sg());let E=[[4.95,91.4,2.12],[-13.9,107,1.72],[-4.75,75.8,1.62]],A=[],I=(C,z,U,oe,ae,Te)=>Qi(g,x,u,C,z,U,oe,ae,Te,0,y);for(let C=-5;C<5;C++)for(let z=0;z<33;z++){let U=C*rs+1.4,oe=(C+1)*rs-1.4,ae=sn+z*jn+.48,Te=ae+jn-.96;if(Te>237||ae>Kn+2&&(z+C)%7===3||Te>Dt&&ae<Kn&&oe<18&&U>-18)continue;let N=ae<Dt?1:.62,V=Math.exp(-((ae-100)**2)/900);for(let Y=0;Y<2;Y++){let le=U;for(;le<oe-.1;){let me=Math.min(1.15+u()*1.5,oe-le);oe-le-me<.8&&(me=oe-le);let re=le+me/2,Le=(Te-ae)/2-.02,G=ae+Le/2+Y*(Le+.04);if(le+=me,E.some(Ue=>Math.abs(Ue[0]-re)<Ue[2]+me/2-.15&&Math.abs(Ue[1]-G)<Ue[2]+Le/2-.15))continue;let se=Math.min(re-U,oe-re)<1.6,xe=(1.3+u()*2.4+(u()<.36?u()*7*(.45+V):0)+(se?u()*2.6:0))*N;ae>Dt&&(xe=1.5+u()*2.2+(u()<.12?u()*4:0)),ae<sn+6&&Math.abs(re)<6&&(xe=Math.min(xe,4)),I(re,G,me-.03,Le,xe,S())}}}for(let[C,z,U]of E){let oe=Math.floor(C/rs)*rs+1.4,ae=oe+rs-2.8;for(let[Te,N]of[[oe,C-U],[C+U,ae]])if(N-Te>.6)for(let V of[1,-1])I((Te+N)/2,z+V*1.06,N-Te-.05,2.06,2.6+u()*2.4,S())}let w={value:.09},M=Ci(w,{esc:y,sol:r,loja:1});for(let C of[[5.9,143.5-4],[-7.2,Dt-3.6]])g.push({x:C[0],y:0,z:C[1],w:1,d:1,h:C[0]>0?19:15,c:C[0]>0?"#e4e0d6":"#8fabbb"});{let C=Ml(Ci(w,{esc:.72,sol:r}));C.G.scale.setScalar(.56),C.G.position.set(4.95,0,91.4);let z=Sl(Ci(w,{esc:.72,sol:r}));z.G.scale.setScalar(.6),z.G.position.set(-13.9,0,107);let U=bl();U.G.scale.setScalar(.5),U.G.position.set(-4.75,0,75.8),s.add(C.G,z.G,U.G)}let v=Yn(g,M),T=Yn(x.filter(C=>!C.mi),f,10,!1),B=Yn(x.filter(C=>C.mi),f,10,!1),O=Yn(p,Ci(w,{esc:.9,sol:r}),40);O.traverse(C=>C.castShadow=!1),s.add(v,T,B,O);{let C=g.filter((oe,ae)=>oe.y+oe.h<5.5&&oe.y+oe.h>1.2&&ae%4===0).slice(0,90),z=new en(wl(),new rt({vertexColors:!0,roughness:.9}),C.length),U=new et;C.forEach((oe,ae)=>z.setMatrixAt(ae,U.compose(ze(oe.x-oe.w*.25,oe.y+oe.h,oe.z+oe.d*.2),new kt,ze(.42,.42,.42)))),z.castShadow=!0,z.frustumCulled=!1,s.add(z)}s.add(wg(),bg());{let C=[["STUDY IN","THE USA","#0f3f7d","#fff"],["BEM-VINDO","A NOVA YORK","#205B5B","#E2AE53"],["BIENVENIDO","A NUEVA YORK","#8c1d2c","#fff"],["WELCOME","TO NEW YORK","#E2AE53","#133838"],["SAES","Professional Services","#133838","#E2AE53"],["BROADWAY","TONIGHT 8 PM","#26124d","#ffd45e"]];for(let z=0;z<10;z++){let U=C[z%6],oe=z%2?1:-1,ae=_g(74+z*5.2)+2.6+(z%3-1)*.5,Te=xt(512,320,(Y,le,me)=>{let re=Y.createLinearGradient(0,0,le,me);re.addColorStop(0,U[2]),re.addColorStop(1,"#"+new Oe(U[2]).multiplyScalar(.55).getHexString()),Y.fillStyle=re,Y.fillRect(0,0,le,me),Y.strokeStyle=U[3],Y.lineWidth=8,Y.strokeRect(14,14,le-28,me-28),Y.fillStyle=U[3],Y.textAlign="center",Y.font='700 86px "Exo 2",Arial,sans-serif',Y.fillText(U[0],le/2,150,le-70),Y.font='600 48px "Exo 2",Arial,sans-serif',Y.fillText(U[1],le/2,232,le-70)}),N=new Fe(new mt(1.15,.72),new rt({color:"#111",emissive:"#fff",emissiveMap:Te,emissiveIntensity:.95,roughness:.4}));N.position.set(oe*1.33,.95+z%3*.42,ae),N.rotation.y=-oe*(Math.PI/2+0)+(oe>0?-.32:.32)*0,N.rotation.y=oe>0?-Math.PI/2-.42:Math.PI/2+.42,s.add(N);let V=new Fe(new Me(1.2,.77,.05),Wr("#22272a"));V.position.copy(N.position).add(ze(Math.sin(N.rotation.y),0,Math.cos(N.rotation.y)).multiplyScalar(-.032)),V.rotation.y=N.rotation.y,V.castShadow=!0,s.add(V)}}{let C=[],z=[],U="#2d4a3c";for(let N=0;N<15;N++){let V=sn+N*jn;for(let Y of[1,-1]){let le=Y*1.03,me=V-Y*.4;C.push(Ye(new Pe(.01,.014,.42,8),"#3b4446",Ze(le,.21,me)),Ye(new Pe(.006,.008,.5,6),"#3b4446",Ze(le-Y*.25,.41,me,0,0,Math.PI/2)));for(let re of[.18,.46])C.push(Ye(new Me(.03,.078,.03),"#d79a16",Ze(le-Y*re,.365,me)),Ye(new Pe(.009,.009,.034,10).rotateX(Math.PI/2),"#401010",Ze(le-Y*re,.39,me)),Ye(new Pe(.009,.009,.034,10).rotateX(Math.PI/2),"#5dffa0",Ze(le-Y*re,.342,me)));z.push(Ze(le-Y*.02,.455,me-.02,0,Math.PI)),C.push(Ye(new Pe(.01,.013,.045,8),"#b8322a",Ze(le,.022,V+1.2)),Ye(new st(.011,8,6),"#b8322a",Ze(le,.047,V+1.2)));for(let re=0;re<3;re++)C.push(Ye(new Me(.028,.055,.026),["#c23b2e","#2b61a8","#d9a31c"][re],Ze(le,.03,V+3.3+re*.036)));C.push(Ye(new Pe(.016,.014,.05,10),"#2f3a36",Ze(le,.026,V-.44*Y)))}for(let Y of[1.4,3.8])for(let le of[1,-1])C.push(Ye(new Pe(.007,.011,.52,6),"#454d50",Ze(le*1,.26,V+Y)),Ye(new Me(.2,.008,.012),"#454d50",Ze(le*.92,.52,V+Y)),Ye(new Me(.055,.01,.022),"#fff0cf",Ze(le*.83,.515,V+Y)));if(N%3===1){let Y=N%2?1:-1,le=Y*1.1,me=V+2.2;C.push(Ye(new Me(.07,.06,.13),"#d5dadb",Ze(le,.055,me)),Ye(new Pe(.003,.003,.12,5),"#999",Ze(le,.13,me)));for(let re=0;re<8;re++)C.push(Ye(new qt(.095,.035,8,1,!0,re*.7854,.7854),re%2?"#e9e4d6":"#c9302a",Ze(le,.19,me)))}if(N%4===2){let Y=N%2?-1:1,le=Y*1.12,me=V+.95;for(let re of[-.05,.05])C.push(Ye(new Me(.006,.055,.24),U,Ze(le+re,.03,me)));C.push(Ye(new Me(.11,.055,.006),U,Ze(le,.03,me+.12)),Ye(new mt(.095,.23).rotateX(-Math.PI/2),"#0c0d0e",Ze(le,.004,me)));for(let re of[-.05,.05])C.push(Ye(new Pe(.004,.004,.11,5),U,Ze(le+re,.055,me-.12)),Ye(new st(.013,8,6),"#4fd08a",Ze(le+re,.118,me-.12)))}}let oe=xt(320,64,(N,V,Y)=>{N.fillStyle="#14623d",N.fillRect(0,0,V,Y),N.strokeStyle="#fff",N.lineWidth=3,N.strokeRect(5,5,V-10,Y-10),N.fillStyle="#fff",N.font="700 42px Arial,sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText("Broadway",V/2,Y/2+3)}),ae=new en(new Me(.16,.032,.004),new rt({map:oe,roughness:.5}),z.length);z.forEach((N,V)=>ae.setMatrixAt(V,N)),ae.frustumCulled=!1,s.add(ae);let Te=Ht(C,{roughness:.6});Te.castShadow=!0,Te.receiveShadow=!0,Te.frustumCulled=!1,s.add(Te)}let H=Ks({longeZ:n?150:164}),k=[];for(let C=0;C<14;C++)for(let z of[.85,1.75,2.65,3.45,4.25])for(let U of[1,-1])u()<.62&&!(U<0&&C>0&&C<4)&&k.push([U*1.06,0,sn+C*jn+z,.32+u()*.1]);for(let C=0;C<70;C++){let z=-44+C*1.28+u()*.5;Math.abs(z)>1.9&&k.push([z,0,64.7+u()*1.1,.45+u()*.35])}for(let C=0;C<9;C++)for(let z of[1,-1]){let U=143.5+C*1.12+(z>0?.3:0);z>0&&U>146.6&&U<150.3||k.push([Jn+z*(.66+C%2*.1),.01,U,1+u()*.18,[1,2,0,3,1,5][(C*2+(z>0))%6]])}let J=(C,z)=>Kd(C,z)>.1&&!(Math.abs(C-Jn)<1.75&&z<156.8)&&!(Math.abs(C-.4)<1.15&&z>150&&z<163)&&Math.abs(C-bu(z))>.5&&Math.abs(C-wu(z))>.5&&Math.abs(z-155-1.2*Math.sin(C*.35))>.42&&Math.abs(z-191-1.4*Math.sin(C*.3+2))>.42&&Math.hypot(C-1.2,z-154.5)>2.1&&!(Math.hypot((C+11)/3.4,(z-166)/6)<1)&&!(Math.hypot((C-12.6)/2.6,(z-160)/5)<1);for(let C=0,z=0;z<(e?520:t?720:1e3)&&C<6e3;C++){let U=-15.8+u()*31.6,oe=Dt+2.1+u()*(Kn-Dt-3.4);!J(U,oe)||Tg(U*.35,oe*.35)<.3||(k.push([U,.01,oe,.62+u()*.55]),z++)}for(let C=0;C<(n?130:210);C++){let z=-45+u()*90;k.push([z,.01,238.6+u()*(2+11*(1-(z/47)**2)),.8+u()*.8])}s.add(H(k));{let C=Gr("#d9cfbb",[.3,.12]),z=new Vt,U=2;z.moveTo(-U,0),z.lineTo(-U,.12),z.quadraticCurveTo(0,.86,U,.12),z.lineTo(U,0),z.lineTo(1.35,0),z.quadraticCurveTo(0,.92,-1.35,0);let oe=new Fe(new tn(z,{depth:.34,bevelEnabled:!1,curveSegments:24}),C);oe.position.set(-3,0,168.6),oe.rotation.y=.35,oe.castShadow=oe.receiveShadow=!0,s.add(oe);let ae=[];for(let re=0;re<=22;re++){let Le=-U+re*2*U/22,G=.12+2*.25*(1-(Le/U)**2)*.74+0;for(let se of[.02,.32])ae.push(Ye(new Pe(.008,.01,.09,6),"#e4dac6",Ze(Le,G+.04,se)));if(re<22){let se=Le+2*U/22,xe=.12+.5*(1-(se/U)**2)*.74;for(let Ue of[.02,.32])ae.push(Ye(new Me(Math.hypot(se-Le,xe-G)+.01,.016,.024),"#eee6d4",Ze((Le+se)/2,(G+xe)/2+.09,Ue,0,0,Math.atan2(xe-G,se-Le))))}}let Te=Ht(ae);Te.position.copy(oe.position),Te.rotation.copy(oe.rotation),s.add(Te);let N=[[0,0],[.6,0],[.62,.07],[.55,.08],[.53,.04],[.12,.04],[.09,.2],[.26,.27],[.27,.3],[.07,.3],[.05,.44],[.14,.48],[.03,.5],[.03,.6],[0,.62]].map(re=>new Se(...re)),V=new Fe(new cn(N,32),C);V.position.set(1.2,.012,154.5),V.castShadow=!0,s.add(V);let Y=new Fe(new yi(.53,32).rotateX(-Math.PI/2),Wr("#4c8390",{roughness:.08,metalness:.3}));Y.position.set(1.2,.066,154.5),s.add(Y);let le=[];for(let re=Dt+3;re<Kn-3;re+=1.5)for(let[Le,G]of[[bu,1],[wu,-1]]){let se=Le(re)+G*.27;Kd(se,re)<.05||le.push(Ye(new Me(.035,.006,.15),"#6b4a2e",Ze(se,.036,re)),Ye(new Me(.006,.034,.15),"#6b4a2e",Ze(se+G*.018,.055,re)),Ye(new Me(.03,.032,.008),"#2a2e2c",Ze(se,.018,re+.05)),Ye(new Me(.03,.032,.008),"#2a2e2c",Ze(se,.018,re-.05)),Ye(new Pe(.005,.009,.24,6),"#1f2a27",Ze(se,.12,re+.5)),Ye(new st(.017,8,6),"#fff3cf",Ze(se,.255,re+.5)))}for(let re=143.6;re<152.6;re+=1.45)for(let Le of[1,-1]){let G=Jn+Le*.355,se=re===143.6?re:re-.1;le.push(Ye(new Me(.035,.005,.17),"#6b4a2e",Ze(G,.034,se+1)),Ye(new Me(.005,.032,.17),"#6b4a2e",Ze(G+Le*.018,.053,se+1)),Ye(new Me(.03,.032,.007),"#2a2e2c",Ze(G,.017,se+1.06)),Ye(new Me(.03,.032,.007),"#2a2e2c",Ze(G,.017,se+.94)),Ye(new Pe(.005,.009,.26,7),"#1f2a27",Ze(G,.13,se+.4)),Ye(new st(.018,9,7),"#fff3cf",Ze(G,.275,se+.4)),Ye(new Pe(.02,.012,.012,8),"#1f2a27",Ze(G,.293,se+.4)))}for(let re=0;re<9;re++){let Le=u()*6.3,G=.2+u()*.5,se=1.6+Math.cos(Le)*5.4*G,xe=172+Math.sin(Le)*12*G;le.push(Ye(new st(.075,10,5,0,6.3,1.57,1.57),["#a8542f","#e9e4d8","#2f6b62"][re%3],Ze(se,.045,xe,0,Le,0,[.8,.55,2.1])),Ye(new ai(.014,.03,3,6),["#c9402f","#2b5fa5"][re%2],Ze(se,.07,xe)))}let me=Ht(le);me.castShadow=!0,me.receiveShadow=!0,s.add(me)}let he=[],te=[],be=[],$=[],Z=[],Ie=["#f4f4f2","#1b1d20","#7d858a","#a11f22","#20406e","#c9cdd0","#30363a","#e9e6df","#5b1f28","#33564a"],Ae=(C,z)=>{let U=u();U<.36?te.push({...C,c:"#f0ac12"}):U<.7?be.push({...C,c:Ie[u()*10|0]}):U<.955||z?$.push({...C,c:Ie[u()*10|0]}):Z.push({...C,c:"#eef0f1"})},ge=Dt-.6-6;for(let[C,z]of[[-.28,1.55],[-.7,1.15],[.28,1.45],[.7,1.05]])for(let U=0;U<ge-.8;U+=.62+u()*1.1)Ae({x:C,z:C<0?6:Dt-.6,a:C<0?0:Math.PI,tp:1,v:z,f:U,l:ge},C===-.7);for(let C of[-3,-2,-1,1,2,3])for(let[z,U]of[[-.28,1.5],[-.7,1.1],[.28,1.4],[.7,1]]){let oe=Math.abs(C)<2?Dt-sn:Kn-sn;for(let ae=0;ae<oe;ae+=1.1+u()*2.2)Ae({x:C*rs+z,z:z<0?sn:sn+oe,a:z<0?0:Math.PI,v:U,f:ae,l:oe})}for(let C=0;C<15;C++)for(let z of[1,-1])for(let U=0;U<9;U++)u()<.8-U*.05&&Ae({x:z*(1.42+U*.4+u()*.04),z:sn+C*jn-z*.15,a:-z*Math.PI/2},1);let F={roughness:.16,metalness:.28,envMapIntensity:1.25};for(let[C,z]of[[[El("taxi"),Al("taxi"),Qo("taxi")],te],[[El("sedan"),Al("sedan"),Qo("sedan")],be],[[El("suv"),Al("suv"),Qo("suv")],$],[[uu(1),uu(0),Qo("onibus")],Z]])he.push(Su(C,z,{mata:F,perto:e?3.4:n?4.2:5.2,meio:n?14:18,longe:62,raio:.25}));{let C=[[],[]],z=[],U=["#23282d","#7b2f2b","#2f4a6b","#c9b48c","#51603e","#8c8f92","#d9d4c8","#b0532c","#3a2f45","#c9403a","#1f5e5e","#e0b04a"],oe=(N,V)=>C[V??u()*2|0].push({c:U[u()*12|0],k:u(),s:.86+u()*.24,...N});for(let N=0;N<620;N++){let V=u()<.5?1:-1,Y=u()<.5;oe({x:V*(1.1+u()*.23),z:Y?sn:Dt,a:Y?0:Math.PI,v:.085+u()*.06,f:u()*(Dt-sn),l:Dt-sn})}for(let N=0;N<14;N++)for(let V of[1,-1]){for(let Y=0;Y<5;Y++)oe({x:V*(1+u()*.14),z:sn+N*jn+(u()<.5?1:-1)*(.38+u()*.14),a:-V*Math.PI/2+(u()-.5)*.8});for(let Y=0;Y<2;Y++)oe({x:V*(1.12+u()*.2),z:sn+N*jn+.7+u()*3.6,a:u()*6.3})}for(let N=0;N<110;N++){let V=u()<.5?1:-1,Y=u()<.5;oe({x:V*(1.02+u()*.2),z:Y?6:66,a:Y?0:Math.PI,tp:1,v:.09+u()*.05,f:u()*60,l:60})}let ae=Kn-Dt-2;for(let N=0;N<230;N++){let V=u()<.5,Y=u()<.5?2:3;oe({x:(u()-.5)*.3,z:V?Dt+1:Kn-1,a:V?0:Math.PI,tp:Y,v:.08+u()*.08,f:u()*ae,l:ae})}for(let N=0;N<44;N++){let V=u()<.5;oe({x:Jn+(V?-1:1)*(.05+u()*.16),z:V?Dt+1.6:er,a:V?0:Math.PI,v:.07+u()*.05,f:u()*(er-Dt-1.6),l:er-Dt-1.6})}for(let N=0;N<34;N++){let V=N<14,Y=u()<.5,le=V?er-Dt-1.6:ae,me={z:Y?Dt+(V?1.6:1):V?er:Kn-1,a:Y?0:Math.PI,tp:V?0:N%2?2:3,v:.072,f:u()*le,l:le,s:.95},re=V?Jn+(Y?-.14:.14):0;oe({...me,x:re-.021},0),oe({...me,x:re+.021,s:.88},1)}for(let N=0;N<44;N++){let V=u()*6.3,Y=.78+u()*.9;oe({x:1.2+Math.cos(V)*Y,z:154.5+Math.sin(V)*Y*.8,a:V+1.6})}for(let N=0;N<50;N++)oe({x:-11+(u()-.5)*5,z:166+(u()-.5)*9,a:u()*6.3});let Te=["#b3262b","#205B5B","#E2AE53","#2b61a8","#e9e6df","#3a3f42","#d1495b"];for(let N=0;N<58;N++){let V=N<16,Y=u()<.5,le=V?er-Dt-1.6:ae;z.push({x:V?Jn+(Y?-.055:.055):Y?-.08:.08,z:Y?Dt+(V?1.6:1):V?er:Kn-1,a:Y?0:Math.PI,tp:V?0:N%2?2:3,v:.55+u()*.3,f:u()*le,l:le,c:Te[N%7],k:u(),s:1})}C.forEach((N,V)=>he.push(Su([fu(V,!0),fu(V,!1),Hd()],N,{tipo:1,mata:{roughness:.85},perto:e?2.4:n?2.8:3.6,meio:9,longe:n?24:30,raio:.12}))),he.push(Su([du(!0),du(!1)],z,{tipo:2,mata:{roughness:.5},perto:e?2.6:4,longe:34,raio:.12}))}he.forEach(C=>s.add(C));{let C=[],z=(oe,ae,Te,N,V=1)=>{for(let Y of pu[oe]())C.push(Y.applyMatrix4(Ze(ae,.013,Te,0,N,0,V)))};for(let[oe,ae]of[[146.4,-1],[149.3,1],[151.6,-1],[144.6,1]])z("banco",Jn+ae*.335,oe,-ae*Math.PI/2);z("abraco",Jn-.42,148.2,.7),z("abraco",Jn+.5,151.9,2.1),z("abraco",2.75,154.2,1.2),z("pedido",.02,153.25,1.25),z("piquenique",Jn-1.05,150.4,.5),z("piquenique",Jn+1.25,147.2,2.2),z("piquenique",-1.6,156.9,1.1),s.add(Vr(C));let U=Wd();U.position.set(Jn+1.02,.012,149),U.rotation.y=Math.PI+.26,U.scale.setScalar(.86),s.add(U)}let P=[[.1,163.4,.7],[1.9,165.2,-1.2],[-.9,166.6,2],[3.1,168.5,.2],[1,172.5,1.5]].map(([C,z,U])=>{let oe=Vr(pu.barco());return oe.position.set(C,.012,z),oe.rotation.y=U,oe.scale.setScalar(1.12),s.add(oe),oe}),q=document.documentElement.lang==="es",ie=Xd("SAES PROFESSIONAL SERVICES",q?"Su futuro comienza aqu\xED":"O seu futuro come\xE7a aqui");ie.traverse(C=>C.castShadow=!1),s.add(ie);let pe=[[js("#f6f7f5","#205B5B",1.7),(C,z)=>[z?-6.4+2.3*(C-1.6):-9+5.2*(C-1.6),17.6+1.2*Math.sin(C*.8)]],[js("#16323c","#E2AE53",1.35),C=>[4.6+1.1*Math.sin(C*.55),9+7.4*(C-1.4)]],[js("#b8322a","#f6f7f5",1.35),C=>[-5.2+1.2*Math.sin(C*.7+1),54-6.5*(C-1.5)]]];pe.forEach(([C])=>{C.traverse(z=>z.castShadow=!1),s.add(C)});let ue=[],Ce=bs();for(let C=0;C<24;C++){let z=new Qt(new an({map:Ce,color:"#f1e6d6",transparent:!0,depthWrite:!1}));s.add(z),ue.push({s:z,x:[.88,-.86,.9][C%3],z:[80.6,92.4,103][C%3],f:C/24*3+u(),r:u()})}let Be=[];for(let C=0;C<6;C++){let z=C<2,U=z?[Ye(new Me(.9,.36,3.2),"#d9772f"),Ye(new Me(.8,.3,2.8),"#e8842f",Ze(0,.33,0)),Ye(new Me(.82,.09,2.6),"#1d2a30",Ze(0,.36,0)),Ye(new Me(.5,.18,.5),"#f3efe6",Ze(0,.56,1)),Ye(new Pe(.09,.09,.4,8),"#2b2f31",Ze(0,.68,-.3))]:[Ye(new st(.16,10,6,0,6.3,1.57,1.57),"#f4f2ec",Ze(0,.1,0,0,0,0,[.8,.8,2.6])),Ye(new Pe(.008,.01,1.1,5),"#ddd",Ze(0,.6,.05)),Ye(new Pe(.001,.3,1,3,1).scale(.05,1,1),"#fbfaf5",Ze(0,.62,-.16))],oe=Ht(U,{side:ut});oe.position.set(z?6+C*9:-9+C*5,-.76,[24,40,16,30,38,50][C]),oe.rotation.y=z?1.35:.6*C,s.add(oe),Be.push(oe)}let D=qn();D.traverse(C=>C.castShadow=!1),s.add(D);let ne=ze(-Math.sin(.36),0,-Math.cos(.36)),ce=ze(-13,7.93,2),X=[[0,ze(-2.6,9.6,-18),ze(-9.4,5.2,6)],[1,ze(-3.6,8.8,-15),ze(-9.6,5.4,8)],[2.1,ze(-4.6,7.2,-7.5),ze(-7.4,5.9,12)],[3.2,ze(-2,5.4,3.2),ze(-.6,5.4,26)],[4.4,ze(.35,3.5,12.4),ze(.2,4.3,33)],[5.2,ze(.64,2.48,23),ze(.3,3.5,50)],[6,ze(.58,2.5,37),ze(.2,3.7,64)],[6.8,ze(.62,2.3,49),ze(.1,2.4,72)],[7.6,ze(.15,1.25,63.5),ze(0,1,84)],[8.5,ze(-.8,.34,73),ze(-.55,.5,88)],[9.5,ze(-.905,.215,79.4),ze(-.62,.42,92)],[10.2,ze(-.58,.86,82),ze(-.1,.25,90)],[10.9,ze(-.25,2.9,87),ze(0,-.2,93.6)],[11.6,ze(-.1,4.9,97.5),ze(.1,1.3,111)],[12.2,ze(-.1,6.6,115),ze(.3,3,143)],[13,ze(.12,3.3,129.5),ze(.6,.7,148)],[13.8,ze(.4,.72,139.6),ze(.95,.52,149)],[14.6,ze(.5,.4,144.4),ze(1,.4,152)],[15.5,ze(.44,.33,149.3),ze(.82,.3,155.5)],[16.3,ze(-.05,.62,154),ze(.7,.45,165)],[17,ze(.1,1.5,160.5),ze(.9,3.2,176)],[19.6,ze(.5,9,190),ze(6,12,214)]],K=(C,z,U)=>{let oe=0;for(;oe<C.length-2&&z>C[oe+1][0];)oe++;let[ae,Te]=[C[oe],C[oe+1]],N=C[Math.max(0,oe-1)],V=C[Math.min(C.length-1,oe+2)],Y=Te[0]-ae[0],le=Mu((z-ae[0])/Y),me=Te[U].clone().sub(N[U]).multiplyScalar(oe?Y/(Te[0]-N[0]):Y/(Te[0]-ae[0])*.4),re=V[U].clone().sub(ae[U]).multiplyScalar(Y/(V[0]-ae[0])),Le=le*le,G=Le*le;return ae[U].clone().multiplyScalar(2*G-3*Le+1).addScaledVector(me,G-2*Le+le).addScaledVector(Te[U],3*Le-2*G).addScaledVector(re,G-Le)},ve=[[-1,ze(-62,13,28)],[1,ze(-38,13.6,35)],[2.2,ze(-24,14.2,40)],[3.6,ze(-9,15.2,46)],[6,ze(12,17.4,64)]],ye=[[7.6,ze(-.75,30,12)],[9.6,ze(-1.1,30,26)],[10.5,ze(-1.1,30,37.5)],[10.95,ze(-1.1,30,44)],[11.4,ze(-1.1,30,53)],[12.8,ze(-.6,26,108)],[14.6,ze(-1.2,17,146)],[16.2,ze(.8,12.6,165)],[17.4,ze(1.4,13.1,184)],[18.5,ze(1.4,13.6,206)],[19.6,ze(1.4,13.3,236)],[20.6,ze(1.4,11.6,269)],[21.6,ze(1.4,8.6,303)]],we=C=>C<6.8?K(ve,C,1):K(ye,C,1);ou(s);let $e=new gs,Ke=new et,L=wt,b=1,j={};return{S:s,aviao:D,luz:l,nivel(C){b=C},pos:we,quadro(C,z,U,oe){let ae=K(X,C,1),Te=K(X,C,2),N=we(C),V=we(C+.05),Y=V.clone().sub(N),le=we(C+.35).sub(we(C+.3)),me=Cs(17.2,19.4,C),re=Math.atan2(Y.x,Y.z)-Math.atan2(le.x,le.z),Le=Cs(16.2,18.7,C);ae.lerp(N.clone().add(ze(-4.4,2.5,-9.6)),Le),Te.lerp(N.clone().add(ze(9,1.4,15)),Le);{let se=1-Cs(.05,1.7,C);se>0&&(ae.y+=46*se*se,ae.z-=16*se*(1-se)+5*se,Te.lerp(ze(-7.5,0,16),se*.7))}z.position.copy(ae),z.up.set(Math.sin(U*.7)*.004*(1-Le),1,0),z.lookAt(Te),z.updateMatrixWorld(),D.position.copy(N),D.rotation.order="YXZ",D.rotation.set(di(-Math.atan2(Y.y,Math.hypot(Y.x,Y.z))*.7,-.05,me),di(Math.atan2(Y.x,Y.z),0,me),di(Mu(re*2.4,-.45,.45),0,me)),D.userData.estado(U,{farol:1,gear:me,flap:me});{let se=Cs(12.5,13.5,C),xe=Cs(15.9,16.6,C),Ue=ze(.04,1,-di(1.6,.22,se));xe>0&&Ue.lerp(Ho(z,N,di(-.56,-.74,Cs(16.6,17.1,C)),0,13),xe),Wo(N,D.rotation.y,Ue,xe>0?di(4.2,Mu(Math.hypot(N.x-Ue.x*N.y-z.position.x,N.z-Ue.z*N.y-z.position.z)*.135,4.2,7.2),xe):di(3.3,4.2,se))}$e.setFromProjectionMatrix(Ke.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));for(let se of he)se.userData.passo(U,z,$e.planes,b);c.material.uniforms.t.value=U,a.position.copy(z.position),Be.forEach((se,xe)=>se.position.y=-.76+Math.sin(U*1.3+xe)*.02),P.forEach((se,xe)=>{se.position.y=.014+Math.sin(U*1.6+xe)*.003,se.rotation.z=Math.sin(U*1.2+xe*2)*.025}),B.visible=ae.y>1.5&&(C<1||C>7),ie.visible=C<5,ie.visible&&(oe?ie.position.set(5.3+(C-3)*.9,10+Math.sin(C*1.1)*.08,27):ie.position.set(3.6+(C-2.75)*5.4,8.15+Math.sin(C*1.1)*.08,17),ie.rotation.y=Math.PI/2,ie.userData.passo(U)),pe.forEach(([se,xe])=>{if(se.visible=C<7.4,!se.visible)return;let[Ue,Ee]=xe(C,oe),[_e,He]=xe(C+.05,oe);se.position.set(Ue,-.84,Ee),se.rotation.y=Math.atan2(_e-Ue,He-Ee),se.userData.passo(U)});let G=C>6&&C<12.5;ue.forEach(se=>{if(se.s.visible=G,!G)return;let xe=(U*.35+se.f)%1;se.s.position.set(se.x+Math.sin(xe*3+se.r*6)*.05,.02+xe*.75,se.z+xe*.2),se.s.scale.setScalar(.1+xe*.55),se.s.material.opacity=.3*(1-xe)*Cs(0,.15,xe)})}}}function Tg(i,e){return .5+.5*Math.sin(i*1.7+Math.sin(e*1.3)*1.4)*Math.cos(e*1.1-Math.sin(i*.9))}var Rs=4.05,Un=9.75,ei=Un+jd,na=.75,Xt=ei+7,Qn=Xt+2.5,Pl=Xt+5,Eg=[[.4,0],[4.9,1],[7.3,2],[10.4,-1],[ei+.9,3],[Xt-.65,-1]],Ag=()=>{let i=new Ft({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{q:{value:null},k:{value:0},a:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:At+"varying vec2 v;uniform sampler2D q;uniform float k,a;void main(){float f=fbm(vec2(v.x*a*1.6,v.y*3.2)+vec2(k*.5,2.));gl_FragColor=vec4(texture2D(q,v).rgb,1.-smoothstep(f*.42,f*.42+.58,k));}"}),e=new jt,t=new Fe(new mt(2,2),i);return t.frustumCulled=!1,e.add(t),{s:e,m:i,x:null}},s0=(i,e)=>new Promise((t,n)=>{if(window[i])return t();let s=document.createElement("script");s.src=(window.BASE||"")+"js/"+e+".js?v=18",s.onload=t,s.onerror=n,document.head.append(s)}),i0=()=>s0("TERRA","terra").then(()=>Promise.all(["dia","agua","nuvens"].map(i=>new Po().loadAsync(window.TERRA[i])))).then(([i,e,t])=>{i.colorSpace=rn;for(let n of[i,e,t])n.anisotropy=8,n.wrapS=ps;return{dia:i,agua:e,nuvens:t}});function Cg(i,{onCaption:e=()=>{},onEnd:t=()=>{},onCarga:n=()=>{},onPerda:s=()=>{},direto:r=!1,parado:o=!1}={}){let a=new ul({antialias:!0,powerPreference:"high-performance"}),c=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);a.setPixelRatio(c),a.toneMapping=bc,a.toneMappingExposure=1,a.shadowMap.enabled=!0,a.shadowMap.type=mc,a.autoClear=!1,i.appendChild(a.domElement);let l=Ag(),h=new fn(38,1,.02,1500),u=null,f=null,d=null,g=null,x=!0,m=!1,p=0,_=0,y=0,S=-2,E=!1,A=0,I=[],w=0,M="",v=0,T=c,B=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((N=>{let V=N.getExtension("WEBGL_debug_renderer_info");return V?N.getParameter(V.UNMASKED_RENDERER_WEBGL):""})(a.getContext())),O=null,H=0,k=0,J=0,he=!0,te=()=>{let N=i.clientWidth||innerWidth,V=i.clientHeight||innerHeight;if(!O){h.clearViewOffset(),a.setScissorTest(!1);return}let{x:Y,y:le,w:me,h:re,k:Le}=O,G=2*V*.5*Math.tan(Math.asin(1/h.position.length()))/Math.tan(h.fov*Math.PI/360),se=Math.min(me,re)*.9/G,xe=Math.pow(se,Le);h.setViewOffset(N*xe,V*xe,N*xe/2-Y-me/2,V*xe/2-le-re/2,N,V),a.setScissorTest(!0),a.setScissor(Math.max(0,Y-2),Math.max(0,V-le-re-2),me+4,re+4)},be=()=>{let N=i.clientWidth||innerWidth,V=i.clientHeight||innerHeight;a.setSize(N,V),h.aspect=N/V,h.fov=54,h.updateProjectionMatrix(),f?.tamanho(),x&&f&&o&&P(Qn+6,Qn+6)},$=(N,V)=>{let Y=h.near!==N||h.far!==V;h.near=N,h.far=V,Y&&h.updateProjectionMatrix()},Z=(N,V=1)=>{let Y=h.aspect,le=Y>=.8?38:N==="G"?54:54+(Math.min(76,Math.atan(Math.tan(.335)/Y)*114.6)-54)*V;Math.abs(le-h.fov)>.001&&(h.fov=le,h.updateProjectionMatrix())},Ie={A(N,V,Y){return $(.2,1400),Z("A",1-Vo(2.4,3.3,N)),a.toneMappingExposure=.95,u.quadro(Math.min(N,Rs+.7),h,V,Y),u},G(N,V){$(.01,60),Z("G"),a.toneMappingExposure=1.05;let Y=N<Xt-1?Vo(Un-1.15,Un+.55,N):1-Vo(Xt-.55,Xt+1.5,N);return f.quadro(N<Xt-1?Xn(N-Rs,0,5.7):5.7,h,V,N<Xt?0:Xn((N-Xt)/(Qn-Xt)),Math.max(0,N-Xt-.7),H,Y),f},M(N,V,Y){return $(.03,1200),Z("M"),a.toneMappingExposure=.92,g.quadro(N-Un,h,V,Y),g},N(N,V,Y){return $(.2,1400),Z("N"),a.toneMappingExposure=.92,d.quadro(N-ei,h,V,Y),d}},Ae=[[Rs,.55,"A","G",1],[Un,.5,"G","M",0],[ei,na,"M","N",1],[Xt,.5,"N","G",0]],ge=N=>({A:u,G:f,M:g,N:d})[N];function F([N,V,Y,le,me],re,Le,G){let se=a.getDrawingBufferSize(new Se),xe=Xn((re-N+V)/(2*V));(!l.x||l.x.image.width!==se.x||l.x.image.height!==se.y)&&(l.x?.dispose(),l.x=new xo(se.x,se.y),l.m.uniforms.q.value=l.x);let Ue=Ie[Y](re,Le,G);me&&(Ue.aviao.visible=!1),a.render(Ue.S,h),me&&(Ue.aviao.visible=!0),a.copyFramebufferToTexture(l.x),a.clear();let Ee=Ie[le](re,Le,G);if(a.render(Ee.S,h),l.m.uniforms.k.value=xe,l.m.uniforms.a.value=h.aspect,a.render(l.s,h),me){let _e=a.shadowMap.autoUpdate,He=Ee.S.background;Ee.S.background=null,a.shadowMap.autoUpdate=!1,a.clearDepth(),h.layers.set(1),a.render(Ee.S,h),h.layers.set(0),a.shadowMap.autoUpdate=_e,Ee.S.background=He}}function P(N,V){let Y=h.aspect<.8;N<Xt+.5&&(h.clearViewOffset(),a.setScissorTest(!1)),a.clear();let le=Ae.find(Le=>Math.abs(N-Le[0])<Le[1]&&ge(Le[2])&&ge(Le[3]));if(le)return F(le,N,V,Y);let me=N<Rs||!f?"A":N>=Un&&N<ei&&g?"M":N>=ei&&N<Xt&&d?"N":"G";if(!ge(me))return;let re=Ie[me](N,V,Y);me==="G"&&N>=Xt+.5&&te(),a.render(re.S,h)}let q=N=>N<Rs||!f?"A":N>=Un&&N<ei+na?"M":N>=ei+na&&N<Xt?"N":"G";function ie(N,V){{let le=q(N);le!==M&&(M=le,!m&&U[le]!==c&&(c=U[le],I=[],w=0,a.setPixelRatio(c),be()))}let Y=-1;for(let[le,me]of Eg)N>=le&&(Y=me);Y!==S&&(S=Y,e(Y)),P(N,V),N>=(k||Pl)&&!E&&(E=!0,t(),setTimeout(()=>{m||(pe(u),pe(d),pe(g),u=d=g=null)},2500))}let pe=N=>N?.S.traverse(V=>{V.geometry?.dispose(),[].concat(V.material||[]).forEach(Y=>{Y.map?.dispose(),Y.dispose()})});function ue(N){if(!x)return;if(p=requestAnimationFrame(ue),document.hidden){A=0;return}if(m)return;if(A||(_=N-y*1e3),A){let Y=N-A;if(Y>80&&(_+=Y-80),v=Y>130?v+Math.min(Y,400):Math.max(0,v-Y*2),v>3500&&y<Pl-1.6&&!E&&!window.__semMedida&&(v=-1e9,Te.skip()),Y<700&&(I.push(Y),w+=Y,I.length>8&&w>1400)){let le=I.sort((re,Le)=>re-Le)[I.length*.6|0];I=[],w=0;let me=Math.min(1,T)*.66;le>27&&c>me?(U[M]=c=Math.max(me,c*(le>45?.74:.86)),a.setPixelRatio(c),be()):le>40&&M==="M"&&g?.nivel(.5)}}if(A=N,y=(N-_)/1e3,(!he||E)&&y<Xt){if(!ve)return;_=N-(Qn+.7)*1e3,y=Qn+.7}let V=y>=Rs-.55&&y<Un&&!ve?Rs-.55:y>=Un-.5&&y<ei&&!we?Un-.5:y>=ei-na&&y<Xt&&!ye?ei-na:0;V&&(_=N-V*1e3,y=V,J+=.012),y>=Rs+.9&&ve&&!K&&y<Un&&j().catch(z),we&&!X&&y>=Un+.9&&y<Xt&&C().catch(z),ie(y,y+J)}let Ce=new On(64,64),Be=()=>new Promise(N=>requestAnimationFrame(()=>setTimeout(N,0))),D=async(N,V)=>{if(N.S.traverse(le=>{le.isLight&&le.layers.enable(1)}),N.aviao?.traverse(le=>le.layers.enable(1)),await a.compileAsync(N.S,h),!x)return;await Be();let Y=O;O=null,a.setScissorTest(!1),h.clearViewOffset();for(let le of V)le(),a.setRenderTarget(Ce),a.render(N.S,h),a.setRenderTarget(null),await Be();O=Y},ne=null,ce=null,X=null,K=null,ve=!1,ye=!1,we=!1,$e=!1,Ke=null,L=new Promise(N=>Ke=N),b=()=>ce??=(async()=>{if(ne=ne||await i0(),!x)return;let N=$d(a,ne);for(let V in ne)a.initTexture(ne[V]);await D(N,[()=>{$(.01,60),N.quadro(2,h,0)}]),x&&(f=N,f.tamanho(),ve=!0)})(),j=()=>K??=(async()=>{if(await Promise.all([b(),s0("ESTATUA","estatua")]),await Be(),!x)return;let N=n0(a,innerWidth<700,B),V=Y=>()=>{$(.03,1200),N.quadro(Y,h,0)};await D(N,[V(1),V(4),V(9.5),V(14.6),V(17.5)]),x&&(g=N,we=!0)})(),C=()=>X??=(async()=>{if(await j(),await Be(),!x)return;let N=qd(a),V=Y=>()=>{$(.2,1400),N.quadro(Y,h,0,!1)};await D(N,[V(1),V(4)]),x&&(d=N,ye=!0)})(),z=N=>{console.warn("abertura",N),E||(E=!0,t())};a.domElement.addEventListener("webglcontextlost",N=>{if(N.preventDefault(),!x)return;x=!1,console.warn("abertura: placa de v\xEDdeo reiniciou");let V=E;E=!0,s(V)});let U=B?{A:Math.min(T,.85),G:Math.min(T,1.15),M:Math.min(T,.72),N:Math.min(T,.85)}:{A:T,G:T,M:T,N:T};async function oe(){if(window.__semMedida||o)return;let N=a.getContext(),V=new Uint8Array(4),Y=G=>{c=G,a.setPixelRatio(G),be()},le=G=>{G(),N.readPixels(0,0,1,1,N.RGBA,N.UNSIGNED_BYTE,V);let se=performance.now();return G(),G(),N.readPixels(0,0,1,1,N.RGBA,N.UNSIGNED_BYTE,V),(performance.now()-se)/2},me=async(G,se,xe)=>{let Ue=T*.5,Ee=T*.85;Y(Ue);let _e=le(se);if(await Be(),_e>70)return U[G]=xe,_e;Y(Ee);let He=le(se);await Be();let nt=Math.max(.01,(He-_e)/(Ee*Ee-Ue*Ue)),vt=Math.max(0,_e-nt*Ue*Ue);return U[G]=Math.min(T,Math.max(xe,Math.sqrt(Math.max(0,13.5-vt)/nt))),vt},re=Math.min(1,T)*.7,Le=await me("M",()=>P(Un+15,1),re);Le>11&&g&&g.nivel(Le>20?.45:.7),await me("N",()=>P(ei+3.6,1),re),U.A=Math.min(T,Math.max(U.N*.95,re)),U.G=Math.min(T,Math.max(U.N*1.25,re)),Y(U.A)}let ae=(async()=>{let N=i0();if(N.catch(()=>{}),await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load("500 40px Poppins")]),r)ne=await N,await b();else{let V=performance.now(),Y=innerWidth<700?14e3:13e3;n(.06);let le=Jd(a);if(await D(le,[()=>{$(.2,1400),le.quadro(1,h,0)},()=>le.quadro(3,h,0)]),!x)return;u=le,n(.25);let me=(async()=>{for(let[re,Le]of[[b,.42],[j,.8],[C,.95]]){if(!x||!he)return;await re(),n(Le)}x&&he&&!$e&&(be(),await oe()),n(1)})();me.catch(z),await Promise.race([me,L,new Promise(re=>setTimeout(re,Math.max(0,Y-performance.now()+V)))]),he||await b()}x&&(be(),$e=!0,y=r?Qn+.7:0,A=0,_=performance.now()-(r?(Qn+.7)*1e3:0),o?P(Qn+6,Qn+6):p=requestAnimationFrame(ue))})();ae.catch(z),addEventListener("resize",be);let Te={FIM:Pl,pronto:ae,tudo:()=>ae.then(C),nitido(){let N=U.G;c<N&&(c=N,I=[],a.setPixelRatio(c),be())},skip(){if(!$e||!f){he=!1,Ke(),E||(E=!0,t());return}if(y<Pl-.6){let N=y<Xt?Qn-1.5:y;y=N,_=performance.now()-N*1e3,k=N+1.5}},janela(N){O=N,o&&f&&P(Qn+6,Qn+6)},gira(N){H=N},get cedo(){return!f},get _d(){return{R:a,A:u,G:f,N:d,M:g,cam:h}},seek(N){m=!0,y=N,ie(N,N)},dispose(){x=!1,cancelAnimationFrame(p),removeEventListener("resize",be),[u,f,d,g].forEach(pe),a.dispose(),a.forceContextLoss(),a.domElement.remove()}};return Te}return m0(Rg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
