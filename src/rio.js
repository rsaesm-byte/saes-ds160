// Ato 1: decolagem no Rio de Janeiro, ao lado do Pão de Açúcar
import * as T from 'three';
import * as C from './comum.js';const{V,sm,mix,clamp,mat,sorte}=C;
export function rio(R){
 const S=new T.Scene(),sol=V(-.55,.62,-.3).normalize(),NV='#cfe3ea';S.fog=new T.Fog(NV,120,520);
 const ceu=C.ceu('#2f7fc4','#8cc4e6',NV,sol,'#ffe9bd');S.add(ceu);const mar=C.agua('#0b5a6e','#a5d3e6',sol,'#fff1cf',NV,330);mar.position.y=-.9;S.add(mar);
 const env=new T.PMREMGenerator(R);{const e=new T.Scene();e.add(C.ceu('#2f7fc4','#8cc4e6','#7fa3a0',sol,'#ffe9bd'));S.environment=env.fromScene(e,0,.1,2000).texture;S.environmentIntensity=.55}
 S.add(new T.HemisphereLight('#d6edf8','#5a6b4a',.9));const lz=C.sombra(sol,'#fff0d2',3.1,sol);S.add(lz,lz.target);
 const a=sorte(11);
 S.add(C.chao([[-15,-75],[9,-78],[15,-40],[15,30],[13,92],[2,112],[-12,108],[-17,60],[-16,0]],.8,'#7f9a55','#b9a987',.0));
 S.add(C.chao([[34,-90],[70,-120],[150,-130],[230,-60],[240,80],[190,170],[120,190],[98,120],[60,96],[70,60],[48,30],[36,-20]],1.2,'#5f8a4a','#ead9b0',.25));
 S.add(C.chao([[58,54],[74,46],[96,52],[108,76],[96,104],[72,106],[58,84]],1,'#4f7d42','#c9b893',.1));
 const pi=C.pista(170,4.4,['20','02']);pi.position.set(0,.03,15);S.add(pi);
 // taxiway, pátio e terminal
 const as=mat('#5b6165',{roughness:.95});const tx=new T.Mesh(new T.PlaneGeometry(2.4,120).rotateX(-Math.PI/2),as);tx.position.set(8,.02,5);tx.receiveShadow=true;S.add(tx);
 // morros com rocha e mata
 const morro=(x,z,r,h,p,sd,al=1)=>{const g=new T.SphereGeometry(1,72,44,0,7,0,Math.PI/2),q=g.attributes.position,c=[],v=V(),co=new T.Color(),ro=new T.Color('#8f8a80'),ro2=new T.Color('#6e6a66'),ma=new T.Color('#3f6e38'),ma2=new T.Color('#5a8747');
  for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i);const an=Math.atan2(v.z,v.x),y=v.y,rr=Math.hypot(v.x,v.z),n=.5*Math.sin(an*3+sd)+.3*Math.sin(an*7+sd*2+y*4)+.2*Math.sin(an*13-y*9+sd);const pr=Math.pow(rr,p)*(1+.07*n*(1-y*.6));q.setXYZ(i,Math.cos(an)*pr*r*al,(y+.02*Math.sin(an*5+y*14)*rr)*h,Math.sin(an)*pr*r)}
  g.computeVertexNormals();const nn=g.attributes.normal;for(let i=0;i<q.count;i++){const y=q.getY(i)/h,s=nn.getY(i),k=sm(.42,.68,s+.1*Math.sin(q.getX(i)*1.3+sd)+.1*Math.sin(q.getZ(i)*1.7+y*9)+(y<.24?.6*(1-y/.24):0));co.copy(ro).lerp(ro2,.5+.5*Math.sin(Math.atan2(q.getZ(i),q.getX(i))*22+sd)).lerp(ma.clone().lerp(ma2,.5+.5*Math.sin(q.getX(i)*.9+q.getZ(i)*1.1)),k);c.push(co.r,co.g,co.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,envMapIntensity:.3}));o.position.set(x,0,z);S.add(o);return o};
 morro(84,78,15,38,.72,1);morro(64,66,11,15,.8,3,1.2);morro(190,120,34,58,.95,2);morro(160,40,30,30,1,5);morro(220,20,42,44,1,7);morro(150,160,30,34,.95,4);morro(120,-120,36,26,1,8);
 // bondinho
 const p1=V(64,15.4,66),p2=V(82,38.2,77),cb=new T.CatmullRomCurve3([p1,p1.clone().lerp(p2,.5).add(V(0,-1.7,0)),p2]),fio=mat('#30383b');S.add(new T.Mesh(new T.TubeGeometry(cb,30,.05,5),fio));const cab=new T.Group();cab.add(new T.Mesh(new T.CapsuleGeometry(.42,.9,6,14).rotateZ(Math.PI/2),mat('#E2AE53',{roughness:.3})));const jb=new T.Mesh(new T.BoxGeometry(1.5,.3,.88),mat('#17323a',{roughness:.15,metalness:.5}));cab.add(jb);cab.children.forEach(o=>o.position.y=-.9);cab.scale.setScalar(1.25);S.add(cab);
 for(const[p,h]of[[p1,1.2],[p2,1.3]]){const e=new T.Mesh(new T.BoxGeometry(2.4,h,1.8),mat('#e9e6dc'));e.position.copy(p).add(V(0,-.3,0));S.add(e)}
 // cidade à beira-mar
 const L=[],D=[],cor=['#f1eadc','#e6d6bd','#f6f3ec','#dcc3a2','#cfdad6','#e9c9a8'];for(let i=0;i<230;i++){const f=a(),z=mix(-86,30,f)+a()*3,b=44+Math.abs(z+28)*.16+a()*52,h=2.2+a()*5.5*(1-(b-44)/90);if(b<44+4)continue;C.predio(L,D,a,b,z,2.2+a()*1.4,2.2+a()*1.6,h,cor[a()*6|0],a()*.2)}const jl={value:.05};S.add(C.caixas(L,C.fachada(jl,{sol})),C.caixas(D,mat('#fff')));
 // terminal, hangar e torre
 const L2=[],D2=[];L2.push({x:12.6,y:0,z:-22,w:3,d:26,h:1.7,c:'#dfe8e6'});D2.push({x:12.2,y:1.7,z:-22,w:4.4,d:27,h:.16,c:'#205B5B'},{x:12.8,y:0,z:4,w:3.2,d:6,h:2,c:'#e8e4d8'},{x:12.8,y:2,z:4,w:3.5,d:6.3,h:.18,c:'#E2AE53'},{x:13,y:0,z:-38,w:.9,d:.9,h:4.4,c:'#efeee8'},{x:13,y:5.3,z:-38,w:2,d:2,h:.14,c:'#205B5B'});S.add(C.caixas(L2,C.fachada({value:.5},{sol})),C.caixas(D2,mat('#fff')));const tw=new T.Mesh(new T.CylinderGeometry(1,.75,.9,10),mat('#1d3a42',{roughness:.12,metalness:.6}));tw.position.set(13,4.85,-38);S.add(tw);
 const pal=[],ar=[];for(let i=0;i<26;i++)pal.push([10.8+a()*.6+(i%2)*2.6,0,14+i*2.6+a(),.8+a()*.35]);for(let i=0;i<34;i++)pal.push([-9.4-a()*4.5,0,-55+i*4.6+a()*2,.8+a()*.4]);for(let i=0;i<60;i++)pal.push([37+Math.abs(-28-(-86+i*1.9))*.09+a()*3,.2,-86+i*1.9,1+a()*.5]);for(let i=0;i<260;i++)ar.push([mix(62,104,a()),0,mix(52,104,a()),1+a()*1.6]);for(let i=0;i<150;i++)ar.push([mix(-14,-10,a()),0,mix(-60,100,a()),.6+a()*.5]);S.add(C.planta(C.palmeira(),pal),C.planta(C.arvore(),ar.filter(q=>q[0]<0||Math.hypot(q[0]-84,q[2]-78)>13)));
 // veleiros
 const vl=[];for(let i=0;i<11;i++){const g=new T.Group(),k=new T.Mesh(new T.SphereGeometry(.5,14,8,0,7,Math.PI/2,Math.PI/2).scale(.5,.5,1.7),mat('#f7f7f4')),sh=new T.Shape([new T.Vector2(0,0),new T.Vector2(1,0),new T.Vector2(0,2.7)]),v=new T.Mesh(new T.ShapeGeometry(sh).rotateY(Math.PI/2),mat(i%3?'#fff':'#E2AE53',{side:T.DoubleSide}));v.position.y=.2;g.add(k,v);g.position.set(20+a()*28,-.75,-20+i*13+a()*6);g.rotation.y=a()*3;S.add(g);vl.push(g)}
 const av=C.aviao();S.add(av);
 const po=t=>{const z=-34+4*t+8.6*t*t,u=t-1.75,h=u>0?6.2*(Math.sqrt(u*u+.12)-.346):0;return V(0,C.RODA+.03+h,z)};
 return{S,quadro(t,cam,rel){const p=po(t);av.position.copy(p);av.rotation.set(-(sm(1.5,2.05,t)*.17+sm(1.9,2.8,t)*.07),0,Math.sin(t*2)*.02*sm(1.9,2.4,t));av.userData.estado(rel,{gear:1-sm(2.35,3,t),flap:.5*(1-sm(2.6,3.4,t)),farol:1});
  const A=V(-5.6,1.15,p.z+6.4-t*2.2),B=p.clone().add(V(-7.2,2.2,-9.5)),k=sm(1.1,2.9,t);cam.position.copy(A).lerp(B,k);cam.up.set(0,1,0);cam.lookAt(mix(p.x+1.2,p.x+5.5,k),mix(1.35,p.y+2.6,k),mix(p.z+.6,p.z+13,k));
  const b=.5-.5*Math.cos(rel*.35);cb.getPoint(b,cab.position);vl.forEach((v,i)=>{v.position.z+=.004;v.rotation.z=Math.sin(rel*1.1+i)*.05});mar.material.uniforms.t.value=rel;ceu.position.copy(cam.position);lz.userData.segue(p)}}}
