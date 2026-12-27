// Abertura 3D da Saes Professional Services (WebGL + three.js)
// Rio de Janeiro > sobrevoo da Terra > pouso em Nova York > globo com a tela de entrada
import * as T from 'three';
import {cortina,sm,clamp} from './comum.js';
import {rio} from './rio.js';import {globo} from './globo.js';import {novayork} from './novayork.js';
const T1=3.35,T2=9.05,T3=14.55,T4=T3+2.5,MOSTRA=T3+5;   // trocas de cena, sempre dentro das nuvens; depois de T4 o tráfego mundial roda sem parar
const LEG=[[.4,0],[4.2,1],[6.6,2],[10,3],[13.9,-1]];
const carrega=()=>new Promise((ok,no)=>{if(window.TERRA)return ok();const s=document.createElement('script');s.src='js/terra.js';s.onload=ok;s.onerror=no;document.head.append(s)}).then(()=>Promise.all(['dia','agua','nuvens'].map(k=>new T.TextureLoader().loadAsync(window.TERRA[k])))).then(([dia,agua,nuvens])=>{dia.colorSpace=T.SRGBColorSpace;for(const t of[dia,agua,nuvens]){t.anisotropy=8;t.wrapS=T.RepeatWrapping}return{dia,agua,nuvens}});
export function start(el,{onCaption=()=>{},onEnd=()=>{},direto=false,parado=false}={}){
 const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});let pr=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);R.setPixelRatio(pr);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.autoClear=false;el.appendChild(R.domElement);
 const cam=new T.PerspectiveCamera(38,1,.02,1500),nv=cortina();let A=null,G=null,N=null,vivo=true,manual=false,raf=0,t0=0,t=0,li=-2,fim=false,ult=0,soma=0,qt=0;
 // janela: retângulo da tela em que o globo aparece. k=0 tela cheia, k=1 encaixado no portal do login
 let jan=null,giro=0,pula=0;
 const foco=()=>{const W=el.clientWidth||innerWidth,H=el.clientHeight||innerHeight;if(!jan){cam.clearViewOffset();R.setScissorTest(false);return}
  const{x,y,w,h,k}=jan,dg=2*H*.5*Math.tan(Math.asin(1/cam.position.length()))/Math.tan(cam.fov*Math.PI/360),alvo=Math.min(w,h)*.9/dg,s=Math.pow(alvo,k);
  cam.setViewOffset(W*s,H*s,W*s/2-x-w/2,H*s/2-y-h/2,W,H);R.setScissorTest(true);R.setScissor(Math.max(0,x-2),Math.max(0,H-y-h-2),w+4,h+4)};
 const tam=()=>{const w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=w/h<.8?54:38;cam.updateProjectionMatrix();nv.m.uniforms.a.value=w/h;G?.tamanho();if(vivo&&G&&parado)quadro(T4+6,T4+6)};
 const lim=(a,b)=>{const c=cam.near!==a||cam.far!==b;cam.near=a;cam.far=b;if(c)cam.updateProjectionMatrix()};
 function quadro(tt,rel){const ret=cam.aspect<.8;if(tt<T3){cam.clearViewOffset();R.setScissorTest(false)}R.clear();
  if(tt<T1&&A){lim(.2,1400);R.toneMappingExposure=.95;A.quadro(tt,cam,rel);R.render(A.S,cam)}
  else if(tt>=T2&&tt<T3&&N){lim(.2,1400);R.toneMappingExposure=.92;N.quadro(tt-T2,cam,rel,ret);R.render(N.S,cam)}
  else{lim(.01,60);R.toneMappingExposure=1.05;G.quadro(tt<T3?tt-T1:5.7,cam,rel,tt<T3?0:clamp((tt-T3)/(T4-T3)),Math.max(0,tt-T3-.7),giro);if(tt>=T3)foco();R.render(G.S,cam)}
  let k=0,z=0;for(const c of[T1,T2,T3]){const d=(tt-c)/.8;if(Math.abs(d)<1){k=1-sm(.12,1,Math.abs(d));z=d+1}}if(k>.001){nv.m.uniforms.k.value=k;nv.m.uniforms.z.value=z;R.render(nv.s,cam)}}
 function passo(tt,rel){let l=-1;for(const[a,i]of LEG)if(tt>=a)l=i;if(l!==li){li=l;onCaption(l)}quadro(tt,rel);if(tt>=(pula||MOSTRA)&&!fim){fim=true;onEnd();setTimeout(()=>{if(!manual){solta(A);solta(N);A=N=null}},2500)}}
 const solta=c=>c?.S.traverse(m=>{m.geometry?.dispose();[].concat(m.material||[]).forEach(q=>{q.map?.dispose();q.dispose()})});
 function anda(n){if(!vivo)return;raf=requestAnimationFrame(anda);if(document.hidden){ult=0;return}if(manual)return;
  if(ult){const d=n-ult;if(d>400)t0+=d-40;else{soma+=d;if(++qt===24){const m=soma/24;soma=qt=0;if(m>30&&pr>.7){pr=Math.max(.7,pr*.8);R.setPixelRatio(pr);tam()}}}}ult=n;t=(n-t0)/1000;passo(t,t)}
 const pronto=(async()=>{await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load('500 40px Poppins')]);const tx=await carrega();if(!vivo)return;G=globo(R,tx);
  if(!direto){A=rio(R);await new Promise(r=>setTimeout(r));N=novayork(R);await new Promise(r=>setTimeout(r));for(const c of[A,N])R.compile(c.S,cam)}
  if(!vivo)return;tam();t0=performance.now()-(direto?(T4+.7)*1000:0);if(parado)quadro(T4+6,T4+6);else raf=requestAnimationFrame(anda)})().catch(e=>{console.warn('abertura',e);if(!fim){fim=true;onEnd()}});
 addEventListener('resize',tam);
 return{FIM:MOSTRA,pronto,skip(){if(!G){if(!fim){fim=true;onEnd()}return}if(t<MOSTRA-.6){const n=t<T3?T4-1.5:t;t0=performance.now()-n*1000;pula=n+1.5}},
  janela(r){jan=r;if(parado&&G)quadro(T4+6,T4+6)},gira(g){giro=g},get cedo(){return !G},seek(x){manual=true;t=x;passo(x,x)},
  dispose(){vivo=false;cancelAnimationFrame(raf);removeEventListener('resize',tam);[A,G,N].forEach(solta);R.dispose();R.forceContextLoss();R.domElement.remove()}}}
