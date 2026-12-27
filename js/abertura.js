var Abertura=(()=>{var Cl=Object.defineProperty;var e0=Object.getOwnPropertyDescriptor;var t0=Object.getOwnPropertyNames;var n0=Object.prototype.hasOwnProperty;var Su=(i,e)=>{for(var t in e)Cl(i,t,{get:e[t],enumerable:!0})},i0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of t0(e))!n0.call(i,s)&&s!==t&&Cl(i,s,{get:()=>e[s],enumerable:!(n=e0(e,s))||n.enumerable});return i};var s0=i=>i0(Cl({},"__esModule",{value:!0}),i);var _g={};Su(_g,{start:()=>yg});var nf=0,mh=1,sf=2;var gh=1,hc=2,xi=3,Oi=0,Yt=1,ht=2,Wi=0,Us=1,Xi=2,xh=3,yh=4,rf=5,ls=100,of=101,af=102,cf=103,lf=104,hf=200,uf=201,ff=202,df=203,Pa=204,Da=205,pf=206,mf=207,gf=208,xf=209,yf=210,_f=211,vf=212,Mf=213,Sf=214,uc=0,fc=1,dc=2,Ns=3,pc=4,mc=5,gc=6,xc=7,_h=0,bf=1,wf=2,qi=0,Tf=1,Ef=2,Af=3,yc=4,Cf=5,Rf=6,If=7;var vh=300,Gs=301,ks=302,_c=303,vc=304,No=306,hs=1e3,cs=1001,La=1002,Mn=1003,Pf=1004;var Bo=1005;var ei=1006,Mc=1007;var xs=1008;var ii=1009,Mh=1010,Sh=1011,Dr=1012,Sc=1013,ys=1014,si=1015,Lr=1016,bc=1017,wc=1018,Ur=1020,bh=35902,wh=35899,Th=1021,Eh=1022,Hn=1023,Mr=1026,Nr=1027,Tc=1028,Ec=1029,Ah=1030,Ac=1031;var Cc=1033,Fo=33776,Oo=33777,zo=33778,Go=33779,Rc=35840,Ic=35841,Pc=35842,Dc=35843,Lc=36196,Uc=37492,Nc=37496,Bc=37808,Fc=37809,Oc=37810,zc=37811,Gc=37812,kc=37813,Vc=37814,Hc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,$c=37821,Jc=36492,Kc=36494,jc=36495,Qc=36283,el=36284,tl=36285,nl=36286;var ao=2300,Ua=2301,Ra=2302,sh=2400,rh=2401,oh=2402;var Df=3200,Lf=3201;var Ch=0,Uf=1,Wn="",en="srgb",Bs="srgb-linear",co="linear",xt="srgb";var Ls=7680;var ah=519,Nf=512,Bf=513,Ff=514,Rh=515,Of=516,zf=517,Gf=518,kf=519,Na=35044,Ih=35048;var Ph="300 es",Qn=2e3,lo=2001;var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,Ba=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function r0(i,e){return(i%e+e)%e}function Il(i,e,t){return(1-t)*i+t*e}function fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==p||l!==f||u!==g){let m=1-a,d=c*p+l*f+u*g+h*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let A=Math.sqrt(v),T=Math.atan2(A,d*y);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let M=a*y;if(c=c*m+p*M,l=l*m+f*M,u=u*m+g*M,h=h*m+x*M,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*p,e[t+1]=c*g+u*p+l*h-a*f,e[t+2]=l*g+u*f+a*p-c*h,e[t+3]=u*g-a*h-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),p=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"YZX":this._x=p*u*h+l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h-p*f*g;break;case"XZY":this._x=p*u*h-l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=n+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new H,bu=new zt,at=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],x=s[0],m=s[3],d=s[6],y=s[1],v=s[4],M=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*x+a*y+c*A,r[3]=o*m+a*v+c*T,r[6]=o*d+a*M+c*R,r[1]=l*x+u*y+h*A,r[4]=l*m+u*v+h*T,r[7]=l*d+u*M+h*R,r[2]=p*x+f*y+g*A,r[5]=p*m+f*v+g*T,r[8]=p*d+f*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,p=a*c-u*r,f=l*r-o*c,g=t*h+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=p*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new at;function Dh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vf(){let i=Sr("canvas");return i.style.display="block",i}var wu={};function br(i){i in wu||(wu[i]=!0,console.warn(i))}function Hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Tu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o0(){let i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:e,whitePoint:n,transfer:co,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ft=o0();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=Sr("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a0=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ll(s[o].image)):r.push(Ll(s[o]))}else r=Ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var c0=0,Ul=new H,an=class i extends zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=cs,s=cs,r=ei,o=xs,a=Hn,c=ii,l=i.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Bi(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=vh;an.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,M=(f+1)/2,A=(d+1)/2,T=(u+p)/4,R=(h+x)/4,w=(g+m)/4;return v>M&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=R/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(p-u)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new an(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),ta.subVectors(this.max,Zr),ir.subVectors(e.a,Zr),sr.subVectors(e.b,Zr),rr.subVectors(e.c,Zr),ns.subVectors(sr,ir),is.subVectors(rr,sr),Rs.subVectors(ir,rr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Rs.z,Rs.y,ns.z,0,-ns.x,is.z,0,-is.x,Rs.z,0,-Rs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Rs.y,Rs.x,0];return!Nl(t,ir,sr,rr,ta)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,ir,sr,rr,ta))?!1:(na.crossVectors(ns,is),t=[na.x,na.y,na.z],Nl(t,ir,sr,rr,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new H,new H,new H,new H,new H,new H,new H,new H],Jn=new H,ea=new kn,ir=new H,sr=new H,rr=new H,ns=new H,is=new H,Rs=new H,Zr=new H,ta=new H,na=new H,Is=new H;function Nl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var l0=new kn,$r=new H,Bl=new H,pi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Bl)),this.expandByPoint($r.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new H,Fl=new H,ia=new H,ss=new H,Ol=new H,sa=new H,zl=new H,Tr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fl.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(Fl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ia),a=ss.dot(this.direction),c=-ss.dot(ia),l=ss.lengthSq(),u=Math.abs(1-o*o),h,p,f,g;if(u>0)if(h=o*c-a,p=o*a-c,g=r*u,h>=0)if(p>=-g)if(p<=g){let x=1/u;h*=x,p*=x,f=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fl).addScaledVector(ia,p),f}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){Ol.subVectors(t,e),sa.subVectors(n,e),zl.crossVectors(Ol,sa);let o=this.direction.dot(zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,e);let c=a*this.direction.dot(sa.crossVectors(ss,sa));if(c<0)return null;let l=a*this.direction.dot(Ol.cross(ss));if(l<0||c+l>o)return null;let u=-a*ss.dot(zl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,p,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,p,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,p,f,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=p-x*l,t[9]=-a*c,t[2]=x-p*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,f=c*h,g=l*u,x=l*h;t[0]=p+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,f=c*h,g=l*u,x=l*h;t[0]=p-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=p*l+x,t[1]=c*h,t[5]=x*l+p,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-p*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=p-x*h}else if(e.order==="XZY"){let p=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h0,e,u0)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),rs.crossVectors(n,In),rs.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),rs.crossVectors(n,In)),rs.normalize(),ra.crossVectors(In,rs),s[0]=rs.x,s[4]=ra.x,s[8]=In.x,s[1]=rs.y,s[5]=ra.y,s[9]=In.y,s[2]=rs.z,s[6]=ra.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],v=n[7],M=n[11],A=n[15],T=s[0],R=s[4],w=s[8],S=s[12],_=s[1],P=s[5],z=s[9],X=s[13],G=s[2],ee=s[6],te=s[10],Y=s[14],N=s[3],k=s[7],ie=s[11],ge=s[15];return r[0]=o*T+a*_+c*G+l*N,r[4]=o*R+a*P+c*ee+l*k,r[8]=o*w+a*z+c*te+l*ie,r[12]=o*S+a*X+c*Y+l*ge,r[1]=u*T+h*_+p*G+f*N,r[5]=u*R+h*P+p*ee+f*k,r[9]=u*w+h*z+p*te+f*ie,r[13]=u*S+h*X+p*Y+f*ge,r[2]=g*T+x*_+m*G+d*N,r[6]=g*R+x*P+m*ee+d*k,r[10]=g*w+x*z+m*te+d*ie,r[14]=g*S+x*X+m*Y+d*ge,r[3]=y*T+v*_+M*G+A*N,r[7]=y*R+v*P+M*ee+A*k,r[11]=y*w+v*z+M*te+A*ie,r[15]=y*S+v*X+M*Y+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],f=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*c*h-s*l*h-r*a*p+n*l*p+s*a*f-n*c*f)+x*(+t*c*f-t*l*p+r*o*p-s*o*f+s*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+d*(-s*a*u-t*c*h+t*a*p+s*o*h-n*o*p+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],f=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=h*m*l-x*p*l+x*c*f-a*m*f-h*c*d+a*p*d,v=g*p*l-u*m*l-g*c*f+o*m*f+u*c*d-o*p*d,M=u*x*l-g*h*l+g*a*f-o*x*f-u*a*d+o*h*d,A=g*h*c-u*x*c-g*a*p+o*x*p+u*a*m-o*h*m,T=t*y+n*v+s*M+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=y*R,e[1]=(x*p*r-h*m*r-x*s*f+n*m*f+h*s*d-n*p*d)*R,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*R,e[3]=(h*c*r-a*p*r-h*s*l+n*p*l+a*s*f-n*c*f)*R,e[4]=v*R,e[5]=(u*m*r-g*p*r+g*s*f-t*m*f-u*s*d+t*p*d)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*R,e[7]=(o*p*r-u*c*r+u*s*l-t*p*l-o*s*f+t*c*f)*R,e[8]=M*R,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*d-t*h*d)*R,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*d+t*a*d)*R,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*R,e[12]=A*R,e[13]=(u*x*s-g*h*s+g*n*p-t*x*p-u*n*m+t*h*m)*R,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*p+t*a*p)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,p=r*l,f=r*u,g=r*h,x=o*u,m=o*h,d=a*h,y=c*l,v=c*u,M=c*h,A=n.x,T=n.y,R=n.z;return s[0]=(1-(x+d))*A,s[1]=(f+M)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(p+d))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(m-y)*R,s[10]=(1-(p+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);let l=1/r,u=1/o,h=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Qn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Qn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===lo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Qn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===lo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new H,Kn=new tt,h0=new H(0,0,0),u0=new H(1,1,1),rs=new H,ra=new H,In=new H,Au=new tt,Cu=new zt,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f0=0,Ru=new H,ar=new zt,Di=new tt,oa=new H,Jr=new H,d0=new H,p0=new zt,Iu=new H(1,0,0),Pu=new H(0,1,0),Du=new H(0,0,1),Lu={type:"added"},m0={type:"removed"},cr={type:"childadded",child:null},Gl={type:"childremoved",child:null},Et=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new gn,n=new zt,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new at}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Jr,oa,this.up):Di.lookAt(oa,Jr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Di),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m0),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,d0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,p0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new H(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new H,Li=new H,kl=new H,Ui=new H,lr=new H,hr=new H,Uu=new H,Vl=new H,Hl=new H,Wl=new H,Xl=new Tt,ql=new Tt,Yl=new Tt,Ni=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),Li.subVectors(n,t),kl.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Li),c=jn.dot(kl),l=Li.dot(Li),u=Li.dot(kl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,f=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),Li.subVectors(e,t),jn.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),jn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),hr.subVectors(r,n),Vl.subVectors(e,n);let c=lr.dot(Vl),l=hr.dot(Vl);if(c<=0&&l<=0)return t.copy(n);Hl.subVectors(e,s);let u=lr.dot(Hl),h=hr.dot(Hl);if(u>=0&&h<=u)return t.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(lr,o);Wl.subVectors(e,r);let f=lr.dot(Wl),g=hr.dot(Wl);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(hr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Uu.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Uu,a);let d=1/(m+x+p);return o=x*d,a=p*d,t.copy(n).addScaledVector(lr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=r0(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zl(o,r,e+1/3),this.g=Zl(o,r,e),this.b=Zl(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return ft.workingToColorSpace(rn.copy(this),e),Math.round(lt(rn.r*255,0,255))*65536+Math.round(lt(rn.g*255,0,255))*256+Math.round(lt(rn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=en){ft.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(aa);let n=Il(os.h,aa.h,t),s=Il(os.s,aa.s,t),r=Il(os.l,aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Be;Be.NAMES=Wf;var g0=0,ti=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Us,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=Da,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vn=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new H,ca=new ye,x0=0,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Na,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Na&&(e.usage=this.usage),e}};var fo=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},y0=0,zn=new tt,$l=new Et,ur=new H,Pn=new kn,Kr=new kn,Jt=new H,it=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dh(e)?po:fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Pn.min,Kr.min),Pn.expandByPoint(Jt),Jt.addVectors(Pn.max,Kr.max),Pn.expandByPoint(Jt)):(Pn.expandByPoint(Kr.min),Pn.expandByPoint(Kr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Jt.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(e,l),Jt.add(ur)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new H,c[w]=new H;let l=new H,u=new H,h=new H,p=new ye,f=new ye,g=new ye,x=new H,m=new H;function d(w,S,_){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),p.fromBufferAttribute(r,w),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),f.sub(p),g.sub(p);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),a[w].add(x),a[S].add(x),a[_].add(x),c[w].add(m),c[S].add(m),c[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,S=y.length;w<S;++w){let _=y[w],P=_.start,z=_.count;for(let X=P,G=P+z;X<G;X+=3)d(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let v=new H,M=new H,A=new H,T=new H;function R(w){A.fromBufferAttribute(s,w),T.copy(A);let S=a[w];v.copy(S),v.sub(A.multiplyScalar(A.dot(S))).normalize(),M.crossVectors(T,S);let P=M.dot(c[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,P)}for(let w=0,S=y.length;w<S;++w){let _=y[w],P=_.start,z=_.count;for(let X=P,G=P+z;X<G;X+=3)R(e.getX(X+0)),R(e.getX(X+1)),R(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,h=new H;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let d=0;d<u;d++)p[g++]=l[f++]}return new vt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],f=e(p,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new tt,Ps=new Tr,la=new pi,Bu=new H,ha=new H,ua=new H,fa=new H,Jl=new H,da=new H,Fu=new H,pa=new H,Pe=class extends Et{constructor(e=new it,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Jl.fromBufferAttribute(h,e),o?da.addScaledVector(Jl,u):da.addScaledVector(Jl.sub(t),u))}t.add(da)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(la.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(la,Bu)===null||Ps.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=v;M<A;M+=3){let T=a.getX(M),R=a.getX(M+1),w=a.getX(M+2);s=ma(this,d,e,n,l,u,h,T,R,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=ma(this,o,e,n,l,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=v;M<A;M+=3){let T=M,R=M+1,w=M+2;s=ma(this,d,e,n,l,u,h,T,R,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let y=m,v=m+1,M=m+2;s=ma(this,o,e,n,l,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function _0(i,e,t,n,s,r,o,a){let c;if(e.side===Yt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Oi,a),c===null)return null;pa.copy(a),pa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pa);return l<t.near||l>t.far?null:{distance:l,point:pa.clone(),object:i}}function ma(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ha),i.getVertexPosition(c,ua),i.getVertexPosition(l,fa);let u=_0(i,e,t,n,ha,ua,fa,Fu);if(u){let h=new H;Ni.getBarycoord(Fu,ha,ua,fa,h),s&&(u.uv=Ni.getInterpolatedAttribute(s,a,c,l,h,new ye)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,a,c,l,h,new ye)),o&&(u.normal=Ni.getInterpolatedAttribute(o,a,c,l,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new H,materialIndex:0};Ni.getNormal(ha,ua,fa,p.normal),u.face=p,u.barycoord=h}return u}var _e=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2));function g(x,m,d,y,v,M,A,T,R,w,S){let _=M/R,P=A/w,z=M/2,X=A/2,G=T/2,ee=R+1,te=w+1,Y=0,N=0,k=new H;for(let ie=0;ie<te;ie++){let ge=ie*P-X;for(let De=0;De<ee;De++){let Te=De*_-z;k[x]=Te*y,k[m]=ge*v,k[d]=G,l.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[d]=T>0?1:-1,u.push(k.x,k.y,k.z),h.push(De/R),h.push(1-ie/w),Y+=1}}for(let ie=0;ie<w;ie++)for(let ge=0;ge<R;ge++){let De=p+ge+ee*ie,Te=p+ge+ee*(ie+1),B=p+(ge+1)+ee*(ie+1),J=p+(ge+1)+ee*ie;c.push(De,Te,J),c.push(Te,B,J),N+=6}a.addGroup(f,N,S),f+=N,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function v0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Xf={clone:Vs,merge:un},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=S0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mo=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new H,Ou=new ye,zu=new ye,on=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,zu),t.subVectors(zu,Ou)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,dr=1,Ga=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new on(fr,dr,e,t);r.layers=this.layers,this.add(r);let o=new on(fr,dr,e,t);o.layers=this.layers,this.add(o);let a=new on(fr,dr,e,t);a.layers=this.layers,this.add(a);let c=new on(fr,dr,e,t);c.layers=this.layers,this.add(c);let l=new on(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},go=class extends an{constructor(e=[],t=Gs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _e(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Wi});r.uniforms.tEquirect.value=t;let o=new Pe(s,r),a=t.minFilter;return t.minFilter===xs&&(t.minFilter=ei),new Ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},rt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Gi=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cn=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Na,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new H,Ar=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xn=class extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr,jr=new H,mr=new H,gr=new H,xr=new ye,Qr=new ye,qf=new tt,ga=new H,eo=new H,xa=new H,Gu=new ye,Kl=new ye,ku=new ye,ln=class extends Et{constructor(e=new xn){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xo(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Ar(n,3,0,!1)),pr.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),qf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ya(ga.set(-.5,-.5,0),gr,o,mr,s,r),ya(eo.set(.5,-.5,0),gr,o,mr,s,r),ya(xa.set(.5,.5,0),gr,o,mr,s,r),Gu.set(0,0),Kl.set(1,0),ku.set(1,1);let a=e.ray.intersectTriangle(ga,eo,xa,!1,jr);if(a===null&&(ya(eo.set(-.5,.5,0),gr,o,mr,s,r),Kl.set(0,1),a=e.ray.intersectTriangle(ga,xa,eo,!1,jr),a===null))return;let c=e.ray.origin.distanceTo(jr);c<e.near||c>e.far||t.push({distance:c,point:jr.clone(),uv:Ni.getInterpolation(jr,ga,eo,xa,Gu,Kl,ku,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ya(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qr.x=r*xr.x-s*xr.y,Qr.y=s*xr.x+r*xr.y):Qr.copy(xr),i.copy(e),i.x+=Qr.x,i.y+=Qr.y,i.applyMatrix4(qf)}var Va=class extends an{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Mn,u=Mn,h,p){super(null,o,a,c,l,u,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var us=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new tt,Vu=new tt,_a=[],Hu=new kn,w0=new tt,to=new Pe,no=new pi,hn=class extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,w0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Hu.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),no.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Vu.multiplyMatrices(n,yr),to.matrixWorld=Vu,to.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let c=_a[o];c.instanceId=r,c.object=this,t.push(c)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(s*this.count),s,this.count,Tc,si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jl=new H,T0=new H,E0=new at,ui=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jl.subVectors(n,t).cross(T0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||E0.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new pi,A0=new ye(.5,.5),va=new H,fs=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],f=r[7],g=r[8],x=r[9],m=r[10],d=r[11],y=r[12],v=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-o,f-u,d-g,A-y).normalize(),s[1].setComponents(l+o,f+u,d+g,A+y).normalize(),s[2].setComponents(l+a,f+h,d+x,A+v).normalize(),s[3].setComponents(l-a,f-h,d-x,A-v).normalize(),n)s[4].setComponents(c,p,m,M).normalize(),s[5].setComponents(l-c,f-p,d-m,A-M).normalize();else if(s[4].setComponents(l-c,f-p,d-m,A-M).normalize(),t===Qn)s[5].setComponents(l+c,f+p,d+m,A+M).normalize();else if(t===lo)s[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=A0.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ha=new H,Wa=new H,Wu=new tt,io=new Tr,Ma=new pi,Ql=new H,Xu=new H,Xa=class extends Et{constructor(e=new it,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ha.fromBufferAttribute(t,s-1),Wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ha.distanceTo(Wa);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;Wu.copy(s).invert(),io.copy(e.ray).applyMatrix4(Wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let d=u.getX(x),y=u.getX(x+1),v=Sa(this,e,io,c,d,y,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),d=Sa(this,e,io,c,x,m,g-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let d=Sa(this,e,io,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Sa(this,e,io,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ha.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ha,Wa,Ql,Xu)>n)return;Ql.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ql);if(!(l<e.near||l>e.far))return{distance:l,point:Xu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var qu=new H,Yu=new H,yo=class extends Xa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qu.fromBufferAttribute(t,s),Yu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qu.distanceTo(Yu);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ki=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zu=new tt,ch=new Tr,ba=new pi,wa=new H,ds=class extends Et{constructor(e=new it,t=new ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;Zu.copy(s).invert(),ch.copy(e.ray).applyMatrix4(Zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=p,x=f;g<x;g++){let m=l.getX(g);wa.fromBufferAttribute(h,m),$u(wa,m,c,s,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=p,x=f;g<x;g++)wa.fromBufferAttribute(h,g),$u(wa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $u(i,e,t,n,s,r,o){let a=ch.distanceSqToPoint(i);if(a<t){let c=new H;ch.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _o=class extends an{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vo=class extends an{constructor(e,t,n=ys,s,r,o,a=Mn,c=Mn,l,u=Mr,h=1){if(u!==Mr&&u!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mo=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dn=class i extends it{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,p=t,f=2*h+p,g=n*2+r,x=s+1,m=new H,d=new H;for(let y=0;y<=g;y++){let v=0,M=0,A=0,T=0;if(y<=n){let S=y/n,_=S*Math.PI/2;M=-u-e*Math.cos(_),A=e*Math.sin(_),T=-e*Math.cos(_),v=S*h}else if(y<=n+r){let S=(y-n)/r;M=-u+S*t,A=e,T=0,v=h+S*p}else{let S=(y-n-r)/n,_=S*Math.PI/2;M=u+e*Math.sin(_),A=e*Math.cos(_),T=e*Math.sin(_),v=h+p+S*h}let R=Math.max(0,Math.min(1,v/f)),w=0;y===0?w=.5/s:y===g&&(w=-.5/s);for(let S=0;S<=s;S++){let _=S/s,P=_*Math.PI*2,z=Math.sin(P),X=Math.cos(P);d.x=-A*X,d.y=M,d.z=A*z,a.push(d.x,d.y,d.z),m.set(-A*X,T,A*z),m.normalize(),c.push(m.x,m.y,m.z),l.push(_+w,R)}if(y>0){let S=(y-1)*x;for(let _=0;_<s;_++){let P=S+_,z=S+_+1,X=y*x+_,G=y*x+_+1;o.push(P,z,X),o.push(z,G,X)}}}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},mi=class i extends it{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new H,u=new ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Re=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],p=[],f=[],g=0,x=[],m=n/2,d=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(f,2));function y(){let M=new H,A=new H,T=0,R=(t-e)/n;for(let w=0;w<=r;w++){let S=[],_=w/r,P=_*(t-e)+e;for(let z=0;z<=s;z++){let X=z/s,G=X*c+a,ee=Math.sin(G),te=Math.cos(G);A.x=P*ee,A.y=-_*n+m,A.z=P*te,h.push(A.x,A.y,A.z),M.set(ee,R,te).normalize(),p.push(M.x,M.y,M.z),f.push(X,1-_),S.push(g++)}x.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){let _=x[S][w],P=x[S+1][w],z=x[S+1][w+1],X=x[S][w+1];(e>0||S!==0)&&(u.push(_,P,X),T+=3),(t>0||S!==r-1)&&(u.push(P,z,X),T+=3)}l.addGroup(d,T,0),d+=T}function v(M){let A=g,T=new ye,R=new H,w=0,S=M===!0?e:t,_=M===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*_,0),p.push(0,_,0),f.push(.5,.5),g++;let P=g;for(let z=0;z<=s;z++){let G=z/s*c+a,ee=Math.cos(G),te=Math.sin(G);R.x=S*te,R.y=m*_,R.z=S*ee,h.push(R.x,R.y,R.z),p.push(0,_,0),T.x=ee*.5+.5,T.y=te*.5*_+.5,f.push(T.x,T.y),g++}for(let z=0;z<s;z++){let X=A+z,G=P+z;M===!0?u.push(G,G+1,X):u.push(G+1,G,X),w+=3}l.addGroup(d,w,M===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kt=class i extends Re{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class i extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new H,M=new H,A=new H;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],M),f(t[T+2],A),c(v,M,A,y)}function c(y,v,M,A){let T=A+1,R=[];for(let w=0;w<=T;w++){R[w]=[];let S=y.clone().lerp(M,w/T),_=v.clone().lerp(M,w/T),P=T-w;for(let z=0;z<=P;z++)z===0&&w===T?R[w][z]=S:R[w][z]=S.clone().lerp(_,z/P)}for(let w=0;w<T;w++)for(let S=0;S<2*(T-w)-1;S++){let _=Math.floor(S/2);S%2===0?(p(R[w][_+1]),p(R[w+1][_]),p(R[w][_])):(p(R[w][_+1]),p(R[w+1][_+1]),p(R[w+1][_]))}}function l(y){let v=new H;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function u(){let y=new H;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=m(y)/2/Math.PI+.5,A=d(y)/Math.PI+.5;o.push(M,1-A)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],A=o[y+4],T=Math.max(v,M,A),R=Math.min(v,M,A);T>.9&&R<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,v){let M=y*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function g(){let y=new H,v=new H,M=new H,A=new H,T=new ye,R=new ye,w=new ye;for(let S=0,_=0;S<r.length;S+=9,_+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),w.set(o[_+4],o[_+5]),A.copy(y).add(v).add(M).divideScalar(3);let P=m(A);x(T,_+0,y,P),x(R,_+2,v,P),x(w,_+4,M,P)}}function x(y,v,M,A){A<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ye:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new tt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rr=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*h+this.aX,l=p*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ya=class extends Rr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ta=new H,eh=new Uh,th=new Uh,nh=new Uh,Sn=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),l=Ta);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),eh.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,x,m),th.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,x,m),nh.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),th.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),nh.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(eh.calc(c),th.calc(c),nh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ju(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function C0(i,e){let t=1-i;return t*t*e}function R0(i,e){return 2*(1-i)*i*e}function I0(i,e){return i*i*e}function ro(i,e,t,n){return C0(i,e)+R0(i,t)+I0(i,n)}function P0(i,e){let t=1-i;return t*t*t*e}function D0(i,e){let t=1-i;return 3*t*t*i*e}function L0(i,e){return 3*(1-i)*i*i*e}function U0(i,e){return i*i*i*e}function oo(i,e,t,n,s){return P0(i,e)+D0(i,t)+L0(i,n)+U0(i,s)}var So=class extends yn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,s.x,r.x,o.x,a.x),oo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends yn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,s.x,r.x,o.x,a.x),oo(e,s.y,r.y,o.y,a.y),oo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends yn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends yn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends yn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,s.x,r.x,o.x),ro(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends yn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,s.x,r.x,o.x),ro(e,s.y,r.y,o.y),ro(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vi=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ju(a,c.x,l.x,u.x,h.x),Ju(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:Sn,CubicBezierCurve:So,CubicBezierCurve3:Za,EllipseCurve:Rr,LineCurve:bo,LineCurve3:$a,QuadraticBezierCurve:wo,QuadraticBezierCurve3:To,SplineCurve:Vi}),Ka=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ja[s.type]().fromJSON(s))}return this}},Hi=class extends Ka{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wo(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new So(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vi(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Rr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nt=class extends Hi{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Hi().fromJSON(s))}return this}};function N0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=G0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let p=t;p<s;p+=t){let f=i[p],g=i[p+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Eo(r,o,t,a,c,l,0),o}function Yf(i,e,t,n,s){let r;if(s===K0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ku(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ku(o/n|0,i[o],i[o+1],r);return r&&Ir(r,r.next)&&(Co(r),r=r.next),r}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&X0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?F0(i,n,s,r):B0(i)){e.push(c.i,i.i,l.i),Co(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=O0(Fs(i),e),Eo(i,e,t,n,s,r,2)):o===2&&z0(i,e,t,n,s,r):Eo(Fs(i),e,t,n,s,r,1);break}}}function B0(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),p=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&so(s,a,r,c,o,l,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function F0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,p=o.y,f=Math.min(a,c,l),g=Math.min(u,h,p),x=Math.max(a,c,l),m=Math.max(u,h,p),d=lh(f,g,e,t,n),y=lh(x,m,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=d&&M&&M.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&so(a,u,c,h,l,p,v.x,v.y)&&Ut(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&so(a,u,c,h,l,p,M.x,M.y)&&Ut(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=d;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&so(a,u,c,h,l,p,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&so(a,u,c,h,l,p,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function O0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ir(n,s)&&$f(n,t,t.next,s)&&Ao(n,s)&&Ao(s,n)&&(e.push(n.i,t.i,s.i),Co(t),Co(t.next),t=i=s),t=t.next}while(t!==i);return Fs(t)}function z0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Z0(o,a)){let c=Jf(o,a);o=Fs(o,o.next),c=Fs(c,c.next),Eo(o,e,t,n,s,r,0),Eo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function G0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Yf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Y0(l))}s.sort(k0);for(let r=0;r<s.length;r++)t=V0(s[r],t);return t}function k0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function V0(i,e){let t=H0(i,e);if(!t)return e;let n=Jf(t,i);return Fs(n,n.next),Fs(t,t.next)}function H0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Zf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ao(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&W0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function W0(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function X0(i,e,t,n){let s=i;do s.z===0&&(s.z=lh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,q0(s)}function q0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function lh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Y0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function so(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Zf(i,e,t,n,s,r,o,a)}function Z0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$0(i,e)&&(Ao(i,e)&&Ao(e,i)&&J0(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Ir(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function $f(i,e,t,n){let s=Aa(Ut(i,e,t)),r=Aa(Ut(i,e,n)),o=Aa(Ut(t,n,i)),a=Aa(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&Ea(i,t,e)||r===0&&Ea(i,n,e)||o===0&&Ea(t,i,n)||a===0&&Ea(t,e,n))}function Ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Aa(i){return i>0?1:i<0?-1:0}function $0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ao(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function J0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jf(i,e){let t=hh(i.i,i.x,i.y),n=hh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ku(i,e,t,n){let s=hh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var uh=class{static triangulate(e,t,n=2){return N0(e,t,n)}},di=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ju(e),Qu(n,e);let o=e.length;t.forEach(ju);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Qu(n,t[c]);let a=uh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ju(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Kt=class i extends it{constructor(e=new Nt([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:j0,v,M=!1,A,T,R,w;d&&(v=d.getSpacedPoints(u),M=!0,p=!1,A=d.computeFrenetFrames(u,!1),T=new H,R=new H,w=new H),p||(m=0,f=0,g=0,x=0);let S=a.extractPoints(l),_=S.shape,P=S.holes;if(!di.isClockWise(_)){_=_.reverse();for(let q=0,Z=P.length;q<Z;q++){let Q=P[q];di.isClockWise(Q)&&(P[q]=Q.reverse())}}function X(q){let Q=10000000000000001e-36,ue=q[0];for(let be=1;be<=q.length;be++){let xe=be%q.length,Ee=q[xe],Je=Ee.x-ue.x,Ye=Ee.y-ue.y,L=Je*Je+Ye*Ye,b=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(ue.x),Math.abs(ue.y)),C=Q*b*b;if(L<=C){q.splice(xe,1),be--;continue}ue=Ee}}X(_),P.forEach(X);let G=P.length,ee=_;for(let q=0;q<G;q++){let Z=P[q];_=_.concat(Z)}function te(q,Z,Q){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(Z,Q)}let Y=_.length;function N(q,Z,Q){let ue,be,xe,Ee=q.x-Z.x,Je=q.y-Z.y,Ye=Q.x-q.x,L=Q.y-q.y,b=Ee*Ee+Je*Je,C=Ee*L-Je*Ye;if(Math.abs(C)>Number.EPSILON){let E=Math.sqrt(b),U=Math.sqrt(Ye*Ye+L*L),F=Z.x-Je/E,re=Z.y+Ee/E,oe=Q.x-L/U,ne=Q.y+Ye/U,se=((oe-F)*L-(ne-re)*Ye)/(Ee*L-Je*Ye);ue=F+Ee*se-q.x,be=re+Je*se-q.y;let $=ue*ue+be*be;if($<=2)return new ye(ue,be);xe=Math.sqrt($/2)}else{let E=!1;Ee>Number.EPSILON?Ye>Number.EPSILON&&(E=!0):Ee<-Number.EPSILON?Ye<-Number.EPSILON&&(E=!0):Math.sign(Je)===Math.sign(L)&&(E=!0),E?(ue=-Je,be=Ee,xe=Math.sqrt(b)):(ue=Ee,be=Je,xe=Math.sqrt(b/2))}return new ye(ue/xe,be/xe)}let k=[];for(let q=0,Z=ee.length,Q=Z-1,ue=q+1;q<Z;q++,Q++,ue++)Q===Z&&(Q=0),ue===Z&&(ue=0),k[q]=N(ee[q],ee[Q],ee[ue]);let ie=[],ge,De=k.concat();for(let q=0,Z=G;q<Z;q++){let Q=P[q];ge=[];for(let ue=0,be=Q.length,xe=be-1,Ee=ue+1;ue<be;ue++,xe++,Ee++)xe===be&&(xe=0),Ee===be&&(Ee=0),ge[ue]=N(Q[ue],Q[xe],Q[Ee]);ie.push(ge),De=De.concat(ge)}let Te;if(m===0)Te=di.triangulateShape(ee,P);else{let q=[],Z=[];for(let Q=0;Q<m;Q++){let ue=Q/m,be=f*Math.cos(ue*Math.PI/2),xe=g*Math.sin(ue*Math.PI/2)+x;for(let Ee=0,Je=ee.length;Ee<Je;Ee++){let Ye=te(ee[Ee],k[Ee],xe);de(Ye.x,Ye.y,-be),ue===0&&q.push(Ye)}for(let Ee=0,Je=G;Ee<Je;Ee++){let Ye=P[Ee];ge=ie[Ee];let L=[];for(let b=0,C=Ye.length;b<C;b++){let E=te(Ye[b],ge[b],xe);de(E.x,E.y,-be),ue===0&&L.push(E)}ue===0&&Z.push(L)}}Te=di.triangulateShape(q,Z)}let B=Te.length,J=g+x;for(let q=0;q<Y;q++){let Z=p?te(_[q],De[q],J):_[q];M?(R.copy(A.normals[0]).multiplyScalar(Z.x),T.copy(A.binormals[0]).multiplyScalar(Z.y),w.copy(v[0]).add(R).add(T),de(w.x,w.y,w.z)):de(Z.x,Z.y,0)}for(let q=1;q<=u;q++)for(let Z=0;Z<Y;Z++){let Q=p?te(_[Z],De[Z],J):_[Z];M?(R.copy(A.normals[q]).multiplyScalar(Q.x),T.copy(A.binormals[q]).multiplyScalar(Q.y),w.copy(v[q]).add(R).add(T),de(w.x,w.y,w.z)):de(Q.x,Q.y,h/u*q)}for(let q=m-1;q>=0;q--){let Z=q/m,Q=f*Math.cos(Z*Math.PI/2),ue=g*Math.sin(Z*Math.PI/2)+x;for(let be=0,xe=ee.length;be<xe;be++){let Ee=te(ee[be],k[be],ue);de(Ee.x,Ee.y,h+Q)}for(let be=0,xe=P.length;be<xe;be++){let Ee=P[be];ge=ie[be];for(let Je=0,Ye=Ee.length;Je<Ye;Je++){let L=te(Ee[Je],ge[Je],ue);M?de(L.x,L.y+v[u-1].y,v[u-1].x+Q):de(L.x,L.y,h+Q)}}}O(),W();function O(){let q=s.length/3;if(p){let Z=0,Q=Y*Z;for(let ue=0;ue<B;ue++){let be=Te[ue];pe(be[2]+Q,be[1]+Q,be[0]+Q)}Z=u+m*2,Q=Y*Z;for(let ue=0;ue<B;ue++){let be=Te[ue];pe(be[0]+Q,be[1]+Q,be[2]+Q)}}else{for(let Z=0;Z<B;Z++){let Q=Te[Z];pe(Q[2],Q[1],Q[0])}for(let Z=0;Z<B;Z++){let Q=Te[Z];pe(Q[0]+Y*u,Q[1]+Y*u,Q[2]+Y*u)}}n.addGroup(q,s.length/3-q,0)}function W(){let q=s.length/3,Z=0;ae(ee,Z),Z+=ee.length;for(let Q=0,ue=P.length;Q<ue;Q++){let be=P[Q];ae(be,Z),Z+=be.length}n.addGroup(q,s.length/3-q,1)}function ae(q,Z){let Q=q.length;for(;--Q>=0;){let ue=Q,be=Q-1;be<0&&(be=q.length-1);for(let xe=0,Ee=u+m*2;xe<Ee;xe++){let Je=Y*xe,Ye=Y*(xe+1),L=Z+ue+Je,b=Z+be+Je,C=Z+be+Ye,E=Z+ue+Ye;we(L,b,C,E)}}}function de(q,Z,Q){c.push(q),c.push(Z),c.push(Q)}function pe(q,Z,Q){Ne(q),Ne(Z),Ne(Q);let ue=s.length/3,be=y.generateTopUV(n,s,ue-3,ue-2,ue-1);D(be[0]),D(be[1]),D(be[2])}function we(q,Z,Q,ue){Ne(q),Ne(Z),Ne(ue),Ne(Z),Ne(Q),Ne(ue);let be=s.length/3,xe=y.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);D(xe[0]),D(xe[1]),D(xe[3]),D(xe[1]),D(xe[2]),D(xe[3])}function Ne(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function D(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Q0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ja[s.type]().fromJSON(s)),new i(n,e.options)}},j0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ye(r,o),new ye(a,c),new ye(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],p=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ye(o,1-c),new ye(l,1-h),new ye(p,1-g),new ye(x,1-d)]:[new ye(a,1-c),new ye(u,1-h),new ye(f,1-g),new ye(m,1-d)]}};function Q0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ps=class i extends qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},tn=class i extends it{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new H,p=new ye,f=new H,g=new H,x=new H,m=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,f.x=d*1,f.y=-m,f.z=d*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*u*s,M=Math.sin(v),A=Math.cos(v);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*M,h.y=e[T].y,h.z=e[T].x*A,o.push(h.x,h.y,h.z),p.x=y/t,p.y=T/(e.length-1),a.push(p.x,p.y);let R=c[3*T+0]*M,w=c[3*T+1],S=c[3*T+0]*A;l.push(R,w,S)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let M=v+y*e.length,A=M,T=M+e.length,R=M+e.length+1,w=M+1;r.push(A,T,w),r.push(R,w,T)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var bt=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,p=t/c,f=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let y=d*p-o;for(let v=0;v<l;v++){let M=v*h-r;g.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let v=y+l*d,M=y+l*(d+1),A=y+1+l*(d+1),T=y+1+l*d;f.push(v,M,T),f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Os=class i extends it{constructor(e=new Nt([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(r,3)),this.setAttribute("uv",new Oe(o,2));function l(u){let h=s.length/3,p=u.extractPoints(t),f=p.shape,g=p.holes;di.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];di.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=di.triangulateShape(f,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];f=f.concat(y)}for(let m=0,d=f.length;m<d;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,d=x.length;m<d;m++){let y=x[m],v=y[0]+h,M=y[1]+h,A=y[2]+h;n.push(v,M,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ep(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function ep(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qe=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new H,p=new H,f=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],v=d/n,M=0;d===0&&o===0?M=.5/t:d===n&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let T=A/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),m.push(T+M,1-v),y.push(l++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let v=u[d][y+1],M=u[d][y],A=u[d+1][y],T=u[d+1][y+1];(d!==0||o>0)&&f.push(v,M,T),(d!==n-1||c<Math.PI)&&f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qt=class i extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new H,h=new H,p=new H;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(h,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bn=class i extends it{constructor(e=new To(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new ye,u=new H,h=[],p=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(f,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),d()}function m(v){u=e.getPointAt(v/t,u);let M=o.normals[v],A=o.binormals[v];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,w=Math.sin(R),S=-Math.cos(R);c.x=S*M.x+w*A.x,c.y=S*M.y+w*A.y,c.z=S*M.z+w*A.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let A=(s+1)*(v-1)+(M-1),T=(s+1)*v+(M-1),R=(s+1)*v+M,w=(s+1)*(v-1)+M;g.push(A,T,w),g.push(T,R,w)}}function y(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)l.x=v/t,l.y=M/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var st=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ro=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ja=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=e,a=2*t-n;break;case oh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rh:o=e,c=2*n-t;break;case oh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,y=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let A=0;A!==a;++A)r[A]=d*o[u+A]+y*o[l+A]+v*o[c+A]+M*o[h+A];return r}},tc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},nc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ao:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&tp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,p=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[p+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ua;var ms=class extends Ln{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ao;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="color";var sc=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="number";var rc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)zt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Io=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Ln{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ao;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};oc.prototype.ValueTypeName="vector";var Ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ac=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kf=new ac,Pr=class{constructor(e){this.manager=e!==void 0?e:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=new WeakMap,cc=class extends Pr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ia.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=_r.get(o);h===void 0&&(h=[],_r.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Sr("img");function c(){u(),t&&t(this);let h=_r.get(this)||[];for(let p=0;p<h.length;p++){let f=h[p];f.onLoad&&f.onLoad(this)}_r.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ia.remove(`image:${e}`);let p=_r.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onError&&g.onError(h)}_r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ia.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Po=class extends Pr{constructor(e){super(e)}load(e,t,n,s){let r=new an,o=new cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Do=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ni=class extends Do{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ih=new tt,ef=new H,tf=new H,fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Lo=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dh=class extends fh{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Uo=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lc=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Nh="\\[\\]\\.:\\/",np=new RegExp("["+Nh+"]","g"),Bh="[^"+Nh+"]",ip="[^"+Nh.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Bh),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),cp=new RegExp("^"+sp+rp+op+ap+"$"),lp=["material","materials","bones","map"],ph=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(np,"")}static parseTrackName(e){let t=cp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=ph;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);function Fh(i,e,t,n){let s=hp(n);switch(t){case Th:return i*e;case Tc:return i*e/s.components*s.byteLength;case Ec:return i*e/s.components*s.byteLength;case Ah:return i*e*2/s.components*s.byteLength;case Ac:return i*e*2/s.components*s.byteLength;case Eh:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case Cc:return i*e*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Dc:return Math.max(i,16)*Math.max(e,8)/4;case Rc:case Pc:return Math.max(i,8)*Math.max(e,8)/2;case Lc:case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jc:case Kc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qc:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(i){switch(i){case ii:case Mh:return{byteLength:1,components:1};case Dr:case Sh:case Lr:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case ys:case Sc:case si:return{byteLength:4,components:1};case bh:case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Md(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mp(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){let g=h[p],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,h[p]=x)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,p1=`struct PhysicalMaterial {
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
}`,m1=`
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`#ifdef USE_MORPHTARGETS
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
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Hm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:yp,alphamap_pars_fragment:_p,alphatest_fragment:vp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:bp,batching_pars_vertex:wp,batching_vertex:Tp,begin_vertex:Ep,beginnormal_vertex:Ap,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:Bp,color_pars_vertex:Fp,color_vertex:Op,common:zp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Hp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:c1,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:e1,fog_fragment:t1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:s1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:o1,lights_pars_begin:a1,lights_toon_fragment:l1,lights_toon_pars_fragment:h1,lights_phong_fragment:u1,lights_phong_pars_fragment:f1,lights_physical_fragment:d1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:g1,lights_fragment_end:x1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:M1,map_fragment:S1,map_pars_fragment:b1,map_particle_fragment:w1,map_particle_pars_fragment:T1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:A1,morphinstance_vertex:C1,morphcolor_vertex:R1,morphnormal_vertex:I1,morphtarget_pars_vertex:P1,morphtarget_vertex:D1,normal_fragment_begin:L1,normal_fragment_maps:U1,normal_pars_fragment:N1,normal_pars_vertex:B1,normal_vertex:F1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:k1,iridescence_pars_fragment:V1,opaque_fragment:H1,packing:W1,premultiplied_alpha_fragment:X1,project_vertex:q1,dithering_fragment:Y1,dithering_pars_fragment:Z1,roughnessmap_fragment:$1,roughnessmap_pars_fragment:J1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:j1,shadowmap_vertex:Q1,shadowmask_pars_fragment:em,skinbase_vertex:tm,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:om,tonemapping_fragment:am,tonemapping_pars_fragment:cm,transmission_fragment:lm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:fm,uv_vertex:dm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:xm,backgroundCube_frag:ym,cube_vert:_m,cube_frag:vm,depth_vert:Mm,depth_frag:Sm,distanceRGBA_vert:bm,distanceRGBA_frag:wm,equirect_vert:Tm,equirect_frag:Em,linedashed_vert:Am,linedashed_frag:Cm,meshbasic_vert:Rm,meshbasic_frag:Im,meshlambert_vert:Pm,meshlambert_frag:Dm,meshmatcap_vert:Lm,meshmatcap_frag:Um,meshnormal_vert:Nm,meshnormal_frag:Bm,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:zm,meshphysical_frag:Gm,meshtoon_vert:km,meshtoon_frag:Vm,points_vert:Hm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:Zm},ze={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},yi={basic:{uniforms:un([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:un([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Be(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:un([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:un([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:un([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Be(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:un([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:un([ze.points,ze.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:un([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:un([ze.common,ze.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:un([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:un([ze.sprite,ze.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:un([ze.common,ze.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:un([ze.lights,ze.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};yi.physical={uniforms:un([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var il={r:0,b:0,g:0},Hs=new gn,$m=new tt;function Jm(i,e,t,n,s,r,o){let a=new Be(0),c=r===!0?0:1,l,u,h=null,p=0,f=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?t:e).get(M)),M}function x(v){let M=!1,A=g(v);A===null?d(a,c):A&&A.isColor&&(d(A,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){let A=g(M);A&&(A.isCubeTexture||A.mapping===No)?(u===void 0&&(u=new Pe(new _e(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Vs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Hs.copy(M.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(Hs)),u.material.toneMapped=ft.getTransfer(A.colorSpace)!==xt,(h!==A||p!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,p=A.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Pe(new bt(2,2),new Gt({name:"BackgroundMaterial",uniforms:Vs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(A.colorSpace)!==xt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||p!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,p=A.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,M){v.getRGB(il,Lh(i)),n.buffers.color.setClear(il.r,il.g,il.b,M,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),c=M,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:x,addToRenderList:m,dispose:y}}function Km(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(_,P,z,X,G){let ee=!1,te=h(X,z,P);r!==te&&(r=te,l(r.object)),ee=f(_,X,z,G),ee&&g(_,X,z,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,M(_,P,z,X),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,P,z){let X=z.wireframe===!0,G=n[_.id];G===void 0&&(G={},n[_.id]=G);let ee=G[P.id];ee===void 0&&(ee={},G[P.id]=ee);let te=ee[X];return te===void 0&&(te=p(c()),ee[X]=te),te}function p(_){let P=[],z=[],X=[];for(let G=0;G<t;G++)P[G]=0,z[G]=0,X[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:X,object:_,attributes:{},index:null}}function f(_,P,z,X){let G=r.attributes,ee=P.attributes,te=0,Y=z.getAttributes();for(let N in Y)if(Y[N].location>=0){let ie=G[N],ge=ee[N];if(ge===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(ge=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(ge=_.instanceColor)),ie===void 0||ie.attribute!==ge||ge&&ie.data!==ge.data)return!0;te++}return r.attributesNum!==te||r.index!==X}function g(_,P,z,X){let G={},ee=P.attributes,te=0,Y=z.getAttributes();for(let N in Y)if(Y[N].location>=0){let ie=ee[N];ie===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));let ge={};ge.attribute=ie,ie&&ie.data&&(ge.data=ie.data),G[N]=ge,te++}r.attributes=G,r.attributesNum=te,r.index=X}function x(){let _=r.newAttributes;for(let P=0,z=_.length;P<z;P++)_[P]=0}function m(_){d(_,0)}function d(_,P){let z=r.newAttributes,X=r.enabledAttributes,G=r.attributeDivisors;z[_]=1,X[_]===0&&(i.enableVertexAttribArray(_),X[_]=1),G[_]!==P&&(i.vertexAttribDivisor(_,P),G[_]=P)}function y(){let _=r.newAttributes,P=r.enabledAttributes;for(let z=0,X=P.length;z<X;z++)P[z]!==_[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function v(_,P,z,X,G,ee,te){te===!0?i.vertexAttribIPointer(_,P,z,G,ee):i.vertexAttribPointer(_,P,z,X,G,ee)}function M(_,P,z,X){x();let G=X.attributes,ee=z.getAttributes(),te=P.defaultAttributeValues;for(let Y in ee){let N=ee[Y];if(N.location>=0){let k=G[Y];if(k===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){let ie=k.normalized,ge=k.itemSize,De=e.get(k);if(De===void 0)continue;let Te=De.buffer,B=De.type,J=De.bytesPerElement,O=B===i.INT||B===i.UNSIGNED_INT||k.gpuType===Sc;if(k.isInterleavedBufferAttribute){let W=k.data,ae=W.stride,de=k.offset;if(W.isInstancedInterleavedBuffer){for(let pe=0;pe<N.locationSize;pe++)d(N.location+pe,W.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pe=0;pe<N.locationSize;pe++)m(N.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let pe=0;pe<N.locationSize;pe++)v(N.location+pe,ge/N.locationSize,B,ie,ae*J,(de+ge/N.locationSize*pe)*J,O)}else{if(k.isInstancedBufferAttribute){for(let W=0;W<N.locationSize;W++)d(N.location+W,k.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let W=0;W<N.locationSize;W++)m(N.location+W);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let W=0;W<N.locationSize;W++)v(N.location+W,ge/N.locationSize,B,ie,ge*J,ge/N.locationSize*W*J,O)}}else if(te!==void 0){let ie=te[Y];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(N.location,ie);break;case 3:i.vertexAttrib3fv(N.location,ie);break;case 4:i.vertexAttrib4fv(N.location,ie);break;default:i.vertexAttrib1fv(N.location,ie)}}}}y()}function A(){w();for(let _ in n){let P=n[_];for(let z in P){let X=P[z];for(let G in X)u(X[G].object),delete X[G];delete P[z]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let z in P){let X=P[z];for(let G in X)u(X[G].object),delete X[G];delete P[z]}delete n[_.id]}function R(_){for(let P in n){let z=n[P];if(z[_.id]===void 0)continue;let X=z[_.id];for(let G in X)u(X[G].object),delete X[G];delete z[_.id]}}function w(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function jm(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,p){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*p[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let w=R===Lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ii&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==si&&!w)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:A,maxSamples:T}}function e2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ui,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let f=h.length!==0||p||n!==0||s;return s=p,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,v=y*4,M=d.clippingState||null;c.value=M,M=u(g,p,v,f);for(let A=0;A!==v;++A)M[A]=t[A];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=f+x*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,M=f;v!==x;++v,M+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function t2(i){let e=new WeakMap;function t(o,a){return a===_c?o.mapping=Gs:a===vc&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_c||a===vc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ka(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fr=4,jf=[.125,.215,.35,.446,.526,.582],qs=20,Oh=new Lo,Qf=new Be,zh=null,Gh=0,kh=0,Vh=!1,Xs=(1+Math.sqrt(5))/2,Br=1/Xs,ed=[new H(-Xs,Br,0),new H(Xs,Br,0),new H(-Br,0,Xs),new H(Br,0,Xs),new H(0,Xs,-Br),new H(0,Xs,Br),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],n2=new H,_i=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=n2}=r;zh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zh,Gh,kh),this._renderer.xr.enabled=Vh,e.scissorTest=!1,sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gs||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Lr,format:Hn,colorSpace:Bs,depthBuffer:!1},s=td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i2(r)),this._blurMaterial=s2(r,e,t)}return s}_compileMaterial(e){let t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Oh)}_sceneToCubeUV(e,t,n,s,r){let c=new on(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(Qf),h.toneMapping=qi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Vn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new Pe(new _e,x),d=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,d=!0):(x.color.copy(Qf),d=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):M===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let A=this._cubeSize;sl(s,M*A,v>2?A:0,A,A),h.setRenderTarget(s),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=p,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Gs||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ed[(s-r-1)%ed.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Pe(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):qs;m>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qs}`);let d=[],y=0;for(let R=0;R<qs;++R){let w=R/x,S=Math.exp(-w*w/2);d.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;let M=this._sizeLods[s],A=3*M*(s>v-Fr?s-v+Fr:0),T=4*(this._cubeSize-M);sl(t,A,T,3*M,2*M),c.setRenderTarget(t),c.render(h,Oh)}};function i2(i){let e=[],t=[],n=[],s=i,r=i-Fr+1+jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Fr?c=jf[o-i+Fr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),M=new Float32Array(d*g*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,w=T>2?0:-1,S=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];y.set(S,x*g*T),v.set(p,m*g*T);let _=[T,T,T,T,T,T];M.set(_,d*g*T)}let A=new it;A.setAttribute("position",new vt(y,x)),A.setAttribute("uv",new vt(v,m)),A.setAttribute("faceIndex",new vt(M,d)),e.push(A),s>Fr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function td(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function s2(i,e,t){let n=new Float32Array(qs),s=new H(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function nd(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function id(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function r2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_c||c===vc,u=c===Gs||c===ks;if(l||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new _i(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new _i(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function o2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a2(i,e,t,n){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function l(h){let p=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,M=y.length;v<M;v+=3){let A=y[v+0],T=y[v+1],R=y[v+2];p.push(A,T,T,R,R,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,M=y.length/3-1;v<M;v+=3){let A=v+0,T=v+1,R=v+2;p.push(A,T,T,R,R,A)}}else return;let m=new(Dh(p)?po:fo)(p,1);m.version=x;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let p=r.get(h);if(p){let f=h.index;f!==null&&p.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function c2(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function l(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),t.update(f,n,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];t.update(m,n,1)}function h(p,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=f[y]*x[y];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function l2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function h2(i,e,t){let n=new WeakMap,s=new Tt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*A*4*h),R=new ho(T,M,A,h);R.type=si,R.needsUpdate=!0;let w=v*4;for(let _=0;_<h;_++){let P=m[_],z=d[_],X=y[_],G=M*A*4*_;for(let ee=0;ee<P.count;ee++){let te=ee*w;f===!0&&(s.fromBufferAttribute(P,ee),T[G+te+0]=s.x,T[G+te+1]=s.y,T[G+te+2]=s.z,T[G+te+3]=0),g===!0&&(s.fromBufferAttribute(z,ee),T[G+te+4]=s.x,T[G+te+5]=s.y,T[G+te+6]=s.z,T[G+te+7]=0),x===!0&&(s.fromBufferAttribute(X,ee),T[G+te+8]=s.x,T[G+te+9]=s.y,T[G+te+10]=s.z,T[G+te+11]=X.itemSize===4?s.w:1)}}p={count:h,texture:R,size:new ye(M,A)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function u2(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Sd=new an,sd=new vo(1,1),bd=new ho,wd=new za,Td=new go,rd=[],od=[],ad=new Float32Array(16),cd=new Float32Array(9),ld=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=od[e];t===void 0&&(t=new Int32Array(e),od[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function p2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function m2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function g2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;ld.set(n),i.uniformMatrix2fv(this.addr,!1,ld),$t(t,n)}}function x2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),$t(t,n)}}function y2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),$t(t,n)}}function _2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function M2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function S2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function b2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function T2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function E2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function A2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sd.compareFunction=Rh,r=sd):r=Sd,t.setTexture2D(e||r,s)}function C2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wd,s)}function R2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Td,s)}function I2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bd,s)}function P2(i){switch(i){case 5126:return f2;case 35664:return d2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return x2;case 35676:return y2;case 5124:case 35670:return _2;case 35667:case 35671:return v2;case 35668:case 35672:return M2;case 35669:case 35673:return S2;case 5125:return b2;case 36294:return w2;case 36295:return T2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return I2}}function D2(i,e){i.uniform1fv(this.addr,e)}function L2(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function U2(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function N2(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function B2(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function F2(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O2(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z2(i,e){i.uniform1iv(this.addr,e)}function G2(i,e){i.uniform2iv(this.addr,e)}function k2(i,e){i.uniform3iv(this.addr,e)}function V2(i,e){i.uniform4iv(this.addr,e)}function H2(i,e){i.uniform1uiv(this.addr,e)}function W2(i,e){i.uniform2uiv(this.addr,e)}function X2(i,e){i.uniform3uiv(this.addr,e)}function q2(i,e){i.uniform4uiv(this.addr,e)}function Y2(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sd,r[o])}function Z2(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wd,r[o])}function $2(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Td,r[o])}function J2(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bd,r[o])}function K2(i){switch(i){case 5126:return D2;case 35664:return L2;case 35665:return U2;case 35666:return N2;case 35674:return B2;case 35675:return F2;case 35676:return O2;case 5124:case 35670:return z2;case 35667:case 35671:return G2;case 35668:case 35672:return k2;case 35669:case 35673:return V2;case 5125:return H2;case 36294:return W2;case 36295:return X2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return $2;case 36289:case 36303:case 36311:case 36292:return J2}}var Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P2(t.type)}},Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K2(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function hd(i,e){i.seq.push(e),i.map[e.id]=e}function j2(i,e,t){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),o=Hh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hd(t,l===void 0?new Wh(a,i,e):new Xh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new qh(a),hd(t,h)),t=h}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);j2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q2=37297,e3=0;function t3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fd=new at;function n3(i){ft._getMatrix(fd,ft.workingColorSpace,i);let e=`mat3( ${fd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+t3(i.getShaderSource(e),a)}else return r}function i3(i,e){let t=n3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s3(i,e){let t;switch(e){case Tf:t="Linear";break;case Ef:t="Reinhard";break;case Af:t="Cineon";break;case yc:t="ACESFilmic";break;case Rf:t="AgX";break;case If:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new H;function r3(){ft.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function a3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ko(i){return i!==""}function pd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(l3,u3)}var h3=new Map;function u3(i,e){let t=ct[e];if(t===void 0){let n=h3.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yh(t)}var f3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(f3,d3)}function d3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function p3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function m3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gs:case ks:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g3(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ks&&(e="ENVMAP_MODE_REFRACTION"),e}function x3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _h:e="ENVMAP_BLENDING_MULTIPLY";break;case bf:e="ENVMAP_BLENDING_MIX";break;case wf:e="ENVMAP_BLENDING_ADD";break}return e}function y3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _3(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=p3(t),l=m3(t),u=g3(t),h=x3(t),p=y3(t),f=o3(t),g=a3(r),x=s.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),d.length>0&&(d+=`
`)):(m=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),d=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?ct.tonemapping_pars_fragment:"",t.toneMapping!==qi?s3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,i3("linearToOutputTexel",t.outputColorSpace),r3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=Yh(o),o=pd(o,t),o=md(o,t),a=Yh(a),a=pd(a,t),a=md(a,t),o=gd(o),a=gd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+m+o,M=y+d+a,A=ud(s,s.VERTEX_SHADER,v),T=ud(s,s.FRAGMENT_SHADER,M);s.attachShader(x,A),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(T)||"",ee=z.trim(),te=X.trim(),Y=G.trim(),N=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{let ie=dd(s,A,"vertex"),ge=dd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+ee+`
`+ie+`
`+ge)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(te===""||Y==="")&&(k=!1);k&&(P.diagnostics={runnable:N,programLog:ee,vertexShader:{log:te,prefix:m},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(A),s.deleteShader(T),w=new Or(s,x),S=c3(s,x)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Q2)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var v3=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $h(e),t.set(e,n)),n}},$h=class{constructor(e){this.id=v3++,this.code=e,this.usedTimes=0}};function M3(i,e,t,n,s,r,o){let a=new uo,c=new Zh,l=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,P,z,X){let G=z.fog,ee=X.geometry,te=S.isMeshStandardMaterial?z.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||te),N=Y&&Y.mapping===No?Y.image.height:null,k=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ie=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ge=ie!==void 0?ie.length:0,De=0;ee.morphAttributes.position!==void 0&&(De=1),ee.morphAttributes.normal!==void 0&&(De=2),ee.morphAttributes.color!==void 0&&(De=3);let Te,B,J,O;if(k){let mt=yi[k];Te=mt.vertexShader,B=mt.fragmentShader}else Te=S.vertexShader,B=S.fragmentShader,c.update(S),J=c.getVertexShaderID(S),O=c.getFragmentShaderID(S);let W=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),de=X.isInstancedMesh===!0,pe=X.isBatchedMesh===!0,we=!!S.map,Ne=!!S.matcap,D=!!Y,q=!!S.aoMap,Z=!!S.lightMap,Q=!!S.bumpMap,ue=!!S.normalMap,be=!!S.displacementMap,xe=!!S.emissiveMap,Ee=!!S.metalnessMap,Je=!!S.roughnessMap,Ye=S.anisotropy>0,L=S.clearcoat>0,b=S.dispersion>0,C=S.iridescence>0,E=S.sheen>0,U=S.transmission>0,F=Ye&&!!S.anisotropyMap,re=L&&!!S.clearcoatMap,oe=L&&!!S.clearcoatNormalMap,ne=L&&!!S.clearcoatRoughnessMap,se=C&&!!S.iridescenceMap,$=C&&!!S.iridescenceThicknessMap,ce=E&&!!S.sheenColorMap,Ae=E&&!!S.sheenRoughnessMap,fe=!!S.specularMap,Me=!!S.specularColorMap,Fe=!!S.specularIntensityMap,V=U&&!!S.transmissionMap,me=U&&!!S.thicknessMap,Se=!!S.gradientMap,Ve=!!S.alphaMap,Ce=S.alphaTest>0,ve=!!S.alphaHash,Xe=!!S.extensions,ot=qi;S.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ot=i.toneMapping);let wt={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:B,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:O,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:pe,batchingColor:pe&&X._colorsTexture!==null,instancing:de,instancingColor:de&&X.instanceColor!==null,instancingMorph:de&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Bs,alphaToCoverage:!!S.alphaToCoverage,map:we,matcap:Ne,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:N,aoMap:q,lightMap:Z,bumpMap:Q,normalMap:ue,displacementMap:p&&be,emissiveMap:xe,normalMapObjectSpace:ue&&S.normalMapType===Uf,normalMapTangentSpace:ue&&S.normalMapType===Ch,metalnessMap:Ee,roughnessMap:Je,anisotropy:Ye,anisotropyMap:F,clearcoat:L,clearcoatMap:re,clearcoatNormalMap:oe,clearcoatRoughnessMap:ne,dispersion:b,iridescence:C,iridescenceMap:se,iridescenceThicknessMap:$,sheen:E,sheenColorMap:ce,sheenRoughnessMap:Ae,specularMap:fe,specularColorMap:Me,specularIntensityMap:Fe,transmission:U,transmissionMap:V,thicknessMap:me,gradientMap:Se,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:Ve,alphaTest:Ce,alphaHash:ve,combine:S.combine,mapUv:we&&x(S.map.channel),aoMapUv:q&&x(S.aoMap.channel),lightMapUv:Z&&x(S.lightMap.channel),bumpMapUv:Q&&x(S.bumpMap.channel),normalMapUv:ue&&x(S.normalMap.channel),displacementMapUv:be&&x(S.displacementMap.channel),emissiveMapUv:xe&&x(S.emissiveMap.channel),metalnessMapUv:Ee&&x(S.metalnessMap.channel),roughnessMapUv:Je&&x(S.roughnessMap.channel),anisotropyMapUv:F&&x(S.anisotropyMap.channel),clearcoatMapUv:re&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(S.sheenRoughnessMap.channel),specularMapUv:fe&&x(S.specularMap.channel),specularColorMapUv:Me&&x(S.specularColorMap.channel),specularIntensityMapUv:Fe&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:me&&x(S.thicknessMap.channel),alphaMapUv:Ve&&x(S.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(ue||Ye),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ee.attributes.uv&&(we||Ve),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:X.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:De,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:we&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&ft.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ht,flipSided:S.side===Yt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function d(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)_.push(P),_.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(_,S),v(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let _=g[S.type],P;if(_){let z=yi[_];P=Xf.clone(z.uniforms)}else P=S.uniforms;return P}function A(S,_){let P;for(let z=0,X=u.length;z<X;z++){let G=u[z];if(G.cacheKey===_){P=G,++P.usedTimes;break}}return P===void 0&&(P=new _3(i,_,S,r),u.push(P)),P}function T(S){if(--S.usedTimes===0){let _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:w}}function S3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function b3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _d(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,p,f,g,x,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function a(h,p,f,g,x,m){let d=o(h,p,f,g,x,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):t.push(d)}function c(h,p,f,g,x,m){let d=o(h,p,f,g,x,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,p){t.length>1&&t.sort(h||b3),n.length>1&&n.sort(p||yd),s.length>1&&s.sort(p||yd)}function u(){for(let h=e,p=i.length;h<p;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function w3(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _d,i.set(n,[o])):s>=r.length?(o=new _d,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function T3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Be};break;case"SpotLight":t={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function E3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var A3=0;function C3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R3(i){let e=new T3,t=E3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new tt,o=new tt;function a(l){let u=0,h=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,y=0,v=0,M=0,A=0,T=0,R=0;l.sort(C3);for(let S=0,_=l.length;S<_;S++){let P=l[S],z=P.color,X=P.intensity,G=P.distance,ee=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=z.r*X,h+=z.g*X,p+=z.b*X;else if(P.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(P.sh.coefficients[te],X);R++}else if(P.isDirectionalLight){let te=e.get(P);if(te.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,N=t.get(P);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=ee,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=te,f++}else if(P.isSpotLight){let te=e.get(P);te.position.setFromMatrixPosition(P.matrixWorld),te.color.copy(z).multiplyScalar(X),te.distance=G,te.coneCos=Math.cos(P.angle),te.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),te.decay=P.decay,n.spot[x]=te;let Y=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,Y.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=Y.matrix,P.castShadow){let N=t.get(P);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=ee,M++}x++}else if(P.isRectAreaLight){let te=e.get(P);te.color.copy(z).multiplyScalar(X),te.halfWidth.set(P.width*.5,0,0),te.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=te,m++}else if(P.isPointLight){let te=e.get(P);if(te.color.copy(P.color).multiplyScalar(P.intensity),te.distance=P.distance,te.decay=P.decay,P.castShadow){let Y=P.shadow,N=t.get(P);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,N.shadowCameraNear=Y.camera.near,N.shadowCameraFar=Y.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=te,g++}else if(P.isHemisphereLight){let te=e.get(P);te.skyColor.copy(P.color).multiplyScalar(X),te.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[d]=te,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==y||w.numPointShadows!==v||w.numSpotShadows!==M||w.numSpotMaps!==A||w.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,w.directionalLength=f,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=y,w.numPointShadows=v,w.numSpotShadows=M,w.numSpotMaps=A,w.numLightProbes=R,n.version=A3++)}function c(l,u){let h=0,p=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let v=l[d];if(v.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(v.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function vd(i){let e=new R3(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function I3(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vd(i),e.set(s,[a])):r>=o.length?(a=new vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var P3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D3=`uniform sampler2D shadow_pass;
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
}`;function L3(i,e,t){let n=new fs,s=new ye,r=new ye,o=new Tt,a=new ja({depthPacking:Lf}),c=new Qa,l={},u=t.maxTextureSize,h={[Oi]:Yt,[Yt]:Oi,[ht]:ht},p=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:P3,fragmentShader:D3}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let d=this.type;this.render=function(T,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Wi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let X=d!==xi&&this.type===xi,G=d===xi&&this.type!==xi;for(let ee=0,te=T.length;ee<te;ee++){let Y=T[ee],N=Y.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();if(s.multiply(k),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,N.mapSize.y=r.y)),N.map===null||X===!0||G===!0){let ge=this.type!==xi?{minFilter:Mn,magFilter:Mn}:{};N.map!==null&&N.map.dispose(),N.map=new Gn(s.x,s.y,ge),N.map.texture.name=Y.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let ie=N.getViewportCount();for(let ge=0;ge<ie;ge++){let De=N.getViewport(ge);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),z.viewport(o),N.updateMatrices(Y,ge),n=N.getFrustum(),M(R,w,N.camera,Y,this.type)}N.isPointLightShadow!==!0&&this.type===xi&&y(N,w),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,P)};function y(T,R){let w=e.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gn(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,w,p,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,w,f,x,null)}function v(T,R,w,S){let _=null,P=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)_=P;else if(_=w.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let z=_.uuid,X=R.uuid,G=l[z];G===void 0&&(G={},l[z]=G);let ee=G[X];ee===void 0&&(ee=_.clone(),G[X]=ee,R.addEventListener("dispose",A)),_=ee}if(_.visible=R.visible,_.wireframe=R.wireframe,S===xi?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let z=i.properties.get(_);z.light=w}return _}function M(T,R,w,S,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===xi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let X=e.update(T),G=T.material;if(Array.isArray(G)){let ee=X.groups;for(let te=0,Y=ee.length;te<Y;te++){let N=ee[te],k=G[N.materialIndex];if(k&&k.visible){let ie=v(T,k,S,_);T.onBeforeShadow(i,T,R,w,X,ie,N),i.renderBufferDirect(w,null,X,ie,T,N),T.onAfterShadow(i,T,R,w,X,ie,N)}}}else if(G.visible){let ee=v(T,G,S,_);T.onBeforeShadow(i,T,R,w,X,ee,null),i.renderBufferDirect(w,null,X,ee,T,null),T.onAfterShadow(i,T,R,w,X,ee,null)}}let z=T.children;for(let X=0,G=z.length;X<G;X++)M(z[X],R,w,S,_)}function A(T){T.target.removeEventListener("dispose",A);for(let w in l){let S=l[w],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var U3={[uc]:fc,[dc]:gc,[pc]:xc,[Ns]:mc,[fc]:uc,[gc]:dc,[xc]:pc,[mc]:Ns};function N3(i,e){function t(){let V=!1,me=new Tt,Se=null,Ve=new Tt(0,0,0,0);return{setMask:function(Ce){Se!==Ce&&!V&&(i.colorMask(Ce,Ce,Ce,Ce),Se=Ce)},setLocked:function(Ce){V=Ce},setClear:function(Ce,ve,Xe,ot,wt){wt===!0&&(Ce*=ot,ve*=ot,Xe*=ot),me.set(Ce,ve,Xe,ot),Ve.equals(me)===!1&&(i.clearColor(Ce,ve,Xe,ot),Ve.copy(me))},reset:function(){V=!1,Se=null,Ve.set(-1,0,0,0)}}}function n(){let V=!1,me=!1,Se=null,Ve=null,Ce=null;return{setReversed:function(ve){if(me!==ve){let Xe=e.get("EXT_clip_control");ve?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),me=ve;let ot=Ce;Ce=null,this.setClear(ot)}},getReversed:function(){return me},setTest:function(ve){ve?W(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(ve){Se!==ve&&!V&&(i.depthMask(ve),Se=ve)},setFunc:function(ve){if(me&&(ve=U3[ve]),Ve!==ve){switch(ve){case uc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=ve}},setLocked:function(ve){V=ve},setClear:function(ve){Ce!==ve&&(me&&(ve=1-ve),i.clearDepth(ve),Ce=ve)},reset:function(){V=!1,Se=null,Ve=null,Ce=null,me=!1}}}function s(){let V=!1,me=null,Se=null,Ve=null,Ce=null,ve=null,Xe=null,ot=null,wt=null;return{setTest:function(mt){V||(mt?W(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(mt){me!==mt&&!V&&(i.stencilMask(mt),me=mt)},setFunc:function(mt,Ri,hi){(Se!==mt||Ve!==Ri||Ce!==hi)&&(i.stencilFunc(mt,Ri,hi),Se=mt,Ve=Ri,Ce=hi)},setOp:function(mt,Ri,hi){(ve!==mt||Xe!==Ri||ot!==hi)&&(i.stencilOp(mt,Ri,hi),ve=mt,Xe=Ri,ot=hi)},setLocked:function(mt){V=mt},setClear:function(mt){wt!==mt&&(i.clearStencil(mt),wt=mt)},reset:function(){V=!1,me=null,Se=null,Ve=null,Ce=null,ve=null,Xe=null,ot=null,wt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,y=null,v=null,M=null,A=null,T=null,R=new Be(0,0,0),w=0,S=!1,_=null,P=null,z=null,X=null,G=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,Y=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(N)[1]),te=Y>=1):N.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),te=Y>=2);let k=null,ie={},ge=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Te=new Tt().fromArray(ge),B=new Tt().fromArray(De);function J(V,me,Se,Ve){let Ce=new Uint8Array(4),ve=i.createTexture();i.bindTexture(V,ve),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Se;Xe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(me+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return ve}let O={};O[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Ns),Q(!1),ue(mh),W(i.CULL_FACE),q(Wi);function W(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function ae(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function de(V,me){return h[V]!==me?(i.bindFramebuffer(V,me),h[V]=me,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function pe(V,me){let Se=f,Ve=!1;if(V){Se=p.get(me),Se===void 0&&(Se=[],p.set(me,Se));let Ce=V.textures;if(Se.length!==Ce.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Xe=Ce.length;ve<Xe;ve++)Se[ve]=i.COLOR_ATTACHMENT0+ve;Se.length=Ce.length,Ve=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(Se)}function we(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let Ne={[ls]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};Ne[cf]=i.MIN,Ne[lf]=i.MAX;let D={[hf]:i.ZERO,[uf]:i.ONE,[ff]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function q(V,me,Se,Ve,Ce,ve,Xe,ot,wt,mt){if(V===Wi){x===!0&&(ae(i.BLEND),x=!1);return}if(x===!1&&(W(i.BLEND),x=!0),V!==rf){if(V!==m||mt!==S){if((d!==ls||M!==ls)&&(i.blendEquation(i.FUNC_ADD),d=ls,M=ls),mt)switch(V){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xi:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,v=null,A=null,T=null,R.set(0,0,0),w=0,m=V,S=mt}return}Ce=Ce||me,ve=ve||Se,Xe=Xe||Ve,(me!==d||Ce!==M)&&(i.blendEquationSeparate(Ne[me],Ne[Ce]),d=me,M=Ce),(Se!==y||Ve!==v||ve!==A||Xe!==T)&&(i.blendFuncSeparate(D[Se],D[Ve],D[ve],D[Xe]),y=Se,v=Ve,A=ve,T=Xe),(ot.equals(R)===!1||wt!==w)&&(i.blendColor(ot.r,ot.g,ot.b,wt),R.copy(ot),w=wt),m=V,S=!1}function Z(V,me){V.side===ht?ae(i.CULL_FACE):W(i.CULL_FACE);let Se=V.side===Yt;me&&(Se=!Se),Q(Se),V.blending===Us&&V.transparent===!1?q(Wi):q(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ve=V.stencilWrite;a.setTest(Ve),Ve&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),xe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(V){_!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),_=V)}function ue(V){V!==nf?(W(i.CULL_FACE),V!==P&&(V===mh?i.cullFace(i.BACK):V===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),P=V}function be(V){V!==z&&(te&&i.lineWidth(V),z=V)}function xe(V,me,Se){V?(W(i.POLYGON_OFFSET_FILL),(X!==me||G!==Se)&&(i.polygonOffset(me,Se),X=me,G=Se)):ae(i.POLYGON_OFFSET_FILL)}function Ee(V){V?W(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Je(V){V===void 0&&(V=i.TEXTURE0+ee-1),k!==V&&(i.activeTexture(V),k=V)}function Ye(V,me,Se){Se===void 0&&(k===null?Se=i.TEXTURE0+ee-1:Se=k);let Ve=ie[Se];Ve===void 0&&(Ve={type:void 0,texture:void 0},ie[Se]=Ve),(Ve.type!==V||Ve.texture!==me)&&(k!==Se&&(i.activeTexture(Se),k=Se),i.bindTexture(V,me||O[V]),Ve.type=V,Ve.texture=me)}function L(){let V=ie[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function E(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function U(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(V){Te.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Te.copy(V))}function Ae(V){B.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),B.copy(V))}function fe(V,me){let Se=l.get(me);Se===void 0&&(Se=new WeakMap,l.set(me,Se));let Ve=Se.get(V);Ve===void 0&&(Ve=i.getUniformBlockIndex(me,V.name),Se.set(V,Ve))}function Me(V,me){let Ve=l.get(me).get(V);c.get(me)!==Ve&&(i.uniformBlockBinding(me,Ve,V.__bindingPointIndex),c.set(me,Ve))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,ie={},h={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,y=null,v=null,M=null,A=null,T=null,R=new Be(0,0,0),w=0,S=!1,_=null,P=null,z=null,X=null,G=null,Te.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:ae,bindFramebuffer:de,drawBuffers:pe,useProgram:we,setBlending:q,setMaterial:Z,setFlipSided:Q,setCullFace:ue,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Ee,activeTexture:Je,bindTexture:Ye,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:C,texImage2D:se,texImage3D:$,updateUBOMapping:fe,uniformBlockBinding:Me,texStorage2D:oe,texStorage3D:ne,texSubImage2D:E,texSubImage3D:U,compressedTexSubImage2D:F,compressedTexSubImage3D:re,scissor:ce,viewport:Ae,reset:Fe}}function B3(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,u=new WeakMap,h,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return f?new OffscreenCanvas(L,b):Sr("canvas")}function x(L,b,C){let E=1,U=Ye(L);if((U.width>C||U.height>C)&&(E=C/Math.max(U.width,U.height)),E<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let F=Math.floor(E*U.width),re=Math.floor(E*U.height);h===void 0&&(h=g(F,re));let oe=b?g(F,re):h;return oe.width=F,oe.height=re,oe.getContext("2d").drawImage(L,0,0,F,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+F+"x"+re+")."),oe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),L;return L}function m(L){return L.generateMipmaps}function d(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,b,C,E,U=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let F=b;if(b===i.RED&&(C===i.FLOAT&&(F=i.R32F),C===i.HALF_FLOAT&&(F=i.R16F),C===i.UNSIGNED_BYTE&&(F=i.R8)),b===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(F=i.R8UI),C===i.UNSIGNED_SHORT&&(F=i.R16UI),C===i.UNSIGNED_INT&&(F=i.R32UI),C===i.BYTE&&(F=i.R8I),C===i.SHORT&&(F=i.R16I),C===i.INT&&(F=i.R32I)),b===i.RG&&(C===i.FLOAT&&(F=i.RG32F),C===i.HALF_FLOAT&&(F=i.RG16F),C===i.UNSIGNED_BYTE&&(F=i.RG8)),b===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(F=i.RG8UI),C===i.UNSIGNED_SHORT&&(F=i.RG16UI),C===i.UNSIGNED_INT&&(F=i.RG32UI),C===i.BYTE&&(F=i.RG8I),C===i.SHORT&&(F=i.RG16I),C===i.INT&&(F=i.RG32I)),b===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(F=i.RGB8UI),C===i.UNSIGNED_SHORT&&(F=i.RGB16UI),C===i.UNSIGNED_INT&&(F=i.RGB32UI),C===i.BYTE&&(F=i.RGB8I),C===i.SHORT&&(F=i.RGB16I),C===i.INT&&(F=i.RGB32I)),b===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),C===i.UNSIGNED_INT&&(F=i.RGBA32UI),C===i.BYTE&&(F=i.RGBA8I),C===i.SHORT&&(F=i.RGBA16I),C===i.INT&&(F=i.RGBA32I)),b===i.RGB&&(C===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),b===i.RGBA){let re=U?co:ft.getTransfer(E);C===i.FLOAT&&(F=i.RGBA32F),C===i.HALF_FLOAT&&(F=i.RGBA16F),C===i.UNSIGNED_BYTE&&(F=re===xt?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function M(L,b){let C;return L?b===null||b===ys||b===Ur?C=i.DEPTH24_STENCIL8:b===si?C=i.DEPTH32F_STENCIL8:b===Dr&&(C=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ys||b===Ur?C=i.DEPTH_COMPONENT24:b===si?C=i.DEPTH_COMPONENT32F:b===Dr&&(C=i.DEPTH_COMPONENT16),C}function A(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Mn&&L.minFilter!==ei?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function T(L){let b=L.target;b.removeEventListener("dispose",T),w(b),b.isVideoTexture&&u.delete(b)}function R(L){let b=L.target;b.removeEventListener("dispose",R),_(b)}function w(L){let b=n.get(L);if(b.__webglInit===void 0)return;let C=L.source,E=p.get(C);if(E){let U=E[b.__cacheKey];U.usedTimes--,U.usedTimes===0&&S(L),Object.keys(E).length===0&&p.delete(C)}n.remove(L)}function S(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let C=L.source,E=p.get(C);delete E[b.__cacheKey],o.memory.textures--}function _(L){let b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(b.__webglFramebuffer[E]))for(let U=0;U<b.__webglFramebuffer[E].length;U++)i.deleteFramebuffer(b.__webglFramebuffer[E][U]);else i.deleteFramebuffer(b.__webglFramebuffer[E]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[E])}else{if(Array.isArray(b.__webglFramebuffer))for(let E=0;E<b.__webglFramebuffer.length;E++)i.deleteFramebuffer(b.__webglFramebuffer[E]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let E=0;E<b.__webglColorRenderbuffer.length;E++)b.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[E]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let C=L.textures;for(let E=0,U=C.length;E<U;E++){let F=n.get(C[E]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(C[E])}n.remove(L)}let P=0;function z(){P=0}function X(){let L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function G(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ee(L,b){let C=n.get(L);if(L.isVideoTexture&&Ee(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&C.__version!==L.version){let E=L.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(C,L,b);return}}else L.isExternalTexture&&(C.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+b)}function te(L,b){let C=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&C.__version!==L.version){O(C,L,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+b)}function Y(L,b){let C=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&C.__version!==L.version){O(C,L,b);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+b)}function N(L,b){let C=n.get(L);if(L.version>0&&C.__version!==L.version){W(C,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+b)}let k={[hs]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},ie={[Mn]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[Mc]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},ge={[Nf]:i.NEVER,[kf]:i.ALWAYS,[Bf]:i.LESS,[Rh]:i.LEQUAL,[Ff]:i.EQUAL,[Gf]:i.GEQUAL,[Of]:i.GREATER,[zf]:i.NOTEQUAL};function De(L,b){if(b.type===si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ei||b.magFilter===Mc||b.magFilter===Bo||b.magFilter===xs||b.minFilter===ei||b.minFilter===Mc||b.minFilter===Bo||b.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,k[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,k[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,k[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ie[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ie[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ge[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Mn||b.minFilter!==Bo&&b.minFilter!==xs||b.type===si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Te(L,b){let C=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",T));let E=b.source,U=p.get(E);U===void 0&&(U={},p.set(E,U));let F=G(b);if(F!==L.__cacheKey){U[F]===void 0&&(U[F]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),U[F].usedTimes++;let re=U[L.__cacheKey];re!==void 0&&(U[L.__cacheKey].usedTimes--,re.usedTimes===0&&S(b)),L.__cacheKey=F,L.__webglTexture=U[F].texture}return C}function B(L,b,C){return Math.floor(Math.floor(L/C)/b)}function J(L,b,C,E){let F=L.updateRanges;if(F.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,C,E,b.data);else{F.sort(($,ce)=>$.start-ce.start);let re=0;for(let $=1;$<F.length;$++){let ce=F[re],Ae=F[$],fe=ce.start+ce.count,Me=B(Ae.start,b.width,4),Fe=B(ce.start,b.width,4);Ae.start<=fe+1&&Me===Fe&&B(Ae.start+Ae.count-1,b.width,4)===Me?ce.count=Math.max(ce.count,Ae.start+Ae.count-ce.start):(++re,F[re]=Ae)}F.length=re+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),ne=i.getParameter(i.UNPACK_SKIP_PIXELS),se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let $=0,ce=F.length;$<ce;$++){let Ae=F[$],fe=Math.floor(Ae.start/4),Me=Math.ceil(Ae.count/4),Fe=fe%b.width,V=Math.floor(fe/b.width),me=Me,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Fe,V,me,Se,C,E,b.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function O(L,b,C){let E=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(E=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(E=i.TEXTURE_3D);let U=Te(L,b),F=b.source;t.bindTexture(E,L.__webglTexture,i.TEXTURE0+C);let re=n.get(F);if(F.version!==re.__version||U===!0){t.activeTexture(i.TEXTURE0+C);let oe=ft.getPrimaries(ft.workingColorSpace),ne=b.colorSpace===Wn?null:ft.getPrimaries(b.colorSpace),se=b.colorSpace===Wn||oe===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let $=x(b.image,!1,s.maxTextureSize);$=Je(b,$);let ce=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),fe=v(b.internalFormat,ce,Ae,b.colorSpace,b.isVideoTexture);De(E,b);let Me,Fe=b.mipmaps,V=b.isVideoTexture!==!0,me=re.__version===void 0||U===!0,Se=F.dataReady,Ve=A(b,$);if(b.isDepthTexture)fe=M(b.format===Nr,b.type),me&&(V?t.texStorage2D(i.TEXTURE_2D,1,fe,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,fe,$.width,$.height,0,ce,Ae,null));else if(b.isDataTexture)if(Fe.length>0){V&&me&&t.texStorage2D(i.TEXTURE_2D,Ve,fe,Fe[0].width,Fe[0].height);for(let Ce=0,ve=Fe.length;Ce<ve;Ce++)Me=Fe[Ce],V?Se&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Me.width,Me.height,ce,Ae,Me.data):t.texImage2D(i.TEXTURE_2D,Ce,fe,Me.width,Me.height,0,ce,Ae,Me.data);b.generateMipmaps=!1}else V?(me&&t.texStorage2D(i.TEXTURE_2D,Ve,fe,$.width,$.height),Se&&J(b,$,ce,Ae)):t.texImage2D(i.TEXTURE_2D,0,fe,$.width,$.height,0,ce,Ae,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){V&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,fe,Fe[0].width,Fe[0].height,$.depth);for(let Ce=0,ve=Fe.length;Ce<ve;Ce++)if(Me=Fe[Ce],b.format!==Hn)if(ce!==null)if(V){if(Se)if(b.layerUpdates.size>0){let Xe=Fh(Me.width,Me.height,b.format,b.type);for(let ot of b.layerUpdates){let wt=Me.data.subarray(ot*Xe/Me.data.BYTES_PER_ELEMENT,(ot+1)*Xe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,ot,Me.width,Me.height,1,ce,wt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Me.width,Me.height,$.depth,ce,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,fe,Me.width,Me.height,$.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Me.width,Me.height,$.depth,ce,Ae,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,fe,Me.width,Me.height,$.depth,0,ce,Ae,Me.data)}else{V&&me&&t.texStorage2D(i.TEXTURE_2D,Ve,fe,Fe[0].width,Fe[0].height);for(let Ce=0,ve=Fe.length;Ce<ve;Ce++)Me=Fe[Ce],b.format!==Hn?ce!==null?V?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,Me.width,Me.height,ce,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,fe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Se&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Me.width,Me.height,ce,Ae,Me.data):t.texImage2D(i.TEXTURE_2D,Ce,fe,Me.width,Me.height,0,ce,Ae,Me.data)}else if(b.isDataArrayTexture)if(V){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,fe,$.width,$.height,$.depth),Se)if(b.layerUpdates.size>0){let Ce=Fh($.width,$.height,b.format,b.type);for(let ve of b.layerUpdates){let Xe=$.data.subarray(ve*Ce/$.data.BYTES_PER_ELEMENT,(ve+1)*Ce/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,$.width,$.height,1,ce,Ae,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ce,Ae,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,$.width,$.height,$.depth,0,ce,Ae,$.data);else if(b.isData3DTexture)V?(me&&t.texStorage3D(i.TEXTURE_3D,Ve,fe,$.width,$.height,$.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ce,Ae,$.data)):t.texImage3D(i.TEXTURE_3D,0,fe,$.width,$.height,$.depth,0,ce,Ae,$.data);else if(b.isFramebufferTexture){if(me)if(V)t.texStorage2D(i.TEXTURE_2D,Ve,fe,$.width,$.height);else{let Ce=$.width,ve=$.height;for(let Xe=0;Xe<Ve;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,fe,Ce,ve,0,ce,Ae,null),Ce>>=1,ve>>=1}}else if(Fe.length>0){if(V&&me){let Ce=Ye(Fe[0]);t.texStorage2D(i.TEXTURE_2D,Ve,fe,Ce.width,Ce.height)}for(let Ce=0,ve=Fe.length;Ce<ve;Ce++)Me=Fe[Ce],V?Se&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ce,Ae,Me):t.texImage2D(i.TEXTURE_2D,Ce,fe,ce,Ae,Me);b.generateMipmaps=!1}else if(V){if(me){let Ce=Ye($);t.texStorage2D(i.TEXTURE_2D,Ve,fe,Ce.width,Ce.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ae,$)}else t.texImage2D(i.TEXTURE_2D,0,fe,ce,Ae,$);m(b)&&d(E),re.__version=F.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function W(L,b,C){if(b.image.length!==6)return;let E=Te(L,b),U=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+C);let F=n.get(U);if(U.version!==F.__version||E===!0){t.activeTexture(i.TEXTURE0+C);let re=ft.getPrimaries(ft.workingColorSpace),oe=b.colorSpace===Wn?null:ft.getPrimaries(b.colorSpace),ne=b.colorSpace===Wn||re===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let se=b.isCompressedTexture||b.image[0].isCompressedTexture,$=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let ve=0;ve<6;ve++)!se&&!$?ce[ve]=x(b.image[ve],!0,s.maxCubemapSize):ce[ve]=$?b.image[ve].image:b.image[ve],ce[ve]=Je(b,ce[ve]);let Ae=ce[0],fe=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),Fe=v(b.internalFormat,fe,Me,b.colorSpace),V=b.isVideoTexture!==!0,me=F.__version===void 0||E===!0,Se=U.dataReady,Ve=A(b,Ae);De(i.TEXTURE_CUBE_MAP,b);let Ce;if(se){V&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,Fe,Ae.width,Ae.height);for(let ve=0;ve<6;ve++){Ce=ce[ve].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let ot=Ce[Xe];b.format!==Hn?fe!==null?V?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,ot.width,ot.height,fe,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,Fe,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,ot.width,ot.height,fe,Me,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,Fe,ot.width,ot.height,0,fe,Me,ot.data)}}}else{if(Ce=b.mipmaps,V&&me){Ce.length>0&&Ve++;let ve=Ye(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,Fe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if($){V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ce[ve].width,ce[ve].height,fe,Me,ce[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Fe,ce[ve].width,ce[ve].height,0,fe,Me,ce[ve].data);for(let Xe=0;Xe<Ce.length;Xe++){let wt=Ce[Xe].image[ve].image;V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,wt.width,wt.height,fe,Me,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,Fe,wt.width,wt.height,0,fe,Me,wt.data)}}else{V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,fe,Me,ce[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Fe,fe,Me,ce[ve]);for(let Xe=0;Xe<Ce.length;Xe++){let ot=Ce[Xe];V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,fe,Me,ot.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,Fe,fe,Me,ot.image[ve])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),F.__version=U.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ae(L,b,C,E,U,F){let re=r.convert(C.format,C.colorSpace),oe=r.convert(C.type),ne=v(C.internalFormat,re,oe,C.colorSpace),se=n.get(b),$=n.get(C);if($.__renderTarget=b,!se.__hasExternalTextures){let ce=Math.max(1,b.width>>F),Ae=Math.max(1,b.height>>F);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,F,ne,ce,Ae,b.depth,0,re,oe,null):t.texImage2D(U,F,ne,ce,Ae,0,re,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,U,$.__webglTexture,0,be(b)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,E,U,$.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(L,b,C){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let E=b.depthTexture,U=E&&E.isDepthTexture?E.type:null,F=M(b.stencilBuffer,U),re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=be(b);xe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,F,b.width,b.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,F,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,F,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,L)}else{let E=b.textures;for(let U=0;U<E.length;U++){let F=E[U],re=r.convert(F.format,F.colorSpace),oe=r.convert(F.type),ne=v(F.internalFormat,re,oe,F.colorSpace),se=be(b);C&&xe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ne,b.width,b.height):xe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,ne,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ne,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=n.get(b.depthTexture);E.__renderTarget=b,(!E.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ee(b.depthTexture,0);let U=E.__webglTexture,F=be(b);if(b.depthTexture.format===Mr)xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0);else if(b.depthTexture.format===Nr)xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function we(L){let b=n.get(L),C=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let E=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),E){let U=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,E.removeEventListener("dispose",U)};E.addEventListener("dispose",U),b.__depthDisposeCallback=U}b.__boundDepthTexture=E}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");let E=L.texture.mipmaps;E&&E.length>0?pe(b.__webglFramebuffer[0],L):pe(b.__webglFramebuffer,L)}else if(C){b.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[E]),b.__webglDepthbuffer[E]===void 0)b.__webglDepthbuffer[E]=i.createRenderbuffer(),de(b.__webglDepthbuffer[E],L,!1);else{let U=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=b.__webglDepthbuffer[E];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,F)}}else{let E=L.texture.mipmaps;if(E&&E.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),de(b.__webglDepthbuffer,L,!1);else{let U=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,F)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(L,b,C){let E=n.get(L);b!==void 0&&ae(E.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&we(L)}function D(L){let b=L.texture,C=n.get(L),E=n.get(b);L.addEventListener("dispose",R);let U=L.textures,F=L.isWebGLCubeRenderTarget===!0,re=U.length>1;if(re||(E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture()),E.__version=b.version,o.memory.textures++),F){C.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0){C.__webglFramebuffer[oe]=[];for(let ne=0;ne<b.mipmaps.length;ne++)C.__webglFramebuffer[oe][ne]=i.createFramebuffer()}else C.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){C.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)C.__webglFramebuffer[oe]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(re)for(let oe=0,ne=U.length;oe<ne;oe++){let se=n.get(U[oe]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&xe(L)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let oe=0;oe<U.length;oe++){let ne=U[oe];C.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[oe]);let se=r.convert(ne.format,ne.colorSpace),$=r.convert(ne.type),ce=v(ne.internalFormat,se,$,ne.colorSpace,L.isXRRenderTarget===!0),Ae=be(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ce,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,C.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),de(C.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture),De(i.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ae(C.__webglFramebuffer[oe][ne],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ne);else ae(C.__webglFramebuffer[oe],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(b)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let oe=0,ne=U.length;oe<ne;oe++){let se=U[oe],$=n.get(se),ce=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,$.__webglTexture),De(ce,se),ae(C.__webglFramebuffer,L,se,i.COLOR_ATTACHMENT0+oe,ce,0),m(se)&&d(ce)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,E.__webglTexture),De(oe,b),b.mipmaps&&b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ae(C.__webglFramebuffer[ne],L,b,i.COLOR_ATTACHMENT0,oe,ne);else ae(C.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,oe,0);m(b)&&d(oe),t.unbindTexture()}L.depthBuffer&&we(L)}function q(L){let b=L.textures;for(let C=0,E=b.length;C<E;C++){let U=b[C];if(m(U)){let F=y(L),re=n.get(U).__webglTexture;t.bindTexture(F,re),d(F),t.unbindTexture()}}}let Z=[],Q=[];function ue(L){if(L.samples>0){if(xe(L)===!1){let b=L.textures,C=L.width,E=L.height,U=i.COLOR_BUFFER_BIT,F=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(L),oe=b.length>1;if(oe)for(let se=0;se<b.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);let ne=L.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let se=0;se<b.length;se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[se]);let $=n.get(b[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,C,E,0,0,C,E,U,i.NEAREST),c===!0&&(Z.length=0,Q.length=0,Z.push(i.COLOR_ATTACHMENT0+se),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Z.push(F),Q.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let se=0;se<b.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,re.__webglColorRenderbuffer[se]);let $=n.get(b[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function be(L){return Math.min(s.maxSamples,L.samples)}function xe(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(L){let b=o.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function Je(L,b){let C=L.colorSpace,E=L.format,U=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||C!==Bs&&C!==Wn&&(ft.getTransfer(C)===xt?(E!==Hn||U!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),b}function Ye(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=z,this.setTexture2D=ee,this.setTexture2DArray=te,this.setTexture3D=Y,this.setTextureCube=N,this.rebindTextures=Ne,this.setupRenderTarget=D,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=xe}function F3(i,e){function t(n,s=Wn){let r,o=ft.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Lr)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Hn)return i.RGBA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===zo||n===Go)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Ic||n===Pc||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Uc||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Uc)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===Fc||n===Oc||n===zc||n===Gc||n===kc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===Kc||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var O3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z3=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:O3,fragmentShader:z3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Jh,d={},y=t.getContextAttributes(),v=null,M=null,A=[],T=[],R=new ye,w=null,S=new on;S.viewport=new Tt;let _=new on;_.viewport=new Tt;let P=[S,_],z=new lc,X=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let W=A[O];return W===void 0&&(W=new Er,A[O]=W),W.getTargetRaySpace()},this.getControllerGrip=function(O){let W=A[O];return W===void 0&&(W=new Er,A[O]=W),W.getGripSpace()},this.getHand=function(O){let W=A[O];return W===void 0&&(W=new Er,A[O]=W),W.getHandSpace()};function ee(O){let W=T.indexOf(O.inputSource);if(W===-1)return;let ae=A[W];ae!==void 0&&(ae.update(O.inputSource,O.frame,l||o),ae.dispatchEvent({type:O.type,data:O.inputSource}))}function te(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",Y);for(let O=0;O<A.length;O++){let W=T[O];W!==null&&(T[O]=null,A[O].disconnect(W))}X=null,G=null,m.reset();for(let O in d)delete d[O];e.setRenderTarget(v),f=null,p=null,h=null,s=null,M=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",te),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,de=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Nr:Mr,de=y.stencil?Ur:ys);let we={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(we),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Gn(p.textureWidth,p.textureHeight,{format:Hn,type:ii,depthTexture:new vo(p.textureWidth,p.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Gn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(O){for(let W=0;W<O.removed.length;W++){let ae=O.removed[W],de=T.indexOf(ae);de>=0&&(T[de]=null,A[de].disconnect(ae))}for(let W=0;W<O.added.length;W++){let ae=O.added[W],de=T.indexOf(ae);if(de===-1){for(let we=0;we<A.length;we++)if(we>=T.length){T.push(ae),de=we;break}else if(T[we]===null){T[we]=ae,de=we;break}if(de===-1)break}let pe=A[de];pe&&pe.connect(ae)}}let N=new H,k=new H;function ie(O,W,ae){N.setFromMatrixPosition(W.matrixWorld),k.setFromMatrixPosition(ae.matrixWorld);let de=N.distanceTo(k),pe=W.projectionMatrix.elements,we=ae.projectionMatrix.elements,Ne=pe[14]/(pe[10]-1),D=pe[14]/(pe[10]+1),q=(pe[9]+1)/pe[5],Z=(pe[9]-1)/pe[5],Q=(pe[8]-1)/pe[0],ue=(we[8]+1)/we[0],be=Ne*Q,xe=Ne*ue,Ee=de/(-Q+ue),Je=Ee*-Q;if(W.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Je),O.translateZ(Ee),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),pe[10]===-1)O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Ye=Ne+Ee,L=D+Ee,b=be-Je,C=xe+(de-Je),E=q*D/L*Ye,U=Z*D/L*Ye;O.projectionMatrix.makePerspective(b,C,E,U,Ye,L),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function ge(O,W){W===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(W.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let W=O.near,ae=O.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),z.near=_.near=S.near=W,z.far=_.far=S.far=ae,(X!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,G=z.far),z.layers.mask=O.layers.mask|6,S.layers.mask=z.layers.mask&3,_.layers.mask=z.layers.mask&5;let de=O.parent,pe=z.cameras;ge(z,de);for(let we=0;we<pe.length;we++)ge(pe[we],de);pe.length===2?ie(z,S,_):z.projectionMatrix.copy(S.projectionMatrix),De(O,z,de)};function De(O,W,ae){ae===null?O.matrix.copy(W.matrixWorld):(O.matrix.copy(ae.matrixWorld),O.matrix.invert(),O.matrix.multiply(W.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ba*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(O){c=O,p!==null&&(p.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(O){return d[O]};let Te=null;function B(O,W){if(u=W.getViewerPose(l||o),g=W,u!==null){let ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let de=!1;ae.length!==z.cameras.length&&(z.cameras.length=0,de=!0);for(let D=0;D<ae.length;D++){let q=ae[D],Z=null;if(f!==null)Z=f.getViewport(q);else{let ue=h.getViewSubImage(p,q);Z=ue.viewport,D===0&&(e.setRenderTargetTextures(M,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(M))}let Q=P[D];Q===void 0&&(Q=new on,Q.layers.enable(D),Q.viewport=new Tt,P[D]=Q),Q.matrix.fromArray(q.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(q.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Z.x,Z.y,Z.width,Z.height),D===0&&(z.matrix.copy(Q.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),de===!0&&z.cameras.push(Q)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let D=h.getDepthInformation(ae[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let D=0;D<ae.length;D++){let q=ae[D].camera;if(q){let Z=d[q];Z||(Z=new Mo,d[q]=Z);let Q=h.getCameraImage(q);Z.sourceTexture=Q}}}}for(let ae=0;ae<A.length;ae++){let de=T[ae],pe=A[ae];de!==null&&pe!==void 0&&pe.update(de,W,l||o)}Te&&Te(O,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let J=new Md;J.setAnimationLoop(B),this.setAnimationLoop=function(O){Te=O},this.dispose=function(){}}},Ws=new gn,G3=new tt;function k3(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Lh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,v,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Yt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Yt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,Ws.copy(M),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),m.envMapRotation.value.setFromMatrix4(G3.makeRotationFromEuler(Ws)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V3(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let M=v.program;n.uniformBlockBinding(y,M)}function l(y,v){let M=s[y.id];M===void 0&&(g(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(p(y),r[y.id]=T)}function u(y){let v=h();y.__bindingPointIndex=v;let M=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let v=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=M.length;T<R;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,_=w.length;S<_;S++){let P=w[S];if(f(P,T,S,A)===!0){let z=P.__offset,X=Array.isArray(P.value)?P.value:[P.value],G=0;for(let ee=0;ee<X.length;ee++){let te=X[ee],Y=x(te);typeof te=="number"||typeof te=="boolean"?(P.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,z+G,P.__data)):te.isMatrix3?(P.__data[0]=te.elements[0],P.__data[1]=te.elements[1],P.__data[2]=te.elements[2],P.__data[3]=0,P.__data[4]=te.elements[3],P.__data[5]=te.elements[4],P.__data[6]=te.elements[5],P.__data[7]=0,P.__data[8]=te.elements[6],P.__data[9]=te.elements[7],P.__data[10]=te.elements[8],P.__data[11]=0):(te.toArray(P.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,M,A){let T=y.value,R=v+"_"+M;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let w=A[R];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return A[R]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(y){let v=y.uniforms,M=0,A=16;for(let R=0,w=v.length;R<w;R++){let S=Array.isArray(v[R])?v[R]:[v[R]];for(let _=0,P=S.length;_<P;_++){let z=S[_],X=Array.isArray(z.value)?z.value:[z.value];for(let G=0,ee=X.length;G<ee;G++){let te=X[G],Y=x(te),N=M%A,k=N%Y.boundary,ie=N+k;M+=k,ie!==0&&A-ie<Y.storage&&(M+=A-ie),z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=Y.storage}}}let T=M%A;return T>0&&(M+=A-T),y.__size=M,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var ol=class{constructor(e={}){let{canvas:t=Vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1;this._outputColorSpace=en;let T=0,R=0,w=null,S=-1,_=null,P=new Tt,z=new Tt,X=null,G=new Be(0),ee=0,te=t.width,Y=t.height,N=1,k=null,ie=null,ge=new Tt(0,0,te,Y),De=new Tt(0,0,te,Y),Te=!1,B=new fs,J=!1,O=!1,W=new tt,ae=new H,de=new Tt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ne(){return w===null?N:1}let D=n;function q(I,K){return t.getContext(I,K)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),D===null){let K="webgl2";if(D=q(K,I),D===null)throw q(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Z,Q,ue,be,xe,Ee,Je,Ye,L,b,C,E,U,F,re,oe,ne,se,$,ce,Ae,fe,Me,Fe;function V(){Z=new o2(D),Z.init(),fe=new F3(D,Z),Q=new Qm(D,Z,e,fe),ue=new N3(D,Z),Q.reversedDepthBuffer&&p&&ue.buffers.depth.setReversed(!0),be=new l2(D),xe=new S3,Ee=new B3(D,Z,ue,xe,Q,fe,be),Je=new t2(M),Ye=new r2(M),L=new mp(D),Me=new Km(D,L),b=new a2(D,L,be,Me),C=new u2(D,b,L,be),$=new h2(D,Q,Ee),oe=new e2(xe),E=new M3(M,Je,Ye,Z,Q,Me,oe),U=new k3(M,xe),F=new w3,re=new I3(Z),se=new Jm(M,Je,Ye,ue,C,f,c),ne=new L3(M,C,Q),Fe=new V3(D,be,Q,ue),ce=new jm(D,Z,be),Ae=new c2(D,Z,be),be.programs=E.programs,M.capabilities=Q,M.extensions=Z,M.properties=xe,M.renderLists=F,M.shadowMap=ne,M.state=ue,M.info=be}V();let me=new Kh(M,D);this.xr=me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=Z.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Z.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(te,Y,!1))},this.getSize=function(I){return I.set(te,Y)},this.setSize=function(I,K,le=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=I,Y=K,t.width=Math.floor(I*N),t.height=Math.floor(K*N),le===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(te*N,Y*N).floor()},this.setDrawingBufferSize=function(I,K,le){te=I,Y=K,N=le,t.width=Math.floor(I*le),t.height=Math.floor(K*le),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(ge)},this.setViewport=function(I,K,le,he){I.isVector4?ge.set(I.x,I.y,I.z,I.w):ge.set(I,K,le,he),ue.viewport(P.copy(ge).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(De)},this.setScissor=function(I,K,le,he){I.isVector4?De.set(I.x,I.y,I.z,I.w):De.set(I,K,le,he),ue.scissor(z.copy(De).multiplyScalar(N).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(I){ue.setScissorTest(Te=I)},this.setOpaqueSort=function(I){k=I},this.setTransparentSort=function(I){ie=I},this.getClearColor=function(I){return I.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,le=!0){let he=0;if(I){let j=!1;if(w!==null){let Le=w.texture.format;j=Le===Cc||Le===Ac||Le===Ec}if(j){let Le=w.texture.type,ke=Le===ii||Le===ys||Le===Dr||Le===Ur||Le===bc||Le===wc,qe=se.getClearColor(),We=se.getClearAlpha(),et=qe.r,nt=qe.g,Ke=qe.b;ke?(g[0]=et,g[1]=nt,g[2]=Ke,g[3]=We,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=et,x[1]=nt,x[2]=Ke,x[3]=We,D.clearBufferiv(D.COLOR,0,x))}else he|=D.COLOR_BUFFER_BIT}K&&(he|=D.DEPTH_BUFFER_BIT),le&&(he|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),se.dispose(),F.dispose(),re.dispose(),xe.dispose(),Je.dispose(),Ye.dispose(),C.dispose(),Me.dispose(),Fe.dispose(),E.dispose(),me.dispose(),me.removeEventListener("sessionstart",hi),me.removeEventListener("sessionend",gu),As.stop()};function Se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=be.autoReset,K=ne.enabled,le=ne.autoUpdate,he=ne.needsUpdate,j=ne.type;V(),be.autoReset=I,ne.enabled=K,ne.autoUpdate=le,ne.needsUpdate=he,ne.type=j}function Ce(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ve(I){let K=I.target;K.removeEventListener("dispose",ve),Xe(K)}function Xe(I){ot(I),xe.remove(I)}function ot(I){let K=xe.get(I).programs;K!==void 0&&(K.forEach(function(le){E.releaseProgram(le)}),I.isShaderMaterial&&E.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,le,he,j,Le){K===null&&(K=pe);let ke=j.isMesh&&j.matrixWorld.determinant()<0,qe=Zd(I,K,le,he,j);ue.setMaterial(he,ke);let We=le.index,et=1;if(he.wireframe===!0){if(We=b.getWireframeAttribute(le),We===void 0)return;et=2}let nt=le.drawRange,Ke=le.attributes.position,ut=nt.start*et,yt=(nt.start+nt.count)*et;Le!==null&&(ut=Math.max(ut,Le.start*et),yt=Math.min(yt,(Le.start+Le.count)*et)),We!==null?(ut=Math.max(ut,0),yt=Math.min(yt,We.count)):Ke!=null&&(ut=Math.max(ut,0),yt=Math.min(yt,Ke.count));let Bt=yt-ut;if(Bt<0||Bt===1/0)return;Me.setup(j,he,qe,le,We);let Ct,St=ce;if(We!==null&&(Ct=L.get(We),St=Ae,St.setIndex(Ct)),j.isMesh)he.wireframe===!0?(ue.setLineWidth(he.wireframeLinewidth*Ne()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(j.isLine){let je=he.linewidth;je===void 0&&(je=1),ue.setLineWidth(je*Ne()),j.isLineSegments?St.setMode(D.LINES):j.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else j.isPoints?St.setMode(D.POINTS):j.isSprite&&St.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))St.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let je=j._multiDrawStarts,Dt=j._multiDrawCounts,dt=j._multiDrawCount,Cn=We?L.get(We).bytesPerElement:1,tr=xe.get(he).currentProgram.getUniforms();for(let Rn=0;Rn<dt;Rn++)tr.setValue(D,"_gl_DrawID",Rn),St.render(je[Rn]/Cn,Dt[Rn])}else if(j.isInstancedMesh)St.renderInstances(ut,Bt,j.count);else if(le.isInstancedBufferGeometry){let je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Dt=Math.min(le.instanceCount,je);St.renderInstances(ut,Bt,Dt)}else St.render(ut,Bt)};function wt(I,K,le){I.transparent===!0&&I.side===ht&&I.forceSinglePass===!1?(I.side=Yt,I.needsUpdate=!0,Qo(I,K,le),I.side=Oi,I.needsUpdate=!0,Qo(I,K,le),I.side=ht):Qo(I,K,le)}this.compile=function(I,K,le=null){le===null&&(le=I),d=re.get(le),d.init(K),v.push(d),le.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),I!==le&&I.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let he=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Le=j.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let qe=Le[ke];wt(qe,le,j),he.add(qe)}else wt(Le,le,j),he.add(Le)}),d=v.pop(),he},this.compileAsync=function(I,K,le=null){let he=this.compile(I,K,le);return new Promise(j=>{function Le(){if(he.forEach(function(ke){xe.get(ke).currentProgram.isReady()&&he.delete(ke)}),he.size===0){j(I);return}setTimeout(Le,10)}Z.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let mt=null;function Ri(I){mt&&mt(I)}function hi(){As.stop()}function gu(){As.start()}let As=new Md;As.setAnimationLoop(Ri),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(I){mt=I,me.setAnimationLoop(I),I===null?As.stop():As.start()},me.addEventListener("sessionstart",hi),me.addEventListener("sessionend",gu),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(K),K=me.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,K,w),d=re.get(I,v.length),d.init(K),v.push(d),W.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B.setFromProjectionMatrix(W,Qn,K.reversedDepth),O=this.localClippingEnabled,J=oe.init(this.clippingPlanes,O),m=F.get(I,y.length),m.init(),y.push(m),me.enabled===!0&&me.isPresenting===!0){let Le=M.xr.getDepthSensingMesh();Le!==null&&El(Le,K,-1/0,M.sortObjects)}El(I,K,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(k,ie),we=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,we&&se.addToRenderList(m,I),this.info.render.frame++,J===!0&&oe.beginShadows();let le=d.state.shadowsArray;ne.render(le,I,K),J===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=m.opaque,j=m.transmissive;if(d.setupLights(),K.isArrayCamera){let Le=K.cameras;if(j.length>0)for(let ke=0,qe=Le.length;ke<qe;ke++){let We=Le[ke];yu(he,j,I,We)}we&&se.render(I);for(let ke=0,qe=Le.length;ke<qe;ke++){let We=Le[ke];xu(m,I,We,We.viewport)}}else j.length>0&&yu(he,j,I,K),we&&se.render(I),xu(m,I,K);w!==null&&R===0&&(Ee.updateMultisampleRenderTarget(w),Ee.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(M,I,K),Me.resetDefaultState(),S=-1,_=null,v.pop(),v.length>0?(d=v[v.length-1],J===!0&&oe.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function El(I,K,le,he){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)le=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||B.intersectsSprite(I)){he&&de.setFromMatrixPosition(I.matrixWorld).applyMatrix4(W);let ke=C.update(I),qe=I.material;qe.visible&&m.push(I,ke,qe,le,de.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||B.intersectsObject(I))){let ke=C.update(I),qe=I.material;if(he&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),de.copy(I.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),de.copy(ke.boundingSphere.center)),de.applyMatrix4(I.matrixWorld).applyMatrix4(W)),Array.isArray(qe)){let We=ke.groups;for(let et=0,nt=We.length;et<nt;et++){let Ke=We[et],ut=qe[Ke.materialIndex];ut&&ut.visible&&m.push(I,ke,ut,le,de.z,Ke)}}else qe.visible&&m.push(I,ke,qe,le,de.z,null)}}let Le=I.children;for(let ke=0,qe=Le.length;ke<qe;ke++)El(Le[ke],K,le,he)}function xu(I,K,le,he){let j=I.opaque,Le=I.transmissive,ke=I.transparent;d.setupLightsView(le),J===!0&&oe.setGlobalState(M.clippingPlanes,le),he&&ue.viewport(P.copy(he)),j.length>0&&jo(j,K,le),Le.length>0&&jo(Le,K,le),ke.length>0&&jo(ke,K,le),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function yu(I,K,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[he.id]===void 0&&(d.state.transmissionRenderTarget[he.id]=new Gn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Lr:ii,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Le=d.state.transmissionRenderTarget[he.id],ke=he.viewport||P;Le.setSize(ke.z*M.transmissionResolutionScale,ke.w*M.transmissionResolutionScale);let qe=M.getRenderTarget(),We=M.getActiveCubeFace(),et=M.getActiveMipmapLevel();M.setRenderTarget(Le),M.getClearColor(G),ee=M.getClearAlpha(),ee<1&&M.setClearColor(16777215,.5),M.clear(),we&&se.render(le);let nt=M.toneMapping;M.toneMapping=qi;let Ke=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),d.setupLightsView(he),J===!0&&oe.setGlobalState(M.clippingPlanes,he),jo(I,le,he),Ee.updateMultisampleRenderTarget(Le),Ee.updateRenderTargetMipmap(Le),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let yt=0,Bt=K.length;yt<Bt;yt++){let Ct=K[yt],St=Ct.object,je=Ct.geometry,Dt=Ct.material,dt=Ct.group;if(Dt.side===ht&&St.layers.test(he.layers)){let Cn=Dt.side;Dt.side=Yt,Dt.needsUpdate=!0,_u(St,le,he,je,Dt,dt),Dt.side=Cn,Dt.needsUpdate=!0,ut=!0}}ut===!0&&(Ee.updateMultisampleRenderTarget(Le),Ee.updateRenderTargetMipmap(Le))}M.setRenderTarget(qe,We,et),M.setClearColor(G,ee),Ke!==void 0&&(he.viewport=Ke),M.toneMapping=nt}function jo(I,K,le){let he=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Le=I.length;j<Le;j++){let ke=I[j],qe=ke.object,We=ke.geometry,et=ke.group,nt=ke.material;nt.allowOverride===!0&&he!==null&&(nt=he),qe.layers.test(le.layers)&&_u(qe,K,le,We,nt,et)}}function _u(I,K,le,he,j,Le){I.onBeforeRender(M,K,le,he,j,Le),I.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(M,K,le,he,I,Le),j.transparent===!0&&j.side===ht&&j.forceSinglePass===!1?(j.side=Yt,j.needsUpdate=!0,M.renderBufferDirect(le,K,he,j,I,Le),j.side=Oi,j.needsUpdate=!0,M.renderBufferDirect(le,K,he,j,I,Le),j.side=ht):M.renderBufferDirect(le,K,he,j,I,Le),I.onAfterRender(M,K,le,he,j,Le)}function Qo(I,K,le){K.isScene!==!0&&(K=pe);let he=xe.get(I),j=d.state.lights,Le=d.state.shadowsArray,ke=j.state.version,qe=E.getParameters(I,j.state,Le,K,le),We=E.getProgramCacheKey(qe),et=he.programs;he.environment=I.isMeshStandardMaterial?K.environment:null,he.fog=K.fog,he.envMap=(I.isMeshStandardMaterial?Ye:Je).get(I.envMap||he.environment),he.envMapRotation=he.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",ve),et=new Map,he.programs=et);let nt=et.get(We);if(nt!==void 0){if(he.currentProgram===nt&&he.lightsStateVersion===ke)return Mu(I,qe),nt}else qe.uniforms=E.getUniforms(I),I.onBeforeCompile(qe,M),nt=E.acquireProgram(qe,We),et.set(We,nt),he.uniforms=qe.uniforms;let Ke=he.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ke.clippingPlanes=oe.uniform),Mu(I,qe),he.needsLights=Jd(I),he.lightsStateVersion=ke,he.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.lightProbe.value=j.state.probe,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.directionalShadowMap.value=j.state.directionalShadowMap,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotShadowMap.value=j.state.spotShadowMap,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMap.value=j.state.pointShadowMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),he.currentProgram=nt,he.uniformsList=null,nt}function vu(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Or.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Mu(I,K){let le=xe.get(I);le.outputColorSpace=K.outputColorSpace,le.batching=K.batching,le.batchingColor=K.batchingColor,le.instancing=K.instancing,le.instancingColor=K.instancingColor,le.instancingMorph=K.instancingMorph,le.skinning=K.skinning,le.morphTargets=K.morphTargets,le.morphNormals=K.morphNormals,le.morphColors=K.morphColors,le.morphTargetsCount=K.morphTargetsCount,le.numClippingPlanes=K.numClippingPlanes,le.numIntersection=K.numClipIntersection,le.vertexAlphas=K.vertexAlphas,le.vertexTangents=K.vertexTangents,le.toneMapping=K.toneMapping}function Zd(I,K,le,he,j){K.isScene!==!0&&(K=pe),Ee.resetTextureUnits();let Le=K.fog,ke=he.isMeshStandardMaterial?K.environment:null,qe=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Bs,We=(he.isMeshStandardMaterial?Ye:Je).get(he.envMap||ke),et=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,nt=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ke=!!le.morphAttributes.position,ut=!!le.morphAttributes.normal,yt=!!le.morphAttributes.color,Bt=qi;he.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Bt=M.toneMapping);let Ct=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,St=Ct!==void 0?Ct.length:0,je=xe.get(he),Dt=d.state.lights;if(J===!0&&(O===!0||I!==_)){let pn=I===_&&he.id===S;oe.setState(he,I,pn)}let dt=!1;he.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Dt.state.version||je.outputColorSpace!==qe||j.isBatchedMesh&&je.batching===!1||!j.isBatchedMesh&&je.batching===!0||j.isBatchedMesh&&je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&je.instancing===!1||!j.isInstancedMesh&&je.instancing===!0||j.isSkinnedMesh&&je.skinning===!1||!j.isSkinnedMesh&&je.skinning===!0||j.isInstancedMesh&&je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&je.instancingMorph===!1&&j.morphTexture!==null||je.envMap!==We||he.fog===!0&&je.fog!==Le||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==oe.numPlanes||je.numIntersection!==oe.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==nt||je.morphTargets!==Ke||je.morphNormals!==ut||je.morphColors!==yt||je.toneMapping!==Bt||je.morphTargetsCount!==St)&&(dt=!0):(dt=!0,je.__version=he.version);let Cn=je.currentProgram;dt===!0&&(Cn=Qo(he,K,j));let tr=!1,Rn=!1,Yr=!1,Lt=Cn.getUniforms(),Fn=je.uniforms;if(ue.useProgram(Cn.program)&&(tr=!0,Rn=!0,Yr=!0),he.id!==S&&(S=he.id,Rn=!0),tr||_!==I){ue.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",I.projectionMatrix),Lt.setValue(D,"viewMatrix",I.matrixWorldInverse);let vn=Lt.map.cameraPosition;vn!==void 0&&vn.setValue(D,ae.setFromMatrixPosition(I.matrixWorld)),Q.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Rn=!0,Yr=!0)}if(j.isSkinnedMesh){Lt.setOptional(D,j,"bindMatrix"),Lt.setOptional(D,j,"bindMatrixInverse");let pn=j.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Lt.setValue(D,"boneTexture",pn.boneTexture,Ee))}j.isBatchedMesh&&(Lt.setOptional(D,j,"batchingTexture"),Lt.setValue(D,"batchingTexture",j._matricesTexture,Ee),Lt.setOptional(D,j,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",j._indirectTexture,Ee),Lt.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",j._colorsTexture,Ee));let On=le.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&$.update(j,le,Cn),(Rn||je.receiveShadow!==j.receiveShadow)&&(je.receiveShadow=j.receiveShadow,Lt.setValue(D,"receiveShadow",j.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Fn.envMap.value=We,Fn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&K.environment!==null&&(Fn.envMapIntensity.value=K.environmentIntensity),Rn&&(Lt.setValue(D,"toneMappingExposure",M.toneMappingExposure),je.needsLights&&$d(Fn,Yr),Le&&he.fog===!0&&U.refreshFogUniforms(Fn,Le),U.refreshMaterialUniforms(Fn,he,N,Y,d.state.transmissionRenderTarget[I.id]),Or.upload(D,vu(je),Fn,Ee)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Or.upload(D,vu(je),Fn,Ee),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Lt.setValue(D,"center",j.center),Lt.setValue(D,"modelViewMatrix",j.modelViewMatrix),Lt.setValue(D,"normalMatrix",j.normalMatrix),Lt.setValue(D,"modelMatrix",j.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let pn=he.uniformsGroups;for(let vn=0,Al=pn.length;vn<Al;vn++){let Cs=pn[vn];Fe.update(Cs,Cn),Fe.bind(Cs,Cn)}}return Cn}function $d(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function Jd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,K,le){let he=xe.get(I);he.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),xe.get(I.texture).__webglTexture=K,xe.get(I.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:le,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let le=xe.get(I);le.__webglFramebuffer=K,le.__useDefaultFramebuffer=K===void 0};let Kd=D.createFramebuffer();this.setRenderTarget=function(I,K=0,le=0){w=I,T=K,R=le;let he=!0,j=null,Le=!1,ke=!1;if(I){let We=xe.get(I);if(We.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(D.FRAMEBUFFER,null),he=!1;else if(We.__webglFramebuffer===void 0)Ee.setupRenderTarget(I);else if(We.__hasExternalTextures)Ee.rebindTextures(I,xe.get(I.texture).__webglTexture,xe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if(We.__boundDepthTexture!==Ke){if(Ke!==null&&xe.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(I)}}let et=I.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(ke=!0);let nt=xe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[K])?j=nt[K][le]:j=nt[K],Le=!0):I.samples>0&&Ee.useMultisampledRTT(I)===!1?j=xe.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?j=nt[le]:j=nt,P.copy(I.viewport),z.copy(I.scissor),X=I.scissorTest}else P.copy(ge).multiplyScalar(N).floor(),z.copy(De).multiplyScalar(N).floor(),X=Te;if(le!==0&&(j=Kd),ue.bindFramebuffer(D.FRAMEBUFFER,j)&&he&&ue.drawBuffers(I,j),ue.viewport(P),ue.scissor(z),ue.setScissorTest(X),Le){let We=xe.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+K,We.__webglTexture,le)}else if(ke){let We=K;for(let et=0;et<I.textures.length;et++){let nt=xe.get(I.textures[et]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+et,nt.__webglTexture,le,We)}}else if(I!==null&&le!==0){let We=xe.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,We.__webglTexture,le)}S=-1},this.readRenderTargetPixels=function(I,K,le,he,j,Le,ke,qe=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke]),We){ue.bindFramebuffer(D.FRAMEBUFFER,We);try{let et=I.textures[qe],nt=et.format,Ke=et.type;if(!Q.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-he&&le>=0&&le<=I.height-j&&(I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+qe),D.readPixels(K,le,he,j,fe.convert(nt),fe.convert(Ke),Le))}finally{let et=w!==null?xe.get(w).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,K,le,he,j,Le,ke,qe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke]),We)if(K>=0&&K<=I.width-he&&le>=0&&le<=I.height-j){ue.bindFramebuffer(D.FRAMEBUFFER,We);let et=I.textures[qe],nt=et.format,Ke=et.type;if(!Q.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.bufferData(D.PIXEL_PACK_BUFFER,Le.byteLength,D.STREAM_READ),I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+qe),D.readPixels(K,le,he,j,fe.convert(nt),fe.convert(Ke),0);let yt=w!==null?xe.get(w).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,yt);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hf(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Le),D.deleteBuffer(ut),D.deleteSync(Bt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,le=0){let he=Math.pow(2,-le),j=Math.floor(I.image.width*he),Le=Math.floor(I.image.height*he),ke=K!==null?K.x:0,qe=K!==null?K.y:0;Ee.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,le,0,0,ke,qe,j,Le),ue.unbindTexture()};let jd=D.createFramebuffer(),Qd=D.createFramebuffer();this.copyTextureToTexture=function(I,K,le=null,he=null,j=0,Le=null){Le===null&&(j!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=j,j=0):Le=0);let ke,qe,We,et,nt,Ke,ut,yt,Bt,Ct=I.isCompressedTexture?I.mipmaps[Le]:I.image;if(le!==null)ke=le.max.x-le.min.x,qe=le.max.y-le.min.y,We=le.isBox3?le.max.z-le.min.z:1,et=le.min.x,nt=le.min.y,Ke=le.isBox3?le.min.z:0;else{let On=Math.pow(2,-j);ke=Math.floor(Ct.width*On),qe=Math.floor(Ct.height*On),I.isDataArrayTexture?We=Ct.depth:I.isData3DTexture?We=Math.floor(Ct.depth*On):We=1,et=0,nt=0,Ke=0}he!==null?(ut=he.x,yt=he.y,Bt=he.z):(ut=0,yt=0,Bt=0);let St=fe.convert(K.format),je=fe.convert(K.type),Dt;K.isData3DTexture?(Ee.setTexture3D(K,0),Dt=D.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ee.setTexture2DArray(K,0),Dt=D.TEXTURE_2D_ARRAY):(Ee.setTexture2D(K,0),Dt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment);let dt=D.getParameter(D.UNPACK_ROW_LENGTH),Cn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),tr=D.getParameter(D.UNPACK_SKIP_PIXELS),Rn=D.getParameter(D.UNPACK_SKIP_ROWS),Yr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,et),D.pixelStorei(D.UNPACK_SKIP_ROWS,nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ke);let Lt=I.isDataArrayTexture||I.isData3DTexture,Fn=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let On=xe.get(I),pn=xe.get(K),vn=xe.get(On.__renderTarget),Al=xe.get(pn.__renderTarget);ue.bindFramebuffer(D.READ_FRAMEBUFFER,vn.__webglFramebuffer),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,Al.__webglFramebuffer);for(let Cs=0;Cs<We;Cs++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(I).__webglTexture,j,Ke+Cs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(K).__webglTexture,Le,Bt+Cs)),D.blitFramebuffer(et,nt,ke,qe,ut,yt,ke,qe,D.DEPTH_BUFFER_BIT,D.NEAREST);ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||xe.has(I)){let On=xe.get(I),pn=xe.get(K);ue.bindFramebuffer(D.READ_FRAMEBUFFER,jd),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qd);for(let vn=0;vn<We;vn++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,On.__webglTexture,j,Ke+vn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,On.__webglTexture,j),Fn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pn.__webglTexture,Le,Bt+vn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pn.__webglTexture,Le),j!==0?D.blitFramebuffer(et,nt,ke,qe,ut,yt,ke,qe,D.COLOR_BUFFER_BIT,D.NEAREST):Fn?D.copyTexSubImage3D(Dt,Le,ut,yt,Bt+vn,et,nt,ke,qe):D.copyTexSubImage2D(Dt,Le,ut,yt,et,nt,ke,qe);ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Fn?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Dt,Le,ut,yt,Bt,ke,qe,We,St,je,Ct.data):K.isCompressedArrayTexture?D.compressedTexSubImage3D(Dt,Le,ut,yt,Bt,ke,qe,We,St,Ct.data):D.texSubImage3D(Dt,Le,ut,yt,Bt,ke,qe,We,St,je,Ct):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Le,ut,yt,ke,qe,St,je,Ct.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Le,ut,yt,Ct.width,Ct.height,St,Ct.data):D.texSubImage2D(D.TEXTURE_2D,Le,ut,yt,ke,qe,St,je,Ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Cn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,tr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yr),Le===0&&K.generateMipmaps&&D.generateMipmap(Dt),ue.unbindTexture()},this.initRenderTarget=function(I){xe.get(I).__webglFramebuffer===void 0&&Ee.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ee.setTextureCube(I,0):I.isData3DTexture?Ee.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ee.setTexture2DArray(I,0):Ee.setTexture2D(I,0),ue.unbindTexture()},this.resetState=function(){T=0,R=0,w=null,ue.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Ht={};Su(Ht,{RODA:()=>ri,RUIDO:()=>Ft,V:()=>wn,agua:()=>$s,arvore:()=>X3,aviao:()=>Xn,bosque:()=>Ks,caixas:()=>Un,ceu:()=>Si,chao:()=>Tn,clamp:()=>Zs,cortina:()=>tu,fachada:()=>oi,fatias:()=>hl,fumaca:()=>Gr,funde:()=>ul,junta:()=>Vt,luz:()=>_n,mat:()=>Ys,mergeGeometries:()=>Mt,mix:()=>H3,mt:()=>fn,palmeiras:()=>eu,pinta:()=>Mi,pista:()=>Vo,planta:()=>q3,pontos:()=>Js,predio:()=>_s,quadras:()=>ai,sm:()=>Qh,sombra:()=>Ho,sorte:()=>Yi,tela:()=>gt});function Mt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new it,l=0;for(let u=0;u<i.length;++u){let h=i[u],p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[p].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Ed(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<h;++p){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][p]);let g=Ed(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Ed(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new vt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<t;g++){let x=u.getComponent(p,g);a.setComponent(p+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var wn=(...i)=>new H(...i),Zs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qh=(i,e,t)=>(t=Zs((t-i)/(e-i)),t*t*(3-2*t)),H3=(i,e,t)=>i+(e-i)*t,Yi=i=>()=>((i=Math.imul(i^i>>>15,2246822519)^Math.imul(i^i>>>13,3266489917))>>>0)/4294967296,Ys=(i,e={})=>new st({color:i,roughness:.7,metalness:0,...e}),gt=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new _o(n);return s.colorSpace=en,s.anisotropy=8,s},Ft=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;function Mi(i,e,t){i=i.index?i.toNonIndexed():i,t&&i.applyMatrix4(t),i.deleteAttribute("uv"),i.computeVertexNormals();let n=new Be(e),s=i.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r.set([n.r,n.g,n.b],o*3);return i.setAttribute("color",new vt(r,3)),i}var fn=(i=0,e=0,t=0,n=0,s=0,r=0,o=1)=>new tt().compose(wn(i,e,t),new zt().setFromEuler(new gn(n,s,r)),Array.isArray(o)?wn(...o):wn(o,o,o)),Vt=(i,e={})=>new Pe(Mt(i),new st({vertexColors:!0,roughness:.75,...e}));function cl(i){let e=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],t=e.length,n=[],s=[];i.forEach(a=>e.forEach(([c,l])=>{let u=c*a.c,h=l*a.e;n.push(...a.v?[a.x+h,a.y,a.z-u]:[a.x,a.y+h,a.z-u])}));for(let a=0;a<i.length-1;a++)for(let c=0;c<t;c++){let l=a*t+c,u=a*t+(c+1)%t;s.push(l,u,l+t,u,u+t,l+t)}let r=(i.length-1)*t;for(let a=1;a<t-1;a++)s.push(r,r+a,r+a+1,0,a+1,a);let o=new it;return o.setAttribute("position",new Oe(n,3)),o.setIndex(s),o.computeVertexNormals(),o}var ll=()=>ll.t??=gt(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.25,"#ffffffb0"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,64,64)}),_n=(i,e=.1)=>{let t=new ln(new xn({map:ll(),color:i,blending:Xi,transparent:!0,depthWrite:!1}));return t.scale.setScalar(e),t};function Xn({ca:i="#205B5B",cb:e="#E2AE53",nome:t="SAES",q:n=1}={}){let s=new rt,r=56,o=2.1,a=.13,c=_=>{let P=Zs(_/.13),z=Zs((1-_)/.3);return a*Math.pow(Math.sin(Math.PI/2*P),.62)*(1-.93*Math.pow(1-z,1.7))},l=[];for(let _=0;_<=r;_++){let P=_/r;l.push(new ye(Math.max(8e-4,c(1-P)),-o/2+o*P))}let u=new tn(l,40);u.rotateX(Math.PI/2);let h=u.attributes.position;for(let _=0;_<h.count;_++){let P=(h.getZ(_)+o/2)/o;P<.3&&h.setY(_,h.getY(_)+Math.pow(1-P/.3,1.6)*.085)}u.computeVertexNormals();let p=gt(1024*n,2560*n,(_,P,z)=>{_.scale(n,n),P/=n,z/=n,_.fillStyle="#f7f8f8",_.fillRect(0,0,P,z),_.fillStyle="#c9d2d4",_.fillRect(0,0,P*.09,z),_.fillRect(P*.91,0,P*.09,z);for(let X of[1,-1]){let G=ee=>P*(X>0?ee:1-ee);_.fillStyle=i,_.beginPath(),_.moveTo(G(.15),z*.2),_.lineTo(G(.2),z*.12),_.lineTo(G(.205),z),_.lineTo(G(.1),z),_.fill(),_.fillStyle=e,_.fillRect(Math.min(G(.21),G(.223)),z*.13,P*.013,z),_.fillStyle="#1b2b33";for(let ee=0;ee<44;ee++)ee===13||ee===30||(_.beginPath(),_.roundRect(G(.303)-11,z*(.17+ee*.0148),22,17,7),_.fill());_.strokeStyle="#9aa8ab",_.lineWidth=3;for(let ee of[.125,.36,.61,.83])_.strokeRect(Math.min(G(.24),G(.34)),z*ee,P*.1,z*.022);_.save(),_.translate(G(.375),z*.235),_.rotate(X*Math.PI/2),_.fillStyle=i,_.font='700 118px "Exo 2","Trebuchet MS",sans-serif',_.textAlign=X>0?"left":"right",_.textBaseline="middle",_.fillText(t,0,0),_.restore()}_.fillStyle="#0f1d24";for(let[X,G]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]])_.beginPath(),_.moveTo(P*X,z*.058),_.lineTo(P*G,z*.058),_.lineTo(P*(G+(G>.5?-.006:.006)*0),z*.082),_.lineTo(P*X,z*.082),_.fill()}),f=new Pe(u,new st({map:p,roughness:.28,metalness:.05}));s.add(f);let g=Ys("#eef1f2",{roughness:.35,metalness:.1}),x=Ys(i,{roughness:.35}),m=Ys(e,{roughness:.35,metalness:.2}),d=Ys("#20282c",{roughness:.6}),y=Ys("#aeb9bd",{roughness:.3,metalness:.6}),v=(_,P,z=s)=>{let X=new Pe(_,P);return z.add(X),X},M=[],A=[];for(let _ of[1,-1]){let P=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*_,y:-.045,z:.13,c:.4,e:.05},{x:1.02*_,y:.03,z:-.27,c:.15,e:.02},{x:1.07*_,y:.045,z:-.31,c:.11,e:.014}];v(cl(_>0?P:P.map(Te=>Te)),g).material.side=ht,v(cl([{x:1.07*_,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*_,y:.17,z:-.4,c:.06,e:.01,v:1}]),m).material.side=ht,v(cl([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*_,y:.13,z:-.95,c:.1,e:.012}]),g);let z=new rt;z.position.set(.34*_,-.045,-.25),z.rotation.y=.3*_;let X=v(new _e(.52,.012,.1),g,z);X.position.z=-.05,s.add(z),M.push(z);let G=new rt;G.position.set(.4*_,-.015,-.12),G.rotation.y=.32*_;let ee=v(new _e(.3,.008,.07),y,G);ee.position.z=-.035,s.add(G),A.push(G);let te=new rt;te.position.set(.36*_,-.135,.2),s.add(te);let Y=[[0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(Te=>new ye(...Te)),N=new tn(Y,28);N.rotateX(Math.PI/2),v(N,x,te).material.side=ht;let k=v(new qt(.066,.009,10,28),y,te);k.position.z=.147;let ie=new rt;ie.position.z=.12;for(let Te=0;Te<14;Te++){let B=v(new _e(.012,.052,.004),y,ie);B.position.set(-Math.sin(Te*.4488)*.03,Math.cos(Te*.4488)*.03,0),B.rotation.z=Te*.4488,B.rotateY(.6)}v(new kt(.018,.04,12).rotateX(Math.PI/2),m,ie);let ge=v(new mi(.058,24),d,te);ge.position.z=.105,te.add(ie),(s.userData.fans??=[]).push(ie),v(new _e(.012,.075,.26),g,te).position.set(0,.085,-.04)}for(let[_,P,z]of[[0,.3,x],[.3,.42,m]]){let X=G=>({x:0,y:.09+G,z:-.6-G*.72,c:.32-G*.36,e:.03-G*.03,v:1});v(cl([X(_),X(P)]),z).material.side=ht}let T=new rt;s.add(T);let R=(_,P,z,X)=>{let G=v(new Re(X,X,.026,18).rotateZ(Math.PI/2),d,T);G.position.set(_,P,z),v(new Re(X*.5,X*.5,.028,12).rotateZ(Math.PI/2),y,T).position.copy(G.position)};for(let _ of[1,-1]){v(new Re(.012,.012,.15,8),y,T).position.set(.17*_,-.145,-.1);for(let X of[-.022,.022])for(let G of[-.055,-.145])R(.17*_+X,-.212,G,.032);v(new _e(.05,.012,.1),y,T).position.set(.17*_,-.212,-.1)}v(new Re(.009,.009,.13,8),y,T).position.set(0,-.16,.7),R(-.018,-.218,.7,.026),R(.018,-.218,.7,.026);let w=[_n("#ff4038",.12),_n("#35e07a",.12),_n("#fff",.2),_n("#ff3b30",.13),_n("#fff3d0",.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((_,P)=>{w[P].position.set(..._),s.add(w[P])}),s.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),s.userData.estado=(_,{gear:P=0,flap:z=0,spoil:X=0,farol:G=0}={})=>{T.visible=P>.02,T.scale.set(1,Math.max(.02,P),1),T.position.y=(1-P)*-.05,M.forEach(ee=>ee.rotation.x=-z*.55),A.forEach(ee=>ee.rotation.x=X*.95),s.userData.fans.forEach(ee=>ee.rotation.z=_*23),w[2].visible=_*1.1%1<.09,w[3].visible=(_+.4)*1.1%1<.1,w[4].visible=G>.1};let S=new rt;return S.add(s),S.userData=s.userData,S}var ri=.244;function Si(i,e,t,n,s){let r=new Gt({side:Yt,depthWrite:!1,uniforms:{a:{value:new Be(i)},b:{value:new Be(e)},c:{value:new Be(t)},s:{value:n},k:{value:new Be(s)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ft+`varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new Pe(new Qe(900,40,24),r);return o.frustumCulled=!1,o.renderOrder=5,o}function $s(i,e,t,n,s,r){let o=new Gt({uniforms:{t:{value:0},f:{value:new Be(i)},r:{value:new Be(e)},s:{value:t},k:{value:new Be(n)},n:{value:new Be(s)},l:{value:r}},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Ft+`varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);q+=k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12;q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return new Pe(new bt(1800,1800).rotateX(-Math.PI/2),o)}function Tn(i,e,t,n,s=0){let r=new Nt(new Vi(i.map(l=>new ye(l[0],-l[1]))).getPoints(i.length*7)),o=new Kt(r,{depth:e,bevelEnabled:!0,bevelSize:1.1,bevelThickness:e*.6,bevelSegments:2,curveSegments:4});o.rotateX(-Math.PI/2),o.translate(0,s-e*1.6,0);let a=Ys(t,{roughness:1});a.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xyz;`),l.uniforms.ld={value:new Be(n)},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;uniform vec3 ld;`+Ft).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep(`+(s-e*.42).toFixed(3)+","+(s-e*.03).toFixed(3)+",wq.y));")},a.customProgramCacheKey=()=>"chao"+e+"_"+s;let c=new Pe(o,a);return c.receiveShadow=!0,c}function Ad(){return Ad.t??=gt(2048,512,i=>{let e=[["CAF\xC9","#1f4a3a","#f4ead2"],["BOOKS","#6b1f24","#f6e2b0"],["FASHION","#17181a","#ffffff"],["DELI","#c23a1e","#fff6dd"],["FLOWERS","#3d6b3a","#ffe9f0"],["PIZZA","#a81c22","#fff"],["ELECTRONICS","#123a6b","#dff0ff"],["BAKERY","#8a5a2a","#fff3da"]],t=Yi(21);e.forEach(([n,s,r],o)=>{let a=o*256;i.save(),i.beginPath(),i.rect(a,0,256,512),i.clip(),i.fillStyle=s,i.fillRect(a,0,256,120),i.fillStyle="#0003",i.fillRect(a,104,256,16),i.fillStyle=r,i.font="700 62px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,a+128,56,224);let c=i.createLinearGradient(0,120,0,512);c.addColorStop(0,"#f6dfae"),c.addColorStop(.5,"#c99f66"),c.addColorStop(1,"#6b4c2e"),i.fillStyle=o===6?"#1b2a3a":o===2?"#d9d3c8":c,i.fillRect(a,120,256,392),i.fillStyle="#fff4cf";for(let u=0;u<5;u++)i.beginPath(),i.arc(a+28+u*50,146,8,0,7),i.fill(),i.fillRect(a+27+u*50,120,2,22);let l=(u,h,p,f)=>{i.fillStyle=f,i.beginPath(),i.roundRect(u-p*.13,h-p*.8,p*.26,p*.8,p*.1),i.fill(),i.fillStyle="#8a5c42",i.beginPath(),i.arc(u,h-p*.9,p*.1,0,7),i.fill()};if(o===1||o===6||o===7||o===3)for(let u=0;u<3;u++){let h=236+u*82;i.fillStyle=o===6?"#0c141c":"#5a3c22",i.fillRect(a+10,h,236,8);for(let p=0;p<14;p++){let f=22+t()*34,g=11+t()*4;if(o===6){if(p%3)continue;i.fillStyle=["#58c4ff","#ff7a5c","#8affc1","#ffd86b"][p/3&3],i.fillRect(a+14+p*16.6,h-46,42,34),i.fillStyle="#fff6",i.fillRect(a+18+p*16.6,h-42,16,8)}else o===7?(i.fillStyle=["#d99a4e","#b9742c","#eec27f"][p%3],i.beginPath(),i.ellipse(a+22+p*16.4,h-9,10,9,0,0,7),i.fill()):(i.fillStyle=`hsl(${t()*360|0} ${o===3?70:42}% ${36+t()*26}%)`,i.fillRect(a+14+p*16.4,h-f,g,f))}}if(o===2)for(let u=0;u<4;u++){let h=a+40+u*58;i.fillStyle=["#7b2f2b","#20406e","#e0b04a","#205B5B"][u],i.beginPath(),i.moveTo(h-20,300),i.lineTo(h+20,300),i.lineTo(h+15,372),i.lineTo(h+25,440),i.lineTo(h-25,440),i.lineTo(h-15,372),i.fill(),i.fillStyle="#b9b2a6",i.fillRect(h-4,276,8,26),i.beginPath(),i.arc(h,266,13,0,7),i.fill(),i.fillRect(h-3,440,6,46)}if(o===4)for(let u=0;u<70;u++)i.fillStyle=["#e24a68","#ffd23f","#f6f1ff","#c13fd0","#ff8a3d"][u%5],i.beginPath(),i.arc(a+14+t()*228,330+t()*130,6+t()*9,0,7),i.fill(),u%4===0&&(i.fillStyle="#3f7a35",i.fillRect(a+14+t()*228,360+t()*100,5,40));if(o===0||o===5){for(let u=0;u<3;u++)i.fillStyle="#4a2f1c",i.fillRect(a+26+u*80,402,48,7),i.fillRect(a+47+u*80,408,6,74);for(let u=0;u<5;u++)l(a+30+u*49,470+u%2*14,150,["#2f4a6b","#7b2f2b","#51603e","#23282d","#c9b48c"][u])}else for(let u=0;u<2;u++)l(a+70+u*110,500,170,["#2a2e35","#6b3c34"][u]);i.fillStyle="#0004",i.fillRect(a,488,256,24),i.restore()})})}function oi(i={value:.3},{esc:e=1,sol:t=wn(-.7,.4,-.5),tinta:n="#ffc987",loja:s=0}={}){let r=new st({roughness:.86,metalness:0});return r.onBeforeCompile=o=>{o.uniforms.uL=i,o.uniforms.uT={value:new Be(n)},o.uniforms.uS={value:t.clone().normalize()},o.uniforms.uE={value:e},o.uniforms.uJ={value:s},s&&(o.uniforms.uV={value:Ad()}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${s?"uniform sampler2D uV;":""}${Ft}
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
totalEmissiveRadiance+=cAce*ace*1.15;`).replace("#include <aomap_fragment>","{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}")},r.customProgramCacheKey=()=>"fachada"+(s?1:0),r}function Un(i,e){let t=new hn(new _e(1,1,1),e,i.length),n=new Et,s=new Be;return i.forEach((r,o)=>{n.position.set(r.x,r.y+r.h/2,r.z),n.rotation.set(0,r.r||0,0),n.scale.set(r.w,r.h,r.d),n.updateMatrix(),t.setMatrixAt(o,n.matrix),t.setColorAt(o,s.set(r.c))}),t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,t}function hl(i,e,t,n=s=>s.z){let s=new rt,r=new Map;return i.forEach(o=>{let a=Math.floor(n(o)/e);r.has(a)||r.set(a,[]),r.get(a).push(o)}),[...r.keys()].sort((o,a)=>o-a).forEach(o=>{let a=t(r.get(o).sort((c,l)=>n(c)-n(l)));for(let c of[].concat(a))c.computeBoundingSphere?.(),c.frustumCulled=!0,s.add(c)}),s}var W3=new Vn({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2}),ai=(i,e,t=10,n=!0)=>hl(i,t,s=>{let r=Un(s,e);if(!n)return r;let o=new hn(r.geometry,W3,s.length);return o.instanceMatrix=r.instanceMatrix,o.renderOrder=-1,[r,o]});function _s(i,e,t,n,s,r,o,a,c,l=0,u=1,h=0){let p=h,f=r,g=o,x=Math.cos(l),m=Math.sin(l),d=(w,S)=>[n+w*x+S*m,s-w*m+S*x],y=(w,S,_,P,z,X,G)=>{let[ee,te]=d(w,S);e.push({x:ee,y:_,z:te,w:P,d:z,h:X,c:G,r:l})},v=new Be(c),M=v.b>v.r+.012,A=M?a>9*u&&t()>.6?2:1:a>9*u?3:a>5*u?2:1,T=M?"#59656a":"#"+v.clone().lerp(new Be("#e8e0d0"),.45).getHexString();for(let w=0;w<A;w++){let S=A===1?a:a*[.56,.28,.16][w]/(A===2?.84:1);i.push({x:n,y:p,z:s,w:f,d:g,h:S,c,r:l}),p+=S,M||(y(0,0,p-.1*u,f+.15*u,g+.15*u,.07*u,T),y(0,0,p-.03*u,f+.23*u,g+.23*u,.05*u,T));for(let _ of[1,-1])y(_*(f/2-.03*u),0,p,.06*u,g,.16*u,T),y(0,_*(g/2-.03*u),p,f,.06*u,.16*u,T);w<A-1&&(f*=.78,g*=.78)}let R=t();y(f*.12,-g*.1,p,f*.4,g*.36,(.3+R*.35)*u,"#8d8a83");for(let w=0;w<3;w++)y((t()-.5)*f*.7,(t()-.5)*g*.7,p,(.16+t()*.2)*u,(.14+t()*.16)*u,(.1+t()*.14)*u,t()>.5?"#a7adac":"#767c7d");return R>.6&&y(-f*.22,g*.2,p,f*.18,g*.18,.36*u,"#6d7a7c"),a>8*u&&R>.35&&(y(0,0,p,.05*u,.05*u,a*.15,"#c5cccd"),y(0,0,p,.12*u,.12*u,a*.05,"#aab2b3")),p}var Gr=()=>Gr.t??=gt(128,128,i=>{let e=i.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"#fffc"),e.addColorStop(.5,"#fff5"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,128,128)});function ul(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map,n=[];i.traverseVisible(r=>{if(r.isMesh&&!r.isInstancedMesh&&!Array.isArray(r.material)){let o=(r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone()).applyMatrix4(e.clone().multiply(r.matrixWorld));for(let l of Object.keys(o.attributes))["position","normal","uv","color"].includes(l)||o.deleteAttribute(l);let a=r.material,c=a.map?a.uuid:[a.color?.getHex(),a.roughness,a.metalness,a.side,a.vertexColors,a.emissive?.getHex(),!!o.attributes.uv].join();t.has(c)||t.set(c,{m:a,l:[]}),t.get(c).l.push(o)}else r.isSprite&&n.push(r)});let s=new rt;for(let{m:r,l:o}of t.values()){let a=new Pe(Mt(o),r);a.castShadow=a.receiveShadow=!0,s.add(a)}for(let r of n){let o=new ln(r.material);r.getWorldPosition(o.position).applyMatrix4(e),o.scale.copy(r.scale),s.add(o)}return s.position.copy(i.position),s.quaternion.copy(i.quaternion),s.scale.copy(i.scale),s}function eu(i){let e=gt(256,64,(c,l,u)=>{let h=Yi(4);c.strokeStyle="#cfd6a8",c.lineWidth=3,c.beginPath(),c.moveTo(0,u/2),c.lineTo(l-6,u/2),c.stroke();for(let p=0;p<60;p++){let f=p/60,g=(u/2-2)*Math.sin(Math.PI*Math.min(1,.12+f*.92))**.6,x=150+h()*90|0;c.strokeStyle=`rgb(${x},${x},${x})`,c.lineWidth=2.6;for(let m of[1,-1])c.beginPath(),c.moveTo(f*l,u/2),c.quadraticCurveTo(f*l+9,u/2+m*g*.5,f*l+20,u/2+m*g),c.stroke()}}),t=[],n=[],s=[],r=Yi(5);for(let c=0;c<24;c++){let l=c*2.399,u=.95-1.55*(c/24)+r()*.12,h=[];for(let p=0;p<=5;p++){let f=p/5,g=1.12*f;h.push(wn(g*Math.cos(u*(1-f*.6)),g*Math.sin(u)*.75-.7*f*f*f,0))}for(let p=0;p<5;p++)for(let f of[1,-1]){let g=h[p],x=h[p+1],m=.115,d=(M,A,T)=>{let R=wn(M.x,M.y-Math.abs(T)*.42,T*m).applyAxisAngle(wn(0,1,0),l);t.push(R.x+.02,R.y+2.02,R.z);let w=wn(-.25,1,T*.5).applyAxisAngle(wn(0,1,0),l).normalize();n.push(w.x,w.y,w.z),s.push(A,.5+T*.5)},y=p/5,v=(p+1)/5;d(g,y,0),d(x,v,0),d(x,v,f),d(g,y,0),d(x,v,f),d(g,y,f)}}let o=new it;o.setAttribute("position",new Oe(t,3)),o.setAttribute("normal",new Oe(n,3)),o.setAttribute("uv",new Oe(s,2));let a=[];for(let c=0;c<9;c++){let l=c*.225,u=.058-.0022*c+.012*(c===0);a.push(Mi(new Re(u*.9,u*1.06,.225,8),c%2?"#8f7a5c":"#9b8767",fn(.02*Math.sin(l),l+.112,0)))}for(let c=0;c<6;c++)a.push(Mi(new Qe(.05,6,5),"#7a5a2c",fn(Math.cos(c)*.07,1.95,Math.sin(c)*.07)));return hl(i,24,c=>[[o,new st({map:e,alphaTest:.4,side:ht,roughness:.8,color:"#a6c574"})],[Mt(a),new st({vertexColors:!0,roughness:.95})]].map(([l,u])=>{let h=new hn(l,u,c.length),p=new Et;return c.forEach(([f,g,x,m],d)=>{p.position.set(f,g,x),p.rotation.set(.04*Math.sin(d*3),d*2.4,.05*Math.cos(d*5)),p.scale.setScalar(m),p.updateMatrix(),h.setMatrixAt(d,p.matrix)}),h.castShadow=!0,h}),c=>c[2])}function X3(){return Mt([Mi(new Re(.05,.08,.6,6),"#6b5238",fn(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([i,e,t,n],s)=>Mi(new ps(n,1),["#3d6b35","#4b7c3c","#457438","#568744"][s],fn(i,e,t,s,s*2,0,[1,.86,1])))])}function q3(i,e){let t=new hn(i,new st({vertexColors:!0,roughness:.95,side:ht}),e.length),n=new Et;return e.forEach(([s,r,o,a],c)=>{n.position.set(s,r,o),n.rotation.y=c*2.4,n.scale.setScalar(a),n.updateMatrix(),t.setMatrixAt(c,n.matrix)}),t.castShadow=!0,t.frustumCulled=!1,t}function Vo(i,e,t){let n=new rt,s=new st({roughness:.8});s.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float bor,pin;${Ft}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(i/2).toFixed(1)}-abs(wq.y),W=${(e/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));`)},s.customProgramCacheKey=()=>"pista"+i+"_"+e;let r=new Pe(new bt(e,i).rotateX(-Math.PI/2),s);r.receiveShadow=!0,n.add(r),t.forEach((h,p)=>{let f=gt(256,512,(x,m,d)=>{x.fillStyle="#d6d4cc",x.font="700 300px Arial,sans-serif",x.textAlign="center",x.save(),x.translate(m/2,d*.82),x.scale(.72,1.75),x.fillText(h,0,0),x.restore();let y=Yi(p+4);x.globalCompositeOperation="destination-out";for(let v=0;v<900;v++)x.fillStyle=`rgba(0,0,0,${y()*.35})`,x.fillRect(y()*m,y()*d,2+y()*5,4+y()*26)}),g=new Pe(new bt(1.9,3.6).rotateX(-Math.PI/2),new st({map:f,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));g.position.set(0,.004,(p?1:-1)*(i/2-8.4)),g.rotation.y=p?0:Math.PI,g.receiveShadow=!0,n.add(g)});let o=[],a=[],c=new Be,l=[];for(let h=-i/2;h<=i/2;h+=3.4)for(let p of[1,-1]){let f=p*(e/2+.16);l.push(Mi(new Re(.018,.026,.07,8),"#d8a024",fn(f,.035,h))),o.push(f,.085,h),c.set(h>i*.36?"#ffb347":"#ffe9bf"),a.push(c.r,c.g,c.b)}for(let h=0;h<9;h++)for(let[p,f]of[[-i/2-.3,"#3dff8f"],[i/2+.3,"#ff4438"]])o.push((h-4)*e/8,.07,p),c.set(f),a.push(c.r,c.g,c.b);n.add(Vt(l));let u=new it;return u.setAttribute("position",new Oe(o,3)),u.setAttribute("color",new Oe(a,3)),n.add(new ds(u,new ki({size:.17,map:ll(),vertexColors:!0,transparent:!0,blending:Xi,depthWrite:!1}))),n}var Js=(i,e)=>{let t=new it;t.setAttribute("position",new Oe(new Float32Array(i*3),3)),t.setAttribute("color",new Oe(new Float32Array(i*3),3));let n=new ds(t,new ki({size:e,map:ll(),vertexColors:!0,transparent:!0,blending:Xi,depthWrite:!1}));return n.frustumCulled=!1,n};function tu(){let i=new Gt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new Be("#eef4f5")}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ft+`varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));
#include <colorspace_fragment>
}`}),e=new cn;return e.add(new Pe(new bt(2,2),i)),e.children[0].frustumCulled=!1,{s:e,m:i}}function Ho(i,e,t,n,s=2048){let r=new gi(e,t);r.castShadow=!0,r.shadow.mapSize.set(s,s);let o=r.shadow.camera;return o.left=o.bottom=-34,o.right=o.top=34,o.near=1,o.far=160,r.shadow.bias=-6e-4,r.shadow.normalBias=.05,r.userData.dir=n.clone(),r.userData.segue=a=>{r.target.position.copy(a),r.position.copy(a).addScaledVector(r.userData.dir,80),r.target.updateMatrixWorld()},r}function Ks({cores:i=["#b5541c","#d08a1f","#c9a227","#8a9a34","#5e7f33","#a83c1a","#4c7030"],longeZ:e=164,fatia:t=8}={}){let n=gt(256,256,(x,m)=>{let d=Yi(77);for(let y=0;y<95;y++){let v=Math.sqrt(d())*104,M=d()*6.3,A=135+d()*85|0;x.save(),x.translate(128+Math.cos(M)*v,128+Math.sin(M)*v),x.rotate(d()*6.3),x.fillStyle=`rgb(${A},${A},${A})`,x.beginPath(),x.moveTo(-23,0),x.quadraticCurveTo(0,-19,24,0),x.quadraticCurveTo(0,19,-23,0),x.fill(),x.restore()}}),s=[],r=[],o=[],a=[],c=Yi(19),l=[];for(let x=0;x<9;x++){let m=x*2.4,d=x?.24+.09*(x%3):0;l.push([Math.cos(m)*d,.68+x%4*.13,Math.sin(m)*d,.21+.06*(x*7%4)/3])}for(let x=0;x<117;x++){let m=l[x%9],d=c()*2-1,y=c()*6.3,v=Math.sqrt(1-d*d),M=wn(v*Math.cos(y),d*.8,v*Math.sin(y)).normalize(),A=wn(m[0],m[1],m[2]).addScaledVector(M,m[3]*(.72+c()*.35)),T=wn(c()-.5,c()-.5,c()-.5).normalize(),R=T.clone().cross(M).normalize(),w=M.clone().cross(R).addScaledVector(M,(c()-.5)*1.2).normalize(),S=.135+c()*.05,_=Zs(.55+(A.y-.55)*.75,.45,1),P=A.clone().sub(wn(0,.72,0)).normalize().lerp(M,.45).normalize();for(let[z,X]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let G=A.clone().addScaledVector(R,z*S).addScaledVector(w,X*S);s.push(G.x,G.y,G.z),r.push(P.x,P.y,P.z),o.push((z+1)/2,(X+1)/2),a.push(_,_,_)}}let u=new it;u.setAttribute("position",new Oe(s,3)),u.setAttribute("normal",new Oe(r,3)),u.setAttribute("uv",new Oe(o,2)),u.setAttribute("color",new Oe(a,3));let h=new it;{let x=s.length/3,m=[];for(let d=0;d<x;d+=18)for(let y=0;y<6;y++)m.push(d+y);for(let[d,y,v]of[["position",s,3],["normal",r,3],["uv",o,2],["color",a,3]]){let M=[];for(let A=0;A<m.length;A+=6){let T=[0,1,2].map(R=>(y[m[A]*v+R]+y[m[A+2]*v+R])/2);for(let R=0;R<6;R++)for(let w=0;w<v;w++){let S=y[m[A+R]*v+w];M.push(d==="position"?T[w]+(S-T[w])*1.4:S)}}h.setAttribute(d,new Oe(M,v))}}let p=Mt(l.map((x,m)=>Mi(new ps(x[3]*.74,0),"#8a8a8a",fn(x[0],x[1],x[2],m,m*2)))),f=Mt([Mi(new Re(.02,.042,.62,7),"#54412f",fn(0,.31,0)),Mi(new Re(.01,.02,.36,5),"#54412f",fn(.09,.6,0,0,0,-.6)),Mi(new Re(.01,.02,.36,5),"#54412f",fn(-.08,.62,.04,.3,0,.6))]),g=[1,2,0].map(x=>{let m=new st({vertexColors:!0,roughness:.95,...x===1?{map:n,alphaTest:.42,side:ht}:{}});return x===1&&(m.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.24;
#include <opaque_fragment>`)}),m});return x=>hl(x,t,m=>{let d=[],y=new Et,v=new Be;return[[u,1],[p,2],[f,0]].forEach(([M,A],T)=>{let R=new hn(A===1&&m[0][2]>e?h:M,g[T],m.length);m.forEach((w,S)=>{y.position.set(w[0],w[1],w[2]),y.rotation.y=S*2.4,y.scale.set(w[3],w[3]*(.9+S%5*.07),w[3]),y.updateMatrix(),R.setMatrixAt(S,y.matrix),A&&R.setColorAt(S,v.set(i[w[4]??(S*7+(S>>3))%7]).multiplyScalar(.75+S%4*.1))}),R.castShadow=R.receiveShadow=!0,d.push(R)}),d},m=>m[2])}var{V:Y3,mt:dn,pinta:Z3,mat:fl,mix:ox}=Ht,nu=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},dl=Ft+"float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n3(vec3 p){p+=57.;vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}";function $3(){let i=new st({color:"#fff",roughness:.72,metalness:.18,envMapIntensity:.7});return i.defines={PATINA:1},i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float oc;varying float vO;varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=oc;oP=position;oN=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform mat3 normalMatrix;varying float vO;varying vec3 oP,oN;`+dl+"float esc,rel;").replace("#include <color_fragment>",`
 {float g=n3(oP*2.3),f=n3(oP*vec3(9.,2.2,9.)),k=n3(oP*31.);esc=smoothstep(.50,.72,n3(oP*vec3(13.,.9,13.)+3.)*.75+f*.28);float ex=clamp(oN.y*.5+.5,0.,1.);
 vec3 a=vec3(.335,.560,.480),b=vec3(.505,.705,.615),c=vec3(.150,.285,.250),d=vec3(.215,.130,.075);vec3 p=mix(a,b,smoothstep(.3,.72,g*.6+ex*.45));p=mix(p,c,esc*.62*(1.-ex*.55));p*=.86+.28*k;
 p=mix(d*.75,p,smoothstep(.10,.50,vO+.12*(k-.5)));float ch=min(abs(fract(oP.y*2.1+.13*sin(atan(oP.x,oP.z)*2.))-.5),.5);p*=1.-.10*(1.-smoothstep(0.,.018,abs(ch-.49)));diffuseColor.rgb=p*mix(.34,1.,vO);rel=k;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float e=.014;vec3 gr=vec3(n3((oP+vec3(e,0,0))*24.),n3((oP+vec3(0,e,0))*24.),n3((oP+vec3(0,0,e))*24.))-n3(oP*24.);normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*.32);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.86,.52,vO*(1.-esc*.5));`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.35,1.,vO);reflectedLight.indirectSpecular*=vO;")},i}var J3=i=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,t=new Float32Array(e).fill(.92);return i.setAttribute("oc",new vt(t,1)),i};function kr(i,e=[.62,.34],t=1){let n=fl(i,{roughness:.95});return n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`+dl).replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 A=abs(oN);float u=A.x>A.z?oP.z:oP.x;vec2 B=vec2(${e[0]},${e[1]}),p=vec2(u,oP.y)/B;p.x+=.5*mod(floor(p.y),2.);vec2 g=fract(p),fw=fwidth(p)+1e-4;float j=A.y>.6?0.:max(1.-smoothstep(.035,.035+fw.y*1.5,min(g.y,1.-g.y)),1.-smoothstep(.02,.02+fw.x*1.5,min(g.x,1.-g.x)));j*=1.-smoothstep(.3,.9,max(fw.x,fw.y));
 float h=h2(floor(p)+2.);diffuseColor.rgb*=(.80+.24*h)*(.84+.3*n3(oP*6.))*(1.-.42*j)*(.9+.16*n3(oP*38.));diffuseColor.rgb*=1.-.30*smoothstep(.45,.8,n3(oP*vec3(5.,.7,5.)));}`)},n.customProgramCacheKey=()=>"pedra"+e,n}function pl(){let i=new rt,e=window.ESTATUA,t=$3(),n=new rt;n.position.y=8.05,i.add(n);let s=(m,d,y=n)=>{let v=new Pe(m,d);return v.castShadow=v.receiveShadow=!0,y.add(v),v};{let m=nu(e.p,Int16Array),d=nu(e.n,Int8Array),y=m.length/3,v=new Float32Array(y*3),M=new Float32Array(y*3),A=new Float32Array(y);for(let R=0;R<y;R++){for(let w=0;w<3;w++)v[R*3+w]=m[R*3+w]/4e3,M[R*3+w]=d[R*4+w]/127;A[R]=d[R*4+3]/127}let T=new it;T.setAttribute("position",new vt(v,3)),T.setAttribute("normal",new vt(M,3)),T.setAttribute("oc",new vt(A,1)),T.setIndex(new vt(nu(e.i,Uint16Array),1)),s(T,t)}let r=[],o=(m,d)=>{m=J3(m),d&&m.applyMatrix4(d),r.push(m)};{let m=[[.268,0],[.3,.008],[.303,.03],[.29,.04],[.3,.105],[.318,.115],[.322,.14],[.302,.15],[.272,.145],[.268,0]].map(y=>new ye(...y)),d=dn(0,5.155,-.035,-.13);o(new tn(m,56,-2,4),d);for(let y=0;y<7;y++){let v=(y-3)*.4,M=new kt(.036,.7,4,1);M.scale(1,1,.55),M.translate(0,.35,0),o(M,d.clone().multiply(dn(Math.sin(v*1.1)*.27,.09+Math.cos(v)*.03,.03+.21*Math.cos(v*1.1),.38*Math.cos(v),0,-v*1.02)))}}{let m=[[0,-.42],[.022,-.4],[.05,-.36],[.03,-.31],[.044,-.27],[.05,-.05],[.058,.08],[.046,.14],[.075,.2],[.12,.27],[.17,.3],[.205,.31],[.212,.34],[.175,.352],[.12,.355],[.12,.47],[.14,.49],[.14,.515],[0,.52]].map(w=>new ye(...w)),d=new tn(m,40),y=d.attributes.position;for(let w=0;w<y.count;w++){let S=y.getY(w);if(S>-.28&&S<.09){let _=Math.atan2(y.getZ(w),y.getX(w)),P=1+.1*Math.cos(_*12);y.setX(w,y.getX(w)*P),y.setZ(w,y.getZ(w)*P)}}d.computeVertexNormals();let v=dn(-.872,5.8,.125,.07,0,.05);o(d,v),o(new qt(.2,.0075,6,40).rotateX(Math.PI/2),v.clone().multiply(dn(0,.43,0)));for(let w=0;w<26;w++)o(new Re(.0045,.0045,.09,5),v.clone().multiply(dn(Math.cos(w*.2417)*.2,.385,Math.sin(w*.2417)*.2)));let M=new Qe(1,44,40),A=M.attributes.position;for(let w=0;w<A.count;w++){let S=Y3().fromBufferAttribute(A,w),_=(S.y+1)/2,P=Math.atan2(S.z,S.x),z=Math.sin(Math.PI*Math.pow(_,.62))*.145*(1+.2*Math.sin(P*5+_*7)*(.3+_)),X=.05*_*_;A.setXYZ(w,Math.cos(P+_*1.1)*z+X,_*.52*(1+.1*Math.sin(P*3+1)*_),Math.sin(P+_*1.1)*z)}M.computeVertexNormals(),M.applyMatrix4(v.clone().multiply(dn(0,.5,0)));let T=s(M,new st({color:"#ffbf45",metalness:1,roughness:.24,emissive:"#ff9a1f",emissiveIntensity:.55,envMapIntensity:1.6})),R=_n("#ffb54a",1.25);R.material.opacity=.5,R.position.set(-.88,6.52,.15),n.add(R),i.userData.chama=R}{let m=gt(420,640,(M,A,T)=>{M.fillStyle="#808080",M.fillRect(0,0,A,T),M.strokeStyle="#5a5a5a",M.lineWidth=10,M.strokeRect(22,22,A-44,T-44),M.fillStyle="#3c3c3c",M.textAlign="center",M.font='700 74px Georgia,"Times New Roman",serif',["JULY","IV","MDCC","LXXVI"].forEach((R,w)=>M.fillText(R,A/2,170+w*116))});m.colorSpace=Wn;let d=new st({color:"#7fb09d",roughness:.75,metalness:.15,map:m.clone(),bumpMap:m,bumpScale:-3});d.map.colorSpace=Wn,d.color.multiplyScalar(1.75);let y=fl("#79ab99",{roughness:.8}),v=s(new _e(.56,.86,.085),[y,y,y,y,d,y]);v.position.set(.6,3.52,.7),v.rotation.set(-.24,.3,-.1)}let a=s(Mt(r.map(m=>{for(let d of Object.keys(m.attributes))["position","normal","oc"].includes(d)||m.deleteAttribute(d);return m})),t),c=kr("#cdbb9d",[.52,.27]),l=kr("#ddceb2",[1.1,.5]),u=fl("#3b332a",{roughness:1}),h=(m,d,y,v=c,M=m)=>{let A=new _e(m,d,M);return A.translate(0,y+d/2,0),s(A,v,i)};{let m=new Re(2.29068,2.828,3,4,6);m.rotateY(Math.PI/4);let d=m.toNonIndexed();d.computeVertexNormals(),d.translate(0,1.5+1.5,0),s(d,c,i)}h(4.5,.34,1.2,l),h(4.1,.22,1.54,l),h(3.55,.2,4.5,l),h(3.2,.28,4.7,l),h(2.62,1.75,4.98),h(3.35,.16,6.73,l),h(3.55,.2,6.89,l),h(2.7,.42,7.09,l),h(2.15,.34,7.51,l),h(1.95,.2,7.85,l);let p=[],f=[],g=[];for(let m=0;m<4;m++){let d=new tt().makeRotationY(m*Math.PI/2),y=(v,M,A)=>{let T=Z3(v,A,d.clone().multiply(M));f.push(T)};for(let v=0;v<4;v++)y(new Re(.115,.135,1.62,14),dn(-1.02+v*.68,5.86,1.42),"#d9caae");for(let v=0;v<4;v++)y(new _e(.34,.1,.34),dn(-1.02+v*.68,6.69,1.42),"#e2d4ba"),y(new _e(.36,.1,.36),dn(-1.02+v*.68,5.03,1.42),"#e2d4ba");for(let v=0;v<3;v++)y(new _e(.4,1.4,.08),dn(-.68+v*.68,5.8,1.29),"#2b2620");y(new _e(.62,1.15,.14),dn(0,3.4,1.8,-.13),"#2b2620"),y(new Re(.31,.31,.14,20,1,!1,0,Math.PI).rotateX(-Math.PI/2).rotateZ(Math.PI/2),dn(0,3.97,1.725,-.13),"#2b2620");for(let v of[-1,1])y(new _e(.14,1.3,.2),dn(v*.4,3.42,1.82,-.13),"#e0d2b8");for(let v=0;v<9;v++)y(new Re(.075,.075,.05,12).rotateX(Math.PI/2),dn(-1.28+v*.32,4.6,1.79),"#b9a888");for(let v=0;v<15;v++)y(new Re(.03,.045,.3,8),dn(-1.6+v*.2285,7.24,1.66),"#d9caae");y(new _e(3.5,.07,.14),dn(0,7.42,1.66),"#e4d7be")}let x=Vt(f,{roughness:.92});x.castShadow=x.receiveShadow=!0,i.add(x);{let m=(y,v)=>{let M=[];for(let A=0;A<22;A++){let T=A%2?y:v,R=A/22*6.2832;M.push(new ye(Math.cos(R)*T,Math.sin(R)*T))}return new Nt(M)},d=(y,v,M,A,T)=>{let R=new Kt(m(y,v),{depth:M,bevelEnabled:!1});R.rotateX(-Math.PI/2),R.translate(0,A,0);let w=R.index?R.toNonIndexed():R;return w.computeVertexNormals(),s(w,T,i)};d(4.35,5.9,.95,0,kr("#a89679",[.7,.24])),d(4.45,6.02,.12,.95,l),d(4.05,5.5,.05,1.03,fl("#6f8a4e",{roughness:1})),h(5.4,.2,1.02,l)}return i}var{V:Ue,mt:Ie,pinta:K3,mat:Cd,mix:cx,clamp:ml}=Ht,Rd=(i,e,t)=>{let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s.set([e,t],r*2);return i.setAttribute("pt",new vt(s,2)),i},pt=(i,e,t,n=0,s=0)=>Rd(K3(i,e,t),n,s),He=(i,e,t,n=0,s=0)=>{i=i.index?i.toNonIndexed():i,t&&i.applyMatrix4(t);for(let c of Object.keys(i.attributes))["position","normal"].includes(c)||i.deleteAttribute(c);let r=new Be(e),o=i.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a.set([r.r,r.g,r.b],c*3);return i.setAttribute("color",new vt(a,3)),Rd(i,n,s)},At=(i,e,t,n,s=6,r=0,o=t)=>{let a=e.clone().sub(i);return He(new Re(o,t,a.length(),s),n,new tt().compose(i.clone().add(e).multiplyScalar(.5),new zt().setFromUnitVectors(Ue(0,1,0),a.normalize()),Ue(1,1,1)),r)};function En(i,e=!0){let t=i[0].p.length,n=[],s=[];i.forEach(u=>u.p.forEach(([h,p])=>n.push(h,p,u.z)));for(let u=0;u<i.length-1;u++)for(let h=0;h<t;h++){let p=u*t+h,f=u*t+(h+1)%t;s.push(p,p+t,f,f,p+t,f+t)}if(e)for(let[u,h]of[[0,1],[(i.length-1)*t,0]])for(let p=1;p<t-1;p++)h?s.push(u,u+p,u+p+1):s.push(u,u+p+1,u+p);let r=new it;r.setAttribute("position",new Oe(n,3)),r.setIndex(s),r.computeVertexNormals();let o=r.attributes.position,a=r.attributes.normal,c=0,l=Ue();for(let u=0;u<o.count;u++)l.add(Ue().fromBufferAttribute(o,u));l.divideScalar(o.count);for(let u=0;u<o.count;u++)c+=(o.getX(u)-l.x)*a.getX(u)+(o.getY(u)-l.y)*a.getY(u);if(c<0){let u=r.index.array;for(let h=0;h<u.length;h+=3){let p=u[h];u[h]=u[h+1],u[h+1]=p}r.computeVertexNormals()}return r}var Id=(i,e,t,n=.012,s=.24)=>{let r=t-e;return[[-i*.86,e],[-i,e+r*.22],[-i*1.01,e+r*.62],[-i*.97,t-r*s*.55],[-i*.86,t],[-i*.4,t+n*.8],[0,t+n],[i*.4,t+n*.8],[i*.86,t],[i*.97,t-r*s*.55],[i*1.01,e+r*.62],[i,e+r*.22],[i*.86,e]]},Wo=(i,e)=>pt(new mi(.5,18).rotateX(-Math.PI/2),"#0b0c0e",Ie(0,.0035,0,0,0,0,[i*1.22,1,e*1.16]),1),wi="#ffffff",Ms="#0c1318",Vr="#c3cbce",Zi="#121517";function xl(i){let e=[Wo(.145,.32)],t=i==="suv",n=t?.06:.057,s=t?.066:.054,r=t?.108:.087,o=.14,a=(f,g,x,m=0,d=0)=>e.push(pt(f,g,x,m,d)),c=(f,g,x,m,d,y,v,M=0,A=0,T=0,R=0)=>a(new _e(f,g,x),m,Ie(d,y,v,T,R,0),M,A),l=[[-o,.8,.034,s-.014],[-o+.006,.93,.026,s-.004],[-o*.8,1,.02,s],[-.075,1,.018,s+.003],[0,1,.018,s+.003],[.062,1,.018,s+.001],[.095,1,.019,s-.005],[.12,.97,.022,s-.012],[.133,.9,.026,s-.02],[o,.74,.032,s-.028]];e.push(He(En(l.map(([f,g,x,m])=>({z:f,p:Id(n*g,x,m,.004)}))),wi));let u=t?[[-.132,.86,s,s+.004],[-.118,.83,s,r-.01],[-.104,.8,s,r-.002],[-.03,.8,s,r],[.024,.79,s,r-.005],[.046,.84,s,s+.022],[.068,.9,s,s+.003]]:[[-.112,.86,s,s+.003],[-.09,.82,s,s+.016],[-.062,.76,s,r-.004],[-.02,.76,s,r],[.02,.76,s,r-.004],[.046,.83,s,s+.018],[.074,.9,s,s+.002]];e.push(He(En(u.map(([f,g,x,m])=>{let d=n*g,y=d*(1-.16*ml((m-s)/(r-s)));return{z:f,p:[[-d,x],[-(d+y)/2-.001,(x+m)/2],[-y,m-.003],[-y*.82,m],[0,m+.0015],[y*.82,m],[y,m-.003],[(d+y)/2+.001,(x+m)/2],[d,x]]}})),Ms));let h=t?[[-.112,r-.003],[-.1,r+.001],[-.03,r+.003],[.018,r+5e-4],[.028,r-.006]]:[[-.064,r-.004],[-.052,r+5e-4],[-.02,r+.003],[.012,r+.001],[.024,r-.005]],p=n*(t?.68:.645);e.push(He(En(h.map(([f,g])=>({z:f,p:[[-p,g-.004],[-p*.98,g],[-p*.6,g+.0022],[0,g+.003],[p*.6,g+.0022],[p*.98,g],[p,g-.004]]}))),wi));for(let f of[1,-1]){let g=(x,m,d)=>Ue(f*n*d,m,x);e.push(At(g(.07,s+.001,.9),g(.023,r-.004,.67),.0026,wi,5),At(g(t?-.126:-.106,s+.002,.86),g(t?-.11:-.062,r-.004,.67),.0034,wi,5),At(g(-.016,s+.001,.95),g(-.016,r-.003,.67),.0028,Ms,5)),t&&e.push(At(g(-.075,s+.001,.92),g(-.075,r-.003,.68),.003,wi,5),At(Ue(f*n*.62,r+.007,-.1),Ue(f*n*.62,r+.007,.012),.0018,Vr,5));for(let x of[.058,-.016,-.078])c(.0012,s*.62,.0012,"#0a0b0c",f*n*1.012,s*.62,x,1);c(.0016,.0016,.16,"#0a0b0c",f*n*1.01,s-.002,-.01,1);for(let x of[-.004,-.066])c(.003,.0026,.012,Vr,f*n*1.016,s-.01,x);c(.004,.006,.2,Zi,f*n*.97,.021,0,1),e.push(He(new Qe(.0085,8,6),wi,Ie(f*(n+.01),s+.008,.046,0,0,0,[.9,.75,.6]))),c(.008,.002,.003,Zi,f*(n+.003),s+.005,.047,1),e.push(He(new Qe(.01,8,6),"#fff4d8",Ie(f*n*.66,s-.021,.1335,0,f*.35,0,[1.15,.55,.5]),0,2.4),He(new Qe(.011,8,6),"#ff2a18",Ie(f*n*.76,s-.012,-.1375,0,0,0,[1,.52,.42]),0,1.5)),c(.016,.0022,.002,"#ffffff",f*n*.7,s-.0285,.1385,0,1.2),e.push(He(new Re(.0035,.0035,.012,8).rotateX(Math.PI/2),"#8b9295",Ie(f*n*.55,.026,-.14)));for(let x of[.088,-.086]){let d=f*(n-.004);e.push(He(new qt(.0225-.006,.0066,7,20).rotateY(Math.PI/2),"#0d0e10",Ie(d,.0225,x),1),He(new Re(.0225*.68,.0225*.68,.006,18).rotateZ(Math.PI/2),"#3a4044",Ie(d+f*.001,.0225,x),.4),He(new qt(.0225+.0035,.0032,6,18,Math.PI).rotateY(Math.PI/2),"#08090a",Ie(f*n*1,.0225+.001,x),1),He(new Re(.0045,.0045,.009,8).rotateZ(Math.PI/2),Vr,Ie(d+f*.002,.0225,x)));for(let y=0;y<5;y++)c(.0045,.0225*1.18,.0036,Vr,d+f*.0035,.0225,x,0,0,y*Math.PI/5);e.push(He(new Re(.0225+.002,.0225+.002,.02,16).rotateZ(Math.PI/2),"#050607",Ie(f*(n-.016),.0225+.002,x),1))}}c(n*1.02,.011,.003,Zi,0,s-.026,.1395,.5);for(let f=0;f<3;f++)c(n*1,.0012,.0036,Vr,0,s-.03+f*.0036,.1398);c(n*1.35,.01,.004,Zi,0,.029,.137,1),c(n*1.3,.01,.004,Zi,0,.03,-.139,1),c(.03,.011,.002,"#e8dfb8",0,.036,-.1412),c(.028,.009,.002,"#e8dfb8",0,.033,.1412);for(let f of[1,-1])e.push(At(Ue(f*.004,s+.0045,.071),Ue(f*.004+.026*(f>0?1:.7),s+.01,.063),8e-4,Zi,4,1));if(i==="taxi"){c(.04,.013,.016,"#fff3cf",0,r+.0105,-.018,0,.9),c(.044,.004,.02,Zi,0,r+.004,-.018,1);for(let f of[1,-1]){for(let g=0;g<20;g++)c(.001,.0048,.0048,g%2?"#0b0c0e":"#f7f4e8",f*n*1.017,s*.6+(g%2?.0024:-.0024),-.062+(g>>1)*.0096+(g%2,0),.5);a(new _e(.0012,.013,.034),"#0b0c0e",Ie(f*n*1.0165,s*.8,-.04),.5)}}return Mt(e)}function yl(i){let e=[Wo(.14,.31)],t=i==="suv",n=t?.064:.053,s=t?.108:.088,r=(o,a,c)=>e.push(pt(En(o.map(([l,u,h,p=1])=>({z:l,p:[[-a*p,u],[-a*p,h],[a*p,h],[a*p,u]]}))),c));r([[-.139,.026,n-.01,.95],[-.12,.02,n],[.06,.02,n],[.125,.022,n-.013],[.139,.03,n-.024,.85]],.057,wi),r(t?[[-.126,n,n+.004,.9],[-.108,n,s],[.022,n,s],[.062,n,n+.002,.95]]:[[-.108,n,n+.002,.9],[-.058,n,s],[.018,n,s],[.07,n,n+.002,.95]],.046,Ms),e.push(pt(new _e(.078,.004,t?.12:.074),wi,Ie(0,s+.001,t?-.044:-.02)));for(let o of[1,-1]){for(let a of[.088,-.086])e.push(pt(new Re(.022,.022,.012,7).rotateZ(Math.PI/2),"#0c0d0f",Ie(o*.054,.022,a),1));e.push(pt(new _e(.022,.009,.004),"#fff2cf",Ie(o*.04,n-.019,.139),0,2.4),pt(new _e(.022,.009,.004),"#ff2a18",Ie(o*.043,n-.013,-.1405),0,1.5))}return i==="taxi"&&e.push(pt(new _e(.04,.013,.016),"#fff3cf",Ie(0,s+.01,-.018),0,.9)),Mt(e)}function iu(i){let e=[Wo(.18,.78)],t=(s,r,o,a,c,l,u,h=0,p=0)=>e.push(pt(new _e(s,r,o),a,Ie(c,l,u),h,p)),n=.075;if(i){e.push(He(En([[-.365,.9,.03,.168],[-.355,1,.024,.178],[0,1,.022,.18],[.345,1,.024,.18],[.362,.95,.028,.172]].map(([s,r,o,a])=>({z:s,p:Id(n*r,o,a,.004,.1)}))),wi));for(let s of[1,-1]){t(.002,.062,.655,Ms,s*(n+.0012),.118,-.01);for(let r=0;r<9;r++)t(.0035,.064,.006,"#d9dee0",s*(n+.001),.118,-.33+r*.08);t(.0025,.02,.7,"#1f5fa8",s*(n+.0012),.066,0),t(.0028,.004,.7,"#f3f5f5",s*(n+.0014),.078,0),t(.003,.004,.7,"#0b0c0e",s*(n+8e-4),.148,0,1);for(let r of[.215,-.2])e.push(He(new qt(.018,.0085,7,18).rotateY(Math.PI/2),"#0d0e10",Ie(s*(n-.006),.0265,r),1),He(new Re(.016,.016,.01,12).rotateZ(Math.PI/2),"#a9b0b3",Ie(s*(n-.004),.0265,r)),He(new qt(.031,.004,6,16,Math.PI).rotateY(Math.PI/2),"#08090a",Ie(s*(n-0),.026,r),1));e.push(At(Ue(s*n,.15,.358),Ue(s*(n+.02),.128,.375),.0018,Zi,5,1)),t(.01,.022,.004,Zi,s*(n+.02),.12,.375,1)}for(let s of[.29,-.05])t(.003,.115,.056,"#0a1015",-(n+.002),.09,s),t(.0035,.115,.002,Vr,-(n+.0025),.09,s);t(.126,.075,.004,Ms,0,.112,.3625),t(.11,.016,.005,"#170d04",0,.163,.361);for(let s=0;s<9;s++)t(.007,.009,.002,"#ffab33",-.042+s*.0105,.163,.3645,0,2);t(.09,.028,.24,"#dfe4e5",0,.19,-.08),t(.07,.018,.12,"#cdd4d6",0,.189,.18),t(.118,.05,.004,Ms,0,.125,-.3655),t(.1,.03,.004,"#8d969a",0,.055,-.366,1)}else{t(.15,.155,.73,wi,0,.1,0);for(let s of[1,-1]){t(.002,.062,.65,Ms,s*.0757,.118,0),t(.002,.018,.7,"#1f5fa8",s*.0757,.066,0);for(let r of[.215,-.2])e.push(pt(new Re(.026,.026,.016,7).rotateZ(Math.PI/2),"#0c0d0f",Ie(s*.069,.026,r),1))}t(.126,.075,.004,Ms,0,.112,.3665),t(.09,.014,.005,"#ffab33",0,.162,.3665,0,1.6)}for(let s of[1,-1])t(.022,.01,.005,"#fff2cf",s*.055,.05,.366,0,2.4),t(.016,.02,.005,"#ff2a18",s*.06,.06,-.368,0,1.5);return Mt(e)}var js="#c68f6c",gl="#ffff00",vs="#ffffff";function su(i,e=!0){let t=[],n=e?8:4,s=(o,a,c)=>new Re(o,a,c,n),r=(o,a,c,l=0)=>t.push(He(new Qe(o,e?10:5,e?8:4),c,a,l));t.push(Wo(.034,.034));for(let o of[1,-1])t.push(He(s(.0075,.0058,.028),gl,Ie(o*.0078,.04,0),o),He(s(.0058,.0046,.026),gl,Ie(o*.0078,.0165,0),o),pt(new _e(.0085,.006,.019),"#1a1512",Ie(o*.0078,.0035,.004),o)),t.push(He(s(.0052,.0044,.022),vs,Ie(o*.0178,.0725,0,0,0,o*.13),-o*2),He(s(.0044,.0036,.022),vs,Ie(o*.0197,.0525,.001,-.12,0,o*.05),-o*2)),r(.0043,Ie(o*.0203,.0405,.003),js,-o*2),e&&r(.0062,Ie(o*.016,.0835,0),vs);return t.push(He(s(.0142,.012,.036),vs,Ie(0,.066,0,0,0,0,[1,1,.66]))),r(.0142,Ie(0,.0835,0,0,0,0,[1,.42,.66]),vs),t.push(He(s(.004,.0046,.01),js,Ie(0,.092,0))),r(.0086,Ie(0,.1025,.0012,0,0,0,[.88,1.15,1]),js),t.push(He(new Qe(.0093,e?10:5,e?7:4,0,6.3,0,1.8),i?"#2a1a12":"#4a3524",Ie(0,.1043,-.0012,-.3,0,0,[.95,1.06,1.04]))),i?(t.push(pt(new _e(.006,.016,.02),"#7a3b26",Ie(.0235,.047,.002)),He(s(.0142,.0195,.026),vs,Ie(0,.04,0,0,0,0,[1,1,.74]))),e&&(r(.0072,Ie(0,.1005,-.0085,0,0,0,[1,1.5,.7]),"#2a1a12"),t.push(At(Ue(.0235,.055,.002),Ue(.012,.086,0),9e-4,"#7a3b26",4)))):e&&t.push(pt(new _e(.018,.024,.009),"#2c3b34",Ie(0,.069,-.013))),Mt(t)}function ru(i=!0){let e=[Wo(.03,.12)],t="#b3262b",n=.0195,s=i?22:10;for(let a of[.0335,-.0335])if(e.push(He(new qt(n,.0017,5,s).rotateY(Math.PI/2),"#101214",Ie(0,n+.001,a))),i)for(let c=0;c<6;c++)e.push(pt(new _e(6e-4,n*2,6e-4),"#c9cfd1",Ie(0,n+.001,a,c*Math.PI/6)));let r=(a,c)=>Ue(0,a,c),o=(a,c,l=.0014)=>e.push(At(a,c,l,"#ffffff",5));o(r(.0205,-.0335),r(.0215,-.004)),o(r(.0205,-.0335),r(.046,-.013)),o(r(.0215,-.004),r(.05,-.0145)),o(r(.0215,-.004),r(.047,.0215)),o(r(.046,-.013),r(.049,.0205)),o(r(.0205,.0335),r(.055,.0195)),e.push(pt(new _e(.008,.003,.016),"#15181a",Ie(0,.0515,-.0155)),At(Ue(-.0135,.0575,.0185),Ue(.0135,.0575,.0185),.0013,"#15181a",5));for(let a of[1,-1])e.push(At(Ue(a*.006,.056,-.012),Ue(a*.0065,.04,.007),.0066,gl,6,a,.0054),At(Ue(a*.0065,.04,.007),Ue(a*.0065,.019,-.001),.005,gl,6,a,.004),pt(new _e(.007,.004,.015),"#f1f1ee",Ie(a*.0065,.0165,.002),a),At(Ue(a*.0135,.084,0),Ue(a*.013,.0595,.0165),.0048,vs,6,0,.0036),He(new Qe(.004,6,5),js,Ie(a*.013,.0585,.0178)));return e.push(At(Ue(0,.055,-.013),Ue(0,.086,-.001),.0118,vs,8,0,.0135),He(new Qe(.0084,9,7),js,Ie(0,.1005,.005,0,0,0,[.88,1.12,1])),He(new Qe(.0098,9,6,0,6.3,0,1.6),t,Ie(0,.103,.003,-.12,0,0,[.92,.95,1.18]))),Mt(e)}var bi=i=>{let e=[],{ca:t="#7b2f2b",cc:n="#2a3442",cab:s="#2f2018",pe:r=js,sent:o=0,saia:a=0,incl:c=0,joelho:l=0,bE:u=Ue(.03,.05,.02),bD:h=Ue(-.03,.05,.02),cabI:p=0}=i,f=o?.022:l?.03:.05,g=8,x=(v,M,A,T,R)=>e.push(At(v,M,A,T,g,0,R)),m=Ue(0,f,0),d=Ue(Math.sin(c)*.034,f+.034,0);for(let v of[1,-1]){let M=Ue(v*.0075,f,0);if(o){let A=Ue(v*.0085,f+.002,.026);x(M,A,.007,n,.0058),x(A,Ue(v*.0085,.004,.03),.0055,n,.0044),e.push(pt(new _e(.008,.005,.017),"#1a1512",Ie(v*.0085,.003,.034)))}else if(l){let A=v>0?Ue(.009,.028,.022):Ue(-.0085,.004,-.002);x(M,A,.007,n,.0056),x(A,v>0?Ue(.009,.003,.022):Ue(-.0085,.005,-.026),.0054,n,.0044)}else x(M,Ue(v*.0078,.026,.001),.0072,n,.0058),x(Ue(v*.0078,.026,.001),Ue(v*.0078,.005,0),.0056,n,.0045),e.push(pt(new _e(.0085,.006,.018),"#1a1512",Ie(v*.0078,.003,.004)))}x(m,d,.0122,t,.0142),e.push(He(new Qe(.0142,9,7),t,Ie(d.x,d.y,d.z,0,0,0,[1,.42,.68]))),a&&e.push(He(new Re(.0125,.021,.032,g),t,Ie(0,f-.01,0)));for(let[v,M]of[[1,u],[-1,h]]){let A=d.clone().add(Ue(v*.0155,-.002,0)),T=A.clone().lerp(M,.5).add(Ue(v*.004,-.004,-.003));x(A,T,.0052,t,.0046),x(T,M,.0044,t,.0036),e.push(He(new Qe(.0042,6,5),r,Ie(M.x,M.y,M.z)))}let y=d.clone().add(Ue(Math.sin(p+c)*.017,.0195,.001));return x(d,y,.0044,r),e.push(He(new Qe(.0088,10,8),r,Ie(y.x,y.y,y.z,0,0,0,[.88,1.14,1])),He(new Qe(.0095,10,7,0,6.3,0,1.85),s,Ie(y.x,y.y+.0018,y.z-.0014,-.3,0,-p,[.96,1.05,1.05]))),a&&e.push(He(new Qe(.0085,8,6),s,Ie(y.x,y.y-.007,y.z-.0055,0,0,0,[1,1.6,.6]))),Mt(e)},ou={banco(){return[bi({sent:1,ca:"#2f4a6b",bE:Ue(.03,.052,-.004),bD:Ue(-.012,.03,.02),cabI:.18}).applyMatrix4(Ie(-.017,.022,0)),bi({sent:1,saia:1,ca:"#c9403a",cc:"#c68f6c",cab:"#5a3216",incl:-.16,cabI:-.35,bE:Ue(.012,.03,.02),bD:Ue(-.018,.04,.016)}).applyMatrix4(Ie(.017,.022,0))]},abraco(){return[bi({ca:"#51603e",bE:Ue(.012,.066,.03),bD:Ue(-.012,.06,.03)}).applyMatrix4(Ie(0,0,-.013)),bi({saia:1,ca:"#e0b04a",cc:"#c68f6c",cab:"#2a1a12",bE:Ue(.013,.084,.028),bD:Ue(-.013,.084,.028)}).applyMatrix4(Ie(0,0,.013,0,Math.PI,0,.94))]},pedido(){let i=(e,t,n)=>{let s=new Nt;return s.moveTo(0,-.022),s.bezierCurveTo(-.034,.004,-.02,.026,0,.01),s.bezierCurveTo(.02,.026,.034,.004,0,-.022),[He(new Kt(s,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:3,curveSegments:10}),n,Ie(e,t,-.004)),At(Ue(e,t-.022,0),Ue(.008,.058,.034),5e-4,"#eee",3)]};return[bi({joelho:1,ca:"#23282d",cc:"#23282d",bE:Ue(.006,.058,.032),bD:Ue(-.006,.054,.03)}).applyMatrix4(Ie(0,0,-.03)),bi({saia:1,ca:"#f2f0ea",cc:"#c68f6c",cab:"#7a4a20",bE:Ue(.008,.088,.018),bD:Ue(-.008,.088,.018)}).applyMatrix4(Ie(0,0,.03,0,Math.PI,0,.95)),...i(.03,.15,"#e0202c"),...i(-.012,.172,"#e85a70")]},piquenique(){let i=[];for(let e=0;e<7;e++)for(let t=0;t<6;t++)i.push(pt(new _e(.022,.002,.022),(e+t)%2?"#f4efe4":"#c22f2f",Ie((e-3)*.022,.003,(t-2.5)*.022)));return i.push(pt(new _e(.026,.016,.018),"#9c6b36",Ie(.045,.012,.02)),At(Ue(.034,.02,.02),Ue(.056,.02,.02),.001,"#7a5128",4),He(new Qe(.005,8,6),"#d22b2b",Ie(.01,.009,.01)),He(new Qe(.005,8,6),"#7fae3a",Ie(-.002,.009,.018)),He(new Re(.003,.004,.018,7),"#2f5a3a",Ie(.022,.012,-.012))),i.push(bi({sent:1,ca:"#d9d4c8",cc:"#33506e",bE:Ue(.018,.032,.024),bD:Ue(-.018,.032,.024)}).applyMatrix4(Ie(-.045,-.014,-.01,0,.9,0)),bi({sent:1,saia:1,ca:"#7a4f9a",cc:"#c68f6c",cab:"#c79a4b",bE:Ue(.014,.034,.024),bD:Ue(-.02,.028,.01)}).applyMatrix4(Ie(.02,-.014,-.045,0,-.3,0))),i},barco(){let i=[He(En([[-.12,.55,.018],[-.1,.85,.008],[-.03,1,.004],[.05,.95,.004],[.1,.55,.01],[.13,.08,.024]].map(([e,t,n])=>({z:e,p:[[-.04*t,.04],[-.034*t,n+.008],[0,n],[.034*t,n+.008],[.04*t,.04]]}))),"#8c5a30")];for(let e of[-.05,.035])i.push(pt(new _e(.066,.004,.018),"#b98a55",Ie(0,.03,e)));i.push(bi({sent:1,ca:"#e8e4da",cc:"#2d4560",bE:Ue(.03,.046,.03),bD:Ue(-.03,.046,.03)}).applyMatrix4(Ie(0,.008,-.052)),bi({sent:1,saia:1,ca:"#d1495b",cc:"#c68f6c",cab:"#3a2416",bE:Ue(.012,.03,.018),bD:Ue(-.012,.03,.018)}).applyMatrix4(Ie(0,.008,.042,0,Math.PI,0)));for(let e of[1,-1])i.push(At(Ue(e*.03,.054,-.022),Ue(e*.11,.012,-.03),.0016,"#c99c62",5),pt(new _e(.022,.002,.01),"#c99c62",Ie(e*.112,.011,-.03)));return i}},Hr=i=>{let e=new Pe(Mt(i.map(t=>{t=t.index?t.toNonIndexed():t;for(let n of Object.keys(t.attributes))["position","normal","color"].includes(n)||t.deleteAttribute(n);return t})),new st({vertexColors:!0,roughness:.75}));return e.castShadow=e.receiveShadow=!0,e};function Pd(){let i=new rt,e=[];for(let p=0;p<=40;p++){let f=p/40*Math.PI,g=Math.sin(f)*(1+.16*Math.cos(f))+0,x=-Math.cos(f)*.92+.16*Math.exp(-Math.pow(g/.34,2))*(f<1.57?1:-2.1);e.push(new ye(Math.max(0,g),x))}let t=new tn(e,48),n=t.attributes.position;for(let p=0;p<n.count;p++){let f=n.getX(p),g=n.getY(p),x=n.getZ(p),m=Math.atan2(x,f),d=1+.03*Math.cos(m*5)*(1-(g+1)/2*.7);n.setXYZ(p,f*d,g-.05*Math.cos(m*5)*ml(-g),x*d)}t.computeVertexNormals();let s=new Ro({color:"#c4101c",roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3});s.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Ft).replace("#include <color_fragment>",`#include <color_fragment>
{float a=atan(oP.z,oP.x),r=length(oP.xz);float f=n2(vec2(a*9.,oP.y*1.4))*.6+n2(vec2(a*26.,oP.y*2.))*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.42,.06),smoothstep(.55,.85,f)*.34);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.50,.08),(1.-smoothstep(.10,.42,r))*step(.3,oP.y)*.8);}`)};let r=new Pe(t,s);r.scale.setScalar(.4),r.position.y=.6,r.castShadow=!0,i.add(r);let o=[],a=new Sn([Ue(0,.86,0),Ue(.012,.96,0),Ue(.05,1.06,.01)]);o.push(He(new bn(a,8,.017,7),"#4a3018"));let c=new Nt;c.moveTo(0,0),c.quadraticCurveTo(.1,.1,.26,.02),c.quadraticCurveTo(.13,-.09,0,0);let l=new Kt(c,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});o.push(He(l,"#4d8b2c",Ie(.022,.98,0,-.35,-.2,.42)));for(let[p,f,g,x]of[[.5,.05,0,"#b9b2a4"],[.42,.05,.05,"#cdc6b8"],[.33,.14,.1,"#5b5f61"],[.36,.025,.235,"#cdc6b8"]])o.push(He(new Re(p,p,f,40),x,Ie(0,g+f/2,0)));i.add(Hr(o));let u=gt(1024,150,(p,f,g)=>{p.fillStyle="#4a4e50",p.fillRect(0,0,f,g),p.fillStyle="#f0c669",p.font='700 92px "Exo 2",Georgia,serif',p.textAlign="center",p.textBaseline="middle",p.fillText("THE BIG APPLE",f/2,g/2-8,f*.8),p.font='600 26px "Exo 2",Georgia,serif',p.fillText("NEW YORK CITY",f/2,g-22)}),h=new Pe(new Re(.332,.332,.135,40,1,!0,-1.15,2.3),new st({map:u,roughness:.45,metalness:.3}));return h.position.y=.17,i.add(h),i}function Dd(i,e){let t=new rt,n=new rt;t.add(n);let s=[],r="#E2AE53",o="#205B5B",a="#f5f4ef",c=(w,S,_,P=0)=>({z:w,p:Array.from({length:12},(z,X)=>{let G=X/12*6.2832;return[Math.cos(G)*S,P+Math.sin(G)*_]})});s.push(He(En([c(.62,.05,.055),c(.58,.095,.1),c(.4,.115,.125),c(.24,.12,.13,.01),c(.05,.12,.15,.03),c(-.18,.105,.13,.025),c(-.55,.055,.075,.03),c(-.92,.018,.035,.045)]),a)),s.push(He(En([c(.18,.1,.02,.15),c(.1,.105,.09,.155),c(-.05,.105,.1,.155),c(-.2,.095,.05,.145),c(-.27,.07,.01,.12)]),"#16262e"));let l=(w,S,_,P,z)=>{let X=new Dn(.5,1,4,14).rotateZ(Math.PI/2);X.scale(w/2,_,S),s.push(He(X,z,P))};l(2.35,.34,.04,Ie(0,.262,.02),r),l(.86,.2,.022,Ie(0,.065,-.86),r);{let w=new Nt;w.moveTo(0,0),w.lineTo(.26,0),w.lineTo(.02,.3),w.lineTo(-.1,.3),w.quadraticCurveTo(-.1,.1,-.06,0),s.push(He(new Kt(w,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),o,Ie(.01,.07,-.9,0,-Math.PI/2)))}for(let w of[1,-1])s.push(At(Ue(w*.1,-.05,.08),Ue(w*.68,.245,.04),.01,a,6),At(Ue(w*.08,-.09,.1),Ue(w*.26,-.27,.12),.013,a,6),He(new qt(.045,.022,7,16).rotateY(Math.PI/2),"#15181a",Ie(w*.275,-.28,.12)),pt(new _e(.004,.035,.8),o,Ie(w*.114,0,.02,0,w*-.04))),s.push(pt(new _e(.42,.006,.05),o,Ie(w*.85,.283,.02)));s.push(At(Ue(0,-.07,.5),Ue(0,-.26,.52),.012,a,6),He(new qt(.036,.018,7,14).rotateY(Math.PI/2),"#15181a",Ie(0,-.27,.52)),He(new kt(.045,.11,14).rotateX(Math.PI/2),o,Ie(0,0,.675)));let u=Hr(s);u.material.roughness=.35,n.add(u);let h=new rt;h.position.z=.655;for(let w of[0,Math.PI]){let S=new Pe(new _e(.045,.36,.012),Cd("#23282a"));S.position.set(-Math.sin(w)*.18,Math.cos(w)*.18,0),S.rotation.z=w,S.rotateY(.5),h.add(S)}let p=new Pe(new mi(.37,32),new Vn({color:"#dfe6e8",transparent:!0,opacity:.2,side:ht,depthWrite:!1}));p.position.z=.67,n.add(h,p);let f=2,g=8.8,x=1.22,m=gt(4096,568,(w,S,_)=>{w.fillStyle="#fdfcf7",w.fillRect(0,0,S,_),w.fillStyle=o,w.fillRect(0,0,S,26),w.fillRect(0,_-26,S,26),w.fillStyle=r,w.fillRect(0,26,S,9),w.fillRect(0,_-35,S,9),w.textBaseline="middle",w.textAlign="center",w.fillStyle=o,w.font='800 262px "Exo 2","Trebuchet MS",sans-serif',w.fillText(i,S/2,_*.345,S*.95),w.fillStyle="#b3701a",w.font='700 196px "Exo 2","Trebuchet MS",sans-serif',w.fillText(e,S/2,_*.725,S*.9)});m.anisotropy=16;let d=new bt(g,x,72,6),y=new Pe(d,new st({map:m,side:ht,roughness:.8,emissive:"#fff",emissiveMap:m,emissiveIntensity:.16}));y.rotation.y=Math.PI/2,y.position.z=-(.95+f+g/2),t.add(y);let v=new Vn({color:"#39444a"}),M=(w,S)=>{let _=S.clone().sub(w),P=new Pe(new Re(.006,.006,_.length(),4),v);P.position.copy(w).add(S).multiplyScalar(.5),P.quaternion.setFromUnitVectors(Ue(0,1,0),_.normalize()),t.add(P)};M(Ue(0,.03,-.92),Ue(0,0,-.95-f+.5)),M(Ue(0,0,-.95-f+.5),Ue(0,x/2,-.95-f)),M(Ue(0,0,-.95-f+.5),Ue(0,-x/2,-.95-f));let A=new Pe(new Re(.018,.018,x+.12,8),Cd("#8a9498"));A.position.z=-.95-f,t.add(A);let T=d.attributes.position,R=T.array.slice();return t.userData={av:n,passo(w){h.rotation.z=w*41,n.rotation.z=Math.sin(w*1.3)*.05,n.position.y=Math.sin(w*1.9)*.03;for(let S=0;S<T.count;S++){let _=(R[S*3]+g/2)/g,P=.25+.75*(1-_);T.setZ(S,Math.sin(_*13+w*4.6)*.085*(1.2-_)+Math.sin(_*27+w*7+R[S*3+1])*.022),T.setY(S,R[S*3+1]+Math.sin(_*8+w*3.1)*.05*(1.1-_)-.1*(1-_)*(1-_))}T.needsUpdate=!0,d.computeVertexNormals()}},t}function $i(i="#f6f7f5",e="#205B5B",t=1){let n=new rt,s=new rt,r=[],o=[[-.5,.9,.02],[-.46,1,-.03],[-.2,1,-.07],[.1,.94,-.07],[.32,.68,-.03],[.46,.36,.04],[.56,.03,.13]],a=(g,x,m)=>[[-.19*g,m],[-.175*g,(x+m)/2+.02],[-.1*g,x+.03],[0,x],[.1*g,x+.03],[.175*g,(x+m)/2+.02],[.19*g,m]];r.push(He(En(o.map(([g,x,m])=>({z:g,p:a(x,m,.115+.05*ml((g+.1)/.6))}))),i)),r.push(He(En(o.map(([g,x])=>{let m=.115+.05*ml((g+.1)/.6),d=.194*x;return{z:g*1.004,p:[[-d,m-.03],[-d*1.02,m],[-d*.94,m+.006],[d*.94,m+.006],[d*1.02,m],[d,m-.03]]}})),e)),r.push(pt(new _e(.27,.03,.36),"#d9c7a5",Ie(0,.105,-.24))),r.push(He(En([[.02,.86,.13],[.12,.8,.155],[.3,.5,.172],[.44,.2,.17]].map(([g,x,m])=>({z:g,p:[[-.17*x,.12],[-.15*x,m],[0,m+.018],[.15*x,m],[.17*x,.12]]}))),i));let c=[];for(let g of[1,-1])r.push(At(Ue(g*.135,.14,.05),Ue(g*.105,.215,-.02),.004,"#cfd6d8",5));r.push(He(En([[-.03,.98,.215],[.055,1.18,.145]].map(([g,x,m])=>({z:g,p:[[-.105*x,m],[-.05*x,m+.004],[0,m+.006],[.05*x,m+.004],[.105*x,m],[.105*x,m-.006],[-.105*x,m-.006]]}))),"#16303a"));for(let g of[-.07,.07])r.push(pt(new _e(.085,.05,.08),"#f3efe6",Ie(g,.14,-.12)),pt(new _e(.085,.075,.02),"#b8322a",Ie(g,.18,-.165)));r.push(pt(new _e(.24,.05,.09),"#f3efe6",Ie(0,.14,-.36)),pt(new _e(.24,.07,.02),"#b8322a",Ie(0,.17,-.41)),He(new Dn(.045,.05,4,10),"#23282b",Ie(0,.17,-.54)),pt(new _e(.035,.18,.05),"#23282b",Ie(0,.05,-.55))),r.push(At(Ue(.14,.12,-.46),Ue(.14,.34,-.48),.004,"#d9dee0",5));for(let g=0;g<5;g++)r.push(pt(new _e(.003,.012,.1),g%2?"#fff":"#B22234",Ie(.14,.285+g*.012,-.535)));r.push(pt(new _e(.0035,.032,.045),"#2f3266",Ie(.14,.319,-.508)));for(let[g,x,m,d]of[[.07,-.12,"#e0b04a","#2a1a12"],[-.07,-.12,"#1f5e5e","#6b4423"],[.05,-.34,"#c9403a","#1f1510"]])r.push(He(new Dn(.03,.05,4,8),m,Ie(g,.205,x)),He(new Qe(.021,9,7),js,Ie(g,.275,x)),He(new Qe(.0225,9,6,0,6.3,0,1.7),d,Ie(g,.279,x-.004,-.3)));let l=Hr(r);l.material.roughness=.28,s.add(l),n.add(s);let u={t:{value:0},f:{value:1}},h=new Pe(new bt(1,1,1,24).rotateX(-Math.PI/2),new Gt({transparent:!0,depthWrite:!1,uniforms:u,vertexShader:"varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);vec3 p=vec3(position.x*(.42+k*k*2.4+k*1.5),.0,-.36-k*6.2);v.y=1.-k;v.y=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,p.y,-.36-(position.z+.5)*6.2,1.);v.y=position.z+.5;}",fragmentShader:Ft+`varying vec2 v;uniform float t,f;void main(){float k=v.y,x=abs(v.x);float n=fbm(vec2(v.x*5.,k*13.+t*3.4)),m=n2(vec2(v.x*21.,k*52.+t*13.));float c=(1.-smoothstep(.10+.16*k,.32+.22*k,x))*(1.-k*.55)*smoothstep(.28,.62,n+.22*(1.-k));float b=smoothstep(.70,.86,x)*(1.-smoothstep(.93,1.,x))*smoothstep(.25,.6,n+.12);float a=(c*.95+b*.85*(1.-k))*(1.-smoothstep(.55,1.,k))*(.72+.4*m);gl_FragColor=vec4(vec3(.93,.96,.97),clamp(a*f,0.,.95));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));{let g=h.geometry,x=g.attributes.position;h.material.vertexShader="varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*(.36+k*2.3),0.,-.30-k*6.4,1.);}"}h.position.y=.02,n.add(h);let p=Gr(),f=[];for(let g=0;g<14;g++){let x=new ln(new xn({map:p,color:"#f4fafb",transparent:!0,depthWrite:!1}));n.add(x),f.push(x)}return n.scale.setScalar(t),n.userData.passo=g=>{u.t.value=g,s.rotation.x=-.09+Math.sin(g*7.3)*.022,s.position.y=.03+Math.sin(g*7.3+.8)*.016,f.forEach((x,m)=>{let d=(g*2.1+m*.37)%1,y=m%2?1:-1;x.position.set(y*(.13+d*.34),.03+.24*d*(1-d)*2.4,.14-d*.75-m%3*.1),x.scale.setScalar(.07+d*.24),x.material.opacity=.62*(1-d)})},n}var{V:Nn,sm:Wr,mix:Ss,clamp:ux,mat:Ti,sorte:Q3}=Ht;function Ld(i){let e=new cn,t=Nn(-.55,.62,-.3).normalize(),n="#cfe3ea";e.fog=new Gi(n,120,520);let s=Si("#2f7fc4","#8cc4e6",n,t,"#ffe9bd");e.add(s);let r=$s("#0b5a6e","#a5d3e6",t,"#fff1cf",n,330);r.position.y=-.9,e.add(r);let o=new _i(i);{let Y=new cn;Y.add(Si("#2f7fc4","#8cc4e6","#7fa3a0",t,"#ffe9bd")),e.environment=o.fromScene(Y,0,.1,2e3).texture,e.environmentIntensity=.55}e.add(new ni("#d6edf8","#5a6b4a",.9));let a=Ho(t,"#fff0d2",3.1,t);e.add(a,a.target);let c=Q3(11);e.add(Tn([[-15,-75],[9,-78],[15,-40],[15,30],[13,92],[2,112],[-12,108],[-17,60],[-16,0]],.8,"#7f9a55","#b9a987",0)),e.add(Tn([[34,-90],[70,-120],[150,-130],[230,-60],[240,80],[190,170],[120,190],[98,120],[60,96],[70,60],[48,30],[36,-20]],1.2,"#5f8a4a","#ead9b0",.25)),e.add(Tn([[58,54],[74,46],[96,52],[108,76],[96,104],[72,106],[58,84]],1,"#4f7d42","#c9b893",.1));let l=Vo(170,4.4,["20","02"]);l.position.set(0,.03,15),e.add(l);let u=Ti("#5b6165",{roughness:.95}),h=new Pe(new bt(2.4,120).rotateX(-Math.PI/2),u);h.position.set(8,.02,5),h.receiveShadow=!0,e.add(h);let p=Y=>{let N=new st({color:"#fff",roughness:.95,envMapIntensity:.35});return N.onBeforeCompile=k=>{k.uniforms.uH={value:Y},k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
uniform float uH;uniform mat3 normalMatrix;varying vec3 oP,oN;`+dl+"float ve;").replace("#include <color_fragment>",`{float s=normalize(oN).y,y=oP.y/uH,a=n3(oP*.42),b=n3(oP*1.9),e=n3(oP*vec3(1.5,.09,1.5)+4.),f=n3(oP*7.);float bs=1.-smoothstep(.10,.30,y);ve=smoothstep(.50,.62,s*.72+a*.34+b*.16+bs*.55);
 vec3 r=mix(vec3(.36,.32,.28),vec3(.52,.47,.41),a);r=mix(r,vec3(.17,.155,.15),smoothstep(.48,.72,e)*.75);r=mix(r,vec3(.60,.50,.38),smoothstep(.60,.78,n3(oP*vec3(.9,.25,.9)+9.))*.45);r*=.78+.44*f;r*=1.-.22*smoothstep(.02,.0,abs(fract(oP.y*.21+a*.8)-.5)-.0);
 vec3 g=mix(vec3(.055,.115,.030),vec3(.155,.235,.065),b*.7+f*.4);g*=.62+.75*n3(oP*3.4);diffuseColor.rgb=mix(r,g,ve);}`).replace("#include <normal_fragment_maps>","{float k=mix(1.6,2.9,ve),e=.12;vec3 p=oP*k;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*mix(3.4,6.,ve));}")},N.customProgramCacheKey=()=>"rocha",N},f=(Y,N,k,ie,ge,De,Te=1)=>{let B=new Qe(1,72,44,0,7,0,Math.PI/2),J=B.attributes.position,O=[],W=Nn(),ae=new Be,de=new Be("#8f8a80"),pe=new Be("#6e6a66"),we=new Be("#3f6e38"),Ne=new Be("#5a8747");for(let q=0;q<J.count;q++){W.fromBufferAttribute(J,q);let Z=Math.atan2(W.z,W.x),Q=W.y,ue=Math.hypot(W.x,W.z),be=.5*Math.sin(Z*3+De)+.3*Math.sin(Z*7+De*2+Q*4)+.2*Math.sin(Z*13-Q*9+De),xe=Math.pow(ue,ge)*(1+.07*be*(1-Q*.6));J.setXYZ(q,Math.cos(Z)*xe*k*Te,(Q+.02*Math.sin(Z*5+Q*14)*ue)*ie,Math.sin(Z)*xe*k)}B.computeVertexNormals();let D=new Pe(B,p(ie));return D.receiveShadow=!0,D.position.set(Y,0,N),e.add(D),D};f(84,78,15,38,.72,1),f(64,66,11,15,.8,3,1.2),f(190,120,34,58,.95,2),f(160,40,30,30,1,5),f(220,20,42,44,1,7),f(150,160,30,34,.95,4),f(120,-120,36,26,1,8),e.add(Tn([[110,176],[150,158],[196,176],[206,220],[186,256],[140,262],[104,230]],1.2,"#4f7d42","#c9b893",.05));{f(150,215,34,66,1.55,9);let Y=[],N="#e9e4d8";Y.push(He(En([[0,.62,.5],[1.5,.5,.42],[3.2,.46,.38],[4.6,.52,.4],[5.4,.4,.34],[5.75,.16,.16]].map(([ge,De,Te])=>({z:ge,p:Array.from({length:12},(B,J)=>{let O=J/12*6.2832;return[Math.cos(O)*De,Math.sin(O)*Te]})}))).rotateX(-Math.PI/2),N),He(new Qe(.34,14,10),N,fn(0,6.15,.04,0,0,0,[.86,1.15,.95])),At(Nn(0,5,0),Nn(3.2,5.05,0),.42,N,8,0,.17),At(Nn(0,5,0),Nn(-3.2,5.05,0),.42,N,8,0,.17),He(new Qe(.2,8,6),N,fn(3.35,5.05,0,0,0,0,[1.4,.8,.6])),He(new Qe(.2,8,6),N,fn(-3.35,5.05,0,0,0,0,[1.4,.8,.6])));for(let ge of[-1,1])Y.push(He(new kt(.5,2.2,8),N,fn(ge*1,4.2,0,Math.PI,0,ge*.42,[1,1,.45])));Y.push(He(new Re(1,1.3,1.4,8),"#cfc8b8",fn(0,-.6,0)));let k=Mt(Y),ie=new Pe(k,new st({vertexColors:!0,roughness:.8,emissive:"#fff",emissiveIntensity:.06}));ie.position.set(150,67,215),ie.rotation.y=Math.PI+.55,ie.scale.setScalar(1.5),e.add(ie)}let g=Nn(64,15.4,66),x=Nn(82,38.2,77),m=new Sn([g,g.clone().lerp(x,.5).add(Nn(0,-1.7,0)),x]),d=Ti("#30383b");e.add(new Pe(new bn(m,30,.05,5),d));let y=new rt;y.add(new Pe(new Dn(.42,.9,6,14).rotateZ(Math.PI/2),Ti("#E2AE53",{roughness:.3})));let v=new Pe(new _e(1.5,.3,.88),Ti("#17323a",{roughness:.15,metalness:.5}));y.add(v),y.children.forEach(Y=>Y.position.y=-.9),y.scale.setScalar(1.25),e.add(y);for(let[Y,N]of[[g,1.2],[x,1.3]]){let k=new Pe(new _e(2.4,N,1.8),Ti("#e9e6dc"));k.position.copy(Y).add(Nn(0,-.3,0)),e.add(k)}let M=[],A=[],T=["#f1eadc","#e6d6bd","#f6f3ec","#dcc3a2","#cfdad6","#e9c9a8"];for(let Y=0;Y<230;Y++){let N=c(),k=Ss(-86,30,N)+c()*3,ie=44+Math.abs(k+28)*.16+c()*52,ge=2.2+c()*5.5*(1-(ie-44)/90);ie<48||_s(M,A,c,ie,k,2.2+c()*1.4,2.2+c()*1.6,ge,T[c()*6|0],c()*.2)}let R={value:.05};e.add(ai(M,oi(R,{sol:t}),30),ai(A,Ti("#fff"),30,!1));let w=[],S=[];w.push({x:12.6,y:0,z:-22,w:3,d:26,h:1.7,c:"#dfe8e6"}),S.push({x:12.2,y:1.7,z:-22,w:4.4,d:27,h:.16,c:"#205B5B"},{x:12.8,y:0,z:4,w:3.2,d:6,h:2,c:"#e8e4d8"},{x:11.17,y:0,z:4,w:.06,d:4.8,h:1.55,c:"#2b3a40"},...[-2,-1,0,1,2].map(Y=>({x:11.13,y:0,z:4+Y*.95,w:.05,d:.05,h:1.55,c:"#c9d2d4"})),{x:11.14,y:1.6,z:4,w:.05,d:5.2,h:.1,c:"#205B5B"},{x:12.8,y:2,z:4,w:3.5,d:6.3,h:.18,c:"#E2AE53"},{x:13,y:0,z:-38,w:.9,d:.9,h:4.4,c:"#efeee8"},{x:13,y:5.3,z:-38,w:2,d:2,h:.14,c:"#205B5B"}),e.add(Un(w,oi({value:.1},{sol:t})),Un(S,Ti("#fff")));let _=new Pe(new Re(1,.75,.9,10),Ti("#1d3a42",{roughness:.12,metalness:.6}));_.position.set(13,4.85,-38),e.add(_);let P=[],z=[];for(let Y=0;Y<26;Y++)P.push([10.8+c()*.6+Y%2*2.6,0,14+Y*2.6+c(),.8+c()*.35]);for(let Y=0;Y<34;Y++)P.push([-9.4-c()*4.5,0,-55+Y*4.6+c()*2,.8+c()*.4]);for(let Y=0;Y<60;Y++)P.push([37+Math.abs(-28-(-86+Y*1.9))*.09+c()*3,.2,-86+Y*1.9,1+c()*.5]);for(let Y=0;Y<260;Y++)z.push([Ss(62,104,c()),0,Ss(52,104,c()),1+c()*1.6]);for(let Y=0;Y<150;Y++)z.push([Ss(-14,-10,c()),0,Ss(-60,100,c()),.6+c()*.5]);e.add(eu(P),Ks({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:26})(z.filter(Y=>Y[0]<0||Math.hypot(Y[0]-84,Y[2]-78)>13).map(Y=>[Y[0],Y[1],Y[2],Y[3]*1.5])));let X=[];for(let Y=0;Y<11;Y++){let N=new rt,k=new Pe(new Qe(.5,14,8,0,7,Math.PI/2,Math.PI/2).scale(.5,.5,1.7),Ti("#f7f7f4")),ie=new Nt([new ye(0,0),new ye(1,0),new ye(0,2.7)]),ge=new Pe(new Os(ie).rotateY(Math.PI/2),Ti(Y%3?"#fff":"#E2AE53",{side:ht}));ge.position.y=.2,N.add(k,ge),N.position.set(20+c()*28,-.75,-20+Y*13+c()*6),N.rotation.y=c()*3,e.add(N),X.push(N)}let G=$i("#f6f7f5","#205B5B",1.5);G.traverse(Y=>Y.castShadow=!1),e.add(G);let ee=Xn();e.add(ee);let te=Y=>{let N=-34+4*Y+8.6*Y*Y,k=Y-1.75,ie=k>0?6.2*(Math.sqrt(k*k+.12)-.346):0;return Nn(0,ri+.03+ie,N)};return{S:e,quadro(Y,N,k){let ie=te(Y);ee.position.copy(ie),ee.rotation.set(-(Wr(1.5,2.05,Y)*.17+Wr(1.9,2.8,Y)*.07),0,Math.sin(Y*2)*.02*Wr(1.9,2.4,Y)),ee.userData.estado(k,{gear:1-Wr(2.35,3,Y),flap:.5*(1-Wr(2.6,3.4,Y)),farol:1});let ge=Nn(-5.6,1.15,ie.z+6.4-Y*2.2),De=ie.clone().add(Nn(-7.2,2.2,-9.5)),Te=Wr(1.1,2.9,Y);N.position.copy(ge).lerp(De,Te),N.up.set(0,1,0),N.lookAt(Ss(ie.x+1.2,ie.x+5.5,Te),Ss(1.35,ie.y+2.6,Te),Ss(ie.z+.6,ie.z+13,Te));let B=.5-.5*Math.cos(k*.35);m.getPoint(B,y.position),X.forEach((J,O)=>{J.position.z+=.004,J.rotation.z=Math.sin(k*1.1+O)*.05}),r.material.uniforms.t.value=k,s.position.copy(N.position),G.position.set(24+1.5*Math.sin(k*.6),-.8,-8+15*k),G.rotation.y=.08*Math.cos(k*.6),G.userData.passo(k),a.userData.segue(ie)}}}var Xo={us:[[-7471,4500,-7443,4500,-7401,4500,-7360,4500,-7318,4500,-7277,4501,-7235,4501,-7193,4501,-7152,4501,-7142,4520,-7133,4529,-7120,4526,-7106,4531,-7093,4529,-7080,4540,-7071,4550,-7059,4564,-7047,4571,-7033,4587,-7030,4606,-7025,4625,-7007,4644,-7004,4657,-7001,4671,-6987,4684,-6972,4699,-6963,4708,-6947,4724,-6936,4735,-6924,4746,-6905,4743,-6905,4727,-6894,4721,-6867,4725,-6848,4729,-6836,4734,-6824,4735,-6810,4728,-6793,4717,-6781,4708,-6780,4694,-6780,4678,-6780,4662,-6779,4634,-6779,4621,-6779,4604,-6778,4589,-6780,4577,-6770,4567,-6753,4561,-6741,4557,-6750,4547,-6744,4534,-6740,4521,-6727,4519,-6712,4517,-6708,4499,-6701,4487,-6719,4467,-6737,4470,-6756,4465,-6765,4456,-6779,4459,-6791,4445,-6801,4440,-6812,4449,-6824,4452,-6837,4445,-6852,4438,-6853,4426,-6872,4434,-6879,4445,-6876,4457,-6885,4449,-6896,4443,-6906,4417,-6914,4404,-6935,4400,-6948,4391,-6962,4388,-6976,4386,-6993,4380,-7006,4383,-7018,4377,-7027,4367,-7036,4348,-7052,4335,-7064,4314,-7078,4294,-7083,4283,-7074,4267,-7061,4265,-7075,4257,-7087,4250,-7104,4233,-7082,4227,-7062,4204,-7055,4194,-7052,4180,-7030,4173,-7013,4177,-7e3,4183,-7009,4198,-7023,4207,-7011,4208,-6998,4196,-6994,4181,-6995,4168,-7040,4163,-7066,4153,-7067,4171,-7097,4155,-7117,4149,-7120,4164,-7131,4172,-7143,4163,-7144,4145,-7177,4133,-7193,4134,-7207,4133,-7227,4129,-7248,4128,-7285,4127,-7302,4122,-7318,4118,-7358,4102,-7378,4088,-7391,4082,-7387,4106,-7392,4122,-7391,4100,-7403,4076,-7415,4067,-7426,4053,-7405,4043,-7396,4033,-7400,4017,-7405,3992,-7408,3979,-7407,3999,-7418,3973,-7426,3961,-7441,3955,-7443,3939,-7458,3932,-7464,3921,-7480,3900,-7492,3894,-7490,3915,-7505,3921,-7523,3928,-7535,3934,-7552,3949,-7547,3971,-7535,3983,-7515,3987,-7507,3998,-7517,3989,-7532,3986,-7547,3978,-7559,3964,-7557,3948,-7541,3928,-7539,3909,-7531,3897,-7518,3882,-7508,3872,-7519,3859,-7504,3850,-7505,3838,-7514,3830,-7529,3813,-7560,3763,-7570,3752,-7581,3743,-7585,3730,-7593,3715,-7600,3726,-7597,3740,-7589,3762,-7579,3776,-7566,3795,-7585,3797,-7580,3809,-7593,3817,-7588,3832,-7601,3832,-7621,3836,-7629,3849,-7620,3862,-7600,3860,-7617,3871,-7628,3877,-7617,3885,-7633,3891,-7624,3901,-7614,3908,-7624,3919,-7615,3932,-7598,3937,-7587,3951,-7601,3957,-7608,3947,-7621,3938,-7635,3939,-7640,3925,-7657,3927,-7649,3916,-7647,3903,-7652,3890,-7654,3874,-7650,3853,-7642,3842,-7657,3844,-7665,3854,-7641,3827,-7633,3814,-7646,3817,-7659,3823,-7677,3826,-7687,3839,-7700,3844,-7715,3840,-7724,3849,-7714,3865,-7702,3878,-7716,3868,-7726,3860,-7731,3840,-7711,3837,-7691,3820,-7665,3813,-7647,3801,-7635,3796,-7626,3785,-7630,3772,-7644,3767,-7679,3794,-7694,3810,-7707,3817,-7692,3803,-7671,3781,-7655,3767,-7630,3757,-7625,3743,-7640,3739,-7645,3727,-7676,3751,-7661,3732,-7650,3725,-7633,3715,-7634,3701,-7646,3703,-7660,3714,-7670,3722,-7701,3732,-7725,3733,-7700,3727,-7677,3718,-7663,3705,-7651,3696,-7640,3689,-7624,3695,-7600,3691,-7594,3677,-7589,3666,-7576,3623,-7556,3588,-7573,3610,-7581,3627,-7589,3657,-7599,3647,-7587,3627,-7582,3611,-7595,3621,-7615,3628,-7615,3615,-7627,3619,-7638,3613,-7648,3603,-7668,3607,-7673,3623,-7672,3603,-7661,3594,-7636,3595,-7621,3599,-7607,3597,-7607,3579,-7598,3590,-7585,3596,-7576,3584,-7578,3565,-7597,3551,-7610,3538,-7628,3537,-7644,3541,-7653,3551,-7674,3543,-7689,3546,-7704,3553,-7660,3533,-7661,3515,-7678,3499,-7707,3515,-7697,3502,-7674,3494,-7646,3499,-7644,3484,-7662,3477,-7673,3471,-7689,3470,-7705,3470,-7725,3461,-7738,3469,-7740,3455,-7752,3445,-7765,3436,-7775,3428,-7786,3415,-7793,3394,-7792,3407,-7801,3391,-7841,3392,-7858,3387,-7884,3372,-7914,3341,-7920,3324,-7923,3336,-7923,3318,-7942,3304,-7959,3300,-7974,3282,-7993,3281,-7994,3267,-8012,3259,-8027,3254,-8046,3252,-8064,3251,-8047,3242,-8058,3229,-8065,3240,-8080,3245,-8077,3230,-8076,3214,-8088,3207,-8092,3194,-8105,3189,-8110,3175,-8119,3167,-8126,3154,-8129,3137,-8137,3117,-8145,3109,-8150,3091,-8150,3073,-8138,3027,-8134,3014,-8125,2979,-8110,2946,-8090,2905,-8056,2856,-8057,2843,-8059,2827,-8053,2807,-8046,2790,-8061,2818,-8062,2832,-8061,2852,-8066,2838,-8073,2852,-8077,2863,-8081,2876,-8082,2864,-8075,2838,-8069,2827,-8023,2721,-8012,2708,-8005,2681,-8004,2657,-8011,2613,-8013,2583,-8022,2574,-8030,2562,-8033,2543,-8048,2523,-8074,2516,-8086,2518,-8101,2513,-8117,2523,-8097,2522,-8106,2534,-8123,2558,-8134,2573,-8157,2589,-8172,2598,-8181,2615,-8187,2643,-8190,2660,-8201,2654,-8208,2670,-8207,2689,-8218,2694,-8229,2687,-8244,2706,-8262,2740,-8272,2750,-8252,2768,-8243,2777,-8245,2790,-8258,2796,-8261,2778,-8274,2771,-8284,2785,-8275,2824,-8266,2849,-8265,2877,-8277,2905,-8329,2945,-8370,2993,-8404,3010,-8431,3006,-8436,2993,-8455,2990,-8480,2977,-8497,2975,-8519,2971,-8532,2968,-8541,2977,-8536,2988,-8550,2998,-8568,3012,-8564,3024,-8575,3017,-8618,3033,-8645,3040,-8624,3043,-8637,3048,-8653,3047,-8668,3040,-8697,3037,-8720,3034,-8699,3043,-8700,3057,-8712,3054,-8725,3040,-8748,3029,-8762,3026,-8800,3023,-8779,3029,-8786,3041,-8792,3056,-8801,3069,-8808,3057,-8812,3042,-8825,3036,-8869,3035,-8882,3041,-8905,3037,-8923,3033,-8944,3022,-8959,3017,-8996,3027,-9005,3035,-9023,3038,-9033,3028,-9041,3014,-9028,3006,-9e3,3006,-8989,3013,-8977,3014,-8982,3001,-8963,2990,-8956,3e3,-8940,3005,-8936,2992,-8946,2979,-8959,2972,-8969,2965,-8958,2949,-8925,2933,-8912,2925,-8902,2914,-8914,2905,-8933,2900,-8939,2910,-8952,2925,-8967,2932,-8979,2933,-8988,2946,-9016,2954,-9005,2943,-9007,2930,-9014,2914,-9030,2926,-9050,2930,-9068,2915,-9100,2919,-9129,2929,-9115,2932,-9124,2946,-9151,2956,-9167,2975,-9182,2975,-9202,2980,-9213,2970,-9226,2956,-9267,2960,-9279,2963,-9295,2971,-9317,2978,-9339,2978,-9370,2977,-9383,2972,-9381,2985,-9379,2998,-9394,2981,-9389,2969,-9410,2967,-9457,2948,-9476,2938,-9453,2955,-9473,2954,-9473,2966,-9483,2975,-9493,2968,-9499,2953,-9489,2937,-9502,2926,-9514,2917,-9527,2896,-9539,2890,-9565,2875,-9585,2864,-9602,2859,-9618,2850,-9601,2863,-9627,2866,-9645,2859,-9656,2868,-9653,2849,-9656,2837,-9677,2842,-9681,2822,-9693,2822,-9709,2816,-9707,2799,-9717,2788,-9738,2787,-9729,2767,-9738,2742,-9748,2732,-9768,2739,-9748,2724,-9752,2705,-9753,2691,-9749,2676,-9744,2649,-9721,2607,-9715,2596,-9728,2594,-9744,2589,-9759,2598,-9780,2604,-9808,2606,-9828,2611,-9838,2618,-9860,2624,-9877,2634,-9901,2640,-9917,2656,-9923,2676,-9930,2688,-9944,2704,-9944,2717,-9950,2729,-9949,2747,-9960,2764,-9976,2773,-9989,2787,-1e4,2805,-10011,2817,-10022,2824,-10033,2843,-10040,2861,-10055,2882,-10064,2897,-10076,2918,-10093,2931,-10102,2940,-10130,2963,-10138,2974,-10151,2977,-10175,2978,-10199,2980,-10216,2983,-10234,2987,-10248,2977,-10261,2975,-10273,2964,-10283,2944,-10288,2931,-10296,2919,-10309,2904,-10326,2900,-10342,2907,-10366,2921,-10385,2929,-10399,2932,-10411,2939,-10422,2948,-10440,2957,-10450,2968,-10462,2985,-10468,2999,-10468,3013,-10483,3045,-10492,3058,-10510,3072,-10527,3081,-10552,3098,-10581,3124,-10602,3140,-10615,3145,-10626,3154,-10635,3168,-10644,3176,-10667,3177,-10689,3177,-10711,3177,-10733,3177,-10755,3178,-10777,3178,-10799,3178,-10821,3178,-10821,3155,-10822,3133,-10857,3133,-10892,3133,-10927,3133,-10963,3133,-10998,3133,-11034,3133,-11069,3133,-11104,3133,-11152,3147,-11199,3162,-11246,3177,-11294,3192,-11341,3206,-11389,3221,-11436,3236,-11484,3251,-11472,3272,-11512,3268,-11541,3266,-11570,3264,-11598,3262,-11627,3260,-11656,3258,-11684,3255,-11713,3253,-11718,3269,-11727,3281,-11726,3294,-11732,3310,-11747,3330,-11779,3354,-11795,3362,-11808,3372,-11826,3376,-11841,3374,-11851,3402,-11883,3402,-11914,3411,-11927,3426,-11941,3434,-11961,3442,-11985,3441,-12005,3447,-12040,3446,-12056,3454,-12063,3467,-12062,3481,-12066,3495,-12063,3508,-12086,3521,-12086,3536,-12102,3548,-12114,3561,-12128,3568,-12134,3579,-12146,3593,-12167,3615,-12188,3633,-12192,3657,-12179,3673,-12188,3694,-12217,3699,-12240,3721,-12241,3737,-12250,3754,-12251,3777,-12239,3779,-12237,3766,-12223,3756,-12212,3748,-12216,3763,-12222,3773,-12233,3790,-12222,3804,-12209,3805,-12172,3803,-12157,3805,-12175,3808,-12188,3807,-12199,3812,-12215,3807,-12234,3814,-12248,3811,-12250,3795,-12252,3783,-12268,3790,-12287,3803,-12300,3799,-12298,3823,-12288,3812,-12299,3828,-12312,3845,-12329,3854,-12343,3868,-12370,3891,-12372,3911,-12382,3937,-12378,3952,-12383,3978,-12411,4010,-12433,4025,-12436,4037,-12437,4049,-12428,4071,-12420,4082,-12413,4097,-12414,4116,-12407,4138,-12412,4162,-12425,4179,-12421,4198,-12435,4212,-12441,4230,-12440,4258,-12454,4281,-12450,4294,-12435,4334,-12420,4342,-12424,4354,-12419,4365,-12413,4406,-12410,4433,-12407,4452,-12404,4465,-12406,4478,-12395,4540,-12393,4558,-12396,4584,-12395,4614,-12367,4618,-12352,4622,-12340,4616,-12322,4615,-12340,4622,-12365,4627,-12390,4627,-12407,4628,-12405,4649,-12391,4653,-12389,4666,-12407,4674,-12411,4686,-12384,4696,-12399,4698,-12411,4704,-12420,4721,-12431,4740,-12438,4766,-12446,4778,-12462,4790,-12470,4815,-12468,4829,-12443,4830,-12417,4824,-12398,4817,-12330,4812,-12316,4815,-12303,4808,-12286,4809,-12274,4801,-12266,4788,-12278,4774,-12305,4755,-12313,4744,-12303,4736,-12292,4742,-12307,4740,-12298,4756,-12281,4766,-12272,4776,-12261,4784,-12262,4771,-12259,4753,-12255,4741,-12260,4728,-12277,4722,-12281,4733,-12296,4724,-12303,4714,-12281,4715,-12263,4714,-12254,4728,-12242,4731,-12237,4753,-12241,4765,-12240,4778,-12233,4790,-12224,4801,-12235,4811,-12249,4813,-12247,4826,-12254,4841,-12266,4845,-12254,4849,-12251,4867,-12258,4878,-12272,4885,-12279,4899,-12226,4899,-12183,4899,-12141,4899,-12098,4899,-12056,4899,-12013,4899,-11970,4899,-11927,4899,-11885,4899,-11842,4899,-11800,4899,-11757,4899,-11714,4899,-11672,4899,-11629,4899,-11587,4899,-11544,4899,-11501,4899,-11458,4899,-11416,4899,-11373,4899,-11331,4899,-11288,4899,-11245,4899,-11203,4899,-11160,4899,-11117,4899,-11075,4899,-11032,4899,-10990,4899,-10947,4899,-10904,4899,-10861,4899,-10819,4899,-10776,4899,-10734,4899,-10691,4899,-10648,4899,-10606,4899,-10563,4899,-10521,4899,-10478,4899,-10435,4899,-10392,4899,-10350,4899,-10307,4899,-10265,4899,-10222,4899,-10179,4899,-10137,4899,-10094,4899,-10051,4899,-10009,4899,-9966,4899,-9924,4899,-9881,4899,-9838,4899,-9796,4899,-9753,4899,-9710,4899,-9668,4899,-9625,4899,-9582,4899,-9540,4899,-9516,4899,-9516,4920,-9515,4937,-9494,4935,-9486,4926,-9484,4912,-9481,4900,-9471,4886,-9462,4874,-9441,4870,-9406,4866,-9385,4861,-9371,4853,-9356,4854,-9338,4862,-9326,4863,-9305,4862,-9284,4857,-9258,4846,-9246,4837,-9235,4828,-9217,4834,-9200,4830,-9186,4820,-9165,4811,-9152,4806,-9139,4806,-9122,4811,-9104,4819,-9092,4821,-9080,4813,-9061,4811,-9032,4810,-9009,4812,-8999,4802,-8978,4802,-8955,4800,-8927,4802,-8906,4809,-8890,4816,-8861,4826,-8838,4830,-8816,4823,-8799,4816,-8775,4806,-8749,4796,-8721,4785,-8692,4774,-8667,4764,-8650,4757,-8623,4746,-8604,4738,-8584,4730,-8565,4722,-8546,4714,-8527,4706,-8507,4698,-8488,4690,-8483,4677,-8478,4664,-8467,4654,-8456,4646,-8444,4650,-8419,4655,-8412,4637,-8409,4623,-8398,4608,-8376,4611,-8362,4612,-8348,4602,-8359,4582,-8340,4573,-8318,4563,-8292,4552,-8276,4545,-8255,4535,-8251,4520,-8249,4508,-8245,4492,-8241,4474,-8237,4457,-8233,4439,-8228,4419,-8224,4402,-8220,4382,-8214,4357,-8231,4326,-8241,4307,-8249,4274,-8255,4262,-8275,4249,-8287,4239,-8300,4233,-8311,4225,-8314,4198,-8303,4183,-8287,4175,-8269,4168,-8244,4168,-8221,4178,-8197,4189,-8176,4199,-8151,4210,-8128,4221,-8103,4225,-8068,4230,-8025,4237,-8003,4244,-7976,4254,-7945,4265,-7917,4275,-7904,4280,-7891,4291,-7901,4300,-7907,4311,-7906,4328,-7917,4347,-7900,4353,-7885,4358,-7872,4362,-7846,4363,-7822,4363,-7788,4363,-7760,4363,-7727,4363,-7707,4363,-7682,4363,-7670,4378,-7659,4392,-7646,4406,-7625,4421,-7615,4430,-7602,4436,-7588,4442,-7540,4477,-7518,4490,-7500,4497,-7486,4500,-7471,4500,-7471,4500],[-7251,4099,-7229,4102,-7215,4105,-7200,4104,-7234,4089,-7256,4083,-7268,4079,-7319,4065,-7362,4060,-7377,4059,-7390,4057,-7380,4064,-7393,4060,-7396,4073,-7376,4083,-7364,4088,-7349,4092,-7328,4092,-7311,4096,-7283,4097,-7263,4099,-7237,4112,-7251,4099,-7251,4099],[-6819,4433,-6831,4432,-6830,4446,-6819,4436,-6819,4433],[-7554,3524,-7568,3521,-7554,3528,-7549,3548,-7551,3574,-7545,3556,-7551,3528,-7554,3524],[-11835,3339,-11847,3336,-11856,3344,-11839,3342,-11835,3339],[-12278,4867,-12290,4866,-12278,4867,-12278,4867],[-12257,4816,-12253,4803,-12237,4799,-12249,4798,-12260,4805,-12269,4817,-12267,4835,-12254,4832,-12269,4824,-12257,4816,-12257,4816]],br:[[-6688,122,-6662,99,-6643,82,-6619,76,-6600,81,-6581,94,-6564,97,-6552,84,-6555,69,-6541,79,-6526,93,-6510,111,-6491,122,-6473,125,-6458,137,-6441,145,-6420,153,-6407,177,-6401,193,-6384,198,-6368,205,-6346,214,-6337,234,-6359,243,-6392,245,-6403,258,-6404,280,-6414,301,-6422,321,-6423,349,-6428,366,-6457,390,-6467,401,-6482,423,-6467,424,-6453,414,-6426,414,-6412,407,-6402,393,-6375,393,-6360,392,-6338,394,-6314,376,-6297,359,-6276,367,-6274,394,-6261,404,-6247,414,-6215,410,-6182,420,-6156,429,-6137,443,-6121,451,-6104,452,-6091,469,-6074,477,-6063,489,-6063,508,-6074,520,-6058,519,-6041,521,-6024,526,-6010,519,-5999,508,-6001,491,-6003,474,-6013,460,-5996,450,-5974,442,-5974,423,-5962,402,-5960,382,-5973,367,-5983,346,-5987,328,-5995,309,-6e3,277,-5996,259,-5989,236,-5976,227,-5974,212,-5975,196,-5967,180,-5954,170,-5938,153,-5923,138,-5897,130,-5882,120,-5869,128,-5851,129,-5851,144,-5838,153,-5823,156,-5803,152,-5795,165,-5780,170,-5760,170,-5741,191,-5719,198,-5704,194,-5684,188,-5662,192,-5645,193,-5623,189,-5602,184,-5592,198,-5602,216,-5614,226,-5602,239,-5594,252,-5573,241,-5538,244,-5519,255,-5501,259,-5488,245,-5472,244,-5462,233,-5443,221,-5423,215,-5394,223,-5379,235,-5356,226,-5337,232,-5323,221,-5301,218,-5287,227,-5270,236,-5258,253,-5245,286,-5236,305,-5227,324,-5216,337,-5200,365,-5188,383,-5177,399,-5156,423,-5133,422,-5122,409,-5108,367,-5105,328,-5099,308,-5083,265,-5079,248,-5068,221,-5058,200,-5046,183,-5031,180,-5005,173,-4988,142,-4991,127,-4994,112,-5007,101,-5029,84,-5046,64,-5058,42,-5076,22,-5091,16,-5110,-3,-5128,-8,-5140,-39,-5155,-55,-5170,-76,-5172,-102,-5192,-118,-5198,-137,-5223,-136,-5256,-151,-5231,-156,-5195,-159,-5165,-140,-5130,-122,-5103,-103,-5090,-94,-5092,-112,-5083,-131,-5079,-149,-5068,-164,-5064,-182,-5040,-201,-5026,-192,-5012,-186,-4990,-187,-4972,-193,-4932,-173,-4940,-197,-4946,-219,-4955,-252,-4964,-266,-4946,-250,-4941,-234,-4921,-192,-4899,-183,-4871,-149,-4853,-157,-4835,-148,-4848,-132,-4845,-115,-4831,-104,-4820,-83,-4807,-71,-4788,-69,-4773,-71,-4756,-67,-4742,-77,-4727,-65,-4713,-75,-4694,-74,-4677,-84,-4662,-97,-4642,-103,-4622,-103,-4605,-110,-4578,-125,-4564,-135,-4546,-136,-4535,-157,-4533,-172,-4518,-151,-4503,-151,-4483,-167,-4472,-179,-4455,-195,-4458,-211,-4471,-224,-4452,-219,-4439,-227,-4452,-241,-4459,-257,-4464,-276,-4472,-314,-4444,-294,-4438,-274,-4431,-254,-4411,-249,-4419,-270,-4401,-264,-4386,-259,-4373,-252,-4345,-250,-4323,-239,-4294,-246,-4268,-259,-4225,-279,-4200,-281,-4172,-281,-4148,-292,-4132,-294,-4088,-287,-4047,-280,-4024,-281,-3997,-286,-3977,-299,-3961,-306,-3935,-320,-3902,-339,-3890,-350,-3869,-365,-3848,-372,-3836,-388,-3805,-422,-3779,-440,-3763,-459,-3730,-471,-3718,-491,-3696,-494,-3675,-505,-3659,-510,-3639,-508,-3616,-509,-3598,-505,-3555,-513,-3539,-525,-3524,-557,-3514,-592,-3509,-618,-3499,-639,-3493,-679,-3488,-700,-3481,-729,-3486,-753,-3487,-769,-3484,-787,-3489,-809,-3497,-841,-3516,-893,-3534,-923,-3560,-954,-3576,-970,-3589,-985,-3606,-1008,-3622,-1022,-3640,-1048,-3664,-1059,-3677,-1067,-3694,-1082,-3709,-1105,-3718,-1119,-3732,-1138,-3732,-1122,-3744,-1139,-3747,-1165,-3769,-1210,-3796,-1248,-3824,-1284,-3840,-1297,-3853,-1276,-3866,-1264,-3879,-1278,-3883,-1303,-3896,-1327,-3907,-1348,-3899,-1361,-3904,-1376,-3903,-1399,-3906,-1465,-3901,-1494,-3900,-1525,-3894,-1556,-3889,-1584,-3896,-1619,-3906,-1650,-3912,-1676,-3916,-1704,-3922,-1732,-3917,-1764,-3928,-1785,-3941,-1792,-3965,-1825,-3974,-1864,-3974,-1885,-3970,-1928,-3973,-1945,-3984,-1965,-4e3,-1974,-4014,-1997,-4020,-2021,-4032,-2043,-4039,-2057,-4060,-2078,-4079,-2091,-4096,-2124,-4105,-2150,-4099,-2192,-4112,-2208,-4158,-2224,-4198,-2258,-4199,-2274,-4204,-2295,-4258,-2294,-4283,-2297,-4302,-2294,-4307,-2277,-4323,-2275,-4320,-2294,-4337,-2300,-4353,-2305,-4374,-2307,-4390,-2310,-4368,-2301,-4386,-2291,-4405,-2294,-4437,-2300,-4464,-2306,-4467,-2321,-4495,-2338,-4521,-2358,-4542,-2369,-4553,-2381,-4584,-2376,-4663,-2411,-4687,-2424,-4714,-2449,-4759,-2478,-4783,-2495,-4799,-2504,-4802,-2524,-4820,-2542,-4840,-2527,-4848,-2544,-4865,-2544,-4851,-2552,-4854,-2582,-4862,-2618,-4875,-2627,-4865,-2641,-4868,-2661,-4862,-2688,-4860,-2706,-4860,-2726,-4864,-2756,-4861,-2783,-4862,-2808,-4869,-2831,-4880,-2844,-4902,-2870,-4927,-2887,-4950,-2908,-4975,-2936,-5004,-2980,-5030,-3043,-5062,-3090,-5075,-3107,-5092,-3126,-5115,-3148,-5146,-3170,-5180,-3190,-5192,-3199,-5204,-3212,-5206,-3191,-5189,-3187,-5168,-3178,-5145,-3156,-5127,-3148,-5117,-3134,-5116,-3112,-5098,-3109,-5094,-3090,-5077,-3081,-5072,-3043,-5055,-3032,-5093,-3037,-5104,-3026,-5123,-3012,-5116,-3036,-5129,-3059,-5128,-3075,-5146,-3091,-5151,-3111,-5172,-3124,-5193,-3134,-5199,-3149,-5212,-3170,-5220,-3189,-5217,-3209,-5227,-3232,-5251,-3288,-5265,-3314,-5276,-3327,-5292,-3340,-5337,-3374,-5352,-3368,-5353,-3350,-5353,-3317,-5339,-3301,-5321,-3282,-5316,-3268,-5336,-3258,-5349,-3250,-5365,-3230,-5375,-3210,-5388,-3199,-5410,-3190,-5437,-3175,-5448,-3162,-5459,-3149,-5490,-3139,-5504,-3128,-5526,-3122,-5535,-3109,-5545,-3096,-5560,-3085,-5576,-3099,-5595,-3108,-5600,-3084,-5610,-3071,-5641,-3045,-5672,-3019,-5694,-3010,-5712,-3015,-5721,-3028,-5738,-3028,-5755,-3026,-5740,-3003,-5730,-2986,-5709,-2972,-5694,-2959,-5677,-2942,-5667,-2929,-5657,-2914,-5639,-2900,-5632,-2885,-5610,-2865,-5602,-2853,-5591,-2840,-5573,-2839,-5573,-2820,-5558,-2812,-5541,-2804,-5524,-2790,-5506,-2784,-5491,-2771,-5483,-2755,-5466,-2753,-5448,-2746,-5433,-2742,-5420,-2729,-5404,-2724,-5384,-2712,-5376,-2698,-5373,-2681,-5372,-2644,-5367,-2629,-5375,-2608,-5387,-2575,-5401,-2558,-5415,-2552,-5433,-2557,-5450,-2561,-5461,-2543,-5447,-2522,-5445,-2507,-5441,-2487,-5431,-2453,-5428,-2431,-5432,-2413,-5437,-2397,-5453,-2385,-5472,-2385,-5493,-2395,-5508,-2400,-5529,-2400,-5544,-2387,-5546,-2369,-5554,-2352,-5553,-2336,-5556,-2315,-5562,-2296,-5563,-2274,-5571,-2259,-5575,-2241,-5591,-2231,-5607,-2228,-5625,-2227,-5640,-2209,-5655,-2214,-5670,-2223,-5694,-2227,-5714,-2222,-5733,-2222,-5757,-2218,-5772,-2210,-5788,-2214,-5798,-2201,-5795,-2185,-5792,-2170,-5794,-2155,-5787,-2136,-5783,-2113,-5786,-2092,-5789,-2075,-5799,-2059,-5803,-2042,-5812,-2029,-5807,-2011,-5789,-2002,-5803,-1983,-5807,-1962,-5797,-1942,-5788,-1923,-5780,-1908,-5773,-1892,-5772,-1873,-5764,-1848,-5757,-1828,-5759,-1812,-5766,-1795,-5778,-1767,-5783,-1751,-5799,-1751,-5821,-1736,-5835,-1728,-5842,-1708,-5846,-1691,-5848,-1670,-5835,-1649,-5834,-1634,-5850,-1633,-5896,-1631,-5943,-1630,-5983,-1628,-6018,-1627,-6021,-1590,-6022,-1574,-6024,-1548,-6038,-1532,-6053,-1514,-6027,-1509,-6030,-1462,-6037,-1442,-6046,-1426,-6043,-1410,-6042,-1394,-6051,-1379,-6072,-1367,-6091,-1356,-6108,-1349,-6141,-1353,-6158,-1352,-6179,-1353,-6194,-1341,-6210,-1324,-6226,-1314,-6253,-1306,-6269,-1300,-6284,-1295,-6296,-1285,-6307,-1267,-6325,-1271,-6347,-1260,-6369,-1248,-6394,-1253,-6426,-1248,-6442,-1244,-6451,-1225,-6469,-1215,-6483,-1203,-6499,-1198,-6504,-1183,-6518,-1175,-6521,-1158,-6532,-1144,-6537,-1129,-6537,-1111,-6534,-1089,-6540,-1071,-6545,-1051,-6531,-1025,-6532,-1003,-6531,-987,-6540,-971,-6556,-980,-6571,-977,-6593,-979,-6626,-983,-6648,-989,-6673,-998,-6711,-1027,-6728,-1032,-6742,-1039,-6758,-1051,-6772,-1068,-6799,-1067,-6816,-1079,-6827,-1093,-6840,-1102,-6862,-1111,-6878,-1104,-6900,-1099,-6923,-1096,-6946,-1095,-6967,-1095,-6984,-1093,-7007,-1098,-7022,-1105,-7039,-1106,-7053,-1095,-7064,-1084,-7064,-1059,-7064,-1036,-7064,-1018,-7064,-997,-7059,-977,-7059,-954,-7076,-957,-7088,-967,-7104,-982,-7124,-997,-7161,-1001,-7189,-1001,-7214,-1001,-7217,-984,-7227,-969,-7238,-951,-7260,-945,-7281,-941,-7301,-941,-7321,-941,-7309,-927,-7297,-912,-7307,-888,-7320,-872,-7336,-857,-7344,-843,-7355,-830,-7361,-814,-7372,-798,-7372,-783,-7390,-766,-7396,-751,-7385,-735,-7372,-726,-7381,-708,-7376,-691,-7350,-668,-7332,-658,-7318,-653,-7314,-634,-7320,-616,-7316,-593,-7307,-579,-7298,-563,-7292,-530,-7289,-512,-7270,-507,-7247,-490,-7235,-479,-7208,-464,-7194,-455,-7167,-449,-7144,-444,-7124,-439,-7097,-435,-7086,-423,-7072,-416,-7053,-417,-7034,-419,-7018,-430,-7e3,-433,-6991,-400,-6985,-366,-6980,-336,-6973,-302,-6967,-267,-6960,-231,-6955,-202,-6951,-178,-6948,-162,-6944,-142,-6942,-125,-6945,-109,-6952,-95,-6958,-80,-6959,-64,-6967,-48,-6983,-38,-7004,-20,-7007,2,-7007,19,-7006,45,-6999,59,-6981,61,-6964,66,-6947,73,-6933,66,-6917,64,-6917,80,-6922,96,-6936,106,-6952,106,-6972,106,-6985,131,-6985,154,-6985,171,-6965,174,-6947,176,-6932,172,-6912,172,-6891,172,-6868,172,-6844,172,-6824,172,-6824,190,-6808,186,-6793,175,-6771,192,-6761,204,-6746,212,-6732,203,-6721,184,-6712,170,-6709,140,-6709,121,-6688,122,-6688,122],[-4963,-23,-4940,-21,-4921,-16,-4879,-22,-4859,-23,-4839,-30,-4847,-53,-4852,-69,-4855,-85,-4862,-99,-4873,-113,-4883,-128,-4893,-148,-4909,-150,-4923,-160,-4941,-155,-4959,-171,-4975,-176,-4991,-176,-5007,-170,-5034,-176,-5051,-179,-5062,-164,-5072,-137,-5073,-113,-5058,-110,-5078,-101,-5078,-69,-5070,-53,-5069,-36,-5046,-16,-5025,-12,-4963,-23,-4963,-23],[-4974,27,-4984,1,-5e3,-3,-5029,3,-5027,23,-4988,30,-4974,27],[-5043,14,-5063,5,-5061,21,-5045,33,-5042,56,-5034,38,-5043,14,-5043,14],[-5183,-143,-5180,-120,-5168,-109,-5168,-86,-5155,-65,-5126,-54,-5116,-67,-5128,-102,-5146,-121,-5164,-134,-5183,-143,-5183,-143]],st:[[-11472,3272,-11452,3303,-11470,3336,-11453,3369,-11444,3403,-11413,3426,-11447,3471,-11461,3508,-11467,3545,-11471,3581,-11457,3615,-11424,3601,-11404,3639,-11405,3700,-11333,3700,-11254,3700,-11141,3700,-11049,3700,-10963,3700,-10904,3700,-10904,3555,-10904,3452,-10905,3400,-10905,3133,-10905,3133],[-8561,3498,-8547,3433,-8536,3375,-8519,3287,-8501,3252,-8506,3214,-8512,3173,-8509,3136,-8500,3100,-8438,3069,-8344,3064,-8270,3060,-8221,3057,-8195,3083,-8160,3073,-8144,3071],[-8840,3037,-8842,3087,-8844,3123,-8847,3189,-8837,3275,-8823,3389,-8814,3458,-8820,3500,-8766,3500,-8686,3499,-8640,3499,-8583,3499,-8547,3498,-8498,3499,-8432,3499,-8362,3499,-8311,3500,-8335,3474,-8300,3447,-8274,3421,-8246,3388,-8220,3363,-8192,3337,-8165,3309,-8143,3277,-8120,3247,-8111,3211,-8089,3203],[-8682,4176,-8579,4176,-8512,4176,-8480,4149,-8480,4030,-8481,3993,-8481,3955,-8482,3911,-8495,3878,-8535,3873,-8561,3844,-8591,3816,-8627,3806,-8659,3792,-8701,3792,-8738,3794,-8783,3788,-8798,3820,-8774,3848,-8749,3874,-8763,3910,-8753,3965,-8753,4e3,-8753,4046,-8753,4149,-8752,4171],[-10205,4e3,-10113,4e3,-10076,4e3,-9981,4e3,-9883,4e3,-9825,4e3,-9725,4e3,-9630,4e3,-9579,4e3,-9531,4e3,-9493,3989,-9511,3957,-9489,3929,-9461,3874,-9461,3804,-9462,3732,-9551,3700,-9622,3700,-9682,3700,-9761,3700,-9835,3700,-9928,3700,-9965,3700,-10020,3700,-10074,3700,-10149,3700,-10204,3699,-10204,3699],[-7070,4306,-7096,4333,-7099,4384,-7103,4466,-7108,4531,-7108,4531],[-7122,4171,-7180,4201,-7253,4203,-7301,4204,-7343,4205,-7339,4243,-7246,4273,-7174,4271,-7129,4270,-7090,4289,-7082,4287],[-9201,4671,-9229,4607,-9264,4593,-9289,4562,-9276,4529,-9275,4494,-9257,4460,-9223,4445,-9190,4427,-9158,4403,-9128,4384,-9195,4350,-9275,4350,-9317,4350,-9397,4350,-9462,4350,-9574,4350,-9645,4350,-9645,4454,-9645,4530,-9677,4552,-9658,4583,-9660,4622,-9675,4658,-9676,4693,-9684,4729,-9690,4769,-9707,4805,-9714,4840,-9715,4875,-9723,4900],[-7551,3969,-7513,3990,-7482,4013,-7506,4042,-7517,4078,-7497,4109,-7470,4136,-7391,4100,-7405,4069],[-8432,3499,-8402,3530,-8377,3556,-8337,3564,-8299,3577,-8263,3607,-8225,3613,-8191,3630,-8168,3659,-8118,3657,-8070,3656,-8029,3654,-7951,3654,-7851,3654,-7730,3654,-7692,3654,-7638,3655,-7587,3655,-7587,3655],[-7854,3385,-7887,3413,-7925,3445,-7967,3480,-8016,3481,-8080,3482,-8106,3506,-8162,3517,-8229,3520,-8266,3512,-8311,3500,-8311,3500],[-9656,4594,-9732,4593,-9799,4594,-9841,4594,-9932,4594,-10001,4594,-10065,4594,-10156,4594,-10200,4594,-10305,4595,-10367,4595,-10404,4595,-10404,4837,-10405,4900,-10405,4900],[-9462,3700,-9462,3650,-9455,3610,-9449,3573,-9444,3512,-9445,3469,-9447,3419,-9449,3364,-9483,3374,-9513,3394,-9554,3388,-9594,3389,-9630,3376,-9668,3391,-9704,3384,-9744,3382,-9784,3386,-9812,3408,-9849,3406,-9886,3416,-9921,3434,-9958,3442,-9993,3458,-1e4,3650,-10044,3650,-10108,3650,-10162,3650,-10225,3650,-10300,3650,-10300,3700,-10300,3700],[-7976,4227,-7887,4200,-7800,4200,-7713,4200,-7675,4200,-7635,4200,-7574,4200,-7536,4200,-7505,4175,-7490,4144,-7470,4136],[-7542,3980,-7579,3972,-7657,3972,-7699,3972,-7753,3972,-7838,3972,-7948,3972,-8008,3972,-8052,3972,-8052,4064,-8052,4198,-8052,4198],[-9645,4350,-9644,4312,-9659,4279,-9695,4272,-9731,4287,-9768,4284,-9813,4282,-9847,4295,-9890,4300,-9957,4300,-10012,4300,-10089,4300,-10163,4300,-10249,4300,-10300,4300,-10405,4300,-10406,4487,-10404,4575,-10404,4595],[-9449,3364,-9412,3355,-9404,3302,-9404,3199,-9380,3170,-9366,3136,-9352,3102,-9363,3068,-9377,3033,-9382,2992,-9384,2969],[-10653,3178,-10543,3200,-10453,3200,-10372,3200,-10307,3200,-10307,3304,-10305,3375,-10304,3525,-10304,3562,-10304,3632,-10300,3650],[-10405,4300,-10405,4100,-10405,4100],[-10905,4100,-10818,4100,-10763,4100,-10645,4100,-10572,4100,-10486,4100,-10405,4100,-10304,4100,-10256,4100,-10205,4100,-10205,4e3,-10205,3930,-10205,3805,-10204,3699,-10270,3700,-10373,3700,-10434,3699,-10500,3699,-10620,3699,-10687,3699,-10742,3700,-10825,3700,-10904,3700,-10904,3750,-10904,3816,-10906,3872,-10905,4050,-10905,4100,-10954,4100,-11005,4100,-11071,4100,-11105,4138,-11105,4200,-11105,4258,-11104,4366,-11105,4412,-11105,4462,-11105,4500,-11040,4499,-10980,4500,-10910,4501,-10827,4500,-10714,4500,-10657,4499,-10593,4499,-10537,4500,-10447,4500,-10406,4500,-10406,4500],[-7180,4201,-7179,4160,-7186,4132],[-7366,4098,-7354,4143,-7349,4205,-7349,4205],[-9531,4e3,-9556,4026,-9576,4059,-9517,4058,-9459,4057,-9403,4057,-9357,4058,-9264,4059,-9209,4060,-9173,4061,-9142,4038,-9149,4004,-9128,3967,-9101,3943,-9071,3916,-9041,3896,-9018,3864,-9037,3834,-9013,3806,-8980,3788,-8952,3764,-8952,3729,-8929,3699,-8916,3667,-8945,3646,-8960,3612,-9038,3600,-9011,3627,-9140,3650,-9256,3650,-9307,3650,-9387,3650,-9462,3650,-9462,3650],[-7948,3972,-7949,3921,-7914,3941,-7878,3962,-7842,3955,-7804,3964,-7775,3942,-7811,3931,-7846,3911,-7880,3887,-7909,3866,-7948,3846,-7981,3831,-8001,3799,-8025,3773,-8047,3742,-8086,3743,-8122,3724,-8168,3720,-8199,3745,-8229,3767,-8246,3798,-8257,3831,-8229,3858,-8214,3890,-8178,3892,-8168,3927,-8127,3939,-8094,3961,-8076,3995,-8060,4032,-8052,4064],[-9142,4038,-9112,4067,-9094,4101,-9107,4137,-9065,4147,-9034,4165,-9017,4196,-9043,4228,-8967,4251,-8879,4249,-8809,4250,-8780,4249],[-8803,3780,-8826,3746,-8842,3715,-8880,3719,-8917,3707,-8913,3698],[-8973,3600,-8996,3572,-9017,3542,-9021,3503,-9045,3474,-9066,3438,-9095,3414,-9103,3376,-9123,3344,-9112,3305,-9195,3301,-9251,3301,-9307,3302,-9404,3302,-9404,3302],[-12421,4200,-12366,4200,-12315,4201,-12263,4200,-12216,4201,-12145,4200,-12104,4199,-12033,4199,-12e3,4075,-12e3,4007,-12e3,3933,-11991,3893,-11949,3865,-11908,3836,-11850,3795,-11805,3763,-11738,3713,-11625,3628,-11541,3563,-11463,3500,-11463,3500],[-7505,3845,-7543,3845,-7579,3965,-7579,3972],[-9122,4350,-9115,4315,-9106,4274,-9071,4263,-9064,4251],[-9576,4059,-9583,4098,-9595,4134,-9612,4168,-9622,4203,-9641,4234,-9645,4249],[-8482,3911,-8444,3911,-8423,3883,-8385,3875,-8347,3868,-8305,3870,-8272,3856,-8260,3842],[-8197,3754,-8235,3727,-8272,3712,-8297,3686,-8331,3671,-8368,3660,-8427,3659,-8484,3661,-8529,3663,-8583,3662,-8633,3665,-8711,3664,-8785,3663,-8855,3650,-8900,3650,-8942,3650,-8942,3650],[-7524,3803,-7562,3799,-7567,3795],[-7712,3893,-7746,3908,-7772,3932,-7772,3932],[-8345,4173,-8436,4171,-8481,4170,-8481,4170],[-8500,3100,-8550,3100,-8589,3099,-8652,3099,-8700,3100,-8760,3100,-8740,3067,-8749,3032,-8752,3028],[-8759,4510,-8785,4534,-8781,4571,-8810,4592,-8850,4600,-8909,4614,-9012,4634,-9042,4657,-9042,4657],[-9031,3500,-8949,3499,-8893,3499,-8820,3500,-8820,3500],[-8953,3018,-8972,3049,-8977,3090,-9034,3100,-9083,3100,-9164,3100,-9155,3135,-9140,3171,-9116,3198,-9098,3230,-9103,3265,-9113,3298,-9117,3300],[-11105,4447,-11132,4472,-11170,4456,-11211,4452,-11247,4448,-11284,4442,-11313,4477,-11350,4495,-11369,4525,-11381,4560,-11420,4554,-11457,4564,-11441,4598,-11442,4639,-11464,4667,-11495,4686,-11520,4714,-11553,4730,-11573,4764,-11605,4798,-11605,4900,-11605,4900],[-7246,4273,-7243,4308,-7238,4348,-7218,4381,-7203,4413,-7180,4440,-7163,4475,-7150,4501],[-7334,4501,-7337,4466,-7331,4427,-7341,4393,-7340,4357,-7328,4290,-7326,4275],[-12355,4626,-12317,4619,-12281,4596,-12264,4561,-12227,4554,-12191,4565,-12153,4573,-12118,4561,-12069,4572,-12028,4572,-11980,4585,-11926,4594,-11840,4600,-11750,4600,-11692,4600,-11659,4578,-11668,4531,-11686,4498,-11710,4467,-11722,4429,-11693,4402,-11703,4200,-11762,4200,-11860,4199,-11921,4199,-12e3,4200,-12e3,4200],[-8368,3660,-8328,3660,-8270,3659,-8193,3659,-8168,3659],[-11405,3700,-11405,3776,-11405,3815,-11405,3868,-11405,4010,-11404,4077,-11404,4199,-11288,4200,-11219,4200,-11147,4200,-11105,4200,-11105,4200],[-11703,4900,-11703,4837,-11704,4752,-11704,4641,-11692,4600,-11692,4600],[-11404,4199,-11447,4200,-11503,4200,-11637,4200,-11703,4200,-11703,4200]],fr:[[4032,-1032,3952,-1090,3843,-1129,3783,-1127,3747,-1157,3678,-1160,3531,-1144,3456,-1152,3428,-1016,3394,-969,3276,-923,3219,-893,3156,-876,3116,-859,3074,-834,3020,-708,2962,-652,2942,-594,2952,-542,2934,-450,2975,-445,3012,-409,3050,-357,3074,-303,3047,-241,3081,-170,3042,-114,3187,-103,3390,-95,3770,-310,3777,-368,3920,-468,3920,-468],[-1702,2142,-1475,2150,-1422,2231,-1389,2369,-1250,2477,-1203,2603,-1139,2688,-1055,2699,-974,2686,-879,2712,-882,2766,-869,2588,-1197,2593,-1194,2337,-1288,2329,-1312,2277,-1293,2133,-1685,2133,-1706,2100],[-13054,5480,-12998,5528,-13001,5592,-13171,5655,-13273,5769,-13335,5841,-13427,5886,-13495,5927,-13547,5979,-13648,5946,-13745,5891,-13834,5956,-13904,6e3,-14001,6028,-14100,6031,-14099,6600,-14099,6971,-14099,6971],[-6714,4514,-6779,4570,-6779,4707,-6823,4735,-6891,4719,-6924,4745,-7e3,4669,-7030,4591,-7066,4546,-7108,4531,-7151,4501,-7335,4501,-7487,4500,-7532,4482,-7638,4410,-7682,4363,-7774,4363,-7872,4362,-7917,4347,-7892,4296,-8025,4237,-8128,4221,-8244,4167,-8303,4183,-8290,4243,-8243,4298,-8214,4357,-8234,4444,-8255,4535,-8359,4582,-8389,4612,-8414,4651,-8461,4644,-8488,4690,-8565,4722,-8646,4755,-8744,4794,-8838,4830,-8927,4802,-9083,4827,-9164,4814,-9261,4845,-9363,4861,-9433,4867,-9482,4939,-9516,4900,-9723,4900,-10065,4900,-10405,4900,-10705,4900,-11005,4900,-11300,4900,-11605,4900,-11703,4900,-12e3,4900,-12284,4900,-12284,4900],[-9714,2587,-9824,2606,-9902,2637,-9930,2684,-9952,2754,-10011,2811,-10046,2870,-10096,2938,-10166,2978,-10248,2976,-10311,2897,-10394,2927,-10446,2957,-10471,3012,-10504,3064,-10563,3108,-10614,3140,-10651,3175,-10824,3175,-10824,3134,-10904,3134,-11102,3133,-11331,3204,-11481,3252,-11599,3261,-11713,3253,-11713,3253],[4910,4640,4859,4656,4870,4708,4806,4774,4731,4772,4647,4839,4704,4915,4755,5045,4858,4988,4870,5060,5077,5169,5233,5172,5453,5103,5572,5062,5678,5104,5836,5106,5964,5055,5993,5084,6134,5080,6159,5127,5997,5196,6093,5245,6170,5298,6098,5366,6144,5401,6518,5435,6567,5460,6817,5497,6907,5538,7086,5517,7118,5413,7223,5438,7351,5404,7342,5349,7439,5355,7689,5449,7652,5418,7780,5340,8003,5087,8057,5139,8195,5081,8338,5107,8394,5089,8442,5031,8511,5012,8554,4969,8683,4983,8736,4922,8660,4855,8577,4846,8572,4745,8516,4700,8318,4733,8246,4554,8195,4532,7997,4492,8087,4318,8018,4292,8026,4235,7965,4250,7914,4286,7766,4296,7600,4299,7421,4330,7364,4309,7349,4250,7184,4285,7119,4270,7096,4227,7039,4208,6907,4138,6863,4067,6798,4114,6671,4117,6651,4199,6602,4199,6610,4300,6490,4373,6319,4365,6201,4350,6106,4441,6024,4478,5869,4550,5593,4500,5597,4131,5546,4126,5475,4204,5408,4232,5294,4212,5250,4178,5250,4178],[7096,4227,7042,4152,7116,4114,7187,4139,7305,4087,7178,4015,7101,4024,7060,4022,7067,4096,6933,4073,6901,4009,6854,3953,6770,3958,6744,3914,6818,3890,6839,3816,6783,3715,6707,3736,6652,3736,6654,3797,6522,3840,6417,3889,6352,3936,6238,4005,6188,4108,6046,4122,6008,4143,5997,4222,5863,4275,5779,4217,5693,4183,5709,4132,5597,4131,5597,4131],[14103,-912,14102,-586,14100,-260,14100,-260],[12497,-889,12509,-939,12509,-939],[10966,201,10983,134,11052,77,11116,98,11180,90,11238,141,11286,150,11381,122,11462,143,11513,282,11552,317,11587,431,11701,431,11788,414,11788,414],[-6696,-5490,-6756,-5487,-6863,-5487,-6863,-5264,-6863,-5264],[-6857,-5230,-6950,-5214,-7192,-5201,-7233,-5143,-7231,-5068,-7297,-5074,-7333,-5038,-7341,-4932,-7265,-4888,-7233,-4824,-7245,-4774,-7192,-4688,-7155,-4556,-7166,-4497,-7122,-4478,-7179,-4421,-7146,-4379,-7192,-4341,-7215,-4225,-7175,-4205,-7192,-4083,-7168,-3981,-7141,-3892,-7081,-3855,-7112,-3758,-7112,-3666,-7036,-3601,-7039,-3517,-6982,-3419,-6981,-3327,-7053,-3136,-6992,-3034,-7002,-2937,-6966,-2846,-6900,-2752,-6829,-2690,-6859,-2651,-6842,-2452,-6733,-2403,-6698,-2299,-6627,-2183,-6496,-2208,-6438,-2280,-6399,-2199,-6285,-2203,-6085,-2388,-6003,-2403,-5881,-2477,-5778,-2516,-5763,-2560,-5862,-2712,-5761,-2740,-5649,-2755,-5569,-2739,-5479,-2662,-5463,-2574,-5413,-2555,-5363,-2612,-5365,-2692,-5449,-2747,-5516,-2788,-5629,-2885,-5762,-3022,-5788,-3102,-5814,-3204,-5813,-3304,-5843,-3391,-5843,-3391],[-7037,-1835,-6986,-1809,-6959,-1758,-6910,-1826,-6897,-1898,-6844,-1940,-6876,-2037,-6822,-2149,-6783,-2287,-6711,-2274,-6711,-2274],[3074,-834,3035,-824,2900,-841,2845,-916,2867,-961,2850,-1079,2837,-1179,2934,-1236,2970,-1326,2894,-1325,2852,-1270,2815,-1227,2739,-1213,2716,-1161,2655,-1193,2575,-1178,2542,-1133,2478,-1124,2431,-1126,2391,-1093,2346,-1087,2284,-1102,2240,-1099,2221,-989,2188,-952,2180,-891,2195,-831,2175,-792,2173,-729,2051,-730,2009,-694,1942,-716,1917,-774,1846,-785,1747,-807,1709,-754,1657,-662,1633,-588,1338,-586,1274,-597,1232,-610,1232,-610],[1218,-579,1247,-525,1299,-478,1360,-450,1415,-451,1458,-497,1517,-434,1575,-386,1601,-354,1597,-271,1641,-174,1686,-123,1752,-74,1766,-6,1778,86,1790,174,1810,237,1839,290,1845,350,1854,420,1893,471,1947,503,2029,469,2093,432,2166,422,2240,403,2270,463,2330,461,2441,511,2481,490,2528,517,2640,515,2705,513,2798,441,2843,429,2916,439,2972,460,2995,417,3083,351,3077,234,3117,220,3085,185,3047,158,3009,106,2987,60,2982,-21,2959,-59,2958,-134,2929,-162,2926,-221,2903,-284,2928,-329,2934,-450,2934,-450],[4159,-168,4099,-86,4098,278,4186,392,4213,423,4277,425,4366,496,4496,500,4779,800,4849,884,4894,945,4894,997,4894,1098,4894,1139,4895,1141],[3390,-95,3389,11,3418,52,3467,118,3504,191,3459,305,3448,355,3400,425,3462,485,3530,551,3582,534,3582,478,3616,445,3686,445,3812,360,3867,362,3956,342,3985,384,4077,426,4117,392,4186,392,4186,392],[3841,1800,3790,1743,3717,1726,3685,1696,3675,1629,3632,1482,3643,1442,3627,1356,3587,1258,3526,1208,3483,1132,3473,1091,3426,1063,3396,958,3398,869,3396,946,3384,998,3321,1072,3309,1144,3321,1218,3274,1225,3207,1197,3240,1108,3185,1053,3135,981,3084,971,3e3,1029,2962,1008,2900,960,2797,940,2711,964,2648,955,2596,1014,2507,1027,2480,981,2454,892,2389,862,2457,823,2381,867,2346,895,2356,968,2355,1009,2298,1071,2287,1114,2251,1168,2250,1226,2229,1265,2230,1337,2218,1379,2251,1409,2257,1494,2302,1568,2389,1561,2384,1958,2385,2e3,2500,2e3,2500,2200,2902,2200,3290,2200,3687,2200,3687,2200],[2287,1114,2223,1097,2172,1057,2100,948,2006,901,1909,907,1891,863,1839,828,1797,789,1671,751,1629,775,1528,742,1512,838,1498,880,1455,897,1396,955,1417,1002,1463,992,1547,998,1492,1089,1496,1156,1490,1222,1450,1286,1460,1333,1396,1335,1396,1400,1354,1437,1397,1568,1525,1663,1530,1793,1569,1996,1590,2039,1549,2073,1510,2131,1485,2286,1586,2341,1985,2149,2384,1958,2384,1958],[-7171,1971,-7162,1917,-7194,1862,-7171,1804,-7171,1804],[2127,5519,2231,5502,2276,5486,2273,5433,2089,5431,1966,5443,1966,5443],[13078,4222,13063,4290,13114,4293,13129,4411,13103,4497,13188,4532,13310,4514,13377,4612,13411,4721,13450,4758,13502,4848,13337,4818,13251,4779,13099,4779,13058,4873,12940,4944,12766,4976,12729,5074,12694,5135,12656,5178,12595,5279,12507,5316,12357,5346,12224,5343,12100,5325,12018,5275,12073,5252,12074,5196,12018,5164,11928,5058,11929,5014,11788,4951,11668,4989,11549,4981,11496,5014,11436,5025,11290,4954,11158,4938,11066,4913,10940,4929,10847,4928,10787,4979,10689,5027,10589,5041,10462,5027,10368,5009,10226,5051,10207,5126,10089,5152,9998,5163,9886,5205,9783,5101,9823,5042,9726,4973,9581,4998,9482,5001,9415,5048,9311,5049,9223,5080,9071,5033,8880,4947,8775,4930,8736,4922,8736,4922],[4858,4181,4799,4141,4737,4122,4669,4183,4578,4209,4547,4250,4454,4271,4393,4255,4240,4322,4092,4338,4008,4355,3995,4344],[3822,4710,3826,4755,3877,4783,3974,4790,3967,4878,4008,4931,3859,4993,3801,4992,3739,5038,3662,5023,3536,5058,3502,5121,3422,5126,3439,5177,3375,5233,3272,5224,3216,5206,3154,5274,3130,5307,3230,5313,3269,5335,3173,5379,3138,5416,3076,5481,3088,5555,2990,5579,2937,5567,2818,5617,2786,5676,2777,5724,2729,5747,2772,5779,2742,5872,2813,5930,2798,5948],[2807,6050,3021,6178,3114,6236,3152,6287,3004,6355,3044,6420,2954,6495,3022,6581,2905,6694,2998,6770,2845,6836,2859,6907,2940,6916,3110,6956,3110,6956],[3344,4597,3441,4600,3486,4577,3501,4574],[2859,6907,2901,6977,2773,7016,2618,6983,2569,6909,2473,6865,2366,6889,2236,6884,2125,6937,2064,6911,2003,6907,1988,6841,1799,6857,1773,6801,1677,6801,1611,6730,1511,6619,1356,6479,1392,6444,1357,6405,1258,6407,1193,6313,1199,6180,1263,6129,1230,6012,1147,5943,1103,5886,1103,5886],[1635,-2858,1682,-2808,1722,-2836,1739,-2878,1784,-2886,1847,-2905,1900,-2897,1990,-2846,1990,-2477,2076,-2587,2067,-2648,2089,-2683,2161,-2673,2211,-2628,2258,-2598,2283,-2550,2331,-2527,2373,-2539,2421,-2567,2503,-2572,2567,-2549,2594,-2470,2649,-2462,2679,-2424,2712,-2358,2802,-2283,2943,-2209,2984,-2210,3032,-2227,3119,-2225,3167,-2366,3193,-2437,3175,-2548,3133,-2566,3095,-2602,3068,-2640,3128,-2729,3187,-2718,3207,-2673,3283,-2674,3283,-2674],[2898,-2896,2854,-2865,2807,-2885,2753,-2924,2700,-2988,2775,-3064,2829,-3023,2885,-3007,2932,-2926,2898,-2896,2898,-2896],[-8830,1850,-8885,1788,-9007,1782,-9100,1782,-9100,1725,-9145,1725,-9108,1692,-9071,1669,-9046,1607,-9175,1607,-9223,1525,-9220,1483,-9223,1454],[-5762,-3022,-5698,-3011,-5597,-3088,-5457,-3149,-5379,-3205,-5321,-3273,-5365,-3320,-5337,-3377,-5337,-3377],[-5463,-2574,-5443,-2516,-5429,-2457,-5429,-2402,-5465,-2384,-5503,-2400,-5552,-2357,-5561,-2266,-5647,-2209,-5688,-2228,-5794,-2209,-5787,-2073,-5817,-2018,-5795,-1940,-5767,-1896,-5750,-1817,-5774,-1755,-5828,-1727,-5839,-1688,-5824,-1630,-6016,-1626,-6054,-1509,-6026,-1465,-6050,-1378,-6108,-1348,-6171,-1349,-6213,-1320,-6280,-1300,-6320,-1263,-6432,-1246,-6540,-1157,-6532,-1090,-6544,-1051,-6534,-976,-6665,-993,-6717,-1031,-6805,-1071,-6879,-1104,-6953,-1095,-7009,-1112,-7055,-1101,-7048,-949,-7130,-1008,-7219,-1005,-7256,-952,-7323,-946,-7301,-903,-7357,-842,-7399,-752,-7372,-692,-7312,-663,-7322,-609,-7296,-574,-7289,-528,-7175,-459,-7093,-440,-6989,-430,-6944,-156,-6942,-112,-6958,-55,-7002,-19,-7002,54,-6945,71,-6980,109,-6982,172,-6787,169,-6754,204,-6726,172,-6706,113,-6633,72,-6555,79,-6461,133,-6420,149,-6408,192,-6337,220,-6427,250,-6441,313,-6437,380,-6482,406,-6389,402,-6309,377,-6208,416,-6097,454,-6060,492,-6021,524,-6011,458,-5954,396,-5982,361,-5997,276,-5972,225,-5965,179,-5903,132,-5854,127,-5811,151,-5766,168,-5734,195,-5678,186,-5600,182,-5607,222,-5557,242,-5510,252,-5452,231,-5409,211,-5378,238,-5342,205,-5294,212,-5256,250,-5225,324,-5166,416,-5166,416],[-5817,-2018,-5911,-1936,-6004,-1934,-6179,-1963,-6226,-2051,-6229,-2105,-6269,-2225,-6269,-2225],[-6959,-1758,-6896,-1650,-6939,-1566,-6916,-1532,-6934,-1495,-6895,-1445,-6893,-1360,-6888,-1290,-6867,-1256,-6953,-1095,-6953,-1095],[-8030,-340,-8019,-382,-8044,-443,-8003,-435,-7962,-445,-7921,-496,-7864,-455,-7845,-387,-7784,-300,-7664,-261,-7554,-156,-7524,-91,-7537,-15,-7444,-53,-7412,-100,-7366,-126,-7307,-231,-7233,-244,-7178,-217,-7141,-234,-7081,-226,-7005,-272,-7069,-374,-6989,-430,-6989,-430],[-7537,-15,-7580,9,-7629,42,-7742,39,-7767,83,-7886,138,-7886,138],[-7788,722,-7775,771,-7724,794,-7747,852,-7735,867],[-7133,1178,-7197,1161,-7223,1111,-7261,1082,-7291,1045,-7303,974,-7331,915,-7279,908,-7266,863,-7236,800,-7245,742,-7196,699,-7067,709,-7009,696,-6939,610,-6899,621,-6827,615,-6770,627,-6752,556,-6774,522,-6782,450,-6762,384,-6734,354,-6781,282,-6745,260,-6718,225,-6688,125,-6688,125],[-8296,822,-8283,863,-8293,907,-8293,948,-8255,957],[-8571,1109,-8490,1095,-8435,1100,-8389,1073,-8366,1094],[-8732,1298,-8688,1326,-8676,1375,-8631,1377,-8580,1384,-8516,1436,-8492,1479,-8445,1462,-8398,1475,-8349,1502,-8315,1500],[-8779,1338,-8772,1378,-8851,1385,-8884,1414,-8935,1442,-8923,1487,-8868,1535,-8822,1573,-8822,1573],[-9010,1374,-8972,1413,-8935,1442,-8935,1442],[-8914,1781,-8915,1702,-8923,1589,-8893,1589],[-5976,837,-6055,778,-6030,704,-6116,670,-6114,623,-6073,520,-6073,520],[-5715,597,-5731,507,-5792,481,-5805,406,-5760,333,-5715,277,-5654,190,-5654,190],[-5396,576,-5448,490,-5440,421,-5401,362,-5418,319,-5427,273,-5452,231,-5452,231],[251,5115,312,5078,359,5038,429,4991,480,4999,568,4953,619,4946,666,4920,810,4902,759,4833,747,4762,674,4754,604,4673,602,4627,650,4643,684,4599,710,4533,675,4503,701,4425,755,4413,744,4369,744,4369],[299,4247,183,4234,70,4280,34,4258,-150,4303,-190,4342,-190,4342],[2943,-2209,2879,-2164,2802,-2149,2773,-2085,2730,-2039,2616,-1929,2585,-1871,2526,-1774,2638,-1785,2705,-1794,2760,-1729,2847,-1647,2895,-1604,2952,-1565,3027,-1551,3117,-1586,3164,-1607,3233,-1639,3285,-1671,3285,-1798,3265,-1867,3261,-1942,3266,-2031,3224,-2112,3119,-2225,3119,-2225],[1990,-2477,1990,-2185,2088,-2181,2091,-1825,2166,-1822,2320,-1787,2358,-1828,2422,-1789,2508,-1766,2526,-1774],[1173,-1730,1222,-1711,1281,-1694,1346,-1697,1406,-1742,1826,-1731,1896,-1779,2138,-1793,2321,-1752,2404,-1730,2468,-1735,2508,-1758,2508,-1766],[-1646,1614,-1612,1646,-1562,1637,-1514,1659,-1458,1660,-1410,1630,-1344,1604,-1283,1530,-1217,1462,-1212,1399,-1193,1342,-1155,1314,-1151,1244,-1220,1247,-1322,1258,-1370,1259,-1555,1263,-1615,1255,-1668,1239,-1668,1239],[-1684,1315,-1593,1313,-1551,1328,-1514,1351,-1471,1330,-1428,1328,-1384,1351,-1438,1363,-1508,1388,-1563,1362,-1671,1360,-1671,1360],[-1217,1462,-1167,1539,-1065,1513,-1009,1533,-955,1549,-554,1550,-532,1620,-597,2064,-645,2496,-492,2497,-155,2279,182,2061,206,2014,268,1986,315,1969,316,1906,427,1916,427,1685,372,1618,364,1557,275,1541,138,1532,102,1497,38,1493,-26,1492,-107,1497,-200,1456,-297,1380,-352,1334,-401,1347,-443,1254,-522,1171,-547,1095,-541,1037,-582,1022,-620,1052,-667,1043,-762,1015,-803,1021,-834,1049,-841,1091,-838,1139,-879,1181,-913,1231,-957,1219,-1016,1184,-1059,1192,-1104,1221,-1146,1208,-1151,1244],[-869,2740,-492,2497,-492,2497],[187,614,162,683,167,913,142,983,108,1018,77,1047,90,1100,145,1155,194,1164,249,1223,361,1166,380,1073,360,1033,322,944,291,914,272,851,275,787,269,626,269,626],[1450,1286,1418,1248,1332,1356,1230,1304,1153,1333,1099,1339,1011,1328,952,1285,902,1283,780,1334,733,1310,682,1311,645,1349,544,1387,437,1375,397,1296,368,1255,361,1166,361,1166],[215,1194,218,1263,102,1285,99,1334,43,1399,30,1444,38,1493,38,1493],[427,1916,568,1960,857,2157,1200,2347,1358,2304,1414,2249,1485,2286,1485,2286],[1418,1248,1458,1209,1442,1157,1357,1080,1331,1016,1317,964,1275,872,1222,831,1207,780,1184,740,1175,698,1106,664,1050,706,952,645,876,548,850,477,850,477],[1528,742,1478,641,1446,545,1456,503,1495,421,1541,333,1586,301,1591,256,1594,173,1515,196,1434,223,1308,227,1236,219,1175,233,1128,226,965,228,965,228],[106,593,84,628,57,691,49,741,71,831,46,868,37,947,37,1019,-5,1071,90,1100,90,1100],[-286,500,-325,625,-298,738,-256,822,-283,964,-296,1039,-294,1096,-120,1101,-76,1094,2,1102,2,1102],[-541,1037,-496,1015,-433,961,-398,986,-351,990,-283,964,-283,964],[-771,436,-763,519,-757,571,-799,613,-860,647,-839,691,-849,740,-822,812,-783,858,-808,938,-831,979,-803,1021,-803,1021],[-844,769,-893,731,-941,753,-934,793,-975,854,-1023,841,-1050,872,-1062,927,-1084,969,-1112,1005,-1192,1005,-1243,984,-1271,934,-1325,890,-1325,890],[-1513,1104,-1469,1153,-1412,1168,-1374,1181,-1372,1225,-1370,1259],[-1144,679,-1115,740,-1069,794,-1023,841,-1023,841],[1845,350,1781,356,1713,373,1654,320,1601,227,1601,227],[2457,823,2512,783,2580,698,2621,655,2647,595,2721,555,2737,523],[1299,-478,1262,-444,1191,-504,1191,-504],[1109,-398,1186,-343,1148,-277,1182,-251,1249,-239,1258,-195,1311,-243,1399,-247,1430,-200,1443,-133,1432,-55,1384,4,1428,120,1328,131,1300,183,1308,227,1308,227],[949,101,1128,106,1128,226,1128,226],[3276,-923,3323,-968,3349,-1053,3311,-1161,3331,-1244,3299,-1278,3269,-1371,3322,-1397,3018,-1480,3027,-1551,3027,-1551],[2321,-1752,2256,-1690,2189,-1608,2193,-1290,2402,-1291,2408,-1219,2390,-1172,2402,-1124,2391,-1093],[3456,-1152,3428,-1228,3456,-1358,3527,-1389,3569,-1461,3577,-1590,3534,-1611,3503,-1680,3438,-1618,3431,-1548,3452,-1501,3446,-1461,3407,-1436,3322,-1397,3322,-1397],[3207,-2673,3198,-2629,3184,-2584,3184,-2584],[2903,-284,2963,-292,2994,-235,3047,-241,3047,-241],[3513,3309,3555,3326,3584,3287,3554,3239,3498,3187,3493,3135,3540,3149,3492,2950,3427,3122,3427,3122],[3600,3465,3645,3459,3661,3420,3607,3382,3582,3328,3582,3328],[3554,3239,3554,3178,3540,3149],[1149,3314,1143,3237,1095,3208,1064,3176,995,3138,1006,3096,997,3054,948,3031,906,3210,844,3251,761,3334,753,3410,814,3466,838,3548,822,3643,842,3695,842,3695],[-867,2766,-867,2884,-706,2958,-606,2973,-524,3e3,-486,3050,-369,3090,-365,3164,-307,3172,-262,3209,-131,3226,-113,3265,-173,3392,-179,3453,-217,3517,-217,3517],[948,3031,980,2942,986,2896,968,2814,976,2769,963,2714,971,2651,932,2609,991,2537,995,2494,1031,2438,1077,2456,1156,2410,1200,2347,1200,2347],[3572,3271,3683,3231,3879,3338,3920,3216,3700,3151,3800,3051,3750,3e3,3674,2987,3650,2951,3607,2920,3495,2936,3495,2936],[5607,2606,5626,2571],[5640,2493,5589,2492,5580,2427,5553,2393,5553,2353,5523,2311,5521,2271,5200,2300,5162,2401,5158,2424],[5139,2463,5081,2475,5081,2475],[4842,2855,4771,2853,4746,2900,4657,2910,4730,3006,4798,2998,4798,2998],[3879,3338,4101,3442,4138,3563,4129,3636,4184,3661,4235,3723,4278,3739,4394,3726,4429,3700,4477,3717,4542,3598,4608,3568,4615,3509,4565,3475,4542,3397,4611,3302,4734,3247,4785,3171,4768,3098,4802,3045,4857,2993,4857,2993],[4657,2910,4471,2918,4189,3119,4040,3189,3920,3216,3920,3216],[5311,1665,5278,1735,5200,1900,5500,2e3,5567,2200,5521,2271,5521,2271],[10258,1219,10235,1339,10299,1423,10428,1442,10522,1427,10604,1388,10650,1457,10738,1420,10761,1354,10749,1234,10581,1157,10625,1096,10520,1089,10433,1049,10433,1049],[10214,622,10181,581,10116,569,10108,621,10026,664,10009,646],[9855,993,9904,1096,9959,1189,9920,1280,9921,1327,9910,1383,9843,1462,9819,1512,9890,1618,9850,1684,9786,1757,9738,1845,9780,1863,9825,1971,9896,1975,9954,2019,10012,2042,10055,2011,10060,1951,10128,1946,10104,1841,10106,1751,10211,1811,10300,1796,10320,1831,10396,1824,10472,1743,10478,1644,10559,1557,10554,1472,10522,1427,10522,1427],[10012,2042,10033,2079,10118,2144,10180,2117,10165,2232,10217,2246,10275,2168,10320,2077,10444,2076,10482,1989,10418,1962,10390,1927,10509,1867,10593,1748,10656,1660,10731,1591,10756,1520,10738,1420,10738,1420],[9237,2067,9230,2148,9267,2204,9317,2228,9306,2270,9329,2304,9333,2408,9411,2385,9455,2467,9460,2516,9515,2600,9513,2657,9642,2726,9713,2708,9705,2770,9733,2826,9791,2834,9825,2775,9868,2751,9871,2674,9867,2592,9772,2508,9761,2390,9866,2406,9890,2314,9953,2295,9924,2212,9998,2174,10042,2156,10115,2185,10118,2144,10118,2144],[10217,2246,10271,2271,10350,2270,10448,2282,10533,2335,10581,2298,10672,2279,10657,2222,10704,2181,10805,2155,10805,2155],[12835,3861,12778,3830,12707,3826,12668,3781,12624,3784,12618,3775],[12426,3993,12508,4057,12618,4111,12687,4182,12734,4150,12821,4147,12805,4199,12960,4242,13e3,4298,13064,4240,13064,4240],[11668,4989,11619,4913,11548,4814,11574,4773,11631,4785,11729,4770,11806,4807,11887,4775,11977,4705,11887,4680,11742,4667,11672,4639,11598,4573,11446,4534,11346,4481,11243,4501,11187,4510,11135,4446,11167,4407,11113,4341,11041,4287,10924,4252,10774,4248,10613,4214,10496,4160,10452,4191,10331,4191,10183,4251,10085,4266,9952,4252,9745,4275,9635,4273,9576,4332,9531,4424,9469,4435,9348,4498,9213,4512,9095,4529,9059,4572,9097,4689,9028,4769,8885,4807,8802,4860,8775,4930,8775,4930],[9267,2204,9214,2363,9171,2299,9116,2350,9147,2407,9191,2413,9238,2498,9180,2515,9087,2513,8992,2527,8983,2596,8935,2602,8856,2645,8821,2577,8893,2524,8831,2487,8808,2450,8870,2423,8853,2363,8888,2288,8903,2206,8903,2206],[6818,2369,6884,2436,7104,2436,7084,2521,7028,2572,7017,2649,6951,2694,7062,2799,7178,2791,7282,2896,7345,2998,7442,3098,7441,3169,7526,3227,7445,3277,7410,3344,7375,3432,7424,3475,7576,3451,7687,3465,7784,3549,7891,3432,7881,3351,7921,3299,7918,3248,7846,3262,7874,3152,7972,3088,8111,3018,8048,2973,8009,2879,8106,2842,8200,2793,8330,2736,8467,2724,8525,2673,8602,2663,8723,2640,8806,2641,8817,2681,8804,2745,8812,2788,8873,2809,8881,2730,8974,2672,9037,2688,9122,2681,9203,2684,9211,2745,9170,2777,9250,2790,9341,2864,9457,2928,9541,2903,9612,2945,9659,2883,9625,2841,9733,2826,9733,2826],[8881,2730,8948,2804,9002,2830,9073,2806,9126,2804,9170,2777,9170,2777],[8111,3018,8152,3042,8233,3011,8334,2946,8390,2932,8424,2884,8501,2864,8582,2820,8695,2797,8812,2788,8812,2788],[6150,2508,6188,2624,6332,2676,6323,2722,6275,2738,6273,2826,6177,2870,6137,2930,6087,2983,6255,2932,6355,2947,6415,2934,6505,2947,6635,2989,6638,3074,6694,3130,6768,3130,6856,3171,6932,3190,6926,3250,6969,3311,7032,3336,6993,3402,7088,3399,7116,3435,7161,3515,7150,3565,7126,3607,7185,3651,7292,3672,7407,3684,7458,3702,7516,3713,7590,3667,7619,3590,7784,3549,7784,3549],[6783,3715,6886,3734,6952,3761,7012,3759,7038,3814,7081,3849,7135,3826,7154,3791,7145,3707,7184,3674,7219,3695,7264,3705,7326,3750,7395,3742,7498,3742,7516,3713],[6087,2983,6178,3074,6170,3138,6094,3155,6086,3218,6054,3298,6096,3353,6053,3368,6080,3440,6121,3565,6223,3527,6298,3540,6319,3586,6398,3601,6455,3631,6474,3711,6559,3730,6622,3739,6652,3736],[7101,4024,7065,3994,6956,4010,6946,3953,7055,3960,7178,3928,7368,3943,7393,3851,7486,3838,7498,3742,7498,3742],[8026,4235,7854,4158,7819,4119,7691,4107,7653,4043,7547,4056,7478,4037,7382,3989,7368,3943,7368,3943],[6121,3565,6112,3649,6038,3653,5923,3741,5844,3752,5733,3803,5662,3812,5618,3794,5551,3796,5480,3739,5392,3720,5392,3720],[4477,3717,4422,3797,4411,3943,4479,3971,4495,3934,4546,3887,4614,3874,4768,3951,4835,3929,4801,3879,4863,3827,4888,3832],[3615,3582,3669,3626,3674,3682,3817,3690,3870,3671,3952,3672,4068,3709,4121,3707,4235,3723,4235,3723],[4614,3874,4574,3932,4530,3947,4479,3971,4440,4e3,4366,4025,4375,4074,4497,4125,4556,4081,4589,4022,4561,3990,4604,3963,4648,3946,4651,3877,4651,3877],[2064,6911,2198,6862,2354,6794,2357,6640,2390,6601,2390,6601],[3179,5210,3093,5204,3056,5132,3016,5142,2926,5137,2862,5143,2824,5157,2746,5159,2634,5183,2533,5191,2455,5189,2401,5162,2353,5158,2351,5202,2320,5249,2380,5269,2353,5347,2348,5391,2445,5391,2554,5428,2577,5485,2659,5517,2649,5561,2710,5578,2818,5617,2818,5617],[2960,4529,2915,4546,2868,4530,2823,4549,2866,4594,2894,4626,2976,4635,2956,4693,2941,4735,2912,4785,2867,4812,2826,4816,2752,4847,2686,4837,2620,4822,2521,4789,2440,4798,2376,4799,2314,4810,2271,4788,2208,4842,2228,4883,2278,4903,2252,4948,2343,5031,2392,5043,2353,5158,2353,5158],[2256,4909,2161,4947,2089,4933,2042,4943,1982,4922,1932,4957,1891,4944,1839,4999,1765,5005,1687,5047,1618,5042,1549,5078,1502,5111,1461,5175,1444,5263,1407,5298,1412,5376,1412,5376],[2273,5433,2324,5422,2348,5391],[2271,4788,2210,4767,2163,4699,2102,4632,2022,4613,1960,4617,1883,4591,1846,4576,1763,4595,1688,4638,1637,4684,1620,4685],[1698,4812,1690,4772,1634,4771,1620,4685,1514,4666,1463,4643,1381,4651,1238,4677,1215,4711,1117,4694,1044,4689,993,4692,948,4710,960,4752,1040,4730,1142,4752,1214,4770,1262,4767,1303,4764,1288,4829,1360,4888,1434,4856,1490,4896,1603,4873,1650,4879,1696,4860,1698,4812,1749,4787,1870,4788,1918,4811,1966,4827,2024,4833,2080,4862,2187,4832,2208,4842],[2823,4549,2805,4595,2816,4637,2813,4681,2755,4741,2723,4783,2692,4812,2662,4822],[2856,4371,2797,4381,2724,4418,2607,4394,2557,4369,2410,4374,2333,4390,2266,4424,2246,4470,2156,4477,2148,4518,2087,4542,2022,4613,2022,4613],[2105,5603,2220,5634,2388,5627,2486,5637,2553,5610,2649,5561,2649,5561],[2431,5779,2517,5797,2560,5785,2646,5748,2729,5747,2729,5747],[1502,5111,1457,5100,1406,5093,1334,5073,1297,5048,1224,5027,1252,4955,1303,4931,1360,4888,1360,4888],[960,4752,852,4783,747,4762,747,4762],[619,4946,624,4990,616,5080,599,5185,659,5185,684,5223,709,5314,691,5348],[853,5496,928,5483,992,5498,992,5498],[2800,4201,2714,4214,2612,4183,2611,4133,2520,4123,2449,4158,2369,4131,2295,4134,2288,4200,2238,4232,2261,4290,2298,4321,2250,4364,2266,4424,2266,4424],[2612,4183,2660,4156,2629,4094,2606,4082],[2015,3963,2062,4011,2100,4058,2167,4093,2206,4115,2260,4113,2295,4134,2295,4134],[4155,4154,4262,4158,4358,4109,4358,4109],[1937,4188,1974,4269,2028,4232,2059,4186,2060,4109,2102,4084,2102,4084],[1883,4591,1907,4552,1939,4524,1901,4486,1855,4508,1786,4507,1700,4523,1653,4521,1596,4523,1575,4482,1624,4435,1691,4367,1730,4345,1767,4303,1856,4265,1845,4248],[1371,4550,1441,4547,1493,4547,1532,4573,1577,4624,1657,4650,1657,4650],[1044,4689,1036,4648,992,4631,918,4644,897,4604,849,4600,776,4582,727,4578,684,4599,684,4599],[568,4953,578,5009,604,5013],[331,5135,405,5127,497,5147,561,5104,616,5080,616,5080],[-903,4188,-867,4214,-826,4228,-801,4179,-742,4179,-667,4188,-639,4138,-685,4111,-686,4033,-707,3971,-750,3963,-710,3903,-737,3837,-703,3808,-754,3743,-745,3710],[-757,5513,-737,5460,-757,5406,-695,5407,-620,5387,-620,5387],[1381,4651,1370,4602,1394,4559,1394,4559],[4497,4125,4596,4112,4650,4106,4615,4172,4641,4186],[11421,453,11466,401,11487,435,11535,432,11540,495,11545,545,11545,545],[1696,4860,1754,4880,1791,4900,1840,4931,1885,4950,1885,4950],[4308,1270,4235,1254,4201,1287,4160,1345,4115,1377,4090,1412,4003,1452,3934,1453,3851,1451,3791,1496,3759,1421,3643,1442,3643,1442],[4278,1635,4322,1667,4312,1709,4338,1758,4379,1732,4522,1743,4637,1723,4700,1695,4747,1712,4818,1817,4912,1862,5200,1900,5200,1900],[3398,3506,3353,3504,3292,3509,3273,3514],[2500,2200,2500,2568,2500,2924,2470,3004,2496,3066,2480,3109,2517,3157,2517,3157],[3530,551,3471,659,3425,683,3408,723,3357,771,3295,778,3329,836,3382,838,3398,869],[4235,1254,4200,1210,4166,1163,4176,1105,4231,1103,4278,1093,4256,1057,4293,1002,4330,954,4368,918,4695,800,4779,800,4779,800],[4314,1146,4278,1093,4278,1093],[3042,-114,2982,-144,2958,-134],[3083,351,3125,378,3188,356,3269,379,3339,379,3400,425,3400,425],[1901,4486,1912,4442,1960,4404,1945,4357,1903,4343,1856,4265,1856,4265],[2059,4186,2135,4221,2192,4230,2238,4232,2238,4232],[2158,4225,2177,4268,2127,4291,2081,4327,2050,4288,1996,4311,1949,4335,1922,4352],[2026,4281,2007,4259]]};var{V:Xr,sm:Xt,mix:qo,clamp:hu,mat:au}=Ht,Ei=(i,e,t=1)=>{let n=i*Math.PI/180,s=e*Math.PI/180;return Xr(Math.cos(n)*Math.sin(s),Math.sin(n),Math.cos(n)*Math.cos(s)).multiplyScalar(t)},uu=(i,e,t)=>{let n=i.angleTo(e);return n<1e-4?i.clone():i.clone().multiplyScalar(Math.sin((1-t)*n)/Math.sin(n)).addScaledVector(e,Math.sin(t*n)/Math.sin(n))},Ud=(i,e,t)=>{class n extends yn{getPoint(r){return r=hu(r),uu(i,e,r).multiplyScalar(1.012+t*Math.pow(Math.sin(Math.PI*r),1.2))}}return new n};function cu(i,e,t,n){let s=gt(512,320,o=>{o.fillStyle=n,o.beginPath(),o.roundRect(12,12,488,232,70),o.fill(),o.beginPath(),o.moveTo(120,230),o.lineTo(96,308),o.lineTo(214,236),o.fill(),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font='700 124px "Exo 2","Trebuchet MS",sans-serif',o.fillText(i,256,112),o.font="500 40px Poppins,sans-serif",o.fillText(e,256,198)}),r=new ln(new xn({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));return r.userData.k=[.24,.15],r}function lu(i){let e=new rt,t=gt(640,140,r=>{r.font='600 62px "Exo 2",sans-serif';let o=r.measureText(i).width+80;r.fillStyle="#133838e8",r.beginPath(),r.roundRect(320-o/2,16,o,100,50),r.fill(),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.fillText(i,320,68)}),n=new ln(new xn({map:t,transparent:!0,depthWrite:!1,toneMapped:!1})),s=new ln(_n("#ffc45c").material);return e.add(s,n),e.userData={s:n,p:s},e}var eg=()=>{let i="#1b4d4d",e="#E2AE53",{pinta:t,mt:n}=Ht;return Vt([t(new Re(.42,.36,.32,24),i,n(0,-.2)),t(new _e(1.15,.07,1.15),i,n(0,0,0,0,.785)),t(new Re(.015,.015,.5,6),e,n(.62,-.25)),t(new kt(.07,.2,10),e,n(.62,-.55)),t(new Qe(.05,10,8),e,n(0,.05)),t(new _e(.62,.015,.02),e,n(.31,.045))])},tg=()=>{let i=[],{pinta:e,mt:t}=Ht;for(let n of[1,-1]){let s=(r,o,a=0)=>t(0,0,0,0,0,.22*n).multiply(t(r*n,o,a));i.push(e(new _e(.62,.05,.85),"#E2AE53",s(.3,-.05)),e(new _e(.56,.09,.77),"#fbfaf5",s(.29,.01)));for(let r=0;r<5;r++)i.push(e(new _e(.38,.006,.03),"#5a8f88",s(.3,.06,-.27+r*.13)))}return Vt(i)},ng=()=>{let{pinta:i,mt:e}=Ht;return Vt([i(new _e(1,.62,.36),"#f3f4f2"),i(new _e(1.01,.22,.37),"#205B5B",e(0,-.05)),i(new Re(.23,.25,.24,28),"#1b2a2e",e(0,0,.26,1.571)),i(new qt(.2,.035,8,28),"#E2AE53",e(0,0,.38)),i(new Re(.15,.15,.03,24),"#4d8ea6",e(0,0,.37,1.571)),i(new _e(.3,.14,.22),"#1b2a2e",e(0,.36))])},ig=()=>{let i=gt(360,500,s=>{s.fillStyle="#143f52",s.fillRect(0,0,360,500),s.strokeStyle=s.fillStyle="#E2AE53",s.lineWidth=7,s.beginPath(),s.arc(180,235,78,0,7),s.stroke(),s.beginPath(),s.ellipse(180,235,33,78,0,0,7),s.stroke(),s.beginPath(),s.moveTo(102,235),s.lineTo(258,235),s.stroke(),s.textAlign="center",s.font="600 42px Poppins,sans-serif",s.fillText("PASSPORT",180,415)}),e=au("#fff",{map:i,roughness:.6}),t=au("#143f52"),n=au("#f3f0e6");return new Pe(new _e(.72,1,.09),[t,n,n,n,e,e])};function Nd(i,[e,t,n,s],r){let a=Math.round(1400*(s-n)/(t-e)*1.18),c=d=>(d-e)/(t-e)*1400,l=d=>(s-d)/(s-n)*a,u=gt(1400,a,d=>{let y=()=>{d.beginPath();for(let v of i){for(let M=0;M<v.length;M+=2)M?d.lineTo(c(v[M]/100),l(v[M+1]/100)):d.moveTo(c(v[0]/100),l(v[1]/100));d.closePath()}};d.save(),y(),d.clip(),r(d,1400,a),d.restore(),y(),d.lineJoin="round",d.strokeStyle="#ffe2a0",d.lineWidth=7,d.stroke()}),h=44,p=30,f=[],g=[],x=[];for(let d=0;d<=p;d++)for(let y=0;y<=h;y++){let v=Ei(qo(n,s,d/p),qo(e,t,y/h),1.0035);if(f.push(v.x,v.y,v.z),g.push(y/h,d/p),y<h&&d<p){let M=d*(h+1)+y;x.push(M,M+1,M+h+1,M+1,M+h+2,M+h+1)}}let m=new it;return m.setAttribute("position",new Oe(f,3)),m.setAttribute("uv",new Oe(g,2)),m.setIndex(x),m.computeVertexNormals(),new Pe(m,new st({map:u,transparent:!0,opacity:0,depthWrite:!1,roughness:1,emissive:"#fff",emissiveMap:u,emissiveIntensity:.32}))}var sg=(i,e,t)=>{for(let r=0;r<13;r++)i.fillStyle=r%2?"#fff":"#B22234",i.fillRect(0,r*t/13,e,t/13+1);let n=e*.42,s=t*7/13;i.fillStyle="#2f3266",i.fillRect(0,0,n,s),i.fillStyle="#fff";for(let r=0;r<9;r++)for(let o=0;o<(r%2?5:6);o++){let a=n*(o*2+1+r%2)/12,c=s*(r+1)/10;i.beginPath();for(let l=0;l<10;l++){let u=-1.5708+l*.6283,h=l%2?6.5:16;i.lineTo(a+Math.cos(u)*h,c+Math.sin(u)*h)}i.fill()}},rg=(i,e,t)=>{i.fillStyle="#0a9a48",i.fillRect(0,0,e,t),i.fillStyle="#ffdf22",i.beginPath(),i.moveTo(e*.5,t*.1),i.lineTo(e*.93,t*.48),i.lineTo(e*.5,t*.86),i.lineTo(e*.07,t*.48),i.fill(),i.fillStyle="#123a86",i.beginPath(),i.arc(e*.5,t*.48,t*.17,0,7),i.fill(),i.strokeStyle="#fff",i.lineWidth=t*.028,i.save(),i.clip(),i.beginPath(),i.arc(e*.42,t*.86,t*.4,-2.2,-.6),i.stroke(),i.restore()};function Bd(i,e){let t=new cn;t.background=new Be("#06151b"),t.add(new ni("#e8f3f6","#23404a",1.5));let n=new gi("#fff3dc",2.6),s=Xr(-.75,.42,.55).normalize();n.position.copy(s).multiplyScalar(5),t.add(n);{let B=[],J=[],O=Yi(7);for(let ae=0;ae<1500;ae++){let de=Xr(O()-.5,O()-.5,O()-.5).normalize().multiplyScalar(26+O()*8);B.push(de.x,de.y,de.z);let pe=.25+O()**4*.75;J.push(pe,pe,pe*1.05)}let W=new it;W.setAttribute("position",new Oe(B,3)),W.setAttribute("color",new Oe(J,3)),t.add(new ds(W,new ki({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let r=new gi("#ffffff",1.7);t.add(r,r.target);let o=new tt,a=new rt;t.add(a);let c={d:{value:e.dia},w:{value:e.agua},n:{value:e.nuvens},s:{value:s},g:{value:0},pt:{value:0}},l=new Pe(new Qe(1,128,80),new Gt({uniforms:c,vertexShader:"varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Ft+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;void main(){vec3 c=texture2D(d,u).rgb;float a=smoothstep(.35,.75,texture2D(w,u).r);vec3 V=normalize(cameraPosition-W),M=normalize(N);
  c=pow(c,vec3(.8))*1.75;float ruga=fbm(u*vec2(900.,450.))*.6+fbm(u*vec2(2600.,1300.))*.4;c*=mix(1.,.72+.56*ruga,(1.-a)*pt*.75);c=mix(c,vec3(.018,.12,.2)+c*vec3(.42,.72,.86),a*.88);
  float dn=dot(M,s),l=smoothstep(-.25,.75,dn);vec3 o=c*(.2+.98*l);o*=1.-.34*texture2D(n,u+vec2(-.0016,.001)).r*g;vec3 H=normalize(s+V);o+=vec3(1.,.9,.7)*a*pow(max(dot(M,H),0.),400.)*.0;
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));l.rotation.y=-Math.PI/2,a.add(l);let u=new Pe(new Qe(1.011,96,60),new st({color:"#fff",alphaMap:e.nuvens,transparent:!0,depthWrite:!1,roughness:1}));u.rotation.y=-Math.PI/2,a.add(u),a.add(new Pe(new Qe(1.14,64,40),new Gt({transparent:!0,side:Yt,depthWrite:!1,blending:Xi,uniforms:{s:{value:s}},vertexShader:"varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}"})));let h=(B,J,O)=>{let W=[];for(let pe of B)for(let we=0;we<pe.length-2;we+=2){let Ne=Ei(pe[we+1]/100,pe[we]/100,O),D=Ei(pe[we+3]/100,pe[we+2]/100,O);W.push(Ne.x,Ne.y,Ne.z,D.x,D.y,D.z)}let ae=new it;ae.setAttribute("position",new Oe(W,3));let de=new yo(ae,new Cr({color:J,transparent:!0,opacity:.4,depthWrite:!1}));return a.add(de),de},p=h(Xo.fr,"#fff3d6",1.0025),f=h(Xo.st,"#fff",1.0045),g=Nd(Xo.us,[-125.5,-66,24,50],sg),x=Nd(Xo.br,[-74.5,-34,-34.2,5.6],rg);a.add(g,x);let m=Ei(-22.9,-43.2),d=Ei(40.7,-73.9),y=Ud(m,d,.13),v=280,M=new bn(y,v,.0032,8),A=new Pe(M,new Vn({color:"#ffc65e",toneMapped:!1}));a.add(A);let T={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]},R=[[-23.5,-46.6,"S\xE3o Paulo","BOS"],[4.7,-74,"Bogot\xE1","MIA"],[38.7,-9.1,"Lisboa","BOS"],[-8.8,13.2,"Luanda","NY"],[19.4,-99.1,"Ciudad de M\xE9xico","HOU"],[40.4,-3.7,"Madrid","MIA"],[-12,-77,"Lima","HOU"],[6.5,3.4,"Lagos","NY"],[51.5,-.1,"London","CHI"],[-34.6,-58.4,"Buenos Aires","MIA"],[14.7,-17.4,"Dakar","NY"],[48.9,2.3,"Paris","NY"],[10.5,-66.9,"Caracas","MIA"],[-1.3,36.8,"Nairobi","BOS"],[-33.4,-70.6,"Santiago","LA"],[41.9,12.5,"Roma","CHI"],[18.5,-69.9,"Santo Domingo","NY"],[33.6,-7.6,"Casablanca","BOS"],[-16.5,-68.1,"La Paz","HOU"],[52.5,13.4,"Berlin","NY"],[-33.9,18.4,"Cape Town","MIA"],[30,31.2,"Cairo","NY"]],w=.85,S=R.length*w,{pinta:_,mt:P}=Ht,z=(B,J)=>{let O=[];for(let ae of[1,-1])for(let de of ae>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])O.push(B[de][0]*ae,B[de][1],B[de][2]);let W=new it;return W.setAttribute("position",new Oe(O,3)),W.setAttribute("uv",new Oe(new Float32Array(O.length/3*2),2)),_(W,J)},X=Vt([_(new Dn(.14,1.75,6,14).rotateX(Math.PI/2),"#ffffff"),z([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],"#eef2f2"),z([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],"#eef2f2"),_(new _e(.03,.42,.26),"#E2AE53",P(0,.28,-.93,-.5)),_(new Re(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",P(.36,-.12,.12)),_(new Re(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",P(-.36,-.12,.12))],{side:ht,roughness:.4,emissive:"#ffffff",emissiveIntensity:.12}),G=R.map(([B,J,O,W],ae)=>{let de=Ei(B,J),pe=Ei(...T[W]),we=de.angleTo(pe),Ne=Ud(de,pe,.05+we*.2),D=ae%3===1?"#a9f0dc":ae%3===2?"#ffffff":"#ffc65e",q=new Pe(new bn(Ne,80,.0042,6),new Gt({transparent:!0,depthWrite:!1,uniforms:{h:{value:0},o:{value:0},c:{value:new Be(D)}},vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));
#include <colorspace_fragment>
}`})),Z=new Pe(X.geometry,X.material),Q=lu(O);return Q.position.copy(de).multiplyScalar(1.006),a.add(q,Z,Q),{c:Ne,m:q,av:Z,et:Q,dur:3.6+we*2.6}});function ee(B,J){G.forEach((O,W)=>{let ae=B-W*w,de=ae<0?-1:ae%S,pe=de>=0&&de<O.dur+1.6;if(O.m.visible=O.av.visible=O.et.visible=pe,!pe)return;let we=Xt(0,1,de/O.dur)*.5+hu(de/O.dur)*.5,Ne=O.c.getPoint(we),D=O.c.getPoint(Math.min(1,we+.01)).sub(O.c.getPoint(Math.max(0,we-.01))).normalize(),q=Ne.clone().normalize(),Z=q.clone().addScaledVector(D,-q.dot(D)).normalize(),Q=D.clone().cross(Z);O.m.material.uniforms.h.value=we,O.m.material.uniforms.o.value=1-Xt(O.dur,O.dur+1.6,de),O.av.position.copy(Ne),o.makeBasis(Q.negate(),Z,D),O.av.quaternion.setFromRotationMatrix(o),O.av.scale.setScalar(.058*Xt(0,.5,de)*(1-Xt(O.dur-.25,O.dur+.15,de))+1e-4);let ue=O.et.position.clone().normalize(),be=Xt(.12,.4,ue.dot(J.position.clone().normalize())),xe=Xt(0,.35,de)*(1-Xt(1.9,2.6,de))*be,Ee=J.position.distanceTo(O.et.position);O.et.visible=xe>.01,O.et.userData.s.scale.set(.215*Ee,.047*Ee,1),O.et.userData.s.position.copy(ue).multiplyScalar(.036*Ee),O.et.userData.s.material.opacity=xe,O.et.userData.p.scale.setScalar(.06*Ee*xe)})}let te=lu("Rio de Janeiro"),Y=lu("Nova York");te.position.copy(m).multiplyScalar(1.006),Y.position.copy(d).multiplyScalar(1.006),a.add(te,Y);let N=Xn();a.add(N);let k=(B,J,O)=>{let W=y.getPoint(B),ae=y.getPoint(Math.min(1,B+.01)).sub(W).normalize(),de=W.clone().normalize(),pe=ae.clone().cross(de).normalize();return W.addScaledVector(pe,J).addScaledVector(de,O)},ie=()=>innerWidth/innerHeight<.8,ge=[[cu("Ol\xE1","portugu\xEAs","#fff","#205B5B"),.24,-.17,.07,1],[ig(),.3,.17,.02,.1],[cu("Hola","espa\xF1ol","#133838","#E2AE53"),.42,.19,.07,1],[tg(),.48,-.17,.02,.1],[ng(),.57,.17,.01,.09],[cu("Hello","English","#133838","#fff"),.66,-.19,.07,1],[eg(),.73,.16,.03,.1]].map(([B,J,O,W,ae])=>{a.add(B);let de=pe=>B.position.copy(k(J,O*pe,W));return de(1),{m:B,t:J,e:ae,poe:de,q:new zt().setFromUnitVectors(Xr(0,1,0),B.position.clone().normalize())}}),De=B=>{let J=y.getPoint(B),O=y.getPoint(Math.min(1,B+.004)).sub(y.getPoint(Math.max(0,B-.004))).normalize(),W=J.clone().normalize(),ae=W.clone().addScaledVector(O,-W.dot(O)).normalize();return{p:J,f:O,r:W,up:ae,s:O.clone().cross(ae).normalize()}},Te=Ei(39.5,-90,1);return{S:t,tamanho(){ge.forEach(B=>B.poe(ie()?.56:1))},quadro(B,J,O,W=0,ae=0,de=0){let pe=.05+.93*(Xt(0,5.7,B)*.45+hu(B/5.7)*.55),{p:we,f:Ne,r:D,up:q,s:Z}=De(pe);M.setDrawRange(0,Math.floor(v*pe)*48),N.visible=W<.02,N.position.copy(we),o.makeBasis(Z.clone().negate(),q,Ne),N.quaternion.setFromRotationMatrix(o),N.rotateZ(Math.sin(B*1.2)*.12),N.scale.setScalar(.055*(ie()?.85:1)),N.userData.estado(O,{});for(let U of ge){let F=Xt(U.t-.17,U.t-.08,pe)*(1-Xt(U.t+.015,U.t+.07,pe))*(1-W),re=Math.max(1e-4,(ie()?.7:1)*F);U.m.isSprite?U.m.scale.set(U.m.userData.k[0]*re,U.m.userData.k[1]*re,1):(U.m.scale.setScalar(U.e*re),U.m.quaternion.copy(U.q),U.m.rotateY(O*.7+U.t*9),U.m.rotateX(.35)),U.m.visible=F>.001}let Q=we.clone().addScaledVector(Ne,-.44).addScaledVector(D,.29).addScaledVector(Z,-.08),ue=Ei(24,-81,1.62),be=Xt(3.5,5.6,B),xe=Q.lerp(ue,be),Ee=innerWidth/innerHeight,Je=-49-29*Math.cos((ae-2)*2*Math.PI/(S*2)+.55)-de*30,Ye=Ei(17+3*Math.sin(ae*.12),Je,Ee>1.1?4.05:Ee>.7?4.5:5.1),L=Xt(0,1,W),b=we.clone().addScaledVector(Ne,.1).addScaledVector(D,-.05).lerp(uu(d,Te.clone().normalize(),.55),be),C=D.clone().lerp(Xr(0,1,0),Math.max(L,be)).normalize();if(L>0){let U=xe.length();xe=uu(xe.clone().normalize(),Ye.clone().normalize(),L).multiplyScalar(qo(U,Ye.length(),L)),b.lerp(Xr(0,0,0),L)}xe.length()<1.05&&xe.setLength(1.05),r.position.copy(xe),r.target.position.copy(b),r.intensity=1.7*(1-L),J.up.copy(C),J.position.copy(xe),J.lookAt(b);let E=xe.length()-1;ee(ae,J),A.material.opacity=1-Xt(2.5,4.5,ae),A.material.transparent=!0,x.material.opacity=.8*(1-Xt(1.1,2.6,B))*(1-W),g.material.opacity=Math.max(.92*Xt(2.7,4.3,B)*(1-W),.55*W),f.material.opacity=.55*Math.max(Xt(3.2,4.6,B)*(1-W),0),p.material.opacity=qo(.42,.2,W),c.pt.value=1-Xt(.5,1.6,E),c.g.value=u.material.opacity=qo(.3,.85,Xt(.25,2,E)),u.rotation.y=-Math.PI/2+O*.004;for(let[U,F]of[[te,1-Xt(1.2,2.2,B)],[Y,Xt(3.4,4.4,B)]]){let re=U===Y?Math.max(F*(1-W),0):F*(1-W),oe=J.position.distanceTo(U.position);U.visible=re>.01,U.userData.s.scale.set(.2*oe,.044*oe,1),U.userData.s.position.copy(U.position).normalize().multiplyScalar(.045*oe),U.userData.s.material.opacity=re,U.userData.p.scale.setScalar((.055+.02*Math.sin(O*5))*oe)}return L}}}var{V:Yo,mat:Zo,mt:Ji,pinta:Ki}=Ht;function _l(i){let e=new rt,t=[],n=[],s=0,r="#d6cab4",o=[];for(let[u,h,p]of[[7.4,5.6,3.6],[6.2,4.8,4.4],[4.9,3.9,15],[4,3.3,3.6],[3.1,2.7,2.2]]){t.push({x:0,y:s,z:0,w:u,d:h,h:p,c:r});for(let f of[1,-1]){let g=Math.round(u/.62),x=Math.round(h/.62);for(let m=0;m<=g;m++)n.push({x:-u/2+u*m/g,y:s,z:f*(h/2+.03),w:.12,d:.1,h:p+.1,c:"#e6dcc8"});for(let m=0;m<=x;m++)n.push({x:f*(u/2+.03),y:s,z:-h/2+h*m/x,w:.1,d:.12,h:p+.1,c:"#e6dcc8"})}s+=p,n.push({x:0,y:s-.05,z:0,w:u+.2,d:h+.2,h:.16,c:"#e6ddcb"})}for(let[u,h,p]of[[2.1,.7,"#b9c2c4"],[1.7,.8,"#cfd6d7"]])n.push({x:0,y:s,z:0,w:u,d:u*.88,h,c:p}),s+=h;let a=[[.82,0],[.8,.5],[.62,.7],[.6,2.1],[.66,2.2],[.5,2.5],[.3,3],[.16,3.2],[.13,4.2],[.07,4.3],[.05,7.6],[0,7.7]].map(u=>new ye(...u)),c=new Pe(new tn(a,16),Zo("#c3cbcd",{metalness:.75,roughness:.32}));c.position.y=s,c.castShadow=!0,e.add(c);for(let u=0;u<4;u++)n.push({x:Math.cos(u*1.571)*.62,y:s,z:Math.sin(u*1.571)*.62,w:.16,d:.16,h:2.2,c:"#e8edee"});let l=_n("#ffd9a0",2.2);return l.material.opacity=.45,l.position.y=s+1.4,e.add(l),e.add(Un(t,i),Un(n,Zo("#fff",{roughness:.75}))),{G:e,h:s+7.7}}function vl(i){let e=new rt,t=[],n=[],s=0;for(let[l,u,h]of[[5.4,5.2,4.6],[4.4,4.2,3.4],[3.7,3.5,10.4]]){t.push({x:0,y:s,z:0,w:l,d:u,h,c:"#d4d2ca"}),s+=h,n.push({x:0,y:s-.05,z:0,w:l+.16,d:u+.16,h:.14,c:"#ece8dd"});for(let p of[1,-1])for(let f of[1,-1])n.push({x:p*l/2,y:s-h,z:f*u/2,w:.34,d:.34,h:h+.1,c:"#e9e6dc"})}let r=new st({color:"#dfe5e6",metalness:.95,roughness:.2,vertexColors:!0,envMapIntensity:1.25}),o=[],a=[];for(let l of[1,-1])for(let u of[1,-1])o.push(Ki(new kt(.12,.7,6),"#e8eced",Ji(l*2.05,s-.1,u*1.95,u*1.1,0,-l*1.1)));for(let l=0;l<6;l++){let u=3.45*Math.pow(.735,l),h=s+[0,1.05,2,2.82,3.52,4.1][l],p=u*.62;for(let f=0;f<2;f++){let g=new Nt;g.moveTo(-u/2,0),g.lineTo(-u/2,p*.35),g.absellipse(0,p*.35,u/2,p*1.25,Math.PI,0,!0),g.lineTo(u/2,0);let x=new Kt(g,{depth:u*.94,bevelEnabled:!1,curveSegments:16});x.translate(0,0,-u*.47),o.push(Ki(x,l%2?"#cfd6d8":"#f2f5f5",Ji(0,h,0,0,f*Math.PI/2)))}for(let f=0;f<4;f++)for(let g=0;g<5;g++){let x=(g-2)*.52;a.push(Ki(new kt(u*.052,u*.19,3).scale(1,1,.3),"#ffe2a6",new tt().makeRotationY(f*Math.PI/2).multiply(Ji(Math.sin(x)*u*.36,h+p*.35+Math.cos(x)*p*.92,u*.475,0,0,-x))))}}o.push(Ki(new Re(.03,.32,4.2,8),"#f4f6f6",Ji(0,s+6.6,0)));let c=new Pe(Mt(o),r);return c.castShadow=!0,e.add(c,new Pe(Mt(a),new st({color:"#403420",emissive:"#ffd98a",emissiveIntensity:1.5}))),e.add(Un(t,i),Un(n,Zo("#fff",{roughness:.7}))),{G:e,h:s+8.7}}function Ml(){let i=new rt,e=2.9,t=26,n=[],s=[],r=[],o=(...g)=>{let x=Yo(...g[1]).sub(Yo(...g[0])).cross(Yo(...g[2]).sub(Yo(...g[0]))).normalize();x.dot(Yo(g[0][0]+g[1][0]+g[2][0],0,g[0][2]+g[1][2]+g[2][2]))<0&&(g.reverse(),x.negate()),g.forEach(m=>{n.push(...m),s.push(x.x,x.y,x.z)})},a=[[-e,0,-e],[e,0,-e],[e,0,e],[-e,0,e]],c=e*.72*1.414,l=[[0,t,-c],[c,t,0],[0,t,c],[-c,t,0]];for(let g=0;g<4;g++){let x=(g+1)%4;o(a[g],l[g],a[x]),o(a[x],l[g],l[x])}let u=new it;u.setAttribute("position",new Oe(n,3)),u.setAttribute("normal",new Oe(s,3));let h=Zo("#8fb2c2",{metalness:.9,roughness:.1,envMapIntensity:1.35,side:ht});h.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Ft).replace("#include <color_fragment>",`#include <color_fragment>
float fy=oP.y/.36,wy=fwidth(fy);diffuseColor.rgb*=mix(1.,.62,(1.-smoothstep(.1,.1+wy*1.5,min(fract(fy),1.-fract(fy))))*(1.-smoothstep(.3,.9,wy)));float hx=(abs(oP.x)+abs(oP.z)*1.37)/.3;vec2 pa=floor(vec2(hx,fy));diffuseColor.rgb*=.86+.26*h2(pa);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+(vec3(h2(pa),h2(pa+3.),h2(pa+7.))-.5)*.03);`)};let p=new Pe(u,h);p.castShadow=!0;let f=[{x:0,y:t,z:0,w:2.5,d:2.5,h:.5,c:"#dfe5e6",r:.785},{x:0,y:t+.5,z:0,w:.5,d:.5,h:1,c:"#c9d2d4"},{x:0,y:t+1.5,z:0,w:.16,d:.16,h:6,c:"#e8edee"},{x:0,y:0,z:0,w:6.2,d:6.2,h:1.6,c:"#aebfc6"}];return i.add(p,Un(f,Zo("#fff",{metalness:.3,roughness:.4}))),{G:i,h:t+7.5}}var Sl=()=>{let i=[Ki(new Re(.33,.35,.62,14),"#7f5c40",Ji(0,.86,0)),Ki(new kt(.4,.3,14),"#5a4636",Ji(0,1.32,0)),Ki(new Re(.36,.36,.04,12),"#4b4f50",Ji(0,.54,0))];for(let e of[.68,.86,1.04])i.push(Ki(new Re(.352,.356,.022,14),"#3f3a36",Ji(0,e,0)));for(let e=0;e<4;e++)i.push(Ki(new _e(.04,.56,.04),"#4b4f50",Ji(Math.cos(e*1.571+.785)*.27,.27,Math.sin(e*1.571+.785)*.27)));return Mt(i)};var{V:jt,mix:$o,mat:Bn,mt:Ot,pinta:It,sorte:og}=Ht,fu=(i,e,t="",n="")=>(i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;float mo;`+Ft+t).replace("#include <color_fragment>",e).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+n)},i.customProgramCacheKey=()=>e+n,i),Jo=(i,e,t,n,s,r=.02)=>{let o=new Pe(new bt(i,e).rotateX(-Math.PI/2),s);return o.position.set(t,r,n),o.receiveShadow=!0,o};function ci(i,e,t=.034){let n=new Sn(i.map(c=>jt(c[0],0,c[1])),!1,"catmullrom",.35),s=i.length*14,r=[],o=[];for(let c=0;c<=s;c++){let l=n.getPoint(c/s),u=n.getTangent(c/s);if(r.push(l.x-u.z*e,t,l.z+u.x*e,l.x+u.z*e,t,l.z-u.x*e),c<s){let h=c*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}}let a=new it;return a.setAttribute("position",new Oe(r,3)),a.setIndex(o),a}function Fd(i,e,t){let n=Vo(150,4.4,["22","04"]);n.position.set(0,.03,49),i.add(n);let s=fu(Bn("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.19,.19,.185)*(.8+.4*fbm(wq*1.1));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.35*(1.-smoothstep(0.,.012,abs(fbm(wq*.7+8.)-.5)))*(1.-smoothstep(.02,.08,f));mo=0.;float s=-26.-wq.y;if(s>0.&&abs(wq.x)<2.2){float k=abs(fract((s-abs(wq.x)*.9)/1.5)-.5)*1.5;c=mix(c,vec3(.70,.47,.05),(1.-smoothstep(.13-f*.5,.13+f*.5,k))*.85);}diffuseColor.rgb=c;}");i.add(Jo(6,156.5,0,48.6,s,.021));let r=fu(Bn("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.150,.152,.155)*(.8+.4*fbm(wq*.9+4.));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.28*exp(-pow((abs(wq.x-7.4)-.2)/.12,2.))*n2(vec2(wq.x*20.,wq.y*.4));mo=0.;diffuseColor.rgb=c;}");i.add(Jo(2.5,122,7.4,52,r,.022));for(let a of[10,40,72])i.add(Jo(5.4,2.5,4.4,a,r,.0225));let o=fu(Bn("#fff"),"{float f=length(fwidth(wq));vec2 p=wq/1.15,g=fract(p),w=fwidth(p);float j=max(1.-smoothstep(.012,.012+w.x*1.2,min(g.x,1.-g.x)),1.-smoothstep(.012,.012+w.y*1.2,min(g.y,1.-g.y)))*(1.-smoothstep(.2,.7,max(w.x,w.y)));vec3 c=vec3(.40,.395,.375)*(.84+.18*h2(floor(p)))*(.80+.36*fbm(wq*1.4));c*=1.+.22*(n2(wq*55.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.5*j;float o=smoothstep(.60,.80,fbm(wq*1.9+11.));c*=1.-.45*o;mo=o;c*=1.-.25*smoothstep(.45,.75,n2(wq*vec2(1.1,8.)))*n2(wq*.6);diffuseColor.rgb=c;}","","roughnessFactor=mix(.88,.45,mo);");i.add(Jo(6.6,50,11.7,37,o,.024));{let a=[],c=[],l=[];a.push(ci([[7.4,-8],[7.4,20],[7.4,60],[7.4,112]],.028),ci([[0,4],[1,7],[4,10],[6.4,11],[7.4,14]],.024),ci([[0,34],[1,37],[4,40],[6.4,41],[7.4,44]],.024),ci([[0,66],[1,69],[4,72],[6.4,73],[7.4,76]],.024));for(let h of[-1,1])a.push(ci([[7.4+h*1.12,-8],[7.4+h*1.12,50],[7.4+h*1.12,112]],.016));let u=[20,28,36,44,52];for(let h of u)a.push(ci([[7.4,h-3],[7.8,h-1],[9.4,h],[12.4,h]],.022));for(let h of[2.85,2.95,3.12,3.22])for(let p of[10,40,72])a.push(ci([[h,p-1.2],[h,p],[h,p+1.2]],.018));for(let h of[24,32,40,48])for(let p=0;p<9;p++)l.push(ci([[9.3+p*.5,h],[9.5+p*.5,h],[9.6+p*.5,h]],.014));c.push(ci([[13.55,13],[13.55,37],[13.55,61]],.014),ci([[13.95,13],[13.95,37],[13.95,61]],.014));for(let h=13;h<61;h+=.7)c.push(ci([[13.75,h],[13.75,h+.15],[13.75,h+.3]],.009));for(let[h,p]of[[a,"#d9a21b"],[c,"#e9e8e2"],[l,"#b8352a"]]){let f=Mt(h);f.computeVertexNormals();let g=new Pe(f,Bn(p,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ht}));g.receiveShadow=!0,i.add(g)}}{let f=[],g=[],x=[],m=(B,J)=>{let O=(B-13.55)/4.6;return 1.34+.42*Math.sin(O*2.5+.25)+.17*Math.cos((J-13)/48*Math.PI*16)*(1-O*.55)};for(let B=0;B<=96;B++)for(let J=0;J<=14;J++){let O=$o(12.4,61.6,B/96),W=$o(13.45,18.2,J/14);f.push(W,m(W,O),O),g.push(B/96*24,J/14)}for(let B=0;B<96;B++)for(let J=0;J<14;J++){let O=B*15+J;x.push(O,O+14+1,O+1,O+1,O+14+1,O+14+2)}let d=new it;d.setAttribute("position",new Oe(f,3)),d.setAttribute("uv",new Oe(g,2)),d.setIndex(x),d.computeVertexNormals();let y=gt(256,512,(B,J,O)=>{B.fillStyle="#eef0ee",B.fillRect(0,0,J,O),B.fillStyle="#d3d8d8";for(let W=0;W<8;W++)B.fillRect(W*32,0,2,O);B.fillStyle="#8fa9b3",B.fillRect(100,O*.1,56,O*.62),B.fillStyle="#e8ecec";for(let W=0;W<12;W++)B.fillRect(100,O*(.1+W*.055),56,3);B.fillStyle="#E2AE53",B.fillRect(0,0,J,12)});y.wrapS=hs;let v=new Pe(d,new st({map:y,roughness:.38,metalness:.25,side:ht}));v.castShadow=v.receiveShadow=!0,i.add(v);let M=d.clone();M.translate(0,.055,0);let A=new Pe(M,v.material);A.castShadow=!0,i.add(A);let T=B=>gt(4096,256,(J,O,W)=>{let ae=og(12);J.fillStyle=B?"#000":"#26343a",J.fillRect(0,0,O,W);let de=J.createLinearGradient(0,0,0,W);B?(de.addColorStop(0,"#5a3c1c"),de.addColorStop(.4,"#8a5f30"),de.addColorStop(1,"#4a3018")):(de.addColorStop(0,"#4b555a"),de.addColorStop(1,"#39424a")),J.fillStyle=de,J.fillRect(0,0,O,W);for(let pe=0;pe<64;pe++){let we=pe*64;J.fillStyle=B?"#ffdca0":"#fff";for(let Ne=0;Ne<4;Ne++)J.fillRect(we+10+Ne*2,14+Ne*15,44-Ne*6,3);J.fillStyle=B?"#3a2814":"#c9c4b8",J.fillRect(we+28,60,7,W)}for(let pe=0;pe<26;pe++){let we=ae()*O,Ne=["#205B5B","#8c1d2c","#1f4f8f","#E2AE53"][pe%4];J.fillStyle=Ne,J.fillRect(we,96,90,20),J.fillStyle=B?"#ffe9c4":"#fff",J.fillRect(we+8,102,60,7),J.fillStyle=B?"#1a4a6a":"#0d2836",J.fillRect(we+110,92,44,28),J.fillStyle="#7fd0ff";for(let D=0;D<4;D++)J.fillRect(we+114,96+D*6,20+ae()*14,2)}for(let pe=0;pe<420;pe++){let we=ae()*O,Ne=30+ae()*9,D=W-14-ae()*26;J.fillStyle=B?"#120c06":["#2a2e35","#6b3c34","#3c506b","#9a8a6d","#51603e"][pe%5],J.beginPath(),J.roundRect(we,D-Ne,9,Ne,4),J.fill(),J.beginPath(),J.arc(we+4.5,D-Ne-4,4,0,7),J.fill()}J.fillStyle=B?"#2a1c0e":"#5b5f60",J.fillRect(0,W-13,O,13)}),R=new st({map:T(0),emissiveMap:T(1),emissive:"#fff",emissiveIntensity:1.15,roughness:.1,metalness:.35,envMapIntensity:.9}),w=[],S=[],_=[];for(let B=0;B<=96;B++){let J=$o(13,61,B/96),O=m(14.3,J);if(w.push(14.3,0,J,14.3+-.22,O,J),S.push(B/96,0,B/96,1),B<96){let W=B*2;_.push(W,W+2,W+1,W+1,W+2,W+3)}}let P=new it;if(P.setAttribute("position",new Oe(w,3)),P.setAttribute("uv",new Oe(S,2)),P.setIndex(_),P.computeVertexNormals(),P.attributes.normal.getX(0)>0){for(let J=0;J<_.length;J+=3){let O=_[J];_[J]=_[J+1],_[J+1]=O}P.setIndex(_),P.computeVertexNormals()}let z=new Pe(P,R);z.receiveShadow=!0,i.add(z),t.push(B=>R.emissiveIntensity=.55+B*1.5);let X=[],G=(B,J,O,W,ae,de,pe,we=0,Ne=0)=>X.push(It(new _e(B,J,O),W,Ot(ae,de,pe,Ne,0,we)));for(let B=0;B<=96;B++){let J=$o(13,61,B/96),O=m(14.3,J);G(.03,O,.018,"#e6eaea",14.3-.115,O/2,J,.11+.05)}for(let B of[.3,.62,.94])G(.02,.018,48,"#dfe4e4",14.3-B*.155,B,74/2);for(let B=0;B<=16;B++){let J=$o(13.4,60.6,B/16),O=m(13.75,J);X.push(It(new Re(.035,.045,.75,10),"#f2f3f1",Ot(13.98,.375,J)));for(let W of[1,-1]){let ae=jt(13.98,.73,J),de=jt(13.72,O,J+W*.75),pe=de.clone().sub(ae);X.push(It(new Re(.018,.03,pe.length(),8),"#f2f3f1",new tt().compose(ae.add(de).multiplyScalar(.5),new zt().setFromUnitVectors(jt(0,1,0),pe.normalize()),jt(1,1,1))))}}G(3.4,1,.06,"#dfe3e1",16,.5,13),G(3.4,1,.06,"#dfe3e1",16,.5,61),G(.05,1.2,48,"#cfd5d5",17.7,.6,74/2),G(.25,.34,48,"#8d9698",14.3-.03,.05,74/2);let ee=[["#1d3f73","#c9d6e6","AURORA"],["#205B5B","#E2AE53","SAES"],["#8c1d2c","#e8c07a","LUMEN"],["#c65d1e","#20323c","NORTE"],["#205B5B","#E2AE53","SAES"]];[20,28,36,44,52].forEach((B,J)=>{let W=(D,q,Z,Q,ue)=>{let be=q.clone().sub(D),xe=new tt().makeRotationFromEuler(new gn(0,-Math.atan2(be.z,be.x),0)).setPosition(D.add(q).multiplyScalar(.5));X.push(It(new _e(be.length(),Q,Z),ue,xe))};X.push(It(new Re(.24,.24,.32,18),"#d9dedd",Ot(13.85,.34,B-1.6)),It(new Re(.06,.06,.3,10),"#8b9395",Ot(13.85,.12,B-1.6)),It(new Re(.27,.27,.03,18),"#205B5B",Ot(13.85,.34+.17,B-1.6))),G(.5,.2,.2,"#cfd5d4",14.05,.34,B-1.6);let ae=jt(13.85,.34,B-1.6),de=jt(12.95,.34,B-.98),pe=jt(12.12,.34-.01,B-.4);W(ae.clone(),de.clone(),.21,.2,"#e9ecea"),W(de.clone().lerp(ae,.1),pe.clone(),.17,.165,"#cdd4d4"),W(ae.clone().add(jt(0,.03,0)),de.clone().add(jt(0,.03,0)),.214,.055,"#2b3d45"),W(de.clone().add(jt(0,.03,0)),pe.clone().add(jt(0,.03,0)),.174,.045,"#2b3d45"),W(de.clone().add(jt(0,.103,0)),pe.clone().add(jt(0,.085,0)),.12,.012,"#205B5B");for(let D=0;D<4;D++)G(.05,.2,.2,D%2?"#3a4042":"#565d60",12.08,.34,B-.36+D*.045);G(.03,.32,.03,"#99a1a3",12.55,.17,B-.7),G(.03,.32,.03,"#99a1a3",12.45,.17,B-.62),G(.14,.03,.05,"#d79a16",12.5,.06,B-.66);for(let D of[-.06,.06])X.push(It(new Re(.035,.035,.03,12).rotateX(Math.PI/2),"#15181a",Ot(12.5+D,.036,B-.66)));let we=(D,q,Z=.022)=>{for(let Q of[1,-1])X.push(It(new Re(Z,Z,.016,10).rotateX(Math.PI/2),"#121416",Ot(D,Z,q+Q*.05)))};G(.2,.05,.12,"#e2a91c",12.72,.055,B),G(.07,.05,.1,"#22292c",12.74,.1,B),we(12.66,B),we(12.78,B),G(.24,.01,.01,"#c0392b",12.52,.06,B);for(let D=0;D<4;D++){let q=11.95-D*.19,Z=B+.62;G(.15,.012,.1,"#5d6467",q,.045,Z),we(q-.045,Z,.016),we(q+.045,Z,.016),G(.005,.1,.1,"#c9cfd0",q+.07,.1,Z);for(let Q=0;Q<4;Q++)G(.05,.032,.04,["#7a2f2a","#2a4a6e","#3a3a3a","#8a7a4a"][(Q+D)%4],q-.035+Q%2*.06,.068+(Q>1?.033:0),Z-.02+Q%2*.03)}if(G(.13,.05,.09,"#e8ecea",12.16,.055,B+.62),G(.05,.05,.085,"#205B5B",12.15,.095,B+.62),we(12.12,B+.62,.018),we(12.2,B+.62,.018),G(.34,.018,.07,"#3a4144",11.62,.13,B+.3,0,.35),G(.22,.04,.08,"#e2a91c",11.62,.045,B+.42),we(11.56,B+.42,.018),we(11.68,B+.42,.018),J%2){G(.16,.15,.36,"#f2f3f0",11.25,.27,B-.62),G(.163,.03,.37,"#205B5B",11.25,.25,B-.62),G(.15,.03,.4,"#4a5154",11.25,.06,B-.62),G(.13,.09,.09,"#e8ecea",11.25,.11,B-.86);for(let D of[1,-1])G(.012,.2,.012,"#7d8588",11.25+D*.05,.14,B-.6+D*.05,0,.6)}else X.push(It(new Re(.065,.065,.46,16).rotateX(Math.PI/2),"#e9ecec",Ot(10.75,.135,B+.95))),G(.12,.03,.62,"#c0392b",10.75,.055,B+.9),G(.12,.1,.11,"#c0392b",10.75,.1,B+.62);for(let D=0;D<6;D++)X.push(It(new kt(.016,.045,8),"#ff6a1a",Ot([10,10,10.9,10.9,12.55,12.9][D],.045,B+[1.12,-1.12,.42,-.42,.25,-.25][D])));for(let D=0;D<5;D++){let q=11.4+e()*1.3,Z=B+(e()-.5)*1.7;X.push(It(new Re(.011,.013,.05,6),D%2?"#ff7a1a":"#d7e021",Ot(q,.066,Z)),It(new Re(.009,.009,.045,6),"#1f2a38",Ot(q,.022,Z)),It(new Qe(.0095,7,6),"#e8e4da",Ot(q,.102,Z)))}let Ne=Xn({ca:ee[J][0],cb:ee[J][1],nome:ee[J][2],q:.5});Ne.position.set(11.3,ri,B),Ne.rotation.y=Math.PI/2,Ne.userData.estado(.3+J*.17,{gear:1}),i.add(ul(Ne))});let te=gt(2048,160,(B,J,O)=>{B.clearRect(0,0,J,O),B.fillStyle="#fff",B.font='700 128px "Exo 2",Arial,sans-serif',B.textAlign="center",B.textBaseline="middle",B.fillText("WELCOME TO NEW YORK",J/2,O/2)}),Y=new st({map:te,emissiveMap:te,emissive:"#fff",emissiveIntensity:.35,transparent:!0,alphaTest:.3,color:"#fff",side:ht,roughness:.5}),N=new Pe(new bt(10.5,.82),Y);N.position.set(13.75,2.24,33),N.rotation.y=-Math.PI/2,i.add(N),G(.03,.03,10.6,"#8b9395",13.79,1.84,33),G(.03,.03,10.6,"#8b9395",13.79,2.05,33);for(let B=0;B<15;B++)G(.02,.62,.02,"#8b9395",13.8,1.86,27.8+B*.745);t.push(B=>Y.emissiveIntensity=.25+B*1.1);for(let B=0;B<11;B++){let J=15+B*4.3;G(.5,.22,.8,"#b5bcbd",16.6,1.72,J),G(.3,.16,.4,"#8f989a",16.6,1.86,J+.1)}for(let B of[16,24,32,40,48,56]){X.push(It(new Re(.022,.045,3,10),"#aab2b4",Ot(13.2,1.5,B))),G(.06,.05,.55,"#7e878a",13.2,3,B);for(let O=0;O<5;O++)G(.05,.07,.075,"#fff3d2",13.15,2.98,B-.2+O*.1,.5);let J=_n("#ffe8bd",.9);J.position.set(13.1,2.98,B),i.add(J),t.push(O=>J.material.opacity=.15+O*.8)}let k=(B,J,O={})=>{let W=new Pe(new tn(B.map(ae=>new ye(...ae)),28),Bn(J,{roughness:.6,...O}));return W.position.set(16.2,0,66),W.castShadow=W.receiveShadow=!0,i.add(W),W};k([[0,0],[.95,0],[.95,.55],[.52,.6],[.4,1.6],[.36,4.6],[.52,5.3],[.86,5.75],[.92,5.8],[.92,5.95],[.8,5.96]],"#eceae3"),k([[.8,5.98],[1.04,6.62]],"#1d3a44",{roughness:.06,metalness:.75,side:ht,emissive:"#ffb860",emissiveIntensity:.1,envMapIntensity:1.5}),k([[1.1,6.62],[1.13,6.68],[1.08,6.8],[.5,6.92],[0,6.94]],"#f3f2ed"),k([[1.12,6.66],[1.145,6.7],[1.12,6.74]],"#E2AE53");for(let B=0;B<14;B++){let J=B*.4488,O=jt(16.2+Math.cos(J)*.81,5.98,66+Math.sin(J)*.81),W=jt(16.2+Math.cos(J)*1.05,6.62,66+Math.sin(J)*1.05),ae=W.clone().sub(O);X.push(It(new Re(.012,.012,ae.length(),5),"#e8ebea",new tt().compose(O.clone().add(W).multiplyScalar(.5),new zt().setFromUnitVectors(jt(0,1,0),ae.normalize()),jt(1,1,1))),It(new Re(.006,.006,.12,5),"#c9cfd0",Ot(16.2+Math.cos(J)*1,5.98,66+Math.sin(J)*1)))}X.push(It(new qt(1,.007,6,40).rotateX(Math.PI/2),"#c9cfd0",Ot(16.2,6.04,66)),It(new Re(1,.86,.05,28),"#d9d8d1",Ot(16.2,5.95,66)),It(new Qe(.24,18,14),"#f6f6f3",Ot(16.5,7.12,65.8)),It(new Re(.012,.02,1.5,6),"#d5dada",Ot(15.9,7.6,66.2)),It(new Re(.008,.012,1,6),"#c0392b",Ot(16.1,7.4,66.5)));for(let B=0;B<9;B++)G(.02,.16,.1,"#22343c",15.83-0,1.4+B*.38,66);{let J=new Nt;J.moveTo(-2.6,0),J.lineTo(-2.6,.9),J.quadraticCurveTo(0,2.5,2.6,.9),J.lineTo(2.6,0);let O=new Hi;O.moveTo(-2.1,0),O.lineTo(-2.1,.85),O.quadraticCurveTo(0,1.75,2.1,.85),O.lineTo(2.1,0);let W=new Pe(new Kt(J,{depth:3.2,bevelEnabled:!1,curveSegments:20}),Bn("#d8dedd",{roughness:.5,metalness:.3}));W.rotation.y=-Math.PI/2,W.position.set(17.2,.02,78),W.scale.z=1,W.castShadow=!0,i.add(W);let ae=new Pe(new Os(new Nt(O.getPoints(20))),Bn("#161c1f"));ae.rotation.y=-Math.PI/2,ae.position.set(13.985,.03,78),i.add(ae);let de=new Pe(new bt(4.6,.1),Bn("#205B5B"));de.rotation.y=-Math.PI/2,de.position.set(13.98,.98,78),i.add(de);let pe=Xn({q:.5});pe.scale.setScalar(.9),pe.position.set(12.9,ri*.9,78+.1),pe.rotation.y=-Math.PI/2,pe.userData.estado(.7,{gear:1}),i.add(ul(pe)),i.add(Jo(6,6.4,11.6,78,o,.0235))}let ie=(B,J,O,W,ae,de)=>{let pe=gt(256,96,(D,q,Z)=>{D.fillStyle=J,D.fillRect(0,0,q,Z),D.fillStyle=O,D.font="700 76px Arial",D.textAlign="center",D.textBaseline="middle",D.fillText(B,q/2,Z/2+5,q-20)}),we=new st({map:pe,emissiveMap:pe,emissive:"#fff",emissiveIntensity:.45}),Ne=new Pe(new _e(de,.2,.04),[Bn("#222"),Bn("#222"),Bn("#222"),Bn("#222"),we,we]);Ne.position.set(W,.17,ae),Ne.rotation.y=-Math.PI/2-.35,Ne.castShadow=!0,i.add(Ne);for(let D of[1,-1])G(.02,.08,.02,"#777",W,.04,ae+D*de*.3)};ie("A","#15181a","#ffd23a",3.4,12,.26),ie("22-04","#b3221c","#fff",3.4,8.1,.5),ie("A 2","#15181a","#ffd23a",3.4,42.2,.4),ie("22-04","#b3221c","#fff",3.4,37.9,.5),ie("B \u2192","#ffd23a","#15181a",5.8,26,.4);for(let B=0;B<4;B++){G(.24,.13,.18,"#e07a1f",-3.5-B*.5,.12,-8),G(.02,.08,.02,"#777",-3.5-B*.5,.04,-8);let J=_n(B<2?"#fff":"#ff4438",.55);J.position.set(-3.5-B*.5,.14,-8.12),i.add(J)}{X.push(It(new Re(.015,.02,.95,8),"#d9dddd",Ot(4.9,.475,21)));for(let B=0;B<5;B++)X.push(It(new Re(.095-B*.013,.108-B*.013,.17,14,1,!0).rotateZ(Math.PI/2),B%2?"#f7f5ef":"#ff6a1a",Ot(4.9-.12-B*.168,.93-B*.018,21,0,0,.1)))}for(let B=0;B<13;B++)G(.03,.26,.03,B%2?"#e9e6df":"#c0392b",(B-6)*.24,.13,126.5),G(.12,.02,.25,"#c0392b",(B-6)*.24,.26,126.5);X.push(It(new Re(.03,.04,1.7,6),"#c0392b",Ot(-4.4,.85,20)));for(let B=0;B<4;B++)G(.05,.1,.35,"#f3f1ea",-4.4,.7+B*.28,20);G(.4,.3,.5,"#c0392b",-4.9,.15,20.4);let ge=Vt(X,{roughness:.55,metalness:.08});ge.castShadow=ge.receiveShadow=!0,i.add(ge);let De=Js(120,.16),Te=De.geometry.attributes;for(let B=0;B<120;B++){let J=B%2?1:-1;Te.position.setXYZ(B,7.4+J*1.3,.07,-7+(B>>1)*2),Te.color.setXYZ(B,.12,.3,1)}i.add(De)}}function Od(i,e,t){let n=new Vi([...i,i[0]].map(c=>new ye(...c))),s=620,r=new hn(new ps(.5,0),Bn("#fff",{roughness:1,flatShading:!0}),s),o=new Et,a=new Be;for(let c=0;c<s;c++){let l=n.getPoint(c/s),u=.45+t()*.75;o.position.set(l.x+(t()-.5)*1.2,e+(t()-.5)*.3,l.y+(t()-.5)*1.2),o.rotation.set(t()*6,t()*6,t()*6),o.scale.set(u,u*.7,u*.9),o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,a.set(["#8b8175","#6f675e","#a0968a","#5d5750"][c%4]))}return r.receiveShadow=!0,r.frustumCulled=!1,r}var{V:qn,sm:ji,mix:Qi,clamp:Sx,mat:bl,sorte:ag,mt:bs,pinta:Ai}=Ht,Ko=2.9;function cg(){let i=gt(1140,600,c=>{for(let l=0;l<13;l++)c.fillStyle=l%2?"#fff":"#B22234",c.fillRect(0,l*600/13,1140,47);c.fillStyle="#2f3266",c.fillRect(0,0,456,323),c.fillStyle="#fff";for(let l=0;l<9;l++)for(let u=0;u<(l%2?5:6);u++){let h=38+(l%2?38:0)+u*76,p=32.3+l*32.3;c.beginPath();for(let f=0;f<10;f++){let g=-1.5708+f*.6283,x=f%2?6.5:16;c.lineTo(h+Math.cos(g)*x,p+Math.sin(g)*x)}c.fill()}}),e=new bt(5.4,2.84,36,10);e.translate(2.7,0,0);let t=new Pe(e,new st({map:i,side:ht,roughness:.85}));t.castShadow=!0;let n=new rt,s=new Pe(new Re(.05,.08,10,10),bl("#e8ecec",{metalness:.5,roughness:.3})),r=new Pe(new Qe(.13,12,10),bl("#E2AE53",{metalness:.7,roughness:.25}));s.position.y=5,r.position.y=10.05,t.position.set(.06,8.4,0),n.add(s,r,t);let o=e.attributes.position,a=o.array.slice();return n.userData.vento=c=>{for(let l=0;l<o.count;l++){let u=a[l*3],h=u/5.4;o.setZ(l,Math.sin(u*1.9-c*5.2)*.34*h+Math.sin(u*3.7-c*7+a[l*3+1])*.09*h),o.setY(l,a[l*3+1]-h*h*.25+Math.sin(u*1.4-c*4)*.06*h)}o.needsUpdate=!0,e.computeVertexNormals()},n}function zd(i){let e=new cn,t=qn(-.72,.3,-.42).normalize(),n="#edc7a8";e.fog=new Gi(n,95,430);let s=["#2c62a8","#a8b6cc",n,t,"#ffcf8c"],r=Si(...s);e.add(r);let o=$s("#123f55","#a9b7c6",t,"#ffd9a0",n,300);o.position.y=-.9,e.add(o);{let N=new cn;N.add(Si("#2c62a8","#a8b6cc","#8a7466",t,"#ffd08a")),e.environment=new _i(i).fromScene(N,0,.1,2e3).texture,e.environmentIntensity=.75}e.add(new ni("#bcd3ee","#6b5a4a",.75));let a=Ho(t,"#ffc98a",3.6,t);e.add(a,a.target);let c=ag(29);e.add(Tn([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],.8,"#74844a","#8d8371",0)),e.add(Tn([[56,-96],[66,-112],[92,-104],[118,-60],[126,30],[128,140],[112,190],[80,176],[64,110],[57,40],[52,-40]],1.3,"#6f7466","#8b8175",.3)),e.add(Tn([[25,-46],[33,-52],[42,-48],[45,-39],[38,-31],[28,-34]],.9,"#5f8147","#a39681",.05));let l=[];Fd(e,c,l),e.add(Od([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],-.62,c));{let N=Js(66,.5),k=N.geometry.attributes;for(let ge=0;ge<66;ge++){let De=ge/6|0,Te=ge%6;k.position.setXYZ(ge,(Te-2.5)*.55,.15,-28-De*3.4),k.color.setXYZ(ge,1,.95,.8)}e.add(N);let ie=[];for(let ge=0;ge<11;ge++)ie.push({x:0,y:-.06,z:-28-ge*3.4,w:3.1,d:.22,h:.1,c:"#8b8f8c"},{x:-1.1,y:-1.2,z:-28-ge*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"},{x:1.1,y:-1.2,z:-28-ge*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"});e.add(Un(ie,bl("#fff")))}let u=pl();u.position.set(35,.05,-41),u.rotation.y=-2.2,u.scale.setScalar(.95),e.add(u);let h=[],p=[],f=["#b9a48a","#cbb79a","#8f7563","#a4aaa9","#d8cdb8","#7f8f95","#a36f56","#94a7ae"],g=N=>Math.exp(-((N+42)**2)/900)*17+Math.exp(-((N-62)**2)/2300)*19,x=[[78,58],[74,26],[73,-44]],m=(N,k)=>N>58+Math.max(0,(k-60)*.09)+Math.max(0,-(k+70)*.25)&&N<118&&k>-98&&k<172;for(let N=-98;N<172;N+=5.1)for(let k=58;k<118;k+=5.6){if(!m(k,N)||x.some(De=>Math.hypot(De[0]-k,De[1]-N)<5.2)||N>92&&N<128&&k>74&&k<90)continue;let ie=(k-58)/60,ge=(2.6+c()*3+g(N)*(.28+c()*.85))*(1-.35*ie)*(k<63?.62:1);_s(h,p,c,k+c()*.7,N+c()*.6,3.3+c()*1.1,3+c()*1.1,ge,f[c()*8|0])}let d={value:.2},y=oi(d,{sol:t,loja:0});{let N=(k,ie,ge,De)=>{k.G.position.set(ie,.3,ge),k.G.scale.setScalar(De),e.add(k.G)};N(_l(y),78,58,1),N(vl(y),74,26,1),N(Ml(),73,-44,1)}for(let N of[ai(h,y,30),ai(p,bl("#fff",{roughness:.8}),30,!1)])N.traverse(k=>k.castShadow=!1),e.add(N);{let N=h.filter((ge,De)=>ge.h<7&&De%7===0).slice(0,46),k=new hn(Sl(),new st({vertexColors:!0}),N.length),ie=new tt;N.forEach((ge,De)=>k.setMatrixAt(De,ie.makeTranslation(ge.x-.7,ge.y+ge.h,ge.z+.6))),k.frustumCulled=!1,e.add(k)}{let N="#a88e70",k=[],Te=[44,20],B=new rt,J=ae=>{for(let de of[-1.7,0,1.7])k.push(Ai(new _e(1.5,11,.8),N,bs(ae,4.6,de)));k.push(Ai(new _e(1.7,1.4,4.6),N,bs(ae,10.6,0)),Ai(new _e(2,.4,5),"#c3ab8a",bs(ae,11.4,0)),Ai(new _e(1.7,.7,4.6),N,bs(ae,3.6,0)))};J(-13),J(13),k.push(Ai(new _e(72,.34,3.7),"#5c6063",bs(0,3.4,0)));let O=(ae,de,pe,we,Ne,D)=>{let q=[];for(let Z=0;Z<=22;Z++){let Q=Z/22;q.push(qn(Qi(ae,pe,Q),Qi(de,we,Q)-Ne*4*Q*(1-Q),D))}k.push(Ai(new bn(new Sn(q),22,.075,5),"#3d4446"));for(let Z=1;Z<22;Z++){let Q=q[Z];Q.y>3.7&&k.push(Ai(new _e(.035,Q.y-3.5,.035),"#4c5356",bs(Q.x,(Q.y+3.5)/2,D)))}};for(let ae of[-1.7,1.7])O(-13,11.4,13,11.4,7,ae),O(-36,3.6,-13,11.4,1.6,ae),O(13,11.4,36,3.6,1.6,ae);let W=Vt(k);W.castShadow=!0,B.add(W),B.position.set(30,-.2,138),B.rotation.y=.12,e.add(B),e.userData.ponte=B}{let N=[];for(let k=0;k<120;k++)N.push([Qi(75,89,c()),.3,Qi(93,127,c()),1.1+c()*.9]);for(let k=0;k<60;k++)N.push([Qi(27,43,c()),.05,Qi(-48,-34,c()),.8+c()*.5]);for(let k=0;k<150;k++)N.push([56.6+c()*1.6+Math.max(0,(k/150*230-90-60)*.09),.3,-60+k/150*210,.8+c()*.5]);for(let k=0;k<50;k++)N.push([-10-c()*4,0,-10+k*2.4,.7+c()*.5]);e.add(Ks({cores:["#5e7f33","#c9a227","#4c7030","#b5541c","#6f8a3a","#d08a1f","#557a34"],longeZ:-999,fatia:26})(N.filter(k=>!(k[1]===.05&&Math.hypot(k[0]-35,k[2]+41)<6.6))))}let v=cg();v.position.set(9.4,0,17),v.scale.setScalar(.82),v.rotation.y=2.75,e.add(v);let M=150,A=Js(M,.62),T=Js(26,1.5),R=h.filter(N=>N.y+N.h>19).slice(0,26),w=[];for(let N=0;N<7;N++){let k=[Ai(new _e(1.2,.5,3.4),N%2?"#d9772f":"#e9ecea"),Ai(new _e(.95,.5,2.3),"#f7f5ee",bs(0,.5,-.1)),Ai(new _e(.7,.3,1),"#205B5B",bs(0,.9,.4))],ie=Vt(k);ie.position.set(25+c()*24,-.6,-50+N*26),e.add(ie),w.push(ie)}e.add(A,T);let S=[[$i("#f6f7f5","#205B5B",1.25),23.5,-74,13,0],[$i("#16323c","#E2AE53",1.1),30,40,-9,Math.PI]];for(let[N]of S)N.traverse(k=>k.castShadow=!1),e.add(N);let _=Xn();e.add(_);let P=[],z=qn(-.02,.5,-.8).normalize(),X=new Be("#ffd7a2"),G=new Be("#ffc98a"),ee=gt(128,128,N=>{let k=N.createRadialGradient(64,64,4,64,64,64);k.addColorStop(0,"#fffc"),k.addColorStop(.5,"#fff5"),k.addColorStop(1,"#fff0"),N.fillStyle=k,N.fillRect(0,0,128,128)});for(let N=0;N<26;N++){let k=new ln(new xn({map:ee,color:"#e9e2d8",transparent:!0,depthWrite:!1}));k.visible=!1,e.add(k),P.push({s:k,l:N%2?1:-1,a:c(),b:c(),d:N/26*.42})}let te=34,Y=N=>{let k=Ko-N;if(k>0)return[qn(Math.sin(k*.9)*k*k*.16,ri+.03+3.1*(Math.sqrt(k*k+.5)-.7071),-te*k),k];let ie=-k;return[qn(0,ri+.03,ie<2.6?te*ie-5*ie*ie:te*2.6-33.8+8*(ie-2.6)),k]};return{S:e,aviao:_,quadro(N,k,ie,ge){{let q=ji(.2,1.7,N);a.userData.dir.copy(z).lerp(t,q).normalize(),a.color.copy(X).lerp(G,q),a.intensity=Qi(4,3.6,q)}S.forEach(([q,Z,Q,ue,be])=>{q.position.set(Z+Math.sin(N*.7+Q)*1.1,-.82,Q+ue*N),q.rotation.y=be+Math.cos(N*.7+Q)*.06,q.userData.passo(ie)});let[De,Te]=Y(N);_.position.copy(De);let B=Te>0?Qi(.05,.115,ji(1.1,.12,Te)):.115*(1-ji(.28,1.15,-Te)),J=.115*ji(0,.25,-Te)*0;_.rotation.set(-B,Te>0?-Math.cos(Te*.9)*Te*.012:0,Te>0?Math.sin(Te*1.7)*.05*ji(.2,1.2,Te):0),Te<=0&&(_.position.y+=.1*Math.sin(B)-ri*(1-Math.cos(B))-.1*Math.sin(B)*0,_.position.y=ri*Math.cos(B)+.03-.1*Math.sin(B)),_.userData.estado(ie,{gear:1,flap:1,spoil:ji(.05,.3,-Te),farol:1}),P.forEach(q=>{let Z=(-Te-q.d)/1.15;if(q.s.visible=Z>0&&Z<1,q.s.visible){let Q=te*q.d-5*q.d*q.d;q.s.position.set(.17*q.l+(q.a-.5)*.5*Z,.09+Z*.55*q.b,Q-.1+Z*(1.4+q.a*2)),q.s.scale.setScalar(.22+Z*1.25),q.s.material.opacity=.62*(1-Z)*(1-q.d*1.2)}});let O=De.clone().add(qn(-4.4,2.5,-9.6)),W=qn(-5.9,1.05,De.z+3.1),ae=ji(Ko-1.55,Ko-.25,N),de=ji(Ko+1.25,Ko+2.5,N);k.position.copy(O).lerp(W,ae);let pe=De.clone().add(qn(9,1.4,15)).lerp(qn(De.x+2.2,ge?2.1:1.5,De.z-.4),ae);k.position.lerp(qn(-7.5,3.2,De.z-5),de),pe.lerp(qn(13,6.4,De.z+9),de),k.up.set(0,1,0),k.lookAt(pe),Te<0&&Te>-.4&&(k.position.y+=Math.sin(Te*70)*.018*(1+Te/.4));{let q=ji(.2,4.8,N);d.value=Qi(.06,.24,q),l.forEach(Z=>Z(q))}v.userData.vento(ie),o.material.uniforms.t.value=ie,r.position.copy(k.position),a.userData.segue(De),w.forEach((q,Z)=>{q.position.z+=Z%2?.012:-.01});let we=A.geometry.attributes,Ne=e.userData.ponte;for(let q=0;q<M;q++){let Z=q%2?1:-1,Q=((q*.0731+ie*.028*Z)%1+1)%1;if(q<100){let ue=-70+Q*230;we.position.setXYZ(q,55.6+(Z>0?.5:0)+Math.max(0,(ue-60)*.09),.75,ue)}else{let ue=qn(-36+Q*72,3.85,Z*.8).applyMatrix4(Ne.matrixWorld);we.position.setXYZ(q,ue.x,ue.y,ue.z)}Z>0?we.color.setXYZ(q,1,.24,.14):we.color.setXYZ(q,1,.9,.66)}we.position.needsUpdate=we.color.needsUpdate=!0;let D=T.geometry.attributes;R.forEach((q,Z)=>{let Q=(ie*.7+Z*.37)%1<.45?1:.05;D.position.setXYZ(Z,q.x,q.y+q.h+.5,q.z),D.color.setXYZ(Z,Q,Q*.16,Q*.1)}),D.position.needsUpdate=D.color.needsUpdate=!0}}}var{V:Ge,sm:wl,mix:er,clamp:Gd,mat:qr,sorte:lg,mt:$e,pinta:Ze}=Ht,ws=18.6,Yn=.55,Qs=153.1,Qt=68,Pt=141,Zn=212,ts=9,$n=5.2,hg=i=>Qt+Math.round((i-Qt)/$n)*$n;var Vd=1.5,es=i=>Vd*(1-wl(54,67,i)),Ex=`float deck(float z){return ${Vd.toFixed(2)}*(1.-smoothstep(54.,67.,z));}`,ug="float cam1(float z){return -6.+2.6*sin(z*.16);}float cam2(float z){return 8.6+2.2*sin(z*.13+1.);}",pu=i=>-6+2.6*Math.sin(i*.16),mu=i=>8.6+2.2*Math.sin(i*.13+1),kd=(i,e)=>{let t=(i-1.6)/5.4,n=(e-172)/12;return Math.hypot(t,n)-1-.18*Math.sin(Math.atan2(n,t)*3+1)-.08*Math.sin(Math.atan2(n,t)*7)},Ts={p:{value:new Tt(0,99,-99,0)},r:{value:new Tt(0,99,-99,0)},s:{value:null},l:{value:Ge(0,1,0)}},fg=()=>gt(256,256,(i,e)=>{i.fillStyle="#000",i.fillRect(0,0,e,e),i.filter="blur(1.6px)",i.fillStyle="#fff",i.translate(128,128),i.beginPath(),i.ellipse(0,0,8.5,98,0,0,7),i.fill();for(let t of[1,-1])i.beginPath(),i.moveTo(0,-26),i.lineTo(t*100,22),i.lineTo(t*102,34),i.lineTo(t*26,24),i.lineTo(0,30),i.fill(),i.beginPath(),i.moveTo(0,76),i.lineTo(t*37,92),i.lineTo(t*37,99),i.lineTo(0,96),i.fill(),i.beginPath(),i.ellipse(t*34,-12,6.5,14,0,0,7),i.fill()}),Hd=`uniform vec4 avP,avR;uniform sampler2D avS;uniform vec3 avL;float silh(vec2 d,float a,float e){float c=cos(a),s=sin(a);vec2 q=vec2(d.x*c-d.y*s,-(d.x*s+d.y*c))/e+.5;return any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))?0.:texture2D(avS,vec2(q.x,1.-q.y)).r;}
float sombraAv(vec3 w){return silh(w.xz+avL.xz*((avP.y-w.y)/avL.y)-avP.xz,avP.w,3.3);}float reflAv(vec3 w,vec3 R){return R.y<.02?0.:silh(w.xz+R.xz*((avR.y-w.y)/R.y)-avR.xz,avR.w,3.1);}`,Wd=i=>{i.uniforms.avP=Ts.p,i.uniforms.avR=Ts.r,i.uniforms.avS=Ts.s,i.uniforms.avL=Ts.l};function du(i,e,{tipo:t=0,mata:n={},perto:s=6,longe:r=70,raio:o=.2}={}){let a={value:0},c=new st({vertexColors:!0,roughness:.6,...n}),l=e.length,u=new Be,h=new rt;e.forEach(f=>{u.set(f.c),f.cr=[u.r,u.g,u.b],f.sa=Math.sin(f.a||0),f.ca=Math.cos(f.a||0),f.l??=1,f.f??=0,f.v??=0,f.s??=1,f.k??=0}),c.onBeforeCompile=f=>{Wd(f),f.uniforms.uT=a,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA,iB,iK;attribute vec2 pt;uniform float uT;varying float vLuz,vFo;varying vec3 vW;`).replace("#include <beginnormal_vertex>","float gc=cos(iA.w),gs=sin(iA.w);mat2 gir=mat2(gc,-gs,gs,gc);vec3 objectNormal=normal;objectNormal.xz=gir*objectNormal.xz;").replace("#include <begin_vertex>",`vec3 transformed=position;vLuz=pt.y;vFo=${t?"1.":"pt.x"};
 ${t===1?"{float fa=uT*9.*iB.y+iB.x*40.,ab=abs(pt.x),pv=ab>1.5?.082:.052,sg=pt.x>0.?1.:-1.;if(ab>.5){float am=ab>1.5?-.55:.62,an=sin(fa)*sg*am*(iB.y>.5?1.:.05),dy=transformed.y-pv;float dob=ab<1.5&&transformed.y<.027?max(0.,sin(fa+1.2*sg))*.5*iB.y:0.;transformed.z+=-dy*sin(an)-dob*(.027-transformed.y);transformed.y=pv+dy*cos(an);}transformed.y+=abs(cos(fa))*.0022*iB.y;}":t===2?"if(abs(pt.x)>.5){float fa=uT*8.+iB.x*40.+(pt.x>0.?0.:3.1416),w=clamp((.056-transformed.y)/.037,0.,1.);transformed.z+=sin(fa)*.0085*w;transformed.y+=cos(fa)*.0085*w;}":""}
 transformed*=iB.z;transformed.xz=gir*transformed.xz;transformed+=iA.xyz;vW=transformed;`).replace("#include <color_vertex>",`vColor=color.rgb;if(color.r>.98&&color.b>.98)vColor.rgb=iK.rgb;${t?"else if(color.r>.98&&color.g>.98)vColor.rgb=fract(iK.rgb*3.7+iK.w)*vec3(.30,.30,.36)+.02;":""}`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vLuz,vFo;varying vec3 vW;`+Hd).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.88,vFo);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-vFo;`).replace("#include <aomap_fragment>",`{float sb=1.-.92*sombraAv(vW);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;${t?"":"vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float rf=reflAv(vW,rw)*(1.-vFo);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.80,.84,.85),rf*.62);"}}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor*vLuz;`)},c.customProgramCacheKey=()=>"traf"+t;let p=i.map(f=>{let g=new Uo;for(let M in f.attributes)g.setAttribute(M,f.attributes[M]);f.index&&g.setIndex(f.index);let x=M=>{let A=new us(new Float32Array(l*4),4);return A.setUsage(Ih),g.setAttribute(M,A),A},m=x("iA"),d=x("iB"),y=x("iK"),v=new Pe(g,c);return v.frustumCulled=!1,v.receiveShadow=!0,h.add(v),{g,A:m,B:d,Q:y,o:v,n:0}});return h.userData.passo=(f,g,x,m)=>{a.value=f;for(let T of p)T.n=0;let d=g.position.x,y=g.position.y,v=g.position.z,M=r*r,A=s*s;for(let T=0;T<l;T++){let R=e[T];if(m<1&&T*.618034%1>m)continue;let w=(R.f+R.v*f)%R.l,S=R.x+R.sa*w,_=R.z+R.ca*w,P=R.y||0,z=R.a||0;if(R.tp===1)P=es(_);else if(R.tp>1){let Te=R.tp===2?pu:mu,B=Te(_+.1)-Te(_);S+=Te(_),z=Math.atan2(B*R.ca,.1*R.ca)}let X=S-d,G=P-y,ee=_-v,te=X*X+G*G+ee*ee;if(te>M)continue;let Y=!0;for(let Te=0;Te<5;Te++){let B=x[Te];if(B.normal.x*S+B.normal.y*(P+.05)+B.normal.z*_+B.constant<-o){Y=!1;break}}if(!Y)continue;let N=p[p.length>1&&te>A?1:0],k=N.n++*4,ie=N.A.array,ge=N.B.array,De=N.Q.array;ie[k]=S,ie[k+1]=P,ie[k+2]=_,ie[k+3]=z,ge[k]=R.f,ge[k+1]=R.v>.001?1:0,ge[k+2]=R.s,ge[k+3]=0,De[k]=R.cr[0],De[k+1]=R.cr[1],De[k+2]=R.cr[2],De[k+3]=R.k}for(let T of p)if(T.g.instanceCount=T.n,T.o.visible=T.n>0,T.n)for(let R of[T.A,T.B,T.Q])R.clearUpdateRanges(),R.addUpdateRange(0,T.n*4),R.needsUpdate=!0},h}function dg(){let i=qr("#fff",{roughness:.9});i.onBeforeCompile=t=>{Wd(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float molh;${Hd}${Ft}float fx(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 fw=fwidth(wq)+1e-5;float u=mod(wq.x+${ts/2},${ts}.)-${ts/2},v=mod(wq.y-${Qt}.+${$n/2},${$n})-${$n/2},f=max(fw.x,fw.y);bool cp=wq.y>${Pt}.&&wq.y<${Zn}.&&abs(wq.x)<17.;if(cp)v=9.;
 float av=1.-smoothstep(.95-f,.95+f,abs(u)),ru=1.-smoothstep(.30-f,.30+f,abs(v)),as=max(av,ru);float det=1.-smoothstep(.004,.03,f);
 vec3 a=vec3(.150,.150,.150)*(.80+.45*fbm(wq*1.7))*(1.+.35*(n2(wq*95.)-.5)*det);float rem=step(.80,n2(floor(wq*vec2(1.1,.45))+7.));a*=1.-.22*rem*step(.2,n2(wq*.7));a*=1.-.18*smoothstep(.42,.58,n2(wq*vec2(9.,.35)));
 molh=as*smoothstep(.52,.74,fbm(wq*.9+4.));
 float cz=av*ru,fa=0.;float gst=smoothstep(.25,.7,n2(wq*13.))*.5+.5;fa=max(fa,fx(abs(u)-.47,.011,fw.x)*step(.5,fract(wq.y*2.4))*step(.62,abs(v)));fa=max(fa,fx(abs(v)-.45,.085,fw.y)*step(.5,fract(wq.x*7.2))*av);fa=max(fa,fx(abs(u)-1.13,.10,fw.x)*step(.5,fract(wq.y*7.2))*ru);fa=max(fa,fx(abs(v)-.60,.016,fw.y)*av);
 vec3 c=mix(a,vec3(.70,.70,.67),fa*gst*as);float am=max(fx(abs(u)-.016,.006,fw.x),0.)*step(.62,abs(v))*av;c=mix(c,vec3(.72,.50,.06),am*gst);
 float bu=length(vec2(u-.29,mod(wq.y+1.1,2.6)-1.3));c=mix(c,vec3(.05)*(1.+step(.5,fract(bu*90.))),(1.-smoothstep(.028,.030+f,bu))*av);
 vec2 l=wq/.088,lw=fwidth(l),lg=fract(l);float ju=max(1.-smoothstep(.02,.03+lw.x,min(lg.x,1.-lg.x)),1.-smoothstep(.02,.03+lw.y,min(lg.y,1.-lg.y)))*(1.-smoothstep(.3,.8,max(lw.x,lw.y)));vec3 cal=vec3(.40,.385,.36)*(.80+.28*h2(floor(l*.5))*det+.24*fbm(wq*2.))*(1.-.35*ju);cal*=1.-.35*smoothstep(.72,.8,n2(wq*31.))*det;
 float mf=max(fx(abs(u)-.965,.016,fw.x)*step(.30,abs(v)),fx(abs(v)-.312,.014,fw.y)*step(.95,abs(u)));cal=mix(cal,vec3(.56,.55,.52),mf);c=mix(cal,c,as);c*=1.-.45*fx(abs(u)-.94,.02,fw.x)*step(.3,abs(v));diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.92,.16,molh);`).replace("#include <aomap_fragment>","{vec3 w3=vec3(wq.x,0.,wq.y);float sb=1.-.94*sombraAv(w3);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;reflectedLight.indirectDiffuse*=mix(.72,1.,sb);}")};let e=new Pe(new bt(96,176).rotateX(-Math.PI/2),i);return e.position.set(0,0,Qt-1.4+88),e.receiveShadow=!0,e}function pg(){let i=qr("#fff",{roughness:1});i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float ag;${Ft}${ug}float lago(vec2 p){vec2 q=(p-vec2(1.6,172.))/vec2(5.4,12.);float a=atan(q.y,q.x);return length(q)-1.-.18*sin(a*3.+1.)-.08*sin(a*7.);}`).replace("#include <color_fragment>",`{float f=length(fwidth(wq));float g=fbm(wq*.55),h=n2(wq*26.);vec3 c=mix(vec3(.105,.170,.040),vec3(.235,.285,.075),g);c=mix(c,vec3(.36,.27,.09),smoothstep(.50,.78,fbm(wq*.8+9.))*.55);c*=.78+.44*h;c*=.94+.1*step(.5,fract((wq.x+wq.y*.6)*.55));float fo=step(.93,h2(floor(wq*22.)))*(1.-smoothstep(.01,.05,f));c=mix(c,vec3(.62,.30,.07),fo*.8);
 float d=min(abs(wq.x-cam1(wq.y))-.20,abs(wq.x-cam2(wq.y))-.20);d=min(d,abs(wq.y-155.-1.2*sin(wq.x*.35))-.16);d=min(d,abs(wq.y-191.-1.4*sin(wq.x*.3+2.))-.17);d=min(d,abs(length((wq-vec2(1.2,154.5))/vec2(1.,.8))-1.4)-.22);d=min(d,length(wq-vec2(1.2,154.5))-.62);d=min(d,max(abs(wq.x-.55)-.27,max(142.4-wq.y,wq.y-154.)));d=min(d,length(wq-vec2(1.57,149.))-.60);d=min(d,min(abs(abs(wq.x)-16.3)-.16,abs(wq.y-142.4)-.2));
 vec3 ca=vec3(.47,.43,.36)*(.85+.25*n2(wq*9.))*(1.-.12*step(.94,fract(wq.y*7.)));float cm=1.-smoothstep(-f,f+.01,d);c=mix(c,mix(vec3(.17,.12,.06),ca,cm),max(cm,1.-smoothstep(.02,.10,d)));
 float L=lago(wq);c=mix(c,vec3(.30,.25,.17)*(.7+.6*h),1.-smoothstep(.0,.035,L));ag=1.-smoothstep(-.004-f*.05,.004,L);c=mix(c,vec3(.022,.050,.046)+vec3(.03,.035,.02)*smoothstep(-.18,0.,L),ag);diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,.07,ag);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(ag>.0){vec2 e=vec2(n2(wq*7.)-.5,n2(wq*7.+9.)-.5)*.035;normal=normalize(mix(normal,normalize(normal+(viewMatrix*vec4(e.x,0.,e.y,0.)).xyz),ag));}`)};let e=new Pe(new bt(34,Zn-Pt).rotateX(-Math.PI/2),i);return e.position.set(0,.012,(Pt+Zn)/2),e.receiveShadow=!0,e}function mg(){let i=new rt,e=kr("#b59b7c",[.34,.17]),t=[],n=[],s=22,r=46,o=1.3,a=new Nt([[-1.75,-1.6],[1.75,-1.6],[1.62,6.6],[-1.62,6.6]].map(m=>new ye(...m)));for(let m of[-.66,.66]){let d=new Hi,y=.5;d.moveTo(m-y,.95),d.lineTo(m+y,.95),d.lineTo(m+y,4.05),d.quadraticCurveTo(m+y*.95,4.75,m,5.25),d.quadraticCurveTo(m-y*.95,4.75,m-y,4.05),d.lineTo(m-y,.95),a.holes.push(d)}for(let m of[s,r]){let d=new Kt(a,{depth:.95,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:10}),y=new Pe(d,e);y.position.set(0,0,m-.475),y.castShadow=y.receiveShadow=!0,i.add(y);for(let[v,M,A,T]of[[3.7,.16,1.35,6.6],[3.95,.14,1.55,6.76],[3.5,.3,1.2,6.9],[4,.5,1.5,.45],[4.5,1.1,2,-1.2]]){let R=new Pe(new _e(v,M,A),e);R.position.set(0,T+M/2,m),R.castShadow=R.receiveShadow=!0,i.add(R)}for(let v of[-1.55,0,1.55])for(let M of[1,-1]){let A=new Pe(new _e(.24,5.9,.18),e);A.position.set(v*.98,3.55,m+M*.53),A.castShadow=!0,i.add(A)}}let c=(m,d,y,v,M)=>{for(let A of[-o,o]){let T=[];for(let R=0;R<=30;R++){let w=R/30;T.push(Ge(A,er(d,v,w)-M*4*w*(1-w),er(m,y,w)))}n.push(Ze(new bn(new Sn(T),40,.038,7),"#5d544c"));for(let R=1;R<60;R++){let w=er(m,y,R/60),S=R/60,_=er(d,v,S)-M*4*S*(1-S),P=es(w)+.05;_>P+.06&&n.push(Ze(new _e(.009,_-P,.009),"#6a625a",$e(A,(_+P)/2,w)))}}};c(s,6.7,r,6.7,4.75),c(7,1.55,s,6.7,.5),c(r,6.7,61,.9,.5);for(let m of[s,r])for(let d of[1,-1])for(let y of[-o,o])for(let v=1;v<10;v++){let M=Ge(y,6.6,m),A=Ge(y,es(m+d*v*.95)+.08,m+d*v*.95),T=A.clone().sub(M);n.push(Ze(new Re(.006,.006,T.length(),4),"#6f675f",new tt().compose(M.add(A).multiplyScalar(.5),new zt().setFromUnitVectors(Ge(0,1,0),T.normalize()),Ge(1,1,1))))}let l="#7d6a55";for(let m=6;m<67;m+=.62){let d=es(m),y=es(m+.62),v=Math.atan2(y-d,.62);for(let M of[-o,o,-.05,.05]){let A=Math.abs(M)>1;t.push(Ze(new _e(A?.03:.018,.02,.63),l,$e(M,(d+y)/2+(A?.17:.07),m+.31,-v))),A&&t.push(Ze(new _e(.03,.03,.63),l,$e(M,(d+y)/2+.02,m+.31,-v)),Ze(new _e(.014,.18,.018),l,$e(M,d+.09,m)),Ze(new _e(.01,.012,.64),l,$e(M,(d+y)/2+.09,m+.31,-v+.25)))}t.push(Ze(new _e(2.7,.07,.06),"#5c5046",$e(0,d-.08,m)))}for(let m=9;m<62;m+=3.1)for(let d of[-1.24,1.24]){let y=es(m);t.push(Ze(new Re(.007,.01,.5,6),"#2f3a3a",$e(d,y+.25,m)),Ze(new Qe(.024,8,6),"#fff0c8",$e(d,y+.52,m)))}for(let m=58;m<66;m+=2.4)t.push(Ze(new _e(2.3,es(m),.3),"#9b8468",$e(0,es(m)/2-.08,m)));let u=Vt(t,{roughness:.7}),h=Vt(n,{roughness:.5,metalness:.3});u.castShadow=h.castShadow=u.receiveShadow=!0,i.add(u,h);let p=new bt(2.62,62,1,124).rotateX(-Math.PI/2);p.translate(0,0,37);let f=p.attributes.position;for(let m=0;m<f.count;m++)f.setY(m,es(f.getZ(m))+0);p.computeVertexNormals();let g=qr("#fff",{roughness:.85,side:ht});g.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+Ft).replace("#include <color_fragment>","{vec2 f=fwidth(wq)+1e-5;float x=abs(wq.x);vec3 a=vec3(.12,.122,.126)*(.8+.4*fbm(wq*2.2))*(1.-.2*n2(wq*vec2(11.,.4)));float fa=(1.-smoothstep(.010,.010+f.x,abs(x-.47)))*step(.5,fract(wq.y*2.4))+(1.-smoothstep(.008,.008+f.x,abs(x-.93)))+(1.-smoothstep(.007,.007+f.x,abs(x-.10)));a=mix(a,vec3(.72,.71,.66),min(fa,1.)*.85);float jt=1.-smoothstep(.01,.01+f.y,abs(fract(wq.y/3.1)-.5)*3.1);a*=1.-.5*jt;vec3 md=vec3(.36,.27,.18)*(.75+.4*h2(vec2(floor(wq.y*14.),1.)))*(1.-.5*step(.92,fract(wq.y*14.)));diffuseColor.rgb=mix(a,md,smoothstep(.97,.975,x));}")};let x=new Pe(p,g);return x.receiveShadow=!0,i.add(x),i}function Xd(i,e,t){let n=e||t,s=new cn,r=Ge(-.02,.5,-.8).normalize(),o="#dfcdb8";s.fog=new Gi(o,60,300);let a=Si("#2e6db3","#9dbbd8",o,r,"#ffdca6");s.add(a);let c=$s("#15465a","#a3bccd",r,"#ffe2b0",o,230);c.position.set(0,-.9,60),s.add(c);{let C=new cn;C.add(Si("#2e6db3","#a9c2da","#75695c",r,"#ffdca6")),s.environment=new _i(i).fromScene(C,0,.1,2e3).texture,s.environmentIntensity=.62}s.add(new ni("#d8e0ec","#7d6a55",.95));let l=new gi("#ffd7a2",4),u=e?2048:4096;l.castShadow=!0,l.shadow.mapSize.set(u,u),l.shadow.autoUpdate=!1,l.shadow.needsUpdate=!0,l.shadow.bias=-4e-4,l.shadow.normalBias=.035,l.target.position.set(0,0,95),l.position.copy(l.target.position).addScaledVector(r,160),s.add(l,l.target);{let C=l.shadow.camera,E=new tt().lookAt(l.position,l.target.position,Ge(0,1,0)).setPosition(l.position).invert(),U=new kn;for(let F of[-20,22])for(let re of[0,15])for(let oe of[0,196])U.expandByPoint(Ge(F,re,oe).applyMatrix4(E));C.left=U.min.x,C.right=U.max.x,C.bottom=U.min.y,C.top=U.max.y,C.near=1,C.far=340}let h=lg(41),p=qr("#fff",{roughness:.8});s.add(Tn([[-20,-6],[-13,-9],[-6,-5],[-4.5,3],[-7,9],[-14,11],[-20,6]],.7,"#66874a","#a39681",.02));let f=pl();f.position.set(-13,0,2),f.scale.setScalar(.6),f.rotation.y=Math.PI+.36,s.add(f),s.add(Tn([[-3,2],[3,-16],[40,-26],[70,-10],[74,20],[40,14],[14,10],[4,10],[-3,9]],.9,"#777566","#8b8175",0));let g=[],x=[],m=[],d=[],y=["#b9a48a","#cbb79a","#8f6250","#c2bcae","#d8cdb8","#7f94a0","#9c6650","#8aa3b2","#a98f72","#ded5c4"],v=.45,M=()=>y[h()*10|0];for(let C=0;C<70;C++){let E=6+h()*50,U=-12+h()*17;E<9&&U>-2||_s(g,x,h,E,U,1.2+h(),1.2+h(),.8+h()*2.6,M(),0,v)}for(let C=0;C<(n?150:260);C++){let E=C%2?1:-1,U=E*(74+h()*50),F=-40+h()*250;d.push({x:U,y:-.4,z:F,w:3+h()*4,d:3+h()*5,h:1+h()*h()*9,c:M()})}for(let C of[1,-1])d.push({x:C*100,y:-1,z:90,w:60,d:300,h:.9,c:"#7f8168"});s.add(Tn([[-46,64],[-30,63.5],[0,63],[30,63.5],[46,64],[49,100],[49,240],[-49,240],[-49,100]],1,"#777468","#8b8175",-.03),dg());let A=[[4.95,91.4,2.12],[-13.9,107,1.72],[-4.75,75.8,1.62]],T=[],R=(C,E,U,F,re,oe)=>_s(g,x,h,C,E,U,F,re,oe,0,v);for(let C=-5;C<5;C++)for(let E=0;E<33;E++){let U=C*ts+1.4,F=(C+1)*ts-1.4,re=Qt+E*$n+.48,oe=re+$n-.96;if(oe>237||re>Zn+2&&(E+C)%7===3||oe>Pt&&re<Zn&&F<18&&U>-18)continue;let ne=re<Pt?1:.62,se=Math.exp(-((re-100)**2)/900);for(let $=0;$<2;$++){let ce=U;for(;ce<F-.1;){let Ae=Math.min(1.15+h()*1.5,F-ce);F-ce-Ae<.8&&(Ae=F-ce);let fe=ce+Ae/2,Me=(oe-re)/2-.02,Fe=re+Me/2+$*(Me+.04);if(ce+=Ae,A.some(Se=>Math.abs(Se[0]-fe)<Se[2]+Ae/2-.15&&Math.abs(Se[1]-Fe)<Se[2]+Me/2-.15))continue;let V=Math.min(fe-U,F-fe)<1.6,me=(1.3+h()*2.4+(h()<.36?h()*7*(.45+se):0)+(V?h()*2.6:0))*ne;re>Pt&&(me=1.5+h()*2.2+(h()<.12?h()*4:0)),re<Qt+6&&Math.abs(fe)<6&&(me=Math.min(me,4)),R(fe,Fe,Ae-.03,Me,me,M())}}}for(let[C,E,U]of A){let F=Math.floor(C/ts)*ts+1.4,re=F+ts-2.8;for(let[oe,ne]of[[F,C-U],[C+U,re]])if(ne-oe>.6)for(let se of[1,-1])R((oe+ne)/2,E+se*1.06,ne-oe-.05,2.06,2.6+h()*2.4,M())}let w={value:.09},S=oi(w,{esc:v,sol:r,loja:1});for(let C of[[5.9,143.5-4],[-7.2,Pt-3.6]])g.push({x:C[0],y:0,z:C[1],w:1,d:1,h:C[0]>0?19:15,c:C[0]>0?"#e4e0d6":"#8fabbb"});{let C=_l(oi(w,{esc:.72,sol:r}));C.G.scale.setScalar(.56),C.G.position.set(4.95,0,91.4);let E=vl(oi(w,{esc:.72,sol:r}));E.G.scale.setScalar(.6),E.G.position.set(-13.9,0,107);let U=Ml();U.G.scale.setScalar(.5),U.G.position.set(-4.75,0,75.8),s.add(C.G,E.G,U.G)}let _=ai(g,S),P=ai(x,p,10,!1),z=ai(d,oi(w,{esc:.9,sol:r}),40);z.traverse(C=>C.castShadow=!1),s.add(_,P,z);{let C=g.filter((F,re)=>F.y+F.h<5.5&&F.y+F.h>1.2&&re%4===0).slice(0,90),E=new hn(Sl(),new st({vertexColors:!0,roughness:.9}),C.length),U=new tt;C.forEach((F,re)=>E.setMatrixAt(re,U.compose(Ge(F.x-F.w*.25,F.y+F.h,F.z+F.d*.2),new zt,Ge(.42,.42,.42)))),E.castShadow=!0,E.frustumCulled=!1,s.add(E)}s.add(mg(),pg());{let C=[["STUDY IN","THE USA","#0f3f7d","#fff"],["BEM-VINDO","A NOVA YORK","#205B5B","#E2AE53"],["BIENVENIDO","A NUEVA YORK","#8c1d2c","#fff"],["WELCOME","TO NEW YORK","#E2AE53","#133838"],["SAES","Professional Services","#133838","#E2AE53"],["BROADWAY","TONIGHT 8 PM","#26124d","#ffd45e"]];for(let E=0;E<10;E++){let U=C[E%6],F=E%2?1:-1,re=hg(74+E*5.2)+2.6+(E%3-1)*.5,oe=gt(512,320,($,ce,Ae)=>{let fe=$.createLinearGradient(0,0,ce,Ae);fe.addColorStop(0,U[2]),fe.addColorStop(1,"#"+new Be(U[2]).multiplyScalar(.55).getHexString()),$.fillStyle=fe,$.fillRect(0,0,ce,Ae),$.strokeStyle=U[3],$.lineWidth=8,$.strokeRect(14,14,ce-28,Ae-28),$.fillStyle=U[3],$.textAlign="center",$.font='700 86px "Exo 2",Arial,sans-serif',$.fillText(U[0],ce/2,150,ce-70),$.font='600 48px "Exo 2",Arial,sans-serif',$.fillText(U[1],ce/2,232,ce-70)}),ne=new Pe(new bt(1.15,.72),new st({color:"#111",emissive:"#fff",emissiveMap:oe,emissiveIntensity:.95,roughness:.4}));ne.position.set(F*1.33,.95+E%3*.42,re),ne.rotation.y=-F*(Math.PI/2+0)+(F>0?-.32:.32)*0,ne.rotation.y=F>0?-Math.PI/2-.42:Math.PI/2+.42,s.add(ne);let se=new Pe(new _e(1.2,.77,.05),qr("#22272a"));se.position.copy(ne.position).add(Ge(Math.sin(ne.rotation.y),0,Math.cos(ne.rotation.y)).multiplyScalar(-.032)),se.rotation.y=ne.rotation.y,se.castShadow=!0,s.add(se)}}{let C=[],E=[],U="#2d4a3c";for(let ne=0;ne<15;ne++){let se=Qt+ne*$n;for(let $ of[1,-1]){let ce=$*1.03,Ae=se-$*.4;C.push(Ze(new Re(.01,.014,.42,8),"#3b4446",$e(ce,.21,Ae)),Ze(new Re(.006,.008,.5,6),"#3b4446",$e(ce-$*.25,.41,Ae,0,0,Math.PI/2)));for(let fe of[.18,.46])C.push(Ze(new _e(.03,.078,.03),"#d79a16",$e(ce-$*fe,.365,Ae)),Ze(new Re(.009,.009,.034,10).rotateX(Math.PI/2),"#401010",$e(ce-$*fe,.39,Ae)),Ze(new Re(.009,.009,.034,10).rotateX(Math.PI/2),"#5dffa0",$e(ce-$*fe,.342,Ae)));E.push($e(ce-$*.02,.455,Ae-.02,0,Math.PI)),C.push(Ze(new Re(.01,.013,.045,8),"#b8322a",$e(ce,.022,se+1.2)),Ze(new Qe(.011,8,6),"#b8322a",$e(ce,.047,se+1.2)));for(let fe=0;fe<3;fe++)C.push(Ze(new _e(.028,.055,.026),["#c23b2e","#2b61a8","#d9a31c"][fe],$e(ce,.03,se+3.3+fe*.036)));C.push(Ze(new Re(.016,.014,.05,10),"#2f3a36",$e(ce,.026,se-.44*$)))}for(let $ of[1.4,3.8])for(let ce of[1,-1])C.push(Ze(new Re(.007,.011,.52,6),"#454d50",$e(ce*1,.26,se+$)),Ze(new _e(.2,.008,.012),"#454d50",$e(ce*.92,.52,se+$)),Ze(new _e(.055,.01,.022),"#fff0cf",$e(ce*.83,.515,se+$)));if(ne%3===1){let $=ne%2?1:-1,ce=$*1.1,Ae=se+2.2;C.push(Ze(new _e(.07,.06,.13),"#d5dadb",$e(ce,.055,Ae)),Ze(new Re(.003,.003,.12,5),"#999",$e(ce,.13,Ae)));for(let fe=0;fe<8;fe++)C.push(Ze(new kt(.095,.035,8,1,!0,fe*.7854,.7854),fe%2?"#e9e4d6":"#c9302a",$e(ce,.19,Ae)))}if(ne%4===2){let $=ne%2?-1:1,ce=$*1.12,Ae=se+.95;for(let fe of[-.05,.05])C.push(Ze(new _e(.006,.055,.24),U,$e(ce+fe,.03,Ae)));C.push(Ze(new _e(.11,.055,.006),U,$e(ce,.03,Ae+.12)),Ze(new bt(.095,.23).rotateX(-Math.PI/2),"#0c0d0e",$e(ce,.004,Ae)));for(let fe of[-.05,.05])C.push(Ze(new Re(.004,.004,.11,5),U,$e(ce+fe,.055,Ae-.12)),Ze(new Qe(.013,8,6),"#4fd08a",$e(ce+fe,.118,Ae-.12)))}}let F=gt(320,64,(ne,se,$)=>{ne.fillStyle="#14623d",ne.fillRect(0,0,se,$),ne.strokeStyle="#fff",ne.lineWidth=3,ne.strokeRect(5,5,se-10,$-10),ne.fillStyle="#fff",ne.font="700 42px Arial,sans-serif",ne.textAlign="center",ne.textBaseline="middle",ne.fillText("Broadway",se/2,$/2+3)}),re=new hn(new _e(.16,.032,.004),new st({map:F,roughness:.5}),E.length);E.forEach((ne,se)=>re.setMatrixAt(se,ne)),re.frustumCulled=!1,s.add(re);let oe=Vt(C,{roughness:.6});oe.castShadow=!0,oe.receiveShadow=!0,oe.frustumCulled=!1,s.add(oe)}Ts.s.value??=fg(),Ts.l.value.copy(r);let X=Ks({longeZ:n?150:164}),G=[];for(let C=0;C<14;C++)for(let E of[.85,1.75,2.65,3.45,4.25])for(let U of[1,-1])h()<.62&&!(U<0&&C>0&&C<4)&&G.push([U*1.06,0,Qt+C*$n+E,.32+h()*.1]);for(let C=0;C<70;C++){let E=-44+C*1.28+h()*.5;Math.abs(E)>1.9&&G.push([E,0,64.7+h()*1.1,.45+h()*.35])}for(let C=0;C<9;C++)for(let E of[1,-1]){let U=143.5+C*1.12+(E>0?.3:0);E>0&&U>146.6&&U<150.3||G.push([Yn+E*(.66+C%2*.1),.01,U,1+h()*.18,[1,2,0,3,1,5][(C*2+(E>0))%6]])}let ee=(C,E)=>kd(C,E)>.1&&!(Math.abs(C-Yn)<1.75&&E<156.8)&&!(Math.abs(C-.4)<1.15&&E>150&&E<163)&&Math.abs(C-pu(E))>.5&&Math.abs(C-mu(E))>.5&&Math.abs(E-155-1.2*Math.sin(C*.35))>.42&&Math.abs(E-191-1.4*Math.sin(C*.3+2))>.42&&Math.hypot(C-1.2,E-154.5)>2.1&&!(Math.hypot((C+11)/3.4,(E-166)/6)<1)&&!(Math.hypot((C-12.6)/2.6,(E-160)/5)<1);for(let C=0,E=0;E<(e?520:t?720:1e3)&&C<6e3;C++){let U=-15.8+h()*31.6,F=Pt+2.1+h()*(Zn-Pt-3.4);!ee(U,F)||gg(U*.35,F*.35)<.3||(G.push([U,.01,F,.62+h()*.55]),E++)}s.add(X(G));{let C=kr("#d9cfbb",[.3,.12]),E=new Nt,U=2;E.moveTo(-U,0),E.lineTo(-U,.12),E.quadraticCurveTo(0,.86,U,.12),E.lineTo(U,0),E.lineTo(1.35,0),E.quadraticCurveTo(0,.92,-1.35,0);let F=new Pe(new Kt(E,{depth:.34,bevelEnabled:!1,curveSegments:24}),C);F.position.set(-3,0,168.6),F.rotation.y=.35,F.castShadow=F.receiveShadow=!0,s.add(F);let re=[];for(let fe=0;fe<=22;fe++){let Me=-U+fe*2*U/22,Fe=.12+2*.25*(1-(Me/U)**2)*.74+0;for(let V of[.02,.32])re.push(Ze(new Re(.008,.01,.09,6),"#e4dac6",$e(Me,Fe+.04,V)));if(fe<22){let V=Me+2*U/22,me=.12+.5*(1-(V/U)**2)*.74;for(let Se of[.02,.32])re.push(Ze(new _e(Math.hypot(V-Me,me-Fe)+.01,.016,.024),"#eee6d4",$e((Me+V)/2,(Fe+me)/2+.09,Se,0,0,Math.atan2(me-Fe,V-Me))))}}let oe=Vt(re);oe.position.copy(F.position),oe.rotation.copy(F.rotation),s.add(oe);let ne=[[0,0],[.6,0],[.62,.07],[.55,.08],[.53,.04],[.12,.04],[.09,.2],[.26,.27],[.27,.3],[.07,.3],[.05,.44],[.14,.48],[.03,.5],[.03,.6],[0,.62]].map(fe=>new ye(...fe)),se=new Pe(new tn(ne,32),C);se.position.set(1.2,.012,154.5),se.castShadow=!0,s.add(se);let $=new Pe(new mi(.53,32).rotateX(-Math.PI/2),qr("#4c8390",{roughness:.08,metalness:.3}));$.position.set(1.2,.066,154.5),s.add($);let ce=[];for(let fe=Pt+3;fe<Zn-3;fe+=1.5)for(let[Me,Fe]of[[pu,1],[mu,-1]]){let V=Me(fe)+Fe*.27;kd(V,fe)<.05||ce.push(Ze(new _e(.035,.006,.15),"#6b4a2e",$e(V,.036,fe)),Ze(new _e(.006,.034,.15),"#6b4a2e",$e(V+Fe*.018,.055,fe)),Ze(new _e(.03,.032,.008),"#2a2e2c",$e(V,.018,fe+.05)),Ze(new _e(.03,.032,.008),"#2a2e2c",$e(V,.018,fe-.05)),Ze(new Re(.005,.009,.24,6),"#1f2a27",$e(V,.12,fe+.5)),Ze(new Qe(.017,8,6),"#fff3cf",$e(V,.255,fe+.5)))}for(let fe=143.6;fe<152.6;fe+=1.45)for(let Me of[1,-1]){let Fe=Yn+Me*.355,V=fe===143.6?fe:fe-.1;ce.push(Ze(new _e(.035,.005,.17),"#6b4a2e",$e(Fe,.034,V+1)),Ze(new _e(.005,.032,.17),"#6b4a2e",$e(Fe+Me*.018,.053,V+1)),Ze(new _e(.03,.032,.007),"#2a2e2c",$e(Fe,.017,V+1.06)),Ze(new _e(.03,.032,.007),"#2a2e2c",$e(Fe,.017,V+.94)),Ze(new Re(.005,.009,.26,7),"#1f2a27",$e(Fe,.13,V+.4)),Ze(new Qe(.018,9,7),"#fff3cf",$e(Fe,.275,V+.4)),Ze(new Re(.02,.012,.012,8),"#1f2a27",$e(Fe,.293,V+.4)))}for(let fe=0;fe<9;fe++){let Me=h()*6.3,Fe=.2+h()*.5,V=1.6+Math.cos(Me)*5.4*Fe,me=172+Math.sin(Me)*12*Fe;ce.push(Ze(new Qe(.075,10,5,0,6.3,1.57,1.57),["#a8542f","#e9e4d8","#2f6b62"][fe%3],$e(V,.045,me,0,Me,0,[.8,.55,2.1])),Ze(new Dn(.014,.03,3,6),["#c9402f","#2b5fa5"][fe%2],$e(V,.07,me)))}let Ae=Vt(ce);Ae.castShadow=!0,Ae.receiveShadow=!0,s.add(Ae)}let te=[],Y=[],N=[],k=[],ie=[],ge=["#f4f4f2","#1b1d20","#7d858a","#a11f22","#20406e","#c9cdd0","#30363a","#e9e6df","#5b1f28","#33564a"],De=(C,E)=>{let U=h();U<.36?Y.push({...C,c:"#f0ac12"}):U<.7?N.push({...C,c:ge[h()*10|0]}):U<.955||E?k.push({...C,c:ge[h()*10|0]}):ie.push({...C,c:"#eef0f1"})},Te=Pt-.6-6;for(let[C,E]of[[-.28,1.55],[-.7,1.15],[.28,1.45],[.7,1.05]])for(let U=0;U<Te-.8;U+=.62+h()*1.1)De({x:C,z:C<0?6:Pt-.6,a:C<0?0:Math.PI,tp:1,v:E,f:U,l:Te},C===-.7);for(let C of[-3,-2,-1,1,2,3])for(let[E,U]of[[-.28,1.5],[-.7,1.1],[.28,1.4],[.7,1]]){let F=Math.abs(C)<2?Pt-Qt:Zn-Qt;for(let re=0;re<F;re+=1.1+h()*2.2)De({x:C*ts+E,z:E<0?Qt:Qt+F,a:E<0?0:Math.PI,v:U,f:re,l:F})}for(let C=0;C<15;C++)for(let E of[1,-1])for(let U=0;U<9;U++)h()<.8-U*.05&&De({x:E*(1.42+U*.4+h()*.04),z:Qt+C*$n-E*.15,a:-E*Math.PI/2},1);let B={roughness:.16,metalness:.28,envMapIntensity:1.25};for(let[C,E]of[[[xl("taxi"),yl("taxi")],Y],[[xl("sedan"),yl("sedan")],N],[[xl("suv"),yl("suv")],k],[[iu(1),iu(0)],ie]])te.push(du(C,E,{mata:B,perto:e?3.4:5.2,longe:62,raio:.25}));{let C=[[],[]],E=[],U=["#23282d","#7b2f2b","#2f4a6b","#c9b48c","#51603e","#8c8f92","#d9d4c8","#b0532c","#3a2f45","#c9403a","#1f5e5e","#e0b04a"],F=(ne,se)=>C[se??h()*2|0].push({c:U[h()*12|0],k:h(),s:.86+h()*.24,...ne});for(let ne=0;ne<620;ne++){let se=h()<.5?1:-1,$=h()<.5;F({x:se*(1.1+h()*.23),z:$?Qt:Pt,a:$?0:Math.PI,v:.085+h()*.06,f:h()*(Pt-Qt),l:Pt-Qt})}for(let ne=0;ne<14;ne++)for(let se of[1,-1]){for(let $=0;$<5;$++)F({x:se*(1+h()*.14),z:Qt+ne*$n+(h()<.5?1:-1)*(.38+h()*.14),a:-se*Math.PI/2+(h()-.5)*.8});for(let $=0;$<2;$++)F({x:se*(1.12+h()*.2),z:Qt+ne*$n+.7+h()*3.6,a:h()*6.3})}for(let ne=0;ne<110;ne++){let se=h()<.5?1:-1,$=h()<.5;F({x:se*(1.02+h()*.2),z:$?6:66,a:$?0:Math.PI,tp:1,v:.09+h()*.05,f:h()*60,l:60})}let re=Zn-Pt-2;for(let ne=0;ne<230;ne++){let se=h()<.5,$=h()<.5?2:3;F({x:(h()-.5)*.3,z:se?Pt+1:Zn-1,a:se?0:Math.PI,tp:$,v:.08+h()*.08,f:h()*re,l:re})}for(let ne=0;ne<44;ne++){let se=h()<.5;F({x:Yn+(se?-1:1)*(.05+h()*.16),z:se?Pt+1.6:Qs,a:se?0:Math.PI,v:.07+h()*.05,f:h()*(Qs-Pt-1.6),l:Qs-Pt-1.6})}for(let ne=0;ne<34;ne++){let se=ne<14,$=h()<.5,ce=se?Qs-Pt-1.6:re,Ae={z:$?Pt+(se?1.6:1):se?Qs:Zn-1,a:$?0:Math.PI,tp:se?0:ne%2?2:3,v:.072,f:h()*ce,l:ce,s:.95},fe=se?Yn+($?-.14:.14):0;F({...Ae,x:fe-.021},0),F({...Ae,x:fe+.021,s:.88},1)}for(let ne=0;ne<44;ne++){let se=h()*6.3,$=.78+h()*.9;F({x:1.2+Math.cos(se)*$,z:154.5+Math.sin(se)*$*.8,a:se+1.6})}for(let ne=0;ne<50;ne++)F({x:-11+(h()-.5)*5,z:166+(h()-.5)*9,a:h()*6.3});let oe=["#b3262b","#205B5B","#E2AE53","#2b61a8","#e9e6df","#3a3f42","#d1495b"];for(let ne=0;ne<58;ne++){let se=ne<16,$=h()<.5,ce=se?Qs-Pt-1.6:re;E.push({x:se?Yn+($?-.055:.055):$?-.08:.08,z:$?Pt+(se?1.6:1):se?Qs:Zn-1,a:$?0:Math.PI,tp:se?0:ne%2?2:3,v:.55+h()*.3,f:h()*ce,l:ce,c:oe[ne%7],k:h(),s:1})}C.forEach((ne,se)=>te.push(du([su(se,!0),su(se,!1)],ne,{tipo:1,mata:{roughness:.85},perto:e?2.4:3.6,longe:30,raio:.12}))),te.push(du([ru(!0),ru(!1)],E,{tipo:2,mata:{roughness:.5},perto:e?2.6:4,longe:34,raio:.12}))}te.forEach(C=>s.add(C));{let C=[],E=(F,re,oe,ne,se=1)=>{for(let $ of ou[F]())C.push($.applyMatrix4($e(re,.013,oe,0,ne,0,se)))};for(let[F,re]of[[146.4,-1],[149.3,1],[151.6,-1],[144.6,1]])E("banco",Yn+re*.335,F,-re*Math.PI/2);E("abraco",Yn-.42,148.2,.7),E("abraco",Yn+.5,151.9,2.1),E("abraco",2.75,154.2,1.2),E("pedido",.02,153.25,1.25),E("piquenique",Yn-1.05,150.4,.5),E("piquenique",Yn+1.25,147.2,2.2),E("piquenique",-1.6,156.9,1.1),s.add(Hr(C));let U=Pd();U.position.set(Yn+1.02,.012,149),U.rotation.y=Math.PI+.26,U.scale.setScalar(.86),s.add(U)}let J=[[.1,163.4,.7],[1.9,165.2,-1.2],[-.9,166.6,2],[3.1,168.5,.2],[1,172.5,1.5]].map(([C,E,U])=>{let F=Hr(ou.barco());return F.position.set(C,.012,E),F.rotation.y=U,F.scale.setScalar(1.12),s.add(F),F}),O=document.documentElement.lang==="es",W=Dd("SAES PROFESSIONAL SERVICES",O?"Su futuro comienza aqu\xED":"O seu futuro come\xE7a aqui");W.traverse(C=>C.castShadow=!1),s.add(W);let ae=[[$i("#f6f7f5","#205B5B",1.7),C=>[-9+5.2*(C-1.6),17.6+1.2*Math.sin(C*.8)]],[$i("#16323c","#E2AE53",1.35),C=>[4.6+1.1*Math.sin(C*.55),9+7.4*(C-1.4)]],[$i("#b8322a","#f6f7f5",1.35),C=>[-5.2+1.2*Math.sin(C*.7+1),54-6.5*(C-1.5)]]];ae.forEach(([C])=>{C.traverse(E=>E.castShadow=!1),s.add(C)});let de=[],pe=Gr();for(let C=0;C<24;C++){let E=new ln(new xn({map:pe,color:"#f1e6d6",transparent:!0,depthWrite:!1}));s.add(E),de.push({s:E,x:[.88,-.86,.9][C%3],z:[80.6,92.4,103][C%3],f:C/24*3+h(),r:h()})}let we=[];for(let C=0;C<6;C++){let E=C<2,U=E?[Ze(new _e(.9,.36,3.2),"#d9772f"),Ze(new _e(.8,.3,2.8),"#e8842f",$e(0,.33,0)),Ze(new _e(.82,.09,2.6),"#1d2a30",$e(0,.36,0)),Ze(new _e(.5,.18,.5),"#f3efe6",$e(0,.56,1)),Ze(new Re(.09,.09,.4,8),"#2b2f31",$e(0,.68,-.3))]:[Ze(new Qe(.16,10,6,0,6.3,1.57,1.57),"#f4f2ec",$e(0,.1,0,0,0,0,[.8,.8,2.6])),Ze(new Re(.008,.01,1.1,5),"#ddd",$e(0,.6,.05)),Ze(new Re(.001,.3,1,3,1).scale(.05,1,1),"#fbfaf5",$e(0,.62,-.16))],F=Vt(U,{side:ht});F.position.set(E?6+C*9:-9+C*5,-.76,[24,40,16,30,38,50][C]),F.rotation.y=E?1.35:.6*C,s.add(F),we.push(F)}let Ne=Xn();Ne.traverse(C=>C.castShadow=!1),s.add(Ne);let D=Ge(-Math.sin(.36),0,-Math.cos(.36)),q=Ge(-13,7.93,2),Z=[[0,q.clone().addScaledVector(D,1.25).add(Ge(.3,-.1,0)),q.clone().add(Ge(.02,-.06,0))],[1,q.clone().addScaledVector(D,2.1).add(Ge(.8,.12,0)),q.clone().add(Ge(0,-.02,0))],[2.1,Ge(-7.4,7,-6.2),Ge(-7.6,6,10)],[3.2,Ge(-2,5.4,3.2),Ge(-.6,5.4,26)],[4.4,Ge(.35,3.5,12.4),Ge(.2,4.3,33)],[5.2,Ge(.64,2.48,23),Ge(.3,3.5,50)],[6,Ge(.58,2.5,37),Ge(.2,3.7,64)],[6.8,Ge(.62,2.3,49),Ge(.1,2.4,72)],[7.6,Ge(.15,1.25,63.5),Ge(0,1,84)],[8.5,Ge(-.8,.34,73),Ge(-.55,.5,88)],[9.5,Ge(-.905,.215,79.4),Ge(-.62,.42,92)],[10.2,Ge(-.58,.86,82),Ge(-.1,.25,90)],[10.9,Ge(-.25,2.9,87),Ge(0,-.2,93.6)],[11.6,Ge(-.1,4.9,97.5),Ge(.1,1.3,111)],[12.2,Ge(-.1,6.6,115),Ge(.3,3,143)],[13,Ge(.12,3.3,129.5),Ge(.6,.7,148)],[13.8,Ge(.4,.72,139.6),Ge(.95,.52,149)],[14.6,Ge(.5,.4,144.4),Ge(1,.4,152)],[15.5,Ge(.44,.33,149.3),Ge(.82,.3,155.5)],[16.3,Ge(-.05,.62,154),Ge(.7,.45,165)],[17,Ge(.1,1.5,160.5),Ge(.9,3.2,176)],[ws+1,Ge(.5,9,190),Ge(6,12,214)]],Q=(C,E,U)=>{let F=0;for(;F<C.length-2&&E>C[F+1][0];)F++;let[re,oe]=[C[F],C[F+1]],ne=C[Math.max(0,F-1)],se=C[Math.min(C.length-1,F+2)],$=oe[0]-re[0],ce=Gd((E-re[0])/$),Ae=oe[U].clone().sub(ne[U]).multiplyScalar(F?$/(oe[0]-ne[0]):$/(oe[0]-re[0])*.4),fe=se[U].clone().sub(re[U]).multiplyScalar($/(se[0]-re[0])),Me=ce*ce,Fe=Me*ce;return re[U].clone().multiplyScalar(2*Fe-3*Me+1).addScaledVector(Ae,Fe-2*Me+ce).addScaledVector(oe[U],3*Me-2*Fe).addScaledVector(fe,Fe-Me)},ue=[[-1,Ge(-22,9.8,-30)],[1,Ge(-15.5,10.8,-3)],[2.2,Ge(-15,12.2,14)],[3.6,Ge(-29,14,38)],[6,Ge(-58,17,80)]],be=[[7.6,Ge(-.75,30,12)],[9.6,Ge(-1.1,30,26)],[10.5,Ge(-1.1,30,37.5)],[10.95,Ge(-1.1,30,44)],[11.4,Ge(-1.1,30,53)],[12.8,Ge(-.6,26,108)],[14.6,Ge(-1.2,17,146)],[16.2,Ge(.8,12.4,165)],[17.4,Ge(1.6,11.6,182)],[ws+1.2,Ge(2.2,11.9,214)]],xe=C=>C<6.8?Q(ue,C,1):Q(be,C,1),Ee=new fs,Je=new tt,Ye=Mt,L=1,b={};return{S:s,aviao:Ne,luz:l,nivel(C){L=C},pos:xe,quadro(C,E,U){let F=Q(Z,C,1),re=Q(Z,C,2),oe=xe(C),ne=xe(C+.05),se=ne.clone().sub(oe),$=xe(C+.35).sub(xe(C+.3)),ce=wl(ws-1.7,ws-.35,C),Ae=Math.atan2(se.x,se.z)-Math.atan2($.x,$.z),fe=wl(ws-2.5,ws-.45,C);F.lerp(oe.clone().add(Ge(-4.4,2.5,-9.6)),fe),re.lerp(oe.clone().add(Ge(9,1.4,15)),fe),E.position.copy(F),E.up.set(Math.sin(U*.7)*.004*(1-fe),1,0),E.lookAt(re),E.updateMatrixWorld(),Ne.position.copy(oe),Ne.rotation.order="YXZ",Ne.rotation.set(er(-Math.atan2(se.y,Math.hypot(se.x,se.z))*.7,-.05,ce),er(Math.atan2(se.x,se.z),0,ce),er(Gd(Ae*2.4,-.45,.45),0,ce)),Ne.userData.estado(U,{farol:1,gear:ce,flap:ce}),Ts.p.value.set(oe.x,oe.y,oe.z,Ne.rotation.y);let Me=oe.x-r.x/r.y*oe.y,Fe=oe.z-r.z/r.y*oe.y;Ts.r.value.set(Me,3.4,Fe+5.5,Ne.rotation.y),Ee.setFromProjectionMatrix(Je.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse));for(let me of te)me.userData.passo(U,E,Ee.planes,L);c.material.uniforms.t.value=U,a.position.copy(E.position),we.forEach((me,Se)=>me.position.y=-.76+Math.sin(U*1.3+Se)*.02),J.forEach((me,Se)=>{me.position.y=.014+Math.sin(U*1.6+Se)*.003,me.rotation.z=Math.sin(U*1.2+Se*2)*.025}),W.visible=C<5,W.visible&&(W.position.set(3.6+(C-2.75)*5.4,8.15+Math.sin(C*1.1)*.08,17),W.rotation.y=Math.PI/2,W.userData.passo(U)),ae.forEach(([me,Se])=>{if(me.visible=C<7.4,!me.visible)return;let[Ve,Ce]=Se(C),[ve,Xe]=Se(C+.05);me.position.set(Ve,-.84,Ce),me.rotation.y=Math.atan2(ve-Ve,Xe-Ce),me.userData.passo(U)});let V=C>6&&C<12.5;de.forEach(me=>{if(me.s.visible=V,!V)return;let Se=(U*.35+me.f)%1;me.s.position.set(me.x+Math.sin(Se*3+me.r*6)*.05,.02+Se*.75,me.z+Se*.2),me.s.scale.setScalar(.1+Se*.55),me.s.material.opacity=.3*(1-Se)*wl(0,.15,Se)})}}}function gg(i,e){return .5+.5*Math.sin(i*1.7+Math.sin(e*1.3)*1.4)*Math.cos(e*1.1-Math.sin(i*.9))}var Es=3.35,Ci=9.05,An=Ci+ws,nn=An+5.5,li=nn+2.5,Tl=nn+5,xg=[[.4,0],[4.2,1],[6.6,2],[9.9,-1],[An+.9,3],[nn-.65,-1]],Yd=(i,e)=>new Promise((t,n)=>{if(window[i])return t();let s=document.createElement("script");s.src=(window.BASE||"")+"js/"+e+".js?v=11",s.onload=t,s.onerror=n,document.head.append(s)}),qd=()=>Yd("TERRA","terra").then(()=>Promise.all(["dia","agua","nuvens"].map(i=>new Po().loadAsync(window.TERRA[i])))).then(([i,e,t])=>{i.colorSpace=en;for(let n of[i,e,t])n.anisotropy=8,n.wrapS=hs;return{dia:i,agua:e,nuvens:t}});function yg(i,{onCaption:e=()=>{},onEnd:t=()=>{},onCarga:n=()=>{},direto:s=!1,parado:r=!1}={}){let o=new ol({antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);o.setPixelRatio(a),o.toneMapping=yc,o.toneMappingExposure=1,o.shadowMap.enabled=!0,o.shadowMap.type=hc,o.autoClear=!1,i.appendChild(o.domElement);let c=new on(38,1,.02,1500),l=tu(),u=null,h=null,p=null,f=null,g=!0,x=!1,m=0,d=0,y=0,v=-2,M=!1,A=0,T=[],R=0,w="",S=0,_=a,P=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((E=>{let U=E.getExtension("WEBGL_debug_renderer_info");return U?E.getParameter(U.UNMASKED_RENDERER_WEBGL):""})(o.getContext())),z=null,X=0,G=0,ee=0,te=!0,Y=()=>{let E=i.clientWidth||innerWidth,U=i.clientHeight||innerHeight;if(!z){c.clearViewOffset(),o.setScissorTest(!1);return}let{x:F,y:re,w:oe,h:ne,k:se}=z,$=2*U*.5*Math.tan(Math.asin(1/c.position.length()))/Math.tan(c.fov*Math.PI/360),ce=Math.min(oe,ne)*.9/$,Ae=Math.pow(ce,se);c.setViewOffset(E*Ae,U*Ae,E*Ae/2-F-oe/2,U*Ae/2-re-ne/2,E,U),o.setScissorTest(!0),o.setScissor(Math.max(0,F-2),Math.max(0,U-re-ne-2),oe+4,ne+4)},N=()=>{let E=i.clientWidth||innerWidth,U=i.clientHeight||innerHeight;o.setSize(E,U),c.aspect=E/U,c.fov=E/U<.8?54:38,c.updateProjectionMatrix(),l.m.uniforms.a.value=E/U,h?.tamanho(),g&&h&&r&&ie(li+6,li+6)},k=(E,U)=>{let F=c.near!==E||c.far!==U;c.near=E,c.far=U,F&&c.updateProjectionMatrix()};function ie(E,U){let F=c.aspect<.8;if(E<nn&&(c.clearViewOffset(),o.setScissorTest(!1)),o.clear(),u&&(E<Es||!h))k(.2,1400),o.toneMappingExposure=.95,u.quadro(Math.min(E,Es),c,U),o.render(u.S,c);else if(h)E>=Ci&&E<An&&f?(k(.03,1200),o.toneMappingExposure=.92,f.quadro(E-Ci,c,U),o.render(f.S,c)):E>=An&&E<nn&&p?(k(.2,1400),o.toneMappingExposure=.92,p.quadro(E-An,c,U,F),o.render(p.S,c)):(k(.01,60),o.toneMappingExposure=1.05,h.quadro(E<nn?Math.min(E-Es,5.7):5.7,c,U,E<nn?0:Zs((E-nn)/(li-nn)),Math.max(0,E-nn-.7),X),E>=nn&&Y(),o.render(h.S,c));else return;let re=0,oe=0;for(let ne of[Es,Ci,An,nn]){let se=(E-ne)/.8;Math.abs(se)<1&&(re=1-Qh(.12,1,Math.abs(se)),oe=se+1)}if(re>.001&&(l.m.uniforms.k.value=re,l.m.uniforms.z.value=oe+ee,o.render(l.s,c),Math.abs(E-An)<.8)){let ne=E<An?f:p;if(ne?.aviao){let se=o.shadowMap.autoUpdate;o.shadowMap.autoUpdate=!1,o.clearDepth(),c.layers.set(1),o.render(ne.S,c),c.layers.set(0),o.shadowMap.autoUpdate=se}}}let ge=E=>E<Es||!h?"A":E>=Ci&&E<An?"M":E>=An&&E<nn?"N":"G";function De(E,U){{let re=ge(E);re!==w&&(w=re,!x&&Ye[re]!==a&&(a=Ye[re],T=[],R=0,o.setPixelRatio(a),N()))}let F=-1;for(let[re,oe]of xg)E>=re&&(F=oe);F!==v&&(v=F,e(F)),ie(E,U),E>=(G||Tl)&&!M&&(M=!0,t(),setTimeout(()=>{x||(Te(u),Te(p),Te(f),u=p=f=null)},2500))}let Te=E=>E?.S.traverse(U=>{U.geometry?.dispose(),[].concat(U.material||[]).forEach(F=>{F.map?.dispose(),F.dispose()})});function B(E){if(!g)return;if(m=requestAnimationFrame(B),document.hidden){A=0;return}if(x)return;if(A){let F=E-A;if(F>80&&(d+=F-80),S=F>130?S+Math.min(F,400):Math.max(0,S-F*2),S>3500&&y<Tl-1.6&&!M&&!window.__semMedida&&(S=-1e9,C.skip()),F<700&&(T.push(F),R+=F,T.length>8&&R>1400)){let re=T.sort((ne,se)=>ne-se)[T.length*.6|0];T=[],R=0;let oe=Math.min(1,_)*.66;re>27&&a>oe?(Ye[w]=a=Math.max(oe,a*(re>45?.74:.86)),o.setPixelRatio(a),N()):re>40&&w==="M"&&f?.nivel(.5)}}A=E,y=(E-d)/1e3,!te&&Ne&&y<nn&&(d=E-(li+.7)*1e3,y=li+.7);let U=y>=Es&&!Ne?Es:y>=Ci&&y<An&&!q?Ci:y>=An&&y<nn&&!D?An:0;U&&(d=E-U*1e3,y=U,ee+=.012),y>=Es+.9&&Ne&&!we&&y<Ci&&xe().catch(Je),q&&!pe&&y>=Ci+.9&&y<nn&&Ee().catch(Je),De(y,y)}let J=new Gn(64,64),O=()=>new Promise(E=>setTimeout(E,0)),W=async(E,U)=>{if(E.S.traverse(re=>{re.isLight&&re.layers.enable(1)}),E.aviao?.traverse(re=>re.layers.enable(1)),await o.compileAsync(E.S,c),!g)return;await O();let F=z;z=null,o.setScissorTest(!1),c.clearViewOffset();for(let re of U)re(),o.setRenderTarget(J),o.render(E.S,c),o.setRenderTarget(null),await O();z=F},ae=null,de=null,pe=null,we=null,Ne=!1,D=!1,q=!1,Z=!1,Q=null,ue=new Promise(E=>Q=E),be=()=>de??=(async()=>{if(ae=ae||await qd(),!g)return;let E=Bd(o,ae);for(let U in ae)o.initTexture(ae[U]);await W(E,[()=>{k(.01,60),E.quadro(2,c,0)}]),g&&(h=E,h.tamanho(),Ne=!0)})(),xe=()=>we??=(async()=>{if(await Promise.all([be(),Yd("ESTATUA","estatua")]),await O(),!g)return;let E=Xd(o,innerWidth<700,P),U=F=>()=>{k(.03,1200),E.quadro(F,c,0)};await W(E,[U(1),U(4),U(9.5),U(14.6),U(17.5)]),g&&(f=E,q=!0)})(),Ee=()=>pe??=(async()=>{if(await xe(),await O(),!g)return;let E=zd(o),U=F=>()=>{k(.2,1400),E.quadro(F,c,0,!1)};await W(E,[U(1),U(4)]),g&&(p=E,D=!0)})(),Je=E=>{console.warn("abertura",E),M||(M=!0,t())};o.domElement.addEventListener("webglcontextlost",E=>{E.preventDefault(),g=!1,Je(new Error("contexto"))});let Ye={A:_,G:_,M:_,N:_};async function L(){if(window.__semMedida||r)return;let E=o.getContext(),U=new Uint8Array(4),F=$=>{a=$,o.setPixelRatio($),N()},re=$=>{$(),E.readPixels(0,0,1,1,E.RGBA,E.UNSIGNED_BYTE,U);let ce=performance.now();return $(),$(),E.readPixels(0,0,1,1,E.RGBA,E.UNSIGNED_BYTE,U),(performance.now()-ce)/2},oe=async($,ce,Ae)=>{let fe=_*.5,Me=_*.85;F(fe);let Fe=re(ce);if(await O(),Fe>70)return Ye[$]=Ae,Fe;F(Me);let V=re(ce);await O();let me=Math.max(.01,(V-Fe)/(Me*Me-fe*fe)),Se=Math.max(0,Fe-me*fe*fe);return Ye[$]=Math.min(_,Math.max(Ae,Math.sqrt(Math.max(0,13.5-Se)/me))),Se},ne=Math.min(1,_)*.7,se=await oe("M",()=>ie(Ci+15,1),ne);se>11&&f&&f.nivel(se>20?.45:.7),await oe("N",()=>ie(An+3.6,1),ne),Ye.A=Ye.G=Math.min(_,Math.max(Ye.N,ne)),F(Ye.A)}let b=(async()=>{let E=qd();if(E.catch(()=>{}),await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load("500 40px Poppins")]),s)ae=await E,await be();else{let U=performance.now(),F=innerWidth<700?11e3:9e3;n(.06);let re=Ld(o);if(await W(re,[()=>{k(.2,1400),re.quadro(1,c,0)},()=>re.quadro(3,c,0)]),!g)return;u=re,n(.25);let oe=(async()=>{for(let[ne,se]of[[be,.42],[xe,.8],[Ee,.95]]){if(!g||!te)return;await ne(),n(se)}g&&te&&!Z&&(N(),await L()),n(1)})();oe.catch(Je),await Promise.race([oe,ue,new Promise(ne=>setTimeout(ne,Math.max(0,F-performance.now()+U)))]),te||await be()}g&&(N(),Z=!0,d=performance.now()-(s?(li+.7)*1e3:0),r?ie(li+6,li+6):m=requestAnimationFrame(B))})();b.catch(Je),addEventListener("resize",N);let C={FIM:Tl,pronto:b,tudo:()=>b.then(Ee),nitido(){let E=Ye.G;a<E&&(a=E,T=[],o.setPixelRatio(a),N())},skip(){if(!Z||!h){te=!1,Q(),M||(M=!0,t());return}if(y<Tl-.6){let E=y<nn?li-1.5:y;d=performance.now()-E*1e3,G=E+1.5}},janela(E){z=E,r&&h&&ie(li+6,li+6)},gira(E){X=E},get cedo(){return!h},get _d(){return{R:o,A:u,G:h,N:p,M:f,cam:c}},seek(E){x=!0,y=E,De(E,E)},dispose(){g=!1,cancelAnimationFrame(m),removeEventListener("resize",N),[u,h,p,f].forEach(Te),o.dispose(),o.forceContextLoss(),o.domElement.remove()}};return C}return s0(_g);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
