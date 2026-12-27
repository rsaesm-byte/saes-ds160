// Ato 3: aproximação e pouso em Nova York, no fim da tarde
import * as T from 'three';
import * as C from './comum.js';import{liberdade}from'./estatua.js';import{empire,chrysler,torreUm,caixaDagua}from'./marcos.js';import{lancha}from'./modelos.js';import{aeroporto,pedras}from'./aeroporto.js';const{V,sm,mix,clamp,mat,sorte,mt,pinta}=C;
export const TOQUE=2.9;
function bandeira(){const t=C.tela(1140,600,(y)=>{for(let i=0;i<13;i++){y.fillStyle=i%2?'#fff':'#B22234';y.fillRect(0,i*600/13,1140,47)}y.fillStyle='#2f3266';y.fillRect(0,0,456,323);y.fillStyle='#fff';for(let r=0;r<9;r++)for(let k=0;k<(r%2?5:6);k++){const X=38+(r%2?38:0)+k*76,Y=32.3+r*32.3;y.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.6283,d=i%2?6.5:16;y.lineTo(X+Math.cos(a)*d,Y+Math.sin(a)*d)}y.fill()}});
 const g=new T.PlaneGeometry(5.4,2.84,36,10);g.translate(2.7,0,0);const m=new T.Mesh(g,new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.85}));m.castShadow=true;const G=new T.Group(),p=new T.Mesh(new T.CylinderGeometry(.05,.08,10,10),mat('#e8ecec',{metalness:.5,roughness:.3})),b=new T.Mesh(new T.SphereGeometry(.13,12,10),mat('#E2AE53',{metalness:.7,roughness:.25}));p.position.y=5;b.position.y=10.05;m.position.set(.06,8.4,0);G.add(p,b,m);const q=g.attributes.position,o=q.array.slice();G.userData.vento=t=>{for(let i=0;i<q.count;i++){const x=o[i*3],k=x/5.4;q.setZ(i,Math.sin(x*1.9-t*5.2)*.34*k+Math.sin(x*3.7-t*7+o[i*3+1])*.09*k);q.setY(i,o[i*3+1]-k*k*.25+Math.sin(x*1.4-t*4)*.06*k)}q.needsUpdate=true;g.computeVertexNormals()};return G}
export function novayork(R){
 const S=new T.Scene(),sol=V(-.72,.3,-.42).normalize(),NV='#edc7a8';S.fog=new T.Fog(NV,95,430);
 const cs=['#2c62a8','#a8b6cc',NV,sol,'#ffcf8c'],ceu=C.ceu(...cs);S.add(ceu);const mar=C.agua('#123f55','#a9b7c6',sol,'#ffd9a0',NV,300);mar.position.y=-.9;S.add(mar);
 {const e=new T.Scene();e.add(C.ceu('#2c62a8','#a8b6cc','#8a7466',sol,'#ffd08a'));S.environment=new T.PMREMGenerator(R).fromScene(e,0,.1,2000).texture;S.environmentIntensity=.75}
 S.add(new T.HemisphereLight('#bcd3ee','#6b5a4a',.75));const lz=C.sombra(sol,'#ffc98a',3.6,sol);S.add(lz,lz.target);const a=sorte(29);
 S.add(C.chao([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],.8,'#74844a','#8d8371',0));
 S.add(C.chao([[56,-96],[66,-112],[92,-104],[118,-60],[126,30],[128,140],[112,190],[80,176],[64,110],[57,40],[52,-40]],1.3,'#6f7466','#8b8175',.3));
 S.add(C.chao([[25,-46],[33,-52],[42,-48],[45,-39],[38,-31],[28,-34]],.9,'#5f8147','#a39681',.05));
 const noite=[];aeroporto(S,a,noite);S.add(pedras([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],-.62,a));
 // luzes de aproximação sobre a água
 {const p=C.pontos(66,.5),A=p.geometry.attributes;for(let i=0;i<66;i++){const r=i/6|0,c=i%6;A.position.setXYZ(i,(c-2.5)*.55,.15,-28-r*3.4);A.color.setXYZ(i,1,.95,.8)}S.add(p);const q=[];for(let i=0;i<11;i++)q.push({x:0,y:-.06,z:-28-i*3.4,w:3.1,d:.22,h:.1,c:'#8b8f8c'},{x:-1.1,y:-1.2,z:-28-i*3.4,w:.12,d:.12,h:1.2,c:'#6d706c'},{x:1.1,y:-1.2,z:-28-i*3.4,w:.12,d:.12,h:1.2,c:'#6d706c'});S.add(C.caixas(q,mat('#fff')));}
 // estátua
 const li=liberdade();li.position.set(35,.05,-41);li.rotation.y=-2.2;li.scale.setScalar(.95);S.add(li);
 // Manhattan
 const L=[],D=[],cor=['#b9a48a','#cbb79a','#8f7563','#a4aaa9','#d8cdb8','#7f8f95','#a36f56','#94a7ae'],pk=z=>Math.exp(-((z+42)**2)/900)*17+Math.exp(-((z-62)**2)/2300)*19;
 const marc=[[78,58],[74,26],[73,-44]],dentro=(x,z)=>x>58+Math.max(0,(z-60)*.09)+Math.max(0,-(z+70)*.25)&&x<118&&z>-98&&z<172;
 for(let z=-98;z<172;z+=5.1)for(let x=58;x<118;x+=5.6){if(!dentro(x,z)||marc.some(m=>Math.hypot(m[0]-x,m[1]-z)<5.2)||(z>92&&z<128&&x>74&&x<90))continue;const b=(x-58)/60,h=(2.6+a()*3+pk(z)*(.28+a()*.85))*(1-.35*b)*(x<63?.62:1);C.predio(L,D,a,x+a()*.7,z+a()*.6,3.3+a()*1.1,3+a()*1.1,h,cor[a()*8|0])}
 const lu={value:.2},fa=C.fachada(lu,{sol,loja:0});
 {const p=(o,x,z,e)=>{o.G.position.set(x,.3,z);o.G.scale.setScalar(e);S.add(o.G)};p(empire(fa),78,58,1);p(chrysler(fa),74,26,1);p(torreUm(),73,-44,1)}
 for(const g of[C.quadras(L,fa,30),C.quadras(D,mat('#fff',{roughness:.8}),30,false)]){g.traverse(o=>o.castShadow=false);S.add(g)}
 // caixas d'água nos telhados baixos
 {const w=L.filter((b,i)=>b.h<7&&i%7===0).slice(0,46),o=new T.InstancedMesh(caixaDagua(),new T.MeshStandardMaterial({vertexColors:true}),w.length),M=new T.Matrix4();w.forEach((b,i)=>o.setMatrixAt(i,M.makeTranslation(b.x-.7,b.y+b.h,b.z+.6)));o.frustumCulled=false;S.add(o)}
 // ponte pênsil com cabos
 {const pe='#a88e70',l=[],z0=-66,xa=20,cz=z0,ta=[44,20];const G=new T.Group();const tor=x=>{for(const d of[-1.7,0,1.7])l.push(pinta(new T.BoxGeometry(1.5,11,.8),pe,mt(x,4.6,d)));l.push(pinta(new T.BoxGeometry(1.7,1.4,4.6),pe,mt(x,10.6,0)),pinta(new T.BoxGeometry(2,.4,5),'#c3ab8a',mt(x,11.4,0)),pinta(new T.BoxGeometry(1.7,.7,4.6),pe,mt(x,3.6,0)))};tor(-13);tor(13);l.push(pinta(new T.BoxGeometry(72,.34,3.7),'#5c6063',mt(0,3.4,0)));
  const ca=(x0,y0,x1,y1,sg,z)=>{const p=[];for(let i=0;i<=22;i++){const k=i/22;p.push(V(mix(x0,x1,k),mix(y0,y1,k)-sg*4*k*(1-k),z))}l.push(pinta(new T.TubeGeometry(new T.CatmullRomCurve3(p),22,.075,5),'#3d4446'));for(let i=1;i<22;i++){const q=p[i];if(q.y>3.7)l.push(pinta(new T.BoxGeometry(.035,q.y-3.5,.035),'#4c5356',mt(q.x,(q.y+3.5)/2,z)))}};for(const z of[-1.7,1.7]){ca(-13,11.4,13,11.4,7,z);ca(-36,3.6,-13,11.4,1.6,z);ca(13,11.4,36,3.6,1.6,z)}
  const m=C.junta(l);m.castShadow=true;G.add(m);G.position.set(30,-.2,138);G.rotation.y=.12;S.add(G);S.userData.ponte=G}
 // parque, árvores, terminal e torre
 {const ar=[];for(let i=0;i<120;i++)ar.push([mix(75,89,a()),.3,mix(93,127,a()),1.1+a()*.9]);for(let i=0;i<60;i++)ar.push([mix(27,43,a()),.05,mix(-48,-34,a()),.8+a()*.5]);for(let i=0;i<150;i++)ar.push([56.6+a()*1.6+Math.max(0,(i/150*230-90-60)*.09),.3,-60+i/150*210,.8+a()*.5]);for(let i=0;i<50;i++)ar.push([-10-a()*4,0,-10+i*2.4,.7+a()*.5]);S.add(C.bosque({cores:['#5e7f33','#c9a227','#4c7030','#b5541c','#6f8a3a','#d08a1f','#557a34'],longeZ:-999,fatia:26})(ar.filter(q=>!(q[1]===.05&&Math.hypot(q[0]-35,q[2]+41)<6.6))))}
 const bd=bandeira();bd.position.set(9.4,0,17);bd.scale.setScalar(.82);bd.rotation.y=2.75;S.add(bd);
 // carros na avenida e na ponte, barcos, luzes de topo
 const NC=150,ca=C.pontos(NC,.62),topo=C.pontos(26,1.5),alt=L.filter(b=>b.y+b.h>19).slice(0,26);const barcos=[];for(let i=0;i<7;i++){const l=[pinta(new T.BoxGeometry(1.2,.5,3.4),i%2?'#d9772f':'#e9ecea'),pinta(new T.BoxGeometry(.95,.5,2.3),'#f7f5ee',mt(0,.5,-.1)),pinta(new T.BoxGeometry(.7,.3,1),'#205B5B',mt(0,.9,.4))],b=C.junta(l);b.position.set(25+a()*24,-.6,-50+i*26);S.add(b);barcos.push(b)}S.add(ca,topo);
 const lc=[[lancha('#f6f7f5','#205B5B',1.25),23.5,-74,13,0],[lancha('#16323c','#E2AE53',1.1),30,40,-9,Math.PI]];for(const[o]of lc){o.traverse(q=>q.castShadow=false);S.add(o)}
 const av=C.aviao();S.add(av);const fu=[];const sol0=V(-.02,.50,-.80).normalize(),cL0=new T.Color('#ffd7a2'),cL1=new T.Color('#ffc98a');const tf=C.tela(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'#fffc');g.addColorStop(.5,'#fff5');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128)});for(let i=0;i<26;i++){const s=new T.Sprite(new T.SpriteMaterial({map:tf,color:'#e9e2d8',transparent:true,depthWrite:false}));s.visible=false;S.add(s);fu.push({s,l:i%2?1:-1,a:a(),b:a(),d:(i/26)*.42})}
 const VE=34,po=t=>{const d=TOQUE-t;if(d>0)return[V(Math.sin(d*.9)*d*d*.16,C.RODA+.03+3.1*(Math.sqrt(d*d+.5)-.7071),-VE*d),d];const u=-d;return[V(0,C.RODA+.03,u<2.6?VE*u-5*u*u:VE*2.6-33.8+8*(u-2.6)),d]};
 return{S,aviao:av,quadro(t,cam,rel,ret){{const k=sm(.2,1.7,t);lz.userData.dir.copy(sol0).lerp(sol,k).normalize();lz.color.copy(cL0).lerp(cL1,k);lz.intensity=mix(4,3.6,k)}lc.forEach(([o,x,z,v,r])=>{o.position.set(x+Math.sin(t*.7+z)*1.1,-.82,z+v*t);o.rotation.y=r+Math.cos(t*.7+z)*.06;o.userData.passo(rel)});const[p,d]=po(t);av.position.copy(p);const pit=d>0?mix(.05,.115,sm(1.1,.12,d)):.115*(1-sm(.28,1.15,-d));const q=.115*sm(.0,.25,-d)*0;
  // gira em torno das rodas principais, para elas não entrarem no chão
  av.rotation.set(-pit,d>0?-Math.cos(d*.9)*d*.012:0,d>0?Math.sin(d*1.7)*.05*sm(.2,1.2,d):0);if(d<=0){av.position.y+=.1*Math.sin(pit)-C.RODA*(1-Math.cos(pit))-.1*Math.sin(pit)*0;av.position.y=C.RODA*Math.cos(pit)+.03-.1*Math.sin(pit)}
  av.userData.estado(rel,{gear:1,flap:1,spoil:sm(.05,.3,-d),farol:1});
  fu.forEach(f=>{const k=(-d-f.d)/1.15;f.s.visible=k>0&&k<1;if(f.s.visible){const z=VE*f.d-5*f.d*f.d;f.s.position.set(.17*f.l+(f.a-.5)*.5*k,.09+k*.55*f.b,z-.1+k*(1.4+f.a*2));f.s.scale.setScalar(.22+k*1.25);f.s.material.opacity=.62*(1-k)*(1-f.d*1.2)}});
  // câmera: segue por trás na baía e desce para a lateral no toque
  const A=p.clone().add(V(-4.4,2.5,-9.6)),B=V(-5.9,1.05,p.z+3.1),k=sm(TOQUE-1.55,TOQUE-.25,t),f=sm(TOQUE+1.25,TOQUE+2.5,t);cam.position.copy(A).lerp(B,k);const al=p.clone().add(V(9,1.4,15)).lerp(V(p.x+2.2,ret?2.1:1.5,p.z-.4),k);cam.position.lerp(V(-7.5,3.2,p.z-5),f);al.lerp(V(13,6.4,p.z+9),f);cam.up.set(0,1,0);cam.lookAt(al);if(d<0&&d>-.4)cam.position.y+=Math.sin(d*70)*.018*(1+d/.4);
  {const k=sm(.2,4.8,t);lu.value=mix(.06,.24,k);noite.forEach(f=>f(k))}bd.userData.vento(rel);mar.material.uniforms.t.value=rel;ceu.position.copy(cam.position);lz.userData.segue(p);barcos.forEach((b,i)=>{b.position.z+=(i%2?.012:-.01)});
  const P=ca.geometry.attributes,G=S.userData.ponte;for(let i=0;i<NC;i++){const s=i%2?1:-1,k=((i*.0731+rel*.028*s)%1+1)%1;if(i<100){const z=-70+k*230;P.position.setXYZ(i,55.6+(s>0?.5:0)+Math.max(0,(z-60)*.09),.75,z)}else{const v=V(-36+k*72,3.85,s*.8).applyMatrix4(G.matrixWorld);P.position.setXYZ(i,v.x,v.y,v.z)}s>0?P.color.setXYZ(i,1,.24,.14):P.color.setXYZ(i,1,.9,.66)}P.position.needsUpdate=P.color.needsUpdate=true;
  const Q=topo.geometry.attributes;alt.forEach((b,i)=>{const on=(rel*.7+i*.37)%1<.45?1:.05;Q.position.setXYZ(i,b.x,b.y+b.h+.5,b.z);Q.color.setXYZ(i,on,on*.16,on*.1)});Q.position.needsUpdate=Q.color.needsUpdate=true}}}
