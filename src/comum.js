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
export{RUIDO};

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

export function aviao(){
 const g=new T.Group(),NP=56,L=2.1,R=.13;
 const raio=t=>{const n=clamp(t/.13),c=clamp((1-t)/.3);return R*Math.pow(Math.sin(Math.PI/2*n),.62)*(1-.93*Math.pow(1-c,1.7))};
 const pt=[];for(let i=0;i<=NP;i++){const t=i/NP;pt.push(new T.Vector2(Math.max(.0008,raio(1-t)),-L/2+L*t))}          // y+ = nariz
 const f=new T.LatheGeometry(pt,40);f.rotateX(Math.PI/2);const p=f.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getZ(i)+L/2)/L;if(t<.3)p.setY(i,p.getY(i)+Math.pow(1-t/.3,1.6)*.085)}f.computeVertexNormals();
 const lat=tela(1024,2560,(x,W,H)=>{x.fillStyle='#f7f8f8';x.fillRect(0,0,W,H);x.fillStyle='#c9d2d4';x.fillRect(0,0,W*.09,H);x.fillRect(W*.91,0,W*.09,H);
  for(const s of[1,-1]){const X=u=>W*(s>0?u:1-u);
   x.fillStyle='#205B5B';x.beginPath();x.moveTo(X(.15),H*.2);x.lineTo(X(.2),H*.12);x.lineTo(X(.205),H);x.lineTo(X(.1),H);x.fill();x.fillStyle='#E2AE53';x.fillRect(Math.min(X(.21),X(.223)),H*.13,W*.013,H);
   x.fillStyle='#1b2b33';for(let i=0;i<44;i++){if(i===13||i===30)continue;x.beginPath();x.roundRect(X(.303)-11,H*(.17+i*.0148),22,17,7);x.fill()}
   x.strokeStyle='#9aa8ab';x.lineWidth=3;for(const q of[.125,.36,.61,.83])x.strokeRect(Math.min(X(.24),X(.34)),H*q,W*.1,H*.022);
   x.save();x.translate(X(.375),H*.235);x.rotate(s*Math.PI/2);x.fillStyle='#205B5B';x.font='700 118px "Exo 2","Trebuchet MS",sans-serif';x.textAlign=s>0?'left':'right';x.textBaseline='middle';x.fillText('SAES',0,0);x.restore()}
  x.fillStyle='#0f1d24';for(const[a,b]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]]){x.beginPath();x.moveTo(W*a,H*.058);x.lineTo(W*b,H*.058);x.lineTo(W*(b+(b>.5?-.006:.006)*0),H*.082);x.lineTo(W*a,H*.082);x.fill()}});
 const corpo=new T.Mesh(f,new T.MeshStandardMaterial({map:lat,roughness:.28,metalness:.05}));g.add(corpo);
 const br=mat('#eef1f2',{roughness:.35,metalness:.1}),ve=mat('#205B5B',{roughness:.35}),ou=mat('#E2AE53',{roughness:.35,metalness:.2}),es=mat('#20282c',{roughness:.6}),pr=mat('#aeb9bd',{roughness:.3,metalness:.6});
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
 const o=new T.Mesh(new T.SphereGeometry(900,40,24),m);o.frustumCulled=false;o.renderOrder=-2;return o}
/* água com ondas e reflexo do sol */
export function agua(fundo,refl,sol,corSol,nevoa,longe){const m=new T.ShaderMaterial({uniforms:{t:{value:0},f:{value:new T.Color(fundo)},r:{value:new T.Color(refl)},s:{value:sol},k:{value:new T.Color(corSol)},n:{value:new T.Color(nevoa)},l:{value:longe}},vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
 fragmentShader:RUIDO+'varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);q+=k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12;q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
 const o=new T.Mesh(new T.PlaneGeometry(1800,1800).rotateX(-Math.PI/2),m);return o}

/* terreno plano a partir de um contorno */
export function chao(pts,h,topo,lado,y=0){const s=new T.Shape(new T.SplineCurve(pts.map(p=>new T.Vector2(p[0],-p[1]))).getPoints(pts.length*7)),g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:1.1,bevelThickness:h*.6,bevelSegments:2,curveSegments:4});g.rotateX(-Math.PI/2);g.translate(0,y-h*1.6,0);const m=mat(topo,{roughness:1});
 m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wq;').replace('#include <begin_vertex>','#include <begin_vertex>\nwq=(modelMatrix*vec4(position,1.)).xyz;');q.uniforms.ld={value:new T.Color(lado)};q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wq;uniform vec3 ld;'+RUIDO).replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep('+(y-h*.42).toFixed(3)+','+(y-h*.03).toFixed(3)+',wq.y));')};
 const o=new T.Mesh(g,m);o.receiveShadow=true;return o}

/* fachada procedural: janelas, molduras e luzes que acendem aos poucos */
export function fachada(luzes={value:.3},tinta={value:new T.Color('#ffcf83')}){const m=new T.MeshStandardMaterial({roughness:.8,metalness:0});
 m.onBeforeCompile=q=>{q.uniforms.uL=luzes;q.uniforms.uT=tinta;
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 fP,fN;flat varying float fS;flat varying vec3 fE;\n#ifndef USE_INSTANCING\nuniform float sem;\n#endif').replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef USE_INSTANCING
 fE=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));fS=fract(sin(dot(instanceMatrix[3].xz,vec2(12.98,78.23)))*4375.5);
 #else
 fE=vec3(1.);fS=.35;
 #endif
 fP=position*fE;fN=normal;`);
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 fP,fN;flat varying vec3 fE;flat varying float fS;uniform float uL;uniform vec3 uT;float jan,ace;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 an=abs(fN);jan=0.;ace=0.;if(an.y<.5&&fE.y>.9){float L=an.x>an.z?fP.z:fP.x,W=an.x>an.z?fE.z:fE.x;vec2 cel=vec2(fS<.5?.42:.62,fS<.3?.62:.52);vec2 p=vec2(L,fP.y+fE.y*.5)/cel,g=fract(p),fw=fwidth(p)+1e-4;vec2 mg=fS<.33?vec2(.2,.2):fS<.66?vec2(.27,.1):vec2(.05,.24);
 vec2 a=smoothstep(mg-fw,mg+fw,g)*(1.-smoothstep(1.-mg-fw,1.-mg+fw,g));float m0=a.x*a.y,med=(1.-2.*mg.x)*(1.-2.*mg.y),k=smoothstep(.45,1.1,max(fw.x,fw.y));jan=mix(m0,med,k);
 float r=hh(floor(p)+fS*91.),li=step(1.-uL,r)*(.55+.45*hh(floor(p)+3.7));ace=mix(m0*li,med*uL*.72,k);
 vec3 vid=mix(vec3(.055,.12,.15),vec3(.16,.26,.31),hh(floor(p)+fS));diffuseColor.rgb=mix(diffuseColor.rgb*(.88+.12*step(.5,fract(p.y*.125))),vid,jan);
 float bx=smoothstep(.0,.9,fP.y+fE.y*.5);diffuseColor.rgb*=mix(.62,1.,bx);}else if(an.y>.5)diffuseColor.rgb*=.72;}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.16,jan);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=jan*.55;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uT*ace*1.5*(1.-.35*fS);')};
 return m}
export function caixas(L,m){const o=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,L.length),d=new T.Object3D(),c=new T.Color();L.forEach((b,i)=>{d.position.set(b.x,b.y+b.h/2,b.z);d.rotation.set(0,b.r||0,0);d.scale.set(b.w,b.h,b.d);d.updateMatrix();o.setMatrixAt(i,d.matrix);o.setColorAt(i,c.set(b.c))});o.castShadow=o.receiveShadow=true;o.frustumCulled=false;return o}
/* um prédio com recuos, cornijas, casa de máquinas e antena */
export function predio(L,D,a,x,z,w,d,h,c,r=0){let y=0,W=w,E=d;const n=h>9?3:h>5?2:1;for(let i=0;i<n;i++){const k=n===1?h:h*[.56,.28,.16][i]/(n===2?.84:1);L.push({x,y,z,w:W,d:E,h:k,c,r});y+=k;D.push({x,y:y-.05,z,w:W+.16,d:E+.16,h:.13,c:'#d9d2c4',r});W*=.76;E*=.76}
 W/=.76;E/=.76;const t=a();D.push({x:x+W*.12,y,z:z-E*.1,w:W*.4,d:E*.36,h:.28+t*.3,c:'#8d8f8c',r});if(t>.6)D.push({x:x-W*.22,y,z:z+E*.2,w:W*.18,d:E*.18,h:.34,c:'#6d7a7c',r});if(h>8&&t>.35)D.push({x,y,z,w:.07,d:.07,h:h*.16,c:'#c5cccd',r});return y}

export function palmeira(){const a=sorte(5),l=[],p=[];for(let i=0;i<=6;i++)p.push(V(.12*(i/6)**2,2*i/6,0));l.push(pinta(new T.TubeGeometry(new T.CatmullRomCurve3(p),7,.055,6),'#8d6f4a'));
 for(let k=0;k<11;k++){const v=[],n=5;for(let i=0;i<n;i++){const q=i/(n-1),r=q*1.05,y=.22*Math.sin(q*2.2)-.62*q*q,s=.11*Math.sin(Math.PI*Math.min(.97,q+.12));v.push([V(r,y,-s),V(r,y+.03,0),V(r,y,s)])}const t=[];for(let i=0;i<n-1;i++)for(let j=0;j<2;j++){const[A,B,C,D]=[v[i][j],v[i][j+1],v[i+1][j],v[i+1][j+1]];for(const q of[A,B,C,B,D,C,A,C,B,B,C,D])t.push(q.x,q.y,q.z)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(t,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(t.length/3*2),2));l.push(pinta(g,k%2?'#3f7a3a':'#568f42',mt(.12,2,0,0,k*.571+a()*.2,0)))}
 return mergeGeometries(l)}
export function arvore(){return mergeGeometries([pinta(new T.CylinderGeometry(.05,.08,.6,6),'#6b5238',mt(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([x,y,z,r],i)=>pinta(new T.IcosahedronGeometry(r,1),['#3d6b35','#4b7c3c','#457438','#568744'][i],mt(x,y,z,i,i*2,0,[1,.86,1])))])}
export function planta(g,L){const o=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide}),L.length),d=new T.Object3D();L.forEach(([x,y,z,s],i)=>{d.position.set(x,y,z);d.rotation.y=i*2.4;d.scale.setScalar(s);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.castShadow=true;o.frustumCulled=false;return o}

/* pista com pintura, luzes e marcas de pneu */
export function pista(comp,larg,num){const t=tela(512,4096,(x,W,H)=>{x.fillStyle='#3e4447';x.fillRect(0,0,W,H);const a=sorte(3);for(let i=0;i<9000;i++){x.fillStyle=a()>.5?'#ffffff0b':'#0000001c';x.fillRect(a()*W,a()*H,2+a()*5,2+a()*26)}
  x.fillStyle='#1c1f2170';for(let i=0;i<60;i++){const l=a()>.5?1:-1;x.fillRect(W/2+l*(48+a()*34),H*(.8+a()*.13),6+a()*5,60+a()*230)}
  x.fillStyle='#f0efe9';x.fillRect(10,0,9,H);x.fillRect(W-19,0,9,H);for(let y=520;y<H-520;y+=150)x.fillRect(W/2-5,y,10,84);
  for(const f of[0,1]){x.save();if(f){x.translate(W,H);x.rotate(Math.PI)}for(let i=0;i<12;i++)x.fillRect(44+i*36+(i>5?22:0),H-190,20,150);x.font='700 150px Arial';x.textAlign='center';x.fillText(num[f],W/2,H-240);for(const[y,n]of[[720,3],[980,2]])for(let i=0;i<n;i++)for(const l of[1,-1])x.fillRect(W/2+l*(70+i*34)-9,H-y,20,110);x.fillRect(W/2-130,H-880,56,170);x.fillRect(W/2+74,H-880,56,170);x.restore()}});
 const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(larg,comp).rotateX(-Math.PI/2).rotateY(Math.PI),new T.MeshStandardMaterial({map:t,roughness:.85}));m.receiveShadow=true;g.add(m);
 const P=[],C=[],c=new T.Color();for(let z=-comp/2;z<=comp/2;z+=4)for(const l of[1,-1]){P.push(l*(larg/2+.25),.1,z);c.set(z>comp*.36?'#ffb347':'#fff4d6');C.push(c.r,c.g,c.b)}for(let i=0;i<9;i++)for(const[z,k]of[[-comp/2-.5,'#3dff8f'],[comp/2+.5,'#ff4438']]){P.push((i-4)*larg/8,.1,z);c.set(k);C.push(c.r,c.g,c.b)}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('color',new T.Float32BufferAttribute(C,3));g.add(new T.Points(q,new T.PointsMaterial({size:.3,map:brilho(),vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false})));return g}
export const pontos=(n,s)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3),3));const p=new T.Points(g,new T.PointsMaterial({size:s,map:brilho(),vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;return p};

/* nuvens que cobrem a tela na troca de cena */
export function cortina(){const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new T.Color('#eef4f5')}},vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:RUIDO+'varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));\n#include <colorspace_fragment>\n}'});
 const s=new T.Scene();s.add(new T.Mesh(new T.PlaneGeometry(2,2),m));s.children[0].frustumCulled=false;return{s,m}}
export function sombra(sol,cor,int,dir,tam=2048){const l=new T.DirectionalLight(cor,int);l.castShadow=true;l.shadow.mapSize.set(tam,tam);const c=l.shadow.camera;c.left=c.bottom=-34;c.right=c.top=34;c.near=1;c.far=160;l.shadow.bias=-.0006;l.shadow.normalBias=.05;l.userData.segue=p=>{l.target.position.copy(p);l.position.copy(p).addScaledVector(dir,80);l.target.updateMatrixWorld()};return l}
