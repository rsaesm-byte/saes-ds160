// Abertura 3D da Saes Professional Services (WebGL + three.js)
// Um voo do Brasil até os Estados Unidos. No fim, globo + rota dourada lembram o símbolo da marca.
import * as T from 'three';
import LAND from './continentes.js';

const COR={fundo:0x0d2c2d,mar:0x174848,verde:0x55a891,claro:0xa9dccb,ouro:0xe2ae53,papel:0xf5f6f7,tinta:'#133838'};
const DUR=11.5, V=(...a)=>new T.Vector3(...a);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const ll=(la,lo,r=1)=>{const f=la*Math.PI/180,l=lo*Math.PI/180;return V(Math.cos(f)*Math.sin(l),Math.sin(f),Math.cos(f)*Math.cos(l)).multiplyScalar(r)};
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.62,metalness:.05,flatShading:true,...o});
const slerp=(a,b,t)=>{const w=a.angleTo(b);if(w<1e-4)return a.clone();return a.clone().multiplyScalar(Math.sin((1-t)*w)/Math.sin(w)).addScaledVector(b,Math.sin(t*w)/Math.sin(w))};

/* rota sobre a esfera, com altura */
function rota(a,b,h){const p=t=>slerp(a,b,clamp(t)).multiplyScalar(1.02+h*Math.pow(Math.sin(Math.PI*clamp(t)),1.35));
 class K extends T.Curve{getPoint(t){return p(t)}}return new K()}

/* encaixa um grupo em pé na superfície */
function empe(g,la,lo,giro=0,r=1){const n=ll(la,lo);g.position.copy(n).multiplyScalar(r);g.quaternion.setFromUnitVectors(V(0,1,0),n);g.rotateY(giro);return g}

function aviao(){
 const g=new T.Group(),b=std(COR.papel,{flatShading:false,roughness:.35}),o=std(COR.ouro,{flatShading:false}),v=std(0x205b5b,{flatShading:false});
 const perfil=[[0,-1],[.05,-.97],[.105,-.86],[.14,-.68],[.15,-.4],[.15,.45],[.12,.72],[.06,.95],[.02,1.05]].map(([x,y])=>new T.Vector2(x,y));
 const f=new T.Mesh(new T.LatheGeometry(perfil,24),b);f.rotation.x=-Math.PI/2;g.add(f);              // nariz em +z
 f.rotation.x=-Math.PI/2;
 const asa=(pts,e,m)=>{const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return new T.Mesh(new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:1}),m)};
 for(const l of[1,-1]){
  const w=asa([[0,.3],[1.05*l,-.32],[1.05*l,-.46],[0,-.18]],.022,b);w.rotation.x=Math.PI/2;w.position.y=-.03;w.scale.z=-1;w.rotation.y=.06*l;g.add(w);
  const t=asa([[0,.14],[.4*l,-.12],[.4*l,-.2],[0,-.08]],.015,v);t.rotation.x=Math.PI/2;t.position.set(0,.03,-.84);t.scale.z=-1;g.add(t);
  const m=new T.Mesh(new T.CylinderGeometry(.062,.052,.26,16),v);m.rotation.x=Math.PI/2;m.position.set(.42*l,-.12,.06);g.add(m);
  const an=new T.Mesh(new T.TorusGeometry(.056,.012,8,20),o);an.position.set(.42*l,-.12,.19);g.add(an);
  const wl=asa([[0,0],[-.12,.17],[-.2,.17],[-.14,0]],.012,o);wl.rotation.y=-Math.PI/2;wl.position.set(1.05*l,.0,-.3);g.add(wl);
 }
 const c=asa([[0,0],[-.3,.42],[-.45,.42],[-.34,0]],.02,o);c.rotation.y=-Math.PI/2;c.position.set(.01,.1,-.58);g.add(c);
 const jan=new T.InstancedMesh(new T.SphereGeometry(.014,8,6),new T.MeshBasicMaterial({color:0x133838}),26),M=new T.Matrix4();
 for(let i=0;i<13;i++)for(const l of[0,1])jan.setMatrixAt(i*2+l,M.makeTranslation(l?.147:-.147,.045,.5-i*.075));g.add(jan);
 const pb=new T.Mesh(new T.SphereGeometry(.07,16,10),new T.MeshStandardMaterial({color:0x133838,roughness:.15}));pb.scale.set(1.15,.55,.9);pb.position.set(0,.075,.8);g.add(pb);
 const k=new T.Group();k.add(g);k.scale.setScalar(.085);return k;
}

/* cartão com texto (balão de fala, carimbo) */
function balao(txt,sub,cor,fundo){
 const c=document.createElement('canvas');c.width=512;c.height=320;const x=c.getContext('2d');
 x.fillStyle=fundo;x.beginPath();x.roundRect(12,12,488,232,70);x.fill();x.beginPath();x.moveTo(120,230);x.lineTo(96,308);x.lineTo(214,236);x.fill();
 x.fillStyle=cor;x.textAlign='center';x.textBaseline='middle';x.font='700 124px "Exo 2","Trebuchet MS",sans-serif';x.fillText(txt,256,sub?112:132);
 if(sub){x.font='500 40px Poppins,sans-serif';x.fillText(sub,256,198)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.userData.k=[.4,.25];return s;
}
function chapeu(){const g=new T.Group(),p=std(0x205b5b),o=std(COR.ouro);
 const b=new T.Mesh(new T.CylinderGeometry(.42,.36,.32,24),p);b.position.y=-.2;const t=new T.Mesh(new T.BoxGeometry(1.15,.07,1.15),p);t.rotation.y=Math.PI/4;
 const c=new T.Mesh(new T.CylinderGeometry(.015,.015,.5,6),o);c.position.set(.62,-.25,0);const f=new T.Mesh(new T.ConeGeometry(.07,.2,10),o);f.position.set(.62,-.55,0);const bt=new T.Mesh(new T.SphereGeometry(.05,10,8),o);bt.position.y=.05;
 const l=new T.Mesh(new T.BoxGeometry(.62,.015,.02),o);l.position.set(.31,.045,0);g.add(b,t,c,f,bt,l);return g}
function livro(){const g=new T.Group();for(const l of[1,-1]){const cp=new T.Mesh(new T.BoxGeometry(.62,.05,.85),std(COR.ouro));cp.position.set(.3*l,-.05,0);const pg=new T.Mesh(new T.BoxGeometry(.56,.09,.77),std(COR.papel));pg.position.set(.29*l,.01,0);const m=new T.Group();m.add(cp,pg);m.rotation.z=.22*l;g.add(m);
  for(let i=0;i<4;i++){const r=new T.Mesh(new T.BoxGeometry(.36,.006,.035),std(0x55a891));r.position.set(.3*l,.06,-.24+i*.15);m.add(r)}}return g}
function passaporte(){const c=document.createElement('canvas');c.width=256;c.height=360;const x=c.getContext('2d');x.fillStyle='#205B5B';x.fillRect(0,0,256,360);x.strokeStyle=x.fillStyle='#E2AE53';x.lineWidth=6;x.beginPath();x.arc(128,170,56,0,7);x.stroke();x.beginPath();x.ellipse(128,170,24,56,0,0,7);x.stroke();x.beginPath();x.moveTo(72,170);x.lineTo(184,170);x.stroke();x.textAlign='center';x.font='600 30px Poppins,sans-serif';x.fillText('PASSPORT',128,300);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=std(0x205b5b),f=new T.MeshStandardMaterial({map:t,roughness:.6});const m=new T.Mesh(new T.BoxGeometry(.72,1,.09),[s,std(COR.papel),std(COR.papel),std(COR.papel),f,f]);const g=new T.Group();g.add(m);return g}
function camera3(){const g=new T.Group(),v=std(COR.papel),e=std(0x133838);const b=new T.Mesh(new T.BoxGeometry(1,.62,.36),v),f=new T.Mesh(new T.BoxGeometry(1.01,.2,.37),std(COR.verde));f.position.y=-.05;const l=new T.Mesh(new T.CylinderGeometry(.23,.25,.24,24),e);l.rotation.x=Math.PI/2;l.position.z=.26;const l2=new T.Mesh(new T.TorusGeometry(.2,.035,8,28),std(COR.ouro));l2.position.z=.38;const v2=new T.Mesh(new T.BoxGeometry(.3,.14,.22),e);v2.position.y=.36;g.add(b,f,l,l2,v2);return g}

/* maquetes: partida (morro, palmeiras, casario) e chegada (cidade e bandeira) */
function partida(){const g=new T.Group(),m=std(0x3f8d78),m2=std(0x2f7362);
 const mo=(x,z,r,h,mt)=>{const s=new T.Mesh(new T.SphereGeometry(1,14,10,0,7,0,Math.PI/2),mt);s.scale.set(r,h,r*.85);s.position.set(x,0,z);g.add(s)};
 mo(-.105,-.03,.055,.12,m);mo(-.175,.0,.06,.06,m2);mo(-.03,-.1,.07,.045,m2);
 for(const[x,z,h]of[[.05,-.06,.034],[.08,-.03,.028],[.11,-.07,.045],[.075,-.1,.055],[.14,-.03,.03]]){const p=[];for(let i=0;i<=5;i++)p.push(V(.012*(i/5)**2,h*i/5,0));
  g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),6,.0028,5),std(0x9a7440)).translateX(x).translateZ(z));
  for(let k=0;k<7;k++){const f=new T.Mesh(new T.ConeGeometry(.0045,.03,4),std(COR.verde));f.geometry.translate(0,.015,0);f.position.set(x+.012,h,z);f.rotation.set(0,k*.9,0);f.rotateZ(1.75);g.add(f)}}
 const cs=[COR.ouro,COR.papel,0xd98f4e,COR.claro];for(let i=0;i<15;i++){const h=.016+(i*7%5)*.004,b=new T.Mesh(new T.BoxGeometry(.019,h,.019),std(cs[i%4]));b.position.set(-.075+(i%5)*.026,h/2,.045+Math.floor(i/5)*.03);g.add(b)}
 return g}
function chegada(){const g=new T.Group();
 const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle='#205B5B';x.fillRect(0,0,64,128);for(let i=0;i<8;i++)for(let j=0;j<16;j++){x.fillStyle=(i*13+j*7+i*j)%5<2?'#E2AE53':'#2f7a76';x.fillRect(i*8+2,j*8+2,4,5)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;
 const pr=[[-.12,.02,.028,.075],[-.085,-.01,.024,.12],[-.052,.025,.026,.09],[-.018,-.005,.032,.155],[.022,.03,.024,.08],[.05,-.01,.027,.125],[.085,.022,.025,.066],[.115,-.01,.028,.095],[-.1,-.05,.026,.06],[-.03,-.055,.03,.1],[.03,-.055,.026,.085],[.08,-.055,.026,.07]];
 for(const[a,b,l,h]of pr){const m=new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.45,roughness:.5}),e=new T.Mesh(new T.BoxGeometry(l,h,l),[m,m,std(COR.papel),m,m,m]);e.position.set(a,h/2,b);g.add(e)}
 const s=(a,b,h,r,k)=>{const m=new T.Mesh(new T.CylinderGeometry(r*.6,r,h,4),std(COR.papel));m.rotation.y=.785;m.position.set(a,k+h/2,b);g.add(m)};s(-.018,-.005,.022,.017,.155);s(-.018,-.005,.045,.004,.175);s(.05,-.01,.02,.014,.125);
 // bandeira
 const f=document.createElement('canvas');f.width=190;f.height=100;const y=f.getContext('2d');for(let i=0;i<13;i++){y.fillStyle=i%2?'#fff':'#B22234';y.fillRect(0,i*100/13,190,8)}y.fillStyle='#3C3B6E';y.fillRect(0,0,76,54);y.fillStyle='#fff';for(let r=0;r<9;r++)for(let k=0;k<(r%2?5:6);k++){y.beginPath();y.arc(6.3+(r%2?6.3:0)+k*12.6,5.4+r*5.4,1.7,0,7);y.fill()}
 const ft=new T.CanvasTexture(f);ft.colorSpace=T.SRGBColorSpace;const fg=new T.PlaneGeometry(.095,.05,16,1);fg.translate(.0475,0,0);const fl=new T.Mesh(fg,new T.MeshStandardMaterial({map:ft,side:T.DoubleSide,roughness:.8,emissive:0xffffff,emissiveMap:ft,emissiveIntensity:.25}));fl.position.set(.155,.13,.03);
 const ms=new T.Mesh(new T.CylinderGeometry(.002,.0025,.16,8),std(COR.papel));ms.position.set(.155,.08,.03);g.add(ms,fl);g.userData.flag=fl;return g}

export function start(el,{onCaption=()=>{},onEnd=()=>{},reduced=false}={}){
 const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75));el.appendChild(R.domElement);
 const S=new T.Scene();S.background=new T.Color(COR.fundo);const cam=new T.PerspectiveCamera(38,1,.01,60);
 S.add(new T.HemisphereLight(0xdff5ee,0x0d2c2d,1.5));const sol=new T.DirectionalLight(0xffe7bd,2.6);sol.position.set(-3,3,3.5);S.add(sol);const lz=new T.DirectionalLight(0x7fd6c0,1);lz.position.set(4,-1,-2);S.add(lz);const lc=new T.DirectionalLight(0xffffff,1.5);S.add(lc,lc.target);
 // estrelas
 {const p=[];for(let i=0;i<900;i++){const a=i*2.39996,z=1-2*(i+.5)/900,r=Math.sqrt(1-z*z),d=14+(i*37%10);p.push(r*Math.cos(a)*d+Math.sin(i*9.1),z*d+Math.sin(i*5.3)*2,r*Math.sin(a)*d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));S.add(new T.Points(g,new T.PointsMaterial({color:0xcfe9df,size:1.6,sizeAttenuation:false,transparent:true,opacity:.5})))}
 // globo
 const G=new T.Group();S.add(G);G.add(new T.Mesh(new T.SphereGeometry(.998,72,48),new T.MeshStandardMaterial({color:COR.mar,roughness:1,metalness:0})));
 const at=new T.Mesh(new T.SphereGeometry(1.16,48,32),new T.ShaderMaterial({transparent:true,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,p;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n,p;void main(){float f=pow(clamp(dot(n,p)*1.15,0.,1.),4.);gl_FragColor=vec4(vec3(.33,.72,.62)*f*.85,f);}'}));G.add(at);
 const N=LAND.length/3,D=new T.InstancedMesh(new T.CircleGeometry(.0128,6),new T.MeshStandardMaterial({roughness:.7}),N),o=new T.Object3D(),k=new T.Color();
 for(let i=0;i<N;i++){const p=ll(LAND[i*3]/10,LAND[i*3+1]/10,1.002);o.position.copy(p);o.lookAt(p.clone().multiplyScalar(2));o.updateMatrix();D.setMatrixAt(i,o.matrix);D.setColorAt(i,k.set([COR.verde,COR.claro,COR.ouro][LAND[i*3+2]]))}G.add(D);
 // rota principal
 const A=ll(-23.5,-46.6),B=ll(42.3,-71.2),RT=rota(A,B,.3),NT=260,tb=new T.TubeGeometry(RT,NT,.0052,8),tm=new T.Mesh(tb,new T.MeshBasicMaterial({color:COR.ouro}));G.add(tm);
 const outras=[[19.4,-99.1,.1],[4.7,-74,.16],[-12,-77,.24],[-34.6,-58.4,.34],[40.4,-3.7,.24],[38.7,-9.1,.2],[-33.4,-70.6,.32]].map(([a,b,h],i)=>{const m=new T.Mesh(new T.TubeGeometry(rota(ll(a,b),B,h),90,.0022,6),new T.MeshBasicMaterial({color:i%2?COR.claro:COR.ouro,transparent:true,opacity:.75}));m.geometry.setDrawRange(0,0);G.add(m);return m});
 const av=aviao();G.add(av);const P=empe(partida(),-21,-37.6,-.9);const Q=empe(chegada(),41.4,-74.6,2.6);G.add(P,Q);
 // objetos ao longo da rota: aparecem quando o avião chega perto
 const lado=(t,s,h)=>{const p=RT.getPoint(t),tg=RT.getPoint(Math.min(1,t+.01)).sub(p).normalize(),up=p.clone().normalize(),sd=tg.clone().cross(up).normalize();return p.clone().addScaledVector(sd,s).addScaledVector(up,h)};
 const itens=[[balao('Olá','português','#fff','#205B5B'),.2,-.2,.1,1],[passaporte(),.27,.21,.03,.13],[balao('Hola','español','#133838','#E2AE53'),.4,.23,.1,1],[livro(),.47,-.21,.03,.13],[camera3(),.57,.21,.02,.12],[balao('Hello','English','#133838','#F5F6F7'),.67,-.23,.1,1],[chapeu(),.76,.2,.05,.14]].map(([m,t,s,h,e])=>{G.add(m);const poe=k=>m.position.copy(lado(t,s*k,h));poe(1);return{m,t,e,poe,q:new T.Quaternion().setFromUnitVectors(V(0,1,0),m.position.clone().normalize())}});

 const pos=u=>{const p=RT.getPoint(u),f=RT.getPoint(Math.min(1,u+.004)).sub(RT.getPoint(Math.max(0,u-.004))).normalize(),up=p.clone().normalize();up.addScaledVector(f,-up.dot(f)).normalize();return{p,f,up,s:f.clone().cross(up).normalize()}};
 const FIM=()=>{const w=innerWidth/innerHeight;return ll(14,-60,w>1.1?4.15:w>.7?4.6:5.3)};
 let desloc=0;const M=new T.Matrix4();
 function quadro(t,rel){
  const u=clamp(.004+.996*(sm(1.2,8.6,t)*.75+clamp((t-1.2)/7.4)*.25)),{p,f,up,s}=pos(u);
  tb.setDrawRange(0,Math.floor(NT*u)*48);
  av.position.copy(p);M.makeBasis(s.clone().negate(),up,f);av.quaternion.setFromRotationMatrix(M);av.rotateZ(Math.sin(t*1.3)*.1*Math.sin(Math.PI*u));av.scale.setScalar((.085-.02*sm(9,10.5,t))*(1-sm(8.6,9.2,t)*.35));
  P.scale.setScalar(sm(0,.9,t));Q.scale.setScalar(Math.max(.001,sm(5.6,7.2,t)));
  for(const it of itens){const a=sm(it.t-.17,it.t-.07,u),z=(1-sm(9,10,t))*(1-sm(it.t+.1,it.t+.15,u)),e=Math.max(.0001,(estreito()?.62:1)*a*z*(1+.18*Math.sin(Math.PI*a)));if(it.m.isSprite){it.m.scale.set(it.m.userData.k[0]*e*.62,it.m.userData.k[1]*e*.62,1)}else{it.m.scale.setScalar(it.e*e);it.m.quaternion.copy(it.q);it.m.rotateY(rel*.7+it.t*9);it.m.rotateX(.35)}it.m.visible=e>.001}
  outras.forEach((m,i)=>m.geometry.setDrawRange(0,Math.floor(90*sm(9+i*.12,10.6+i*.12,t))*36));
  const fl=Q.userData.flag.geometry.attributes.position;for(let i=0;i<fl.count;i++)fl.setZ(i,Math.sin(fl.getX(i)*70-rel*6)*.006*(fl.getX(i)/.095));fl.needsUpdate=true;
  // câmera: decola perto, segue o avião, passa pela cidade e recua até o globo inteiro
  const ra=p.clone().normalize(),fr=f.clone().addScaledVector(ra,-f.dot(ra)).normalize(),ini=p.clone().addScaledVector(fr,-.5).addScaledVector(ra,.2+.05*(1-t/3)).addScaledVector(s,-.22),seg=p.clone().addScaledVector(f,-.74).addScaledVector(up,.33).addScaledVector(s,-.16),ch=p.clone().addScaledVector(f,-.52).addScaledVector(up,.27).addScaledVector(s,.3);
  let c=ini.lerp(seg,sm(1.4,3.4,t)).lerp(ch,sm(6.4,8.6,t));const e=FIM(),z=sm(8.7,DUR-.2,t);
  if(z>0){const a=c.length(),d=slerp(c.clone().normalize(),e.clone().normalize(),z);c=d.multiplyScalar(a+(e.length()-a)*z)}
  const alvo=p.clone().addScaledVector(f,.16*(1-sm(7,8.6,t))).addScaledVector(up,.02).lerp(V(0,0,0),z),cima=p.clone().normalize().lerp(V(0,1,0),z).normalize();
  if(t>=DUR-.01){const g=Math.sin((rel-DUR)*.16)*.22;c.applyAxisAngle(V(0,1,0),g)}
  if(c.length()<1.09)c.setLength(1.09);
  lc.position.copy(c).addScaledVector(cima,.5);lc.target.position.copy(alvo);
  cam.up.copy(cima);cam.position.copy(c);cam.lookAt(alvo);desloc=z;
  const W=R.domElement.clientWidth,H=R.domElement.clientHeight;if(W>900)cam.setViewOffset(W,H,W*.2*z,0,W,H);else cam.setViewOffset(W,H,0,H*.27*z,W,H);
  R.render(S,cam);
 }
 const LEG=[[.3,0],[2.6,1],[5.6,2],[7.6,3],[9.6,-1]];let li=-2,t0=performance.now(),t=0,fim=false,raf=0,vivo=true,manual=false;
 const estreito=()=>innerWidth/innerHeight<.8;
 const tam=()=>{itens.forEach(i=>i.poe(estreito()?.56:1));const w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=w/h<.8?52:38;cam.updateProjectionMatrix()};tam();addEventListener('resize',tam);
 function passo(tt,rel){let l=-1;for(const[a,i]of LEG)if(tt>=a)l=i;if(l!==li){li=l;onCaption(l)}quadro(Math.min(tt,DUR),rel);if(tt>=DUR-1.7&&!fim){fim=true;onEnd()}}
 function anda(n){if(!vivo)return;raf=requestAnimationFrame(anda);if(document.hidden||manual)return;t=(n-t0)/1000;passo(t,t)}
 if(reduced){t0-=DUR*1000;passo(DUR,DUR);addEventListener('resize',()=>vivo&&quadro(DUR,DUR))}else raf=requestAnimationFrame(anda);
 return{skip(){if(t<DUR-1.7){t0=performance.now()-(DUR-1.7)*1000}},seek(x){manual=true;passo(x,x)},
  dispose(){vivo=false;cancelAnimationFrame(raf);removeEventListener('resize',tam);S.traverse(m=>{m.geometry?.dispose();[].concat(m.material||[]).forEach(q=>{q.map?.dispose();q.dispose()})});R.dispose();R.domElement.remove()}};
}
