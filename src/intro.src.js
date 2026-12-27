// Abertura 3D da Saes Professional Services (WebGL + three.js)
// Rio de Janeiro > sobrevoo da Terra > voo sobre Nova York > pouso > globo com a tela de entrada
import * as T from 'three';
import {cortina,sm,clamp} from './comum.js';
import {rio} from './rio.js';import {globo} from './globo.js';import {novayork} from './novayork.js';import {cidade,DUR} from './cidade.js';
const T1=3.35,T2=9.05,TC=T2+DUR,T3=TC+5.5,T4=T3+2.5,MOSTRA=T3+5;   // trocas de cena, sempre dentro das nuvens; depois de T4 o tráfego mundial roda sem parar
const LEG=[[.4,0],[4.2,1],[6.6,2],[9.9,-1],[TC+.9,3],[T3-.65,-1]];
const traz=(v,f)=>new Promise((ok,no)=>{if(window[v])return ok();const s=document.createElement('script');s.src=(window.BASE||'')+'js/'+f+'.js?v=15';s.onload=ok;s.onerror=no;document.head.append(s)});
const carrega=()=>traz('TERRA','terra').then(()=>Promise.all(['dia','agua','nuvens'].map(k=>new T.TextureLoader().loadAsync(window.TERRA[k])))).then(([dia,agua,nuvens])=>{dia.colorSpace=T.SRGBColorSpace;for(const t of[dia,agua,nuvens]){t.anisotropy=8;t.wrapS=T.RepeatWrapping}return{dia,agua,nuvens}});
export function start(el,{onCaption=()=>{},onEnd=()=>{},onCarga=()=>{},onPerda=()=>{},direto=false,parado=false}={}){
 const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});let pr=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);R.setPixelRatio(pr);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.autoClear=false;el.appendChild(R.domElement);
 const cam=new T.PerspectiveCamera(38,1,.02,1500),nv=cortina();let A=null,G=null,N=null,M=null,vivo=true,manual=false,raf=0,t0=0,t=0,li=-2,fim=false,ult=0,am=[],tm=0,id='',lerdo=0;const prMax=pr,fraca=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((x=>{const e=x.getExtension('WEBGL_debug_renderer_info');return e?x.getParameter(e.UNMASKED_RENDERER_WEBGL):''})(R.getContext()));
 // janela: retângulo da tela em que o globo aparece. k=0 tela cheia, k=1 encaixado no portal do login
 let jan=null,giro=0,pula=0,espera=0,vivoA=true;
 const foco=()=>{const W=el.clientWidth||innerWidth,H=el.clientHeight||innerHeight;if(!jan){cam.clearViewOffset();R.setScissorTest(false);return}
  const{x,y,w,h,k}=jan,dg=2*H*.5*Math.tan(Math.asin(1/cam.position.length()))/Math.tan(cam.fov*Math.PI/360),alvo=Math.min(w,h)*.9/dg,s=Math.pow(alvo,k);
  cam.setViewOffset(W*s,H*s,W*s/2-x-w/2,H*s/2-y-h/2,W,H);R.setScissorTest(true);R.setScissor(Math.max(0,x-2),Math.max(0,H-y-h-2),w+4,h+4)};
 const tam=()=>{const w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=w/h<.8?54:38;cam.updateProjectionMatrix();nv.m.uniforms.a.value=w/h;G?.tamanho();if(vivo&&G&&parado)quadro(T4+6,T4+6)};
 const lim=(a,b)=>{const c=cam.near!==a||cam.far!==b;cam.near=a;cam.far=b;if(c)cam.updateProjectionMatrix()};
 function quadro(tt,rel){const ret=cam.aspect<.8;if(tt<T3){cam.clearViewOffset();R.setScissorTest(false)}R.clear();
  if(A&&(tt<T1||!G)){lim(.2,1400);R.toneMappingExposure=.95;A.quadro(Math.min(tt,T1),cam,rel);R.render(A.S,cam)}
  else if(!G)return;else if(tt>=T2&&tt<TC&&M){lim(.03,1200);R.toneMappingExposure=.92;M.quadro(tt-T2,cam,rel);R.render(M.S,cam)}
  else if(tt>=TC&&tt<T3&&N){lim(.2,1400);R.toneMappingExposure=.92;N.quadro(tt-TC,cam,rel,ret);R.render(N.S,cam)}
  else{lim(.01,60);R.toneMappingExposure=1.05;G.quadro(tt<T3?Math.min(tt-T1,5.7):5.7,cam,rel,tt<T3?0:clamp((tt-T3)/(T4-T3)),Math.max(0,tt-T3-.7),giro);if(tt>=T3)foco();R.render(G.S,cam)}
  let k=0,z=0;for(const c of[T1,T2,TC,T3]){const d=(tt-c)/.8;if(Math.abs(d)<1){k=1-sm(.12,1,Math.abs(d));z=d+1}}if(k>.001){nv.m.uniforms.k.value=k;nv.m.uniforms.z.value=z+espera;R.render(nv.s,cam);
   // do parque ao aeroporto: o avião fica à frente das nuvens enquanto o cenário troca atrás dele
   if(Math.abs(tt-TC)<.8){const c=tt<TC?M:N;if(c?.aviao){const s=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.clearDepth();cam.layers.set(1);R.render(c.S,cam);cam.layers.set(0);R.shadowMap.autoUpdate=s}}}}
 const qual=tt=>tt<T1||!G?'A':tt>=T2&&tt<TC?'M':tt>=TC&&tt<T3?'N':'G';
 function passo(tt,rel){{const q=qual(tt);if(q!==id){id=q;if(!manual&&PR[q]!==pr){pr=PR[q];am=[];tm=0;R.setPixelRatio(pr);tam()}}}let l=-1;for(const[a,i]of LEG)if(tt>=a)l=i;if(l!==li){li=l;onCaption(l)}quadro(tt,rel);if(tt>=(pula||MOSTRA)&&!fim){fim=true;onEnd();setTimeout(()=>{if(!manual){solta(A);solta(N);solta(M);A=N=M=null}},2500)}}
 const solta=c=>c?.S.traverse(m=>{m.geometry?.dispose();[].concat(m.material||[]).forEach(q=>{q.map?.dispose();q.dispose()})});
 function anda(n){if(!vivo)return;raf=requestAnimationFrame(anda);if(document.hidden){ult=0;return}if(manual)return;
  if(ult){const d=n-ult;if(d>80)t0+=d-80;lerdo=d>130?lerdo+Math.min(d,400):Math.max(0,lerdo-d*2);if(lerdo>3500&&t<MOSTRA-1.6&&!fim&&!window.__semMedida){lerdo=-1e9;api.skip()}if(d<700){am.push(d);tm+=d;if(am.length>8&&tm>1400){const m=am.sort((a,b)=>a-b)[am.length*.6|0];am=[];tm=0;const mn=Math.min(1,prMax)*.66;if(m>27&&pr>mn){PR[id]=pr=Math.max(mn,pr*(m>45?.74:.86));R.setPixelRatio(pr);tam()}else if(m>40&&id==='M')M?.nivel(.5)}}}ult=n;t=(n-t0)/1000;if((!vivoA||fim)&&t<T3){if(!okG)return;t0=n-(T4+.7)*1000;t=T4+.7}const e=t>=T1&&!okG?T1:t>=T2&&t<TC&&!okM?T2:t>=TC&&t<T3&&!okN?TC:0;if(e){t0=n-e*1000;t=e;espera+=.012}if(t>=T1+.9&&okG&&!pM&&t<T2)fazM().catch(falha);if(okM&&!pN&&t>=T2+.9&&t<T3)fazN().catch(falha);passo(t,t)}
 // Preparo: tudo é montado antes do voo começar, para nada travar no meio. Se o aparelho for lento demais,
 // o voo começa com o que já está pronto e espera dentro das nuvens pela cena seguinte.
 const alvoT=new T.WebGLRenderTarget(64,64),resp=()=>new Promise(r=>setTimeout(r,0));
 const aquece=async(c,fs)=>{c.S.traverse(o=>{if(o.isLight)o.layers.enable(1)});c.aviao?.traverse(o=>o.layers.enable(1));await R.compileAsync(c.S,cam);if(!vivo)return;await resp();const g=jan;jan=null;R.setScissorTest(false);cam.clearViewOffset();for(const f of fs){f();R.setRenderTarget(alvoT);R.render(c.S,cam);R.setRenderTarget(null);await resp()}jan=g};
 let tx=null,pG=null,pN=null,pM=null,okG=false,okN=false,okM=false,roda=false,passa=null;const pulado=new Promise(r=>passa=r);
 const fazG=()=>pG??=(async()=>{tx=tx||await carrega();if(!vivo)return;const g=globo(R,tx);for(const k in tx)R.initTexture(tx[k]);await aquece(g,[()=>{lim(.01,60);g.quadro(2,cam,0)}]);if(!vivo)return;G=g;G.tamanho();okG=true})();
 const fazM=()=>pM??=(async()=>{await Promise.all([fazG(),traz('ESTATUA','estatua')]);await resp();if(!vivo)return;const n=cidade(R,innerWidth<700,fraca),q=t=>()=>{lim(.03,1200);n.quadro(t,cam,0)};await aquece(n,[q(1),q(4),q(9.5),q(14.6),q(17.5)]);if(!vivo)return;M=n;okM=true})();
 const fazN=()=>pN??=(async()=>{await fazM();await resp();if(!vivo)return;const n=novayork(R),q=t=>()=>{lim(.2,1400);n.quadro(t,cam,0,false)};await aquece(n,[q(1),q(4)]);if(!vivo)return;N=n;okN=true})();
 const falha=e=>{console.warn('abertura',e);if(!fim){fim=true;onEnd()}};
 R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!vivo)return;vivo=false;console.warn('abertura: placa de vídeo reiniciou');const f=fim;fim=true;onPerda(f)});
 /* mede o custo real de um quadro pesado em duas resoluções e escolhe a nitidez que mantém o voo fluido */
 const PR=fraca?{A:Math.min(prMax,.85),G:Math.min(prMax,1.15),M:Math.min(prMax,.72),N:Math.min(prMax,.85)}:{A:prMax,G:prMax,M:prMax,N:prMax};
 async function calibra(){if(window.__semMedida||parado)return;const gl=R.getContext(),px=new Uint8Array(4),muda=p=>{pr=p;R.setPixelRatio(p);tam()};
  const custo=f=>{f();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const s=performance.now();f();f();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return(performance.now()-s)/2};
  const ve=async(k,f,mn)=>{const a=prMax*.5,b=prMax*.85;muda(a);const ca=custo(f);await resp();if(ca>70){PR[k]=mn;return ca}muda(b);const cb=custo(f);await resp();const m=Math.max(.01,(cb-ca)/(b*b-a*a)),fx=Math.max(0,ca-m*a*a);PR[k]=Math.min(prMax,Math.max(mn,Math.sqrt(Math.max(0,13.5-fx)/m)));return fx};
  const mn=Math.min(1,prMax)*.70;const fx=await ve('M',()=>quadro(T2+15,1),mn);if(fx>11&&M){M.nivel(fx>20?.45:.7)}await ve('N',()=>quadro(TC+3.6,1),mn);PR.A=Math.min(prMax,Math.max(PR.N*.95,mn));PR.G=Math.min(prMax,Math.max(PR.N*1.25,mn));muda(PR.A)}
 const pronto=(async()=>{const im=carrega();im.catch(()=>{});await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load('500 40px Poppins')]);
  if(direto){tx=await im;await fazG()}else{const i0=performance.now(),lento=innerWidth<700?14000:13000;onCarga(.06);const c=rio(R);await aquece(c,[()=>{lim(.2,1400);c.quadro(1,cam,0)},()=>c.quadro(3,cam,0)]);if(!vivo)return;A=c;onCarga(.25);
   const resto=(async()=>{for(const[f,p]of[[fazG,.42],[fazM,.80],[fazN,.95]]){if(!vivo||!vivoA)return;await f();onCarga(p)}if(vivo&&vivoA&&!roda){tam();await calibra()}onCarga(1)})();resto.catch(falha);await Promise.race([resto,pulado,new Promise(r=>setTimeout(r,Math.max(0,lento-performance.now()+i0)))]);if(!vivoA)await fazG()}
  if(!vivo)return;tam();roda=true;t0=performance.now()-(direto?(T4+.7)*1000:0);if(parado)quadro(T4+6,T4+6);else raf=requestAnimationFrame(anda)})();pronto.catch(falha);
 addEventListener('resize',tam);
 const api={FIM:MOSTRA,pronto,tudo:()=>pronto.then(fazN),nitido(){const p=PR.G;if(pr<p){pr=p;am=[];R.setPixelRatio(pr);tam()}},skip(){if(!roda||!G){vivoA=false;passa();if(!fim){fim=true;onEnd()}return}if(t<MOSTRA-.6){const n=t<T3?T4-1.5:t;t0=performance.now()-n*1000;pula=n+1.5}},
  janela(r){jan=r;if(parado&&G)quadro(T4+6,T4+6)},gira(g){giro=g},get cedo(){return !G},get _d(){return{R,A,G,N,M,cam}},seek(x){manual=true;t=x;passo(x,x)},
  dispose(){vivo=false;cancelAnimationFrame(raf);removeEventListener('resize',tam);[A,G,N,M].forEach(solta);R.dispose();R.forceContextLoss();R.domElement.remove()}};return api}
