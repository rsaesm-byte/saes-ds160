// Peças usadas nas três cenas: avião, céu, água, vegetação, prédios e nuvens de transição
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const V=(...a)=>new T.Vector3(...a),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
export const sorte=s=>()=>((s=Math.imul(s^s>>>15,2246822519)^Math.imul(s^s>>>13,3266489917))>>>0)/4294967296;
export const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.7,metalness:0,...o});
export const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const RUIDO=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;
export{RUIDO,mergeGeometries};

/* sombra suave com 4 leituras em vez de 20: mesmo aspecto, bem mais leve em placas integradas */
{const k='shadowmap_pars_fragment',s=T.ShaderChunk[k],i=s.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),j=s.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',i);if(i>0&&j>i)T.ShaderChunk[k]=s.slice(0,i)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,sf=fract(sp),sb=(floor(sp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(tx.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,sb+tx,shadowCoord.z),sf.x),sf.y);
`+s.slice(j)}
/* geometria pintada por vértice, para juntar tudo em uma malha só */
export function pinta(g,cor,m){g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);g.deleteAttribute('uv');g.computeVertexNormals();const c=new T.Color(cor),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));return g}
export const mt=(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),Array.isArray(s)?V(...s):V(s,s,s));
export const junta=(l,o={})=>new T.Mesh(mergeGeometries(l),new T.MeshStandardMaterial({vertexColors:true,roughness:.75,...o}));

/* superfície entre seções com perfil de asa */
function loft(S){const P=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],n=P.length,v=[],ix=[];
 S.forEach(s=>P.forEach(([u,k])=>{const c=u*s.c,e=k*s.e;v.push(...(s.v?[s.x+e,s.y,s.z-c]:[s.x,s.y+e,s.z-c]))}));
 for(let i=0;i<S.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}
 const k=(S.length-1)*n;for(let j=1;j<n-1;j++)ix.push(k,k+j,k+j+1,0,j+1,j);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g}
const brilho=()=>brilho.t??=tela(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffb0');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64)});
export const luz=(c,s=.1)=>{const p=new T.Sprite(new T.SpriteMaterial({map:brilho(),color:c,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));p.scale.setScalar(s);return p};

export function aviao({ca='#205B5B',cb='#E2AE53',nome='SAES',q=1}={}){
 const g=new T.Group(),NP=56,L=2.1,R=.13;
 const raio=t=>{const n=clamp(t/.13),c=clamp((1-t)/.3);return R*Math.pow(Math.sin(Math.PI/2*n),.62)*(1-.93*Math.pow(1-c,1.7))};
 const pt=[];for(let i=0;i<=NP;i++){const t=i/NP;pt.push(new T.Vector2(Math.max(.0008,raio(1-t)),-L/2+L*t))}          // y+ = nariz
 const f=new T.LatheGeometry(pt,40);f.rotateX(Math.PI/2);const p=f.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getZ(i)+L/2)/L;if(t<.3)p.setY(i,p.getY(i)+Math.pow(1-t/.3,1.6)*.085)}f.computeVertexNormals();
 const lat=tela(1024*q,2560*q,(x,W,H)=>{x.scale(q,q);W/=q;H/=q;x.fillStyle='#f7f8f8';x.fillRect(0,0,W,H);x.fillStyle='#c9d2d4';x.fillRect(0,0,W*.09,H);x.fillRect(W*.91,0,W*.09,H);
  for(const s of[1,-1]){const X=u=>W*(s>0?u:1-u);
   x.fillStyle=ca;x.beginPath();x.moveTo(X(.15),H*.2);x.lineTo(X(.2),H*.12);x.lineTo(X(.205),H);x.lineTo(X(.1),H);x.fill();x.fillStyle=cb;x.fillRect(Math.min(X(.21),X(.223)),H*.13,W*.013,H);
   x.fillStyle='#1b2b33';for(let i=0;i<44;i++){if(i===13||i===30)continue;x.beginPath();x.roundRect(X(.303)-11,H*(.17+i*.0148),22,17,7);x.fill()}
   x.strokeStyle='#9aa8ab';x.lineWidth=3;for(const q of[.125,.36,.61,.83])x.strokeRect(Math.min(X(.24),X(.34)),H*q,W*.1,H*.022);
   x.save();x.translate(X(.375),H*.235);x.rotate(s*Math.PI/2);x.fillStyle=ca;x.font='700 118px "Exo 2","Trebuchet MS",sans-serif';x.textAlign=s>0?'left':'right';x.textBaseline='middle';x.fillText(nome,0,0);x.restore()}
  x.fillStyle='#0f1d24';for(const[a,b]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]]){x.beginPath();x.moveTo(W*a,H*.058);x.lineTo(W*b,H*.058);x.lineTo(W*(b+(b>.5?-.006:.006)*0),H*.082);x.lineTo(W*a,H*.082);x.fill()}});
 const corpo=new T.Mesh(f,new T.MeshStandardMaterial({map:lat,roughness:.28,metalness:.05}));g.add(corpo);
 const br=mat('#eef1f2',{roughness:.35,metalness:.1}),ve=mat(ca,{roughness:.35}),ou=mat(cb,{roughness:.35,metalness:.2}),es=mat('#20282c',{roughness:.6}),pr=mat('#aeb9bd',{roughness:.3,metalness:.6});
 const add=(ge,m,pa=g)=>{const o=new T.Mesh(ge,m);pa.add(o);return o};
 const flaps=[],spo=[];
 for(const l of[1,-1]){
  const s=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*l,y:-.045,z:.13,c:.4,e:.05},{x:1.02*l,y:.03,z:-.27,c:.15,e:.02},{x:1.07*l,y:.045,z:-.31,c:.11,e:.014}];add(loft(l>0?s:s.map(q=>q)),br).material.side=T.DoubleSide;
  add(loft([{x:1.07*l,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*l,y:.17,z:-.4,c:.06,e:.01,v:1}]),ou).material.side=T.DoubleSide;
  add(loft([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*l,y:.13,z:-.95,c:.1,e:.012}]),br);
  // flapes e freios aerodinâmicos
  const fl=new T.Group();fl.position.set(.34*l,-.045,-.25);fl.rotation.y=.3*l;const fm=add(new T.BoxGeometry(.52,.012,.1),br,fl);fm.position.z=-.05;g.add(fl);flaps.push(fl);
  const sp=new T.Group();sp.position.set(.4*l,-.015,-.12);sp.rotation.y=.32*l;const sg=add(new T.BoxGeometry(.3,.008,.07),pr,sp);sg.position.z=-.035;g.add(sp);spo.push(sp);
  // motor
  const m=new T.Group();m.position.set(.36*l,-.135,.2);g.add(m);const na=[[.0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(q=>new T.Vector2(...q)),ng=new T.LatheGeometry(na,28);ng.rotateX(Math.PI/2);add(ng,ve,m).material.side=T.DoubleSide;
  const an=add(new T.TorusGeometry(.066,.009,10,28),pr,m);an.position.z=.147;const fan=new T.Group();fan.position.z=.12;for(let i=0;i<14;i++){const b=add(new T.BoxGeometry(.012,.052,.004),pr,fan);b.position.set(-Math.sin(i*.4488)*.03,Math.cos(i*.4488)*.03,0);b.rotation.z=i*.4488;b.rotateY(.6)}add(new T.ConeGeometry(.018,.04,12).rotateX(Math.PI/2),ou,fan);const fd=add(new T.CircleGeometry(.058,24),es,m);fd.position.z=.105;m.add(fan);(g.userData.fans??=[]).push(fan);
  const pl=add(new T.BoxGeometry(.012,.075,.26),br,m);pl.position.set(0,.085,-.04)}
 for(const[a,b,m]of[[0,.3,ve],[.3,.42,ou]]){const q=h=>({x:0,y:.09+h,z:-.6-h*.72,c:.32-h*.36,e:.03-h*.03,v:1});add(loft([q(a),q(b)]),m).material.side=T.DoubleSide}
 // trem de pouso
 const trem=new T.Group();g.add(trem);const roda=(x,y,z,r)=>{const w=add(new T.CylinderGeometry(r,r,.026,18).rotateZ(Math.PI/2),es,trem);w.position.set(x,y,z);const c=add(new T.CylinderGeometry(r*.5,r*.5,.028,12).rotateZ(Math.PI/2),pr,trem);c.position.copy(w.position)};
 for(const l of[1,-1]){const h=add(new T.CylinderGeometry(.012,.012,.15,8),pr,trem);h.position.set(.17*l,-.145,-.1);for(const d of[-.022,.022])for(const z of[-.055,-.145])roda(.17*l+d,-.212,z,.032);const e=add(new T.BoxGeometry(.05,.012,.1),pr,trem);e.position.set(.17*l,-.212,-.1)}
 {const h=add(new T.CylinderGeometry(.009,.009,.13,8),pr,trem);h.position.set(0,-.16,.7);roda(-.018,-.218,.7,.026);roda(.018,-.218,.7,.026)}
 const lz=[luz('#ff4038',.12),luz('#35e07a',.12),luz('#fff',.2),luz('#ff3b30',.13),luz('#fff3d0',.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((q,i)=>{lz[i].position.set(...q);g.add(lz[i])});
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});
 g.userData.estado=(t,{gear=0,flap=0,spoil=0,farol=0}={})=>{trem.visible=gear>.02;trem.scale.set(1,Math.max(.02,gear),1);trem.position.y=(1-gear)*-.05;flaps.forEach(f=>f.rotation.x=-flap*.55);spo.forEach(s=>s.rotation.x=spoil*.95);g.userData.fans.forEach(f=>f.rotation.z=t*23);lz[2].visible=(t*1.1%1)<.09;lz[3].visible=((t+.4)*1.1%1)<.1;lz[4].visible=farol>.1};
 const k=new T.Group();k.add(g);k.userData=g.userData;return k}
export const RODA=.244;

/* céu em degradê com sol */
export function ceu(topo,meio,baixo,sol,corSol){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:new T.Color(topo)},b:{value:new T.Color(meio)},c:{value:new T.Color(baixo)},s:{value:sol},k:{value:new T.Color(corSol)}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:RUIDO+'varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
 const o=new T.Mesh(new T.SphereGeometry(900,40,24),m);o.frustumCulled=false;o.renderOrder=5;return o}
/* água com ondas e reflexo do sol */
export function agua(fundo,refl,sol,corSol,nevoa,longe){const m=new T.ShaderMaterial({uniforms:{t:{value:0},f:{value:new T.Color(fundo)},r:{value:new T.Color(refl)},s:{value:sol},k:{value:new T.Color(corSol)},n:{value:new T.Color(nevoa)},l:{value:longe}},vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
 fragmentShader:RUIDO+'varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);q+=k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12;q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
 const o=new T.Mesh(new T.PlaneGeometry(1800,1800).rotateX(-Math.PI/2),m);return o}

/* terreno plano a partir de um contorno */
export function chao(pts,h,topo,lado,y=0){const s=new T.Shape(new T.SplineCurve(pts.map(p=>new T.Vector2(p[0],-p[1]))).getPoints(pts.length*7)),g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:1.1,bevelThickness:h*.6,bevelSegments:2,curveSegments:4});g.rotateX(-Math.PI/2);g.translate(0,y-h*1.6,0);const m=mat(topo,{roughness:1});
 m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wq;').replace('#include <begin_vertex>','#include <begin_vertex>\nwq=(modelMatrix*vec4(position,1.)).xyz;');q.uniforms.ld={value:new T.Color(lado)};q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wq;uniform vec3 ld;'+RUIDO).replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep('+(y-h*.42).toFixed(3)+','+(y-h*.03).toFixed(3)+',wq.y));')};
 m.customProgramCacheKey=()=>'chao'+h+'_'+y;const o=new T.Mesh(g,m);o.receiveShadow=true;return o}

/* fachada procedural: janelas recuadas com profundidade real, persianas, vidro espelhado, lojas no térreo e luzes que acendem aos poucos.
   Prédio de cor azulada vira torre de vidro; os demais são de pedra ou tijolo. */
/* vitrines: oito lojas desenhadas, com letreiro e interior */
function lojas(){return lojas.t??=tela(2048,512,(x)=>{const N=[['CAFÉ','#1f4a3a','#f4ead2'],['BOOKS','#6b1f24','#f6e2b0'],['FASHION','#17181a','#ffffff'],['DELI','#c23a1e','#fff6dd'],['FLOWERS','#3d6b3a','#ffe9f0'],['PIZZA','#a81c22','#fff'],['ELECTRONICS','#123a6b','#dff0ff'],['BAKERY','#8a5a2a','#fff3da']],a=sorte(21);N.forEach(([n,f,c],i)=>{const X=i*256;x.save();x.beginPath();x.rect(X,0,256,512);x.clip();x.fillStyle=f;x.fillRect(X,0,256,120);x.fillStyle='#0003';x.fillRect(X,104,256,16);x.fillStyle=c;x.font='700 62px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,X+128,56,224);
  const g=x.createLinearGradient(0,120,0,512);g.addColorStop(0,'#f6dfae');g.addColorStop(.5,'#c99f66');g.addColorStop(1,'#6b4c2e');x.fillStyle=i===6?'#1b2a3a':i===2?'#d9d3c8':g;x.fillRect(X,120,256,392);x.fillStyle='#fff4cf';for(let k=0;k<5;k++){x.beginPath();x.arc(X+28+k*50,146,8,0,7);x.fill();x.fillRect(X+27+k*50,120,2,22)}
  const gente=(px,py,h,k)=>{x.fillStyle=k;x.beginPath();x.roundRect(px-h*.13,py-h*.8,h*.26,h*.8,h*.1);x.fill();x.fillStyle='#8a5c42';x.beginPath();x.arc(px,py-h*.9,h*.1,0,7);x.fill()};
  if(i===1||i===6||i===7||i===3){for(let r=0;r<3;r++){const y=236+r*82;x.fillStyle=i===6?'#0c141c':'#5a3c22';x.fillRect(X+10,y,236,8);for(let k=0;k<14;k++){const h=22+a()*34,w=11+a()*4;if(i===6){if(k%3)continue;x.fillStyle=['#58c4ff','#ff7a5c','#8affc1','#ffd86b'][k/3&3];x.fillRect(X+14+k*16.6,y-46,42,34);x.fillStyle='#fff6';x.fillRect(X+18+k*16.6,y-42,16,8)}else if(i===7){x.fillStyle=['#d99a4e','#b9742c','#eec27f'][k%3];x.beginPath();x.ellipse(X+22+k*16.4,y-9,10,9,0,0,7);x.fill()}else{x.fillStyle=`hsl(${a()*360|0} ${i===3?70:42}% ${36+a()*26}%)`;x.fillRect(X+14+k*16.4,y-h,w,h)}}}}
  if(i===2)for(let k=0;k<4;k++){const px=X+40+k*58;x.fillStyle=['#7b2f2b','#20406e','#e0b04a','#205B5B'][k];x.beginPath();x.moveTo(px-20,300);x.lineTo(px+20,300);x.lineTo(px+15,372);x.lineTo(px+25,440);x.lineTo(px-25,440);x.lineTo(px-15,372);x.fill();x.fillStyle='#b9b2a6';x.fillRect(px-4,276,8,26);x.beginPath();x.arc(px,266,13,0,7);x.fill();x.fillRect(px-3,440,6,46)}
  if(i===4)for(let k=0;k<70;k++){x.fillStyle=['#e24a68','#ffd23f','#f6f1ff','#c13fd0','#ff8a3d'][k%5];x.beginPath();x.arc(X+14+a()*228,330+a()*130,6+a()*9,0,7);x.fill();if(k%4===0){x.fillStyle='#3f7a35';x.fillRect(X+14+a()*228,360+a()*100,5,40)}}
  if(i===0||i===5){for(let k=0;k<3;k++){x.fillStyle='#4a2f1c';x.fillRect(X+26+k*80,402,48,7);x.fillRect(X+47+k*80,408,6,74)}for(let k=0;k<5;k++)gente(X+30+k*49,470+(k%2)*14,150,['#2f4a6b','#7b2f2b','#51603e','#23282d','#c9b48c'][k])}else for(let k=0;k<2;k++)gente(X+70+k*110,500,170,['#2a2e35','#6b3c34'][k]);x.fillStyle='#0004';x.fillRect(X,488,256,24);x.restore()})})}
export function fachada(luzes={value:.3},{esc=1,sol=V(-.7,.4,-.5),tinta='#ffc987',loja=0}={}){const m=new T.MeshStandardMaterial({roughness:.86,metalness:0});
 m.onBeforeCompile=q=>{q.uniforms.uL=luzes;q.uniforms.uT={value:new T.Color(tinta)};q.uniforms.uS={value:sol.clone().normalize()};q.uniforms.uE={value:esc};q.uniforms.uJ={value:loja};if(loja)q.uniforms.uV={value:lojas()};
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;').replace('#include <begin_vertex>',`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`);
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${loja?'uniform sampler2D uV;':''}${RUIDO}
 float cx(vec2 g,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,g)*(1.-smoothstep(b-w,b+w,g));return s.x*s.y;}`).replace('#include <color_fragment>',`#include <color_fragment>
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
${loja?`if(tr){float sg=X?-sign(fN.x):sign(fN.z),lx=sg*L/.92+floor(fS*9.),lj=floor(lx),ix=floor(h2(vec2(lj,fS*3.))*7.99);vec2 dx=vec2(sg*dFdx(L)/7.36,dFdx(Y)/.42),dy=vec2(sg*dFdy(L)/7.36,dFdy(Y)/.42);float fl=clamp(sg*(q.x-g.x)*cel.x/.92+fract(lx),.004,.996);vec3 le=textureGrad(uV,vec2((ix+clamp(fract(lx),.004,.996))/8.,1.-(1.-clamp((g.y-hi.y-.02)/.22,0.,1.))*.234),dx,dy).rgb,inn=textureGrad(uV,vec2((ix+fl)/8.,clamp(u.y,.01,.99)*.75),dx,dy).rgb;le*=le;inn*=inn;float to=step(hi.y+.02,g.y)*step(g.y,.94);cor=mix(cor,le,to);cor=mix(cor,inn*.35,vi);cAce=mix(inn,le,to);ace=vi*(.55+uL)*.85+to*.22;jan=vi*.34;}`:''}
  esp=jan*(gl>.5?1.:.55);jit=(vec2(r,r2)-.5)*(gl>.5?.030:.05)*jan*(1.-k*.6);
  float bx=fB<1.?smoothstep(-.3*uE,3.2*uE,fP.y+fE.y*.5):1.;cor*=mix(.60,1.,bx);diffuseColor.rgb=cor;}
 }else if(an.y>.5){float n=n2(fP.xz*5./uE);diffuseColor.rgb=mix(diffuseColor.rgb*.42,vec3(.17,.17,.17),.6)*(.75+.5*n);}}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.07,jan);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=esp*.82;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 up=normalize((viewMatrix*vec4(0,1,0,0)).xyz),tv=normalize(cross(up,normal)+1e-5);normal=normalize(normal+tv*jit.x+up*jit.y);}').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=cAce*ace*1.15;').replace('#include <aomap_fragment>',`{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}`)};
 m.customProgramCacheKey=()=>'fachada'+(loja?1:0);return m}
export function caixas(L,m){const o=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,L.length),d=new T.Object3D(),c=new T.Color();L.forEach((b,i)=>{d.position.set(b.x,b.y+b.h/2,b.z);d.rotation.set(0,b.r||0,0);d.scale.set(b.w,b.h,b.d);d.updateMatrix();o.setMatrixAt(i,d.matrix);o.setColorAt(i,c.set(b.c))});o.castShadow=o.receiveShadow=true;o.frustumCulled=false;return o}
/* instâncias ordenadas de perto para longe e divididas em fatias: o que ficou para trás não é desenhado */
export function fatias(L,f,cria,z=p=>p.z){const G=new T.Group(),M=new Map();L.forEach(p=>{const k=Math.floor(z(p)/f);M.has(k)||M.set(k,[]);M.get(k).push(p)});[...M.keys()].sort((a,b)=>a-b).forEach(k=>{const o=cria(M.get(k).sort((a,b)=>z(a)-z(b)));for(const m of[].concat(o)){m.computeBoundingSphere?.();m.frustumCulled=true;G.add(m)}});return G}
const PRE=new T.MeshBasicMaterial({colorWrite:false,polygonOffset:true,polygonOffsetFactor:.5,polygonOffsetUnits:2});
/* prédios em fatias. pre: grava antes só a profundidade, para a fachada ser calculada uma única vez por pixel */
export const quadras=(L,m,f=10,pre=true)=>fatias(L,f,l=>{const o=caixas(l,m);if(!pre)return o;const p=new T.InstancedMesh(o.geometry,PRE,l.length);p.instanceMatrix=o.instanceMatrix;p.renderOrder=-1;return[o,p]});
/* um prédio com recuos, cornijas, platibanda, casa de máquinas, ar-condicionado e antena. e = escala dos detalhes */
export function predio(L,D,a,x,z,w,d,h,c,r=0,e=1,y0=0){let y=y0,W=w,E=d;const co=Math.cos(r),se=Math.sin(r),pos=(u,v)=>[x+u*co+v*se,z-u*se+v*co],bot=(u,v,yy,ww,dd,hh,cc)=>{const[X,Z]=pos(u,v);D.push({x:X,y:yy,z:Z,w:ww,d:dd,h:hh,c:cc,r})},k0=new T.Color(c),vid=k0.b>k0.r+.012,n=vid?(h>9*e&&a()>.6?2:1):h>9*e?3:h>5*e?2:1,cc=vid?'#59656a':'#'+k0.clone().lerp(new T.Color('#e8e0d0'),.45).getHexString();
 for(let i=0;i<n;i++){const k=n===1?h:h*[.56,.28,.16][i]/(n===2?.84:1);L.push({x,y,z,w:W,d:E,h:k,c,r});y+=k;if(!vid){bot(0,0,y-.10*e,W+.15*e,E+.15*e,.07*e,cc);bot(0,0,y-.03*e,W+.23*e,E+.23*e,.05*e,cc)}for(const s of[1,-1]){bot(s*(W/2-.03*e),0,y,.06*e,E,.16*e,cc);bot(0,s*(E/2-.03*e),y,W,.06*e,.16*e,cc)}if(i<n-1){W*=.78;E*=.78}}
 const n0=D.length,t=a();bot(W*.12,-E*.1,y,W*.4,E*.36,(.3+t*.35)*e,'#8d8a83');for(let i=0;i<3;i++)bot((a()-.5)*W*.7,(a()-.5)*E*.7,y,(.16+a()*.2)*e,(.14+a()*.16)*e,(.10+a()*.14)*e,a()>.5?'#a7adac':'#767c7d');if(t>.6)bot(-W*.22,E*.2,y,W*.18,E*.18,.36*e,'#6d7a7c');if(h>8*e&&t>.35){bot(0,0,y,.05*e,.05*e,h*.15,'#c5cccd');bot(0,0,y,.12*e,.12*e,h*.05,'#aab2b3')}for(let i=n0+1;i<D.length;i++)D[i].mi=1;return y}

/* sprite macio de fumaça, espuma e vapor */
export const fumaca=()=>fumaca.t??=tela(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'#fffc');g.addColorStop(.5,'#fff5');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128)});
/* junta as peças paradas de um grupo por material: menos chamadas de desenho */
export function funde(G){G.updateMatrixWorld(true);const iv=G.matrixWorld.clone().invert(),M=new Map(),so=[];G.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(iv.clone().multiply(o.matrixWorld));for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k);const m=o.material,k=m.map?m.uuid:[m.color?.getHex(),m.roughness,m.metalness,m.side,m.vertexColors,m.emissive?.getHex(),!!g.attributes.uv].join();M.has(k)||M.set(k,{m,l:[]});M.get(k).l.push(g)}else if(o.isSprite)so.push(o)});const R=new T.Group();for(const{m,l}of M.values()){const o=new T.Mesh(mergeGeometries(l),m);o.castShadow=o.receiveShadow=true;R.add(o)}for(const o of so){const s=new T.Sprite(o.material);o.getWorldPosition(s.position).applyMatrix4(iv);s.scale.copy(o.scale);R.add(s)}R.position.copy(G.position);R.quaternion.copy(G.quaternion);R.scale.copy(G.scale);return R}
/* palmeira imperial: tronco anelado e folhas recortadas */
export function palmeiras(L){const ft=tela(256,64,(x,W,H)=>{const a=sorte(4);x.strokeStyle='#cfd6a8';x.lineWidth=3;x.beginPath();x.moveTo(0,H/2);x.lineTo(W-6,H/2);x.stroke();for(let i=0;i<60;i++){const u=i/60,l=(H/2-2)*Math.sin(Math.PI*Math.min(1,.12+u*.92))**.6,v=150+a()*90|0;x.strokeStyle=`rgb(${v},${v},${v})`;x.lineWidth=2.6;for(const s of[1,-1]){x.beginPath();x.moveTo(u*W,H/2);x.quadraticCurveTo(u*W+9,H/2+s*l*.5,u*W+20,H/2+s*l);x.stroke()}}});
 const P=[],N=[],U=[],a=sorte(5);for(let k=0;k<24;k++){const an=k*2.399,el=.95-1.55*(k/24)+a()*.12,Q=[];for(let i=0;i<=5;i++){const q=i/5,r=1.12*q;Q.push(V(r*Math.cos(el*(1-q*.6)),r*Math.sin(el)*.75-.70*q*q*q,0))}for(let i=0;i<5;i++)for(const s of[1,-1]){const A=Q[i],B=Q[i+1],w=.115,f=(p,q,o)=>{const v=V(p.x,p.y-Math.abs(o)*.42,o*w).applyAxisAngle(V(0,1,0),an);P.push(v.x+.02,v.y+2.02,v.z);const n=V(-.25,1,o*.5).applyAxisAngle(V(0,1,0),an).normalize();N.push(n.x,n.y,n.z);U.push(q,.5+o*.5)};const u0=i/5,u1=(i+1)/5;f(A,u0,0);f(B,u1,0);f(B,u1,s);f(A,u0,0);f(B,u1,s);f(A,u0,s)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));const l=[];for(let i=0;i<9;i++){const y=i*.225,r=.058-.0022*i+.012*(i===0);l.push(pinta(new T.CylinderGeometry(r*.90,r*1.06,.225,8),i%2?'#8f7a5c':'#9b8767',mt(.02*Math.sin(y),y+.112,0)))}for(let i=0;i<6;i++)l.push(pinta(new T.SphereGeometry(.05,6,5),'#7a5a2c',mt(Math.cos(i)*.07,1.95,Math.sin(i)*.07)));
 return fatias(L,24,q=>[[g,new T.MeshStandardMaterial({map:ft,alphaTest:.4,side:T.DoubleSide,roughness:.8,color:'#a6c574'})],[mergeGeometries(l),new T.MeshStandardMaterial({vertexColors:true,roughness:.95})]].map(([g,m])=>{const o=new T.InstancedMesh(g,m,q.length),d=new T.Object3D();q.forEach(([x,y,z,s],i)=>{d.position.set(x,y,z);d.rotation.set(.04*Math.sin(i*3),i*2.4,.05*Math.cos(i*5));d.scale.setScalar(s);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.castShadow=true;return o}),p=>p[2])}
export function arvore(){return mergeGeometries([pinta(new T.CylinderGeometry(.05,.08,.6,6),'#6b5238',mt(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([x,y,z,r],i)=>pinta(new T.IcosahedronGeometry(r,1),['#3d6b35','#4b7c3c','#457438','#568744'][i],mt(x,y,z,i,i*2,0,[1,.86,1])))])}
export function planta(g,L){const o=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide}),L.length),d=new T.Object3D();L.forEach(([x,y,z,s],i)=>{d.position.set(x,y,z);d.rotation.y=i*2.4;d.scale.setScalar(s);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.castShadow=true;o.frustumCulled=false;return o}

/* pista: asfalto com ranhuras, emendas, borracha dos pneus e pintura gasta, tudo calculado por pixel */
export function pista(comp,larg,num){const g=new T.Group(),m=new T.MeshStandardMaterial({roughness:.8});m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 wq;').replace('#include <begin_vertex>','#include <begin_vertex>\nwq=position.xz;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
 varying vec2 wq;float bor,pin;${RUIDO}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace('#include <color_fragment>',`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(comp/2).toFixed(1)}-abs(wq.y),W=${(larg/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));')};
 m.customProgramCacheKey=()=>'pista'+comp+'_'+larg;const p=new T.Mesh(new T.PlaneGeometry(larg,comp).rotateX(-Math.PI/2),m);p.receiveShadow=true;g.add(p);
 num.forEach((n,i)=>{const t=tela(256,512,(x,W,H)=>{x.fillStyle='#d6d4cc';x.font='700 300px Arial,sans-serif';x.textAlign='center';x.save();x.translate(W/2,H*.82);x.scale(.72,1.75);x.fillText(n,0,0);x.restore();const a=sorte(i+4);x.globalCompositeOperation='destination-out';for(let k=0;k<900;k++){x.fillStyle=`rgba(0,0,0,${a()*.35})`;x.fillRect(a()*W,a()*H,2+a()*5,4+a()*26)}}),o=new T.Mesh(new T.PlaneGeometry(1.9,3.6).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));o.position.set(0,.004,(i?1:-1)*(comp/2-8.4));o.rotation.y=i?0:Math.PI;o.receiveShadow=true;g.add(o)});
 const P=[],C=[],c=new T.Color(),l=[];for(let z=-comp/2;z<=comp/2;z+=3.4)for(const s of[1,-1]){const x=s*(larg/2+.16);l.push(pinta(new T.CylinderGeometry(.018,.026,.07,8),'#d8a024',mt(x,.035,z)));P.push(x,.085,z);c.set(z>comp*.36?'#ffb347':'#ffe9bf');C.push(c.r,c.g,c.b)}for(let i=0;i<9;i++)for(const[z,k]of[[-comp/2-.3,'#3dff8f'],[comp/2+.3,'#ff4438']]){P.push((i-4)*larg/8,.07,z);c.set(k);C.push(c.r,c.g,c.b)}
 g.add(junta(l));const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('color',new T.Float32BufferAttribute(C,3));g.add(new T.Points(q,new T.PointsMaterial({size:.17,map:brilho(),vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false})));return g}
export const pontos=(n,s)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3),3));const p=new T.Points(g,new T.PointsMaterial({size:s,map:brilho(),vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;return p};

/* nuvens que cobrem a tela na troca de cena */
export function cortina(){const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new T.Color('#eef4f5')}},vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:RUIDO+'varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));\n#include <colorspace_fragment>\n}'});
 const s=new T.Scene();s.add(new T.Mesh(new T.PlaneGeometry(2,2),m));s.children[0].frustumCulled=false;return{s,m}}
export function sombra(sol,cor,int,dir,tam=2048){const l=new T.DirectionalLight(cor,int);l.castShadow=true;l.shadow.mapSize.set(tam,tam);const c=l.shadow.camera;c.left=c.bottom=-34;c.right=c.top=34;c.near=1;c.far=160;l.shadow.bias=-.0006;l.shadow.normalBias=.05;l.userData.dir=dir.clone();l.userData.segue=p=>{l.target.position.copy(p);l.position.copy(p).addScaledVector(l.userData.dir,80);l.target.updateMatrixWorld()};return l}

/* árvores com folhagem recortada; as distantes usam menos ramos */
export function bosque({cores=['#b5541c','#d08a1f','#c9a227','#8a9a34','#5e7f33','#a83c1a','#4c7030'],longeZ=164,fatia=8}={}){
 // copa feita de ramos com folhas recortadas; as normais apontam para fora para a luz ficar macia
 const ft=tela(256,256,(x,W)=>{const q=sorte(77);for(let i=0;i<95;i++){const r=Math.sqrt(q())*104,an=q()*6.3,v=135+q()*85|0;x.save();x.translate(128+Math.cos(an)*r,128+Math.sin(an)*r);x.rotate(q()*6.3);x.fillStyle=`rgb(${v},${v},${v})`;x.beginPath();x.moveTo(-23,0);x.quadraticCurveTo(0,-19,24,0);x.quadraticCurveTo(0,19,-23,0);x.fill();x.restore()}});
 const P=[],N=[],U=[],K=[],q=sorte(19),bl=[];for(let i=0;i<9;i++){const an=i*2.4,r=i?.24+.09*(i%3):0;bl.push([Math.cos(an)*r,.68+(i%4)*.13,Math.sin(an)*r,.21+.06*((i*7)%4)/3])}
 for(let i=0;i<117;i++){const b=bl[i%9],z=q()*2-1,an=q()*6.3,s=Math.sqrt(1-z*z),n=V(s*Math.cos(an),z*.8,s*Math.sin(an)).normalize(),c=V(b[0],b[1],b[2]).addScaledVector(n,b[3]*(.72+q()*.35)),e=V(q()-.5,q()-.5,q()-.5).normalize(),u=e.clone().cross(n).normalize(),v=n.clone().cross(u).addScaledVector(n,(q()-.5)*1.2).normalize(),h=.135+q()*.05,sh=clamp(.55+(c.y-.55)*.75,.45,1),no=c.clone().sub(V(0,.72,0)).normalize().lerp(n,.45).normalize();for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){const p=c.clone().addScaledVector(u,x*h).addScaledVector(v,y*h);P.push(p.x,p.y,p.z);N.push(no.x,no.y,no.z);U.push((x+1)/2,(y+1)/2);K.push(sh,sh,sh)}}
 const cp=new T.BufferGeometry();cp.setAttribute('position',new T.Float32BufferAttribute(P,3));cp.setAttribute('normal',new T.Float32BufferAttribute(N,3));cp.setAttribute('uv',new T.Float32BufferAttribute(U,2));cp.setAttribute('color',new T.Float32BufferAttribute(K,3));
 // copa simplificada para as árvores do fundo do parque: um terço dos ramos, maiores
 const longe=new T.BufferGeometry();{const n=P.length/3,I=[];for(let c=0;c<n;c+=18)for(let k=0;k<6;k++)I.push(c+k);for(const[nm,A,t]of[['position',P,3],['normal',N,3],['uv',U,2],['color',K,3]]){const o=[];for(let c=0;c<I.length;c+=6){const m=[0,1,2].map(e=>(A[I[c]*t+e]+A[I[c+2]*t+e])/2);for(let k=0;k<6;k++)for(let e=0;e<t;e++){const v=A[I[c+k]*t+e];o.push(nm==='position'?m[e]+(v-m[e])*1.4:v)}}longe.setAttribute(nm,new T.Float32BufferAttribute(o,t))}}
 const mi=mergeGeometries(bl.map((b,i)=>pinta(new T.IcosahedronGeometry(b[3]*.56,1),'#5f5f5f',mt(b[0],b[1],b[2],i,i*2))));
 const tr=mergeGeometries([pinta(new T.CylinderGeometry(.020,.042,.62,7),'#54412f',mt(0,.31,0)),pinta(new T.CylinderGeometry(.010,.02,.36,5),'#54412f',mt(.09,.6,0,0,0,-.6)),pinta(new T.CylinderGeometry(.010,.02,.36,5),'#54412f',mt(-.08,.62,.04,.3,0,.6))]);
 const ms=[1,2,0].map(cor=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,...(cor===1?{map:ft,alphaTest:.42,side:T.DoubleSide}:{})});if(cor===1)m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);').replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.24;\n#include <opaque_fragment>')};return m});
 return T0=>fatias(T0,fatia,L=>{const R=[],d=new T.Object3D(),c=new T.Color();[[cp,1],[mi,2],[tr,0]].forEach(([g,cor],im)=>{if(cor===2&&Math.abs(L[0][2]-148)<10)return;const o=new T.InstancedMesh(cor===1&&L[0][2]>longeZ?longe:g,ms[im],L.length);L.forEach((p,i)=>{d.position.set(p[0],p[1],p[2]);d.rotation.y=i*2.4;d.scale.set(p[3],p[3]*(.9+(i%5)*.07),p[3]);d.updateMatrix();o.setMatrixAt(i,d.matrix);if(cor)o.setColorAt(i,c.set(cores[p[4]??(i*7+(i>>3))%7]).multiplyScalar(.75+(i%4)*.1))});o.castShadow=o.receiveShadow=true;R.push(o)});return R},p=>p[2])}

