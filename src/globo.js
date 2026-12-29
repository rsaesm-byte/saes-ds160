// Ato 2: voo sobre a Terra. Ao chegar perto, o país aparece com a própria bandeira e as fronteiras
import * as T from 'three';
import GEO from './fronteiras.js';import EST from './estados.js';import COSTA,{REG} from './costa.js';
import * as C from './comum.js';const{V,sm,mix,clamp,mat}=C;
export const ll=(la,lo,r=1)=>{const f=la*Math.PI/180,l=lo*Math.PI/180;return V(Math.cos(f)*Math.sin(l),Math.sin(f),Math.cos(f)*Math.cos(l)).multiplyScalar(r)};
const slerp=(a,b,t)=>{const w=a.angleTo(b);if(w<1e-4)return a.clone();return a.clone().multiplyScalar(Math.sin((1-t)*w)/Math.sin(w)).addScaledVector(b,Math.sin(t*w)/Math.sin(w))};
// instantes da versão Light: decola, pousa e abre o globo
// RITMO acelera o voo inteiro: com 1.516, o total até o login aberto fica em 7,5 s
export const CURTA={SAI:.3,POUSO:5.9,FIM:7.2,RITMO:1.516};
const rota=(a,b,h,b0=1.012,b1=b0)=>{class K extends T.Curve{getPoint(t){t=clamp(t);return slerp(a,b,t).multiplyScalar(mix(b0,b1,t)+h*Math.pow(Math.sin(Math.PI*t),1.2))}}return new K()};
function balao(txt,sub,cor,fundo){const t=C.tela(512,320,x=>{x.fillStyle=fundo;x.beginPath();x.roundRect(12,12,488,232,70);x.fill();x.beginPath();x.moveTo(120,230);x.lineTo(96,308);x.lineTo(214,236);x.fill();x.fillStyle=cor;x.textAlign='center';x.textBaseline='middle';x.font='700 124px "Exo 2","Trebuchet MS",sans-serif';x.fillText(txt,256,112);x.font='500 40px Poppins,sans-serif';x.fillText(sub,256,198)});const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));s.userData.k=[.24,.15];return s}
function marco(nome){const G=new T.Group(),t=C.tela(640,140,x=>{x.font='600 62px "Exo 2",sans-serif';const w=x.measureText(nome).width+80;x.fillStyle='#133838e8';x.beginPath();x.roundRect(320-w/2,16,w,100,50);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(nome,320,68)}),s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));const p=new T.Sprite(C.luz('#ffc45c').material);G.add(p,s);G.userData={s,p};return G}
const chapeu=()=>{const p='#1b4d4d',o='#E2AE53',{pinta,mt}=C;return C.junta([pinta(new T.CylinderGeometry(.42,.36,.32,24),p,mt(0,-.2)),pinta(new T.BoxGeometry(1.15,.07,1.15),p,mt(0,0,0,0,.785)),pinta(new T.CylinderGeometry(.015,.015,.5,6),o,mt(.62,-.25)),pinta(new T.ConeGeometry(.07,.2,10),o,mt(.62,-.55)),pinta(new T.SphereGeometry(.05,10,8),o,mt(0,.05)),pinta(new T.BoxGeometry(.62,.015,.02),o,mt(.31,.045))])};
const livro=()=>{const l=[],{pinta,mt}=C;for(const s of[1,-1]){const m=(x,y,z=0)=>mt(0,0,0,0,0,.22*s).multiply(mt(x*s,y,z));l.push(pinta(new T.BoxGeometry(.62,.05,.85),'#E2AE53',m(.3,-.05)),pinta(new T.BoxGeometry(.56,.09,.77),'#fbfaf5',m(.29,.01)));for(let i=0;i<5;i++)l.push(pinta(new T.BoxGeometry(.38,.006,.03),'#5a8f88',m(.3,.06,-.27+i*.13)))}return C.junta(l)};
const camera3=()=>{const{pinta,mt}=C;return C.junta([pinta(new T.BoxGeometry(1,.62,.36),'#f3f4f2'),pinta(new T.BoxGeometry(1.01,.22,.37),'#205B5B',mt(0,-.05)),pinta(new T.CylinderGeometry(.23,.25,.24,28),'#1b2a2e',mt(0,0,.26,1.571)),pinta(new T.TorusGeometry(.2,.035,8,28),'#E2AE53',mt(0,0,.38)),pinta(new T.CylinderGeometry(.15,.15,.03,24),'#4d8ea6',mt(0,0,.37,1.571)),pinta(new T.BoxGeometry(.3,.14,.22),'#1b2a2e',mt(0,.36))])};
const passaporte=()=>{const t=C.tela(360,500,x=>{x.fillStyle='#143f52';x.fillRect(0,0,360,500);x.strokeStyle=x.fillStyle='#E2AE53';x.lineWidth=7;x.beginPath();x.arc(180,235,78,0,7);x.stroke();x.beginPath();x.ellipse(180,235,33,78,0,0,7);x.stroke();x.beginPath();x.moveTo(102,235);x.lineTo(258,235);x.stroke();x.textAlign='center';x.font='600 42px Poppins,sans-serif';x.fillText('PASSPORT',180,415)}),f=mat('#fff',{map:t,roughness:.6}),s=mat('#143f52'),p=mat('#f3f0e6');return new T.Mesh(new T.BoxGeometry(.72,1,.09),[s,p,p,p,f,f])};

/* máscara nítida da água no nordeste dos EUA: litoral vetorial, para a costa não borrar quando a câmera chega perto */
function litoral(agua){const[x0,x1,y0,y1]=REG,W=2048,H=Math.round(W*(y1-y0)/(x1-x0)),k=W/(x1-x0),t=C.tela(W,H,x=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#000';x.beginPath();for(const r of COSTA){for(let i=0;i<r.length;i+=2)i?x.lineTo(r[i]/200*k,H-r[i+1]/200*k):x.moveTo(r[0]/200*k,H-r[1]/200*k);x.closePath()}x.fill('evenodd');
  // os Grandes Lagos vêm da imagem
  const m=agua.image,w=m.width,h=m.height,X=l=>(l+180)/360*w,Y=l=>(90-l)/180*h;x.save();x.beginPath();x.rect(0,0,5.6*k,(y1-41)*k);x.clip();x.globalCompositeOperation='lighten';x.imageSmoothingQuality='high';if(!agua.flipY){x.translate(0,H);x.scale(1,-1);x.drawImage(m,X(x0),h-Y(y0),X(x1)-X(x0),Y(y0)-Y(y1),0,0,W,H)}else x.drawImage(m,X(x0),Y(y1),X(x1)-X(x0),Y(y0)-Y(y1),0,0,W,H);x.restore()});
 t.format=T.RedFormat;t.colorSpace=T.NoColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=T.LinearFilter;return t}
/* bandeira recortada no contorno do país */
function pais(aneis,[x0,x1,y0,y1],desenha){const W=1400,H=Math.round(W*(y1-y0)/(x1-x0)*1.18),px=x=>(x-x0)/(x1-x0)*W,py=y=>(y1-y)/(y1-y0)*H;
 const t=C.tela(W,H,x=>{const cam=()=>{x.beginPath();for(const r of aneis){for(let i=0;i<r.length;i+=2)i?x.lineTo(px(r[i]/100),py(r[i+1]/100)):x.moveTo(px(r[0]/100),py(r[1]/100));x.closePath()}};x.save();cam();x.clip();desenha(x,W,H);x.restore();cam();x.lineJoin='round';x.strokeStyle='#ffe2a0';x.lineWidth=7;x.stroke()});
 const N=44,M=30,v=[],u=[],ix=[];for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const p=ll(mix(y0,y1,j/M),mix(x0,x1,i/N),1.0035);v.push(p.x,p.y,p.z);u.push(i/N,j/M);if(i<N&&j<M){const a=j*(N+1)+i;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return new T.Mesh(g,new T.MeshStandardMaterial({map:t,transparent:true,opacity:0,depthWrite:false,roughness:1,emissive:'#fff',emissiveMap:t,emissiveIntensity:.32}))}
const bEUA=(x,W,H)=>{for(let i=0;i<13;i++){x.fillStyle=i%2?'#fff':'#B22234';x.fillRect(0,i*H/13,W,H/13+1)}const w=W*.42,h=H*7/13;x.fillStyle='#2f3266';x.fillRect(0,0,w,h);x.fillStyle='#fff';for(let r=0;r<9;r++)for(let k=0;k<(r%2?5:6);k++){const X=w*(k*2+1+(r%2))/12,Y=h*(r+1)/10;x.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.6283,d=i%2?6.5:16;x.lineTo(X+Math.cos(a)*d,Y+Math.sin(a)*d)}x.fill()}};
export const bBR=(x,W,H)=>{x.fillStyle='#0a9a48';x.fillRect(0,0,W,H);x.fillStyle='#ffdf22';x.beginPath();x.moveTo(W*.5,H*.1);x.lineTo(W*.93,H*.48);x.lineTo(W*.5,H*.86);x.lineTo(W*.07,H*.48);x.fill();x.fillStyle='#123a86';x.beginPath();x.arc(W*.5,H*.48,H*.17,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=H*.028;x.save();x.clip();x.beginPath();x.arc(W*.42,H*.86,H*.4,-2.2,-.6);x.stroke();x.restore()};

export function globo(R,tex,rj=false,curta=false,destino='MA'){
 const S=new T.Scene();S.background=new T.Color('#06151b');S.add(new T.HemisphereLight('#e8f3f6','#23404a',1.5));const sol=new T.DirectionalLight('#fff3dc',2.6),SD=V(-.75,.42,.55).normalize();sol.position.copy(SD).multiplyScalar(5);S.add(sol);
 {const p=[],c=[];const a=C.sorte(7);for(let i=0;i<1500;i++){const v=V(a()-.5,a()-.5,a()-.5).normalize().multiplyScalar(26+a()*8);p.push(v.x,v.y,v.z);const b=.25+a()**4*.75;c.push(b,b,b*(1.05))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));S.add(new T.Points(g,new T.PointsMaterial({size:1.7,sizeAttenuation:false,vertexColors:true})))}
 const lc=new T.DirectionalLight('#ffffff',1.7);S.add(lc,lc.target);
 const M=new T.Matrix4(),G=new T.Group();S.add(G);const U={d:{value:tex.dia},w:{value:tex.agua},n:{value:tex.nuvens},s:{value:SD},g:{value:0},pt:{value:0}};if(curta){U.cz={value:litoral(tex.agua)};U.rb={value:new T.Vector4((REG[0]+180)/360,(REG[1]+180)/360,(REG[2]+90)/180,(REG[3]+90)/180)}}
 const terra=new T.Mesh(new T.SphereGeometry(1,128,80),new T.ShaderMaterial({uniforms:U,defines:curta?{PERTO:1}:{},vertexShader:'varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:C.RUIDO+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;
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
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`}));terra.rotation.y=-Math.PI/2;G.add(terra);
 const nu=new T.Mesh(new T.SphereGeometry(1.011,96,60),new T.MeshStandardMaterial({color:'#fff',alphaMap:tex.nuvens,transparent:true,depthWrite:false,roughness:1}));nu.rotation.y=-Math.PI/2;G.add(nu);
 G.add(new T.Mesh(new T.SphereGeometry(1.14,64,40),new T.ShaderMaterial({transparent:true,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending,uniforms:{s:{value:SD}},vertexShader:'varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}'})));
 // fronteiras
 const li=(L,cor,r)=>{const v=[];for(const l of L)for(let i=0;i<l.length-2;i+=2){const a=ll(l[i+1]/100,l[i]/100,r),b=ll(l[i+3]/100,l[i+2]/100,r);v.push(a.x,a.y,a.z,b.x,b.y,b.z)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));const m=new T.LineSegments(g,new T.LineBasicMaterial({color:cor,transparent:true,opacity:.4,depthWrite:false}));G.add(m);return m};
 const fr=li(GEO.fr,'#fff3d6',1.0025),st=li(GEO.st,'#fff',1.0045);
 const us=pais(GEO.us,[-125.5,-66,24,50],bEUA),br=pais(GEO.br,[-74.5,-34,-34.2,5.6],bBR);G.add(us,br);
 // rotas
 const A=rj?ll(-22.9,-43.2):ll(-23.4,-46.5),MAS=destino==='MA',B=MAS?ll(42.36,-71.06):ll(40.7,-73.9),RT=curta?rota(A,B,.13,1.009,1.0056):rota(A,B,.13),NT=280,tb=new T.TubeGeometry(RT,NT,.0032,8),tm=new T.Mesh(tb,new T.MeshBasicMaterial({color:'#ffc65e',toneMapped:false}));G.add(tm);
 // voos do mundo: começam no Brasil e seguem sem parar, de outras regiões para os EUA
 const D={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]};
 const VOOS=[rj?[-23.5,-46.6,'São Paulo','BOS']:[-22.9,-43.2,'Rio de Janeiro','NY'],[4.7,-74,'Bogotá','MIA'],[38.7,-9.1,'Lisboa','BOS'],[-8.8,13.2,'Luanda','NY'],[19.4,-99.1,'Ciudad de México','HOU'],[40.4,-3.7,'Madrid','MIA'],[-12,-77,'Lima','HOU'],[6.5,3.4,'Lagos','NY'],[51.5,-.1,'London','CHI'],[-34.6,-58.4,'Buenos Aires','MIA'],[14.7,-17.4,'Dakar','NY'],[48.9,2.3,'Paris','NY'],[10.5,-66.9,'Caracas','MIA'],[-1.3,36.8,'Nairobi','BOS'],[-33.4,-70.6,'Santiago','LA'],[41.9,12.5,'Roma','CHI'],[18.5,-69.9,'Santo Domingo','NY'],[33.6,-7.6,'Casablanca','BOS'],[-16.5,-68.1,'La Paz','HOU'],[52.5,13.4,'Berlin','NY'],[-33.9,18.4,'Cape Town','MIA'],[30,31.2,'Cairo','NY']];
 const CAD=.85,CICLO=VOOS.length*CAD,{pinta,mt}=C,asa=(p,c)=>{const v=[];for(const l of[1,-1])for(const k of(l>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]))v.push(p[k][0]*l,p[k][1],p[k][2]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2));return pinta(g,c)};
 const leve=C.junta([pinta(new T.CapsuleGeometry(.14,1.75,6,14).rotateX(Math.PI/2),'#ffffff'),asa([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],'#eef2f2'),asa([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],'#eef2f2'),pinta(new T.BoxGeometry(.03,.42,.26),'#E2AE53',mt(0,.28,-.93,-.5)),pinta(new T.CylinderGeometry(.075,.065,.3,10).rotateX(Math.PI/2),'#205B5B',mt(.36,-.12,.12)),pinta(new T.CylinderGeometry(.075,.065,.3,10).rotateX(Math.PI/2),'#205B5B',mt(-.36,-.12,.12))],{side:T.DoubleSide,roughness:.4,emissive:'#ffffff',emissiveIntensity:.12});
 // cada rota só é criada na hora de aparecer
 const novo=i=>{const[a,b,nome,d]=VOOS[i];const o=ll(a,b),q=ll(...D[d]),an=o.angleTo(q),c=rota(o,q,.05+an*.2),cor=i%3===1?'#a9f0dc':i%3===2?'#ffffff':'#ffc65e';
  const m=new T.Mesh(new T.TubeGeometry(c,80,.0042,6),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:0},o:{value:0},c:{value:new T.Color(cor)}},vertexShader:'varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));\n#include <colorspace_fragment>\n}'}));
  const av=new T.Mesh(leve.geometry,leve.material),et=marco(nome);et.position.copy(o).multiplyScalar(1.006);G.add(m,av,et);return{c,m,av,et,dur:3.6+an*2.6}},voos=[novo(0)];
 function trafego(lp,cam){VOOS.forEach((_,i)=>{const e=lp-i*CAD;let v=voos[i];if(!v){if(e<0)return;v=voos[i]=novo(i)}const k=e<0?-1:e%CICLO,on=k>=0&&k<v.dur+1.6;v.m.visible=v.av.visible=v.et.visible=on;if(!on)return;const u=sm(0,1,k/v.dur)*.5+clamp(k/v.dur)*.5,p=v.c.getPoint(u),f=v.c.getPoint(Math.min(1,u+.01)).sub(v.c.getPoint(Math.max(0,u-.01))).normalize(),r=p.clone().normalize(),up=r.clone().addScaledVector(f,-r.dot(f)).normalize(),s=f.clone().cross(up);
  v.m.material.uniforms.h.value=u;v.m.material.uniforms.o.value=1-sm(v.dur,v.dur+1.6,k);v.av.position.copy(p);M.makeBasis(s.negate(),up,f);v.av.quaternion.setFromRotationMatrix(M);v.av.scale.setScalar(.058*sm(0,.5,k)*(1-sm(v.dur-.25,v.dur+.15,k))+1e-4);
  const n=v.et.position.clone().normalize(),fr=sm(.12,.4,n.dot(cam.position.clone().normalize())),w=sm(0,.35,k)*(1-sm(1.9,2.6,k))*fr,q=cam.position.distanceTo(v.et.position);v.et.visible=w>.01;v.et.userData.s.scale.set(.215*q,.047*q,1);v.et.userData.s.position.copy(n).multiplyScalar(.036*q);v.et.userData.s.material.opacity=w;v.et.userData.p.scale.setScalar(.06*q*w)})}
 const sai=marco(rj?'Rio de Janeiro':'São Paulo'),ny=marco(MAS?'Boston':'Nova York');sai.position.copy(A).multiplyScalar(1.006);ny.position.copy(B).multiplyScalar(1.006);G.add(sai,ny);
 // na Light o avião é uma peça só por material: mesma aparência, muito menos chamadas de desenho
 let av=C.aviao(curta?{q:.5}:{});if(curta){av.userData.estado(0,{});av=C.funde(av);av.userData.estado=()=>{}}G.add(av);
 const novaTerra=t=>{U.d.value=t};
 const lado=(t,s,h)=>{const p=RT.getPoint(t),tg=RT.getPoint(Math.min(1,t+.01)).sub(p).normalize(),up=p.clone().normalize(),sd=tg.clone().cross(up).normalize();return p.addScaledVector(sd,s).addScaledVector(up,h)};
 const estreito=()=>innerWidth/innerHeight<.8;
 const itens=[[balao('Olá','português','#fff','#205B5B'),.24,-.17,.07,1],[passaporte(),.3,.17,.02,.1],[balao('Hola','español','#133838','#E2AE53'),.42,.19,.07,1],[livro(),.48,-.17,.02,.1],[camera3(),.57,.17,.01,.09],[balao('Hello','English','#133838','#fff'),.66,-.19,.07,1],[chapeu(),.73,.16,.03,.1]].filter(i=>!curta||i[0].isSprite).map(([m,t,s,h,e])=>{G.add(m);const poe=k=>m.position.copy(lado(t,s*k,h));poe(1);return{m,t,e,poe,q:new T.Quaternion().setFromUnitVectors(V(0,1,0),m.position.clone().normalize())}});
 const pos=u=>{const p=RT.getPoint(u),f=RT.getPoint(Math.min(1,u+.004)).sub(RT.getPoint(Math.max(0,u-.004))).normalize(),r=p.clone().normalize(),up=r.clone().addScaledVector(f,-r.dot(f)).normalize();return{p,f,r,up,s:f.clone().cross(up).normalize()}};
 const alvoEUA=ll(39.5,-90,1);

 /* versão Light: só o globo. O avião sai do Brasil, pousa em Massachusetts (ao carregar) ou em Nova York (ao rever) e a Terra vira a janela do login */
 const sua=u=>{u=clamp(u);return u*u*u*(u*(u*6-15)+10)};let L=null;
 if(curta){
  // o rastro afina perto do pouso, porque a câmera chega bem mais perto
  const afina=(g,c,n,f)=>{const p=g.attributes.position,o=[];for(let i=0;i<=n;i++)o.push(c.getPointAt(i/n));for(let i=0;i<p.count;i++){const a=i/9|0,q=o[a],k=f(a/n);p.setXYZ(i,mix(q.x,p.getX(i),k),mix(q.y,p.getY(i),k),mix(q.z,p.getZ(i),k))}};
  afina(tb,RT,NT,u=>mix(1,.24,sm(.55,.97,u)));
  const liso=c=>(x,W,H)=>{x.fillStyle=c;x.fillRect(0,0,W,H)},est=MAS?pais(EST.MA,[-73.6,-69.8,41.1,43],liso('#E2AE53')):pais(EST.NY,[-79.9,-71.7,40.4,45.1],liso('#E2AE53'));est.renderOrder=3;G.add(est);
  const placa=marco(MAS?'Boston':'Nova York');placa.position.copy(B).multiplyScalar(1.006);if(MAS)placa.userData.s.center.set(estreito()?.52:.2,estreito()?-.5:-.1);else placa.userData.s.center.set(.84,.2);placa.userData.s.renderOrder=placa.userData.p.renderOrder=6;G.add(placa);
  // onda no ponto do pouso
  const onda=(p,t0)=>[0,.28].map(d=>{const m=new T.Mesh(new T.RingGeometry(.82,1,56),new T.MeshBasicMaterial({color:'#fff1cf',transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));m.position.copy(p).multiplyScalar(1.0048);m.quaternion.setFromUnitVectors(V(0,0,1),p.clone().normalize());m.renderOrder=4;G.add(m);return{m,t0:t0+d}});
  L={est,placa,on:onda(B,CURTA.POUSO-.12),qa:new T.Quaternion()}}
 const rumo=(c,u,q)=>{const p=c.getPoint(u),r=p.clone().normalize(),f=c.getPoint(Math.min(1,u+.006)).sub(c.getPoint(Math.max(0,u-.006))).normalize();f.addScaledVector(r,-r.dot(f)*.45).normalize();const up=r.clone().addScaledVector(f,-r.dot(f)).normalize(),s=f.clone().cross(up).normalize();if(q){M.makeBasis(s.clone().negate(),up,f);q.setFromRotationMatrix(M)}return{p,f,r,s}};
 function voa(t,cam,rel,fim,lp,giro){const e0=estreito(),Q=CURTA,k1=clamp((t-Q.SAI)/(Q.POUSO-Q.SAI)),u1=sua(k1)*.45+sm(0,1,k1)*.55,kc=sua((t-2.5)/3.3),z=sm(0,1,fim),ap=1-fim;
  const a=rumo(RT,u1,L.qa),p=a.p;tb.setDrawRange(0,Math.floor(NT*u1)*48);
  av.position.copy(p);av.quaternion.copy(L.qa);av.rotateZ(Math.sin(k1*Math.PI*2)*-.13*(1-kc));av.scale.setScalar(mix(mix(.03,.055,sm(.2,1.8,t))*(e0?.85:1),(e0?.0165:.0125)*(MAS?.8:1),kc)*(1-sm(.0,.35,fim)));av.visible=fim<.34;av.userData.estado(rel,{});
  for(const it of itens){const o=sm(it.t-.17,it.t-.08,u1)*(1-sm(it.t+.015,it.t+.07,u1))*(1-kc),e=Math.max(1e-4,(e0?.5:1)*o);it.m.scale.set(it.m.userData.k[0]*e,it.m.userData.k[1]*e,1);it.m.visible=o>.001}
  // câmera: decola junto, acompanha por trás e desce sobre o nordeste dos EUA
  const pe=mix(.5,1,sua(t/2.4)),seg=a.p.clone().addScaledVector(a.f,-.44*pe).addScaledVector(a.r,.29*pe).addScaledVector(a.s,-.08),x2=MAS?1:0;
  let c=seg.lerp(ll((e0?34:34.6)+x2*1.6,-76.4+x2*2.9,(e0?1.205:1.135)-x2*(e0?.045:.032)),kc),al=a.p.clone().addScaledVector(a.f,.1*pe).addScaledVector(a.r,-.05*pe).lerp(ll(e0?40.7:41.1,-74.3).lerp(ll(41.9,-72.4),x2),kc),ci=a.r.clone().lerp(V(0,1,0),kc).normalize();if(c.length()<1.06)c.setLength(1.06);al.lerp(p,(4*kc*(1-kc))**(e0?.55:1)*(e0?.85:.5));
  const w=innerWidth/innerHeight,lon=-49-29*Math.cos((lp-2)*2*Math.PI/(CICLO*2)+.55)-giro*30,e=ll(17+3*Math.sin(lp*.12),lon,w>1.1?4.05:w>.7?4.5:5.1);
  if(z>0){const h=c.length();c=slerp(c.clone().normalize(),e.clone().normalize(),z).multiplyScalar(1+Math.exp(mix(Math.log(h-1),Math.log(e.length()-1),z)));al.lerp(V(0,0,0),z);ci.lerp(V(0,1,0),z).normalize()}
  lc.position.copy(c);lc.target.position.copy(al);lc.intensity=1.7*(1-z);cam.up.copy(ci);cam.position.copy(c);cam.lookAt(al);const alt=c.length()-1;
  trafego(lp,cam);tm.material.transparent=true;tm.material.opacity=1-sm(1.5,3.5,lp);tm.visible=tm.material.opacity>.01;
  br.material.opacity=.8*(1-sm(1.6,3,t))*ap;us.material.opacity=Math.max(.92*sm(2.2,3.4,t)*(1-kc)*ap,.55*fim);st.material.opacity=.6*sm(3,4.4,t)*ap;fr.material.opacity=mix(.42,.2,fim);
  L.est.material.opacity=(.2*sm(3.6,5,t)+.6*sm(Q.POUSO-.2,Q.POUSO+.4,t))*ap;L.est.visible=t>3.5&&fim<.99;
  for(const{m,t0}of L.on){const k=(t-t0)/1.1;m.visible=k>0&&k<1;if(m.visible){m.scale.setScalar((e0?.016:.0125)*(.15+1.1*(1-(1-k)**3)));m.material.opacity=.95*(1-k)**1.3}}
  U.pt.value=1-sm(.5,1.6,alt);U.g.value=nu.material.opacity=mix(.12,.85,sm(.18,2,alt));nu.rotation.y=-Math.PI/2+rel*.004;ny.visible=false;
  for(const[m,k]of[[sai,1-sm(1.5,2.6,t)],[L.placa,sm(4.3,5.1,t)]]){const o=k*(1-sm(0,.5,fim)),q=cam.position.distanceTo(m.position);m.visible=o>.01;m.userData.s.scale.set((e0?.27:.2)*q,(e0?.0594:.044)*q,1);m.userData.s.position.copy(m.position).normalize().multiplyScalar(.045*q);m.userData.s.material.opacity=o;m.userData.p.scale.setScalar((.055+.02*Math.sin(rel*5))*q*o+1e-5)}
  return z}

 // t: tempo dentro do ato (0 a 5.7); fim: 0 a 1, recuo até o globo inteiro
 return{S,aviao:av,novaTerra,tamanho(){itens.forEach(i=>i.poe(estreito()?.31:curta?.74:1))},quadro(t,cam,rel,fim=0,lp=0,giro=0,mg=0){if(curta)return voa(t*CURTA.RITMO,cam,rel,fim,lp,giro);
  const u=.05+.93*(sm(0,5.7,t)*.45+clamp(t/5.7)*.55),{p,f,r,up,s}=pos(u);tb.setDrawRange(0,Math.floor(NT*u)*48);
  av.visible=fim<.02&&mg<.6;tm.visible=mg<.75;av.position.copy(p);M.makeBasis(s.clone().negate(),up,f);av.quaternion.setFromRotationMatrix(M);av.rotateZ(Math.sin(t*1.2)*.12);av.scale.setScalar(.055*(1-sm(.15,.6,mg))*(estreito()?.85:1));av.userData.estado(rel,{});
  for(const it of itens){const a=sm(it.t-.17,it.t-.08,u)*(1-sm(it.t+.015,it.t+.07,u))*(1-fim),e=Math.max(1e-4,(estreito()?.5:1)*a);if(it.m.isSprite)it.m.scale.set(it.m.userData.k[0]*e,it.m.userData.k[1]*e,1);else{it.m.scale.setScalar(it.e*e);it.m.quaternion.copy(it.q);it.m.rotateY(rel*.7+it.t*9);it.m.rotateX(.35)}it.m.visible=a>.001}
  const seg=p.clone().addScaledVector(f,-.44).addScaledVector(r,.29).addScaledVector(s,-.08),che=estreito()?ll(27,-82,2.15):ll(24,-81,1.62),kc=sm(3.5,5.6,t);let c=seg.lerp(che,kc);
  const w=innerWidth/innerHeight,lon=-49-29*Math.cos((lp-2)*2*Math.PI/(CICLO*2)+.55)-giro*30,e=ll(17+3*Math.sin(lp*.12),lon,w>1.1?4.05:w>.7?4.5:5.1),z=sm(0,1,fim);let al=p.clone().addScaledVector(f,.1).addScaledVector(r,-.05).lerp(slerp(B,alvoEUA.clone().normalize(),estreito()?.12:.55),kc),ci=r.clone().lerp(V(0,1,0),Math.max(z,kc)).normalize();
  if(z>0){const a=c.length();c=slerp(c.clone().normalize(),e.clone().normalize(),z).multiplyScalar(mix(a,e.length(),z));al.lerp(V(0,0,0),z)}
  if(mg>0){const n=MAS?ll(41.1,-69.9):ll(39.6,-73.4),r=Math.exp(mix(Math.log(c.length()-1),Math.log(.085),mg));c=slerp(c.clone().normalize(),n,sm(0,.8,mg)).multiplyScalar(1+r);al.lerp(MAS?ll(43,-71.2):ll(41.6,-74.2),sm(0,.8,mg));ci.lerp(V(0,1,0),mg).normalize()}
  if(c.length()<1.05)c.setLength(1.05);lc.position.copy(c);lc.target.position.copy(al);lc.intensity=1.7*(1-z);cam.up.copy(ci);cam.position.copy(c);cam.lookAt(al);const alt=c.length()-1;
  trafego(lp,cam);tm.material.opacity=(1-sm(2.5,4.5,lp))*(1-sm(.1,.7,mg));tm.material.transparent=true;
  // revelação do país conforme a câmera se aproxima
  br.material.opacity=.8*(1-sm(1.1,2.6,t))*(1-fim);us.material.opacity=Math.max(.92*sm(2.7,4.3,t)*(1-fim),.55*fim)*(1-sm(.1,.75,mg));st.material.opacity=.55*Math.max(sm(3.2,4.6,t)*(1-fim),0);fr.material.opacity=mix(.42,.2,fim);
  U.pt.value=1-sm(.5,1.6,alt);U.g.value=nu.material.opacity=mix(.3,.85,sm(.25,2,alt));nu.rotation.y=-Math.PI/2+rel*.004;
  for(const[m,k]of[[sai,1-sm(1.2,2.2,t)],[ny,sm(3.4,4.4,t)]]){const o=m===ny?Math.max(k*(1-fim),0):k*(1-fim),q=cam.position.distanceTo(m.position);m.visible=o*(1-mg)>.01;m.userData.s.scale.set(.2*q,.044*q,1);m.userData.s.position.copy(m.position).normalize().multiplyScalar(.045*q);m.userData.s.material.opacity=o*(1-mg);m.userData.p.scale.setScalar((.055+.02*Math.sin(rel*5))*q)}
  return z}}}
