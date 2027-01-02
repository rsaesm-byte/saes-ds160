// Abertura 3D da Saes Professional Services (WebGL + three.js): o diretor, comum às versões Light e Full
// São Paulo (Guarulhos) ou Rio de Janeiro, uma vez cada > sobrevoo da Terra > voo sobre Massachusetts ou Nova York > pouso em Boston ou Nova York > globo com a tela de entrada
import * as T from 'three';
import {sm,clamp,RUIDO} from './comum.js';
import {globo,CURTA} from './globo.js';
const XF=.75,cheia=(DUR,E=0)=>{const T1=4.05+E,T2=9.75+E,TC=T2+DUR,T3=TC+7;return{T1,T2,TC,T3,T4:T3+2.5,MOSTRA:T3+5}},LIGHT={T1:-9,T2:1e9,TC:1e9,T3:CURTA.FIM/CURTA.RITMO,T4:CURTA.FIM/CURTA.RITMO+1.2,MOSTRA:CURTA.FIM/CURTA.RITMO+1.2};   // trocas de cena, sempre por fusão entre duas imagens parecidas; depois de T4 o tráfego mundial roda sem parar
/* Fusão entre a cidade e o aeroporto: as duas cenas correm juntas, com o avião no mesmo ponto da tela.
   A cidade já ficou para trás e só há água à frente; o porto surge aos poucos dentro da névoa. */
const fusao=()=>{const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{q:{value:null},k:{value:0},a:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:RUIDO+'varying vec2 v;uniform sampler2D q;uniform float k,a;void main(){float f=fbm(vec2(v.x*a*1.6,v.y*3.2)+vec2(k*.5,2.));gl_FragColor=vec4(texture2D(q,v).rgb,1.-smoothstep(f*.42,f*.42+.58,k));}'}),s=new T.Scene(),o=new T.Mesh(new T.PlaneGeometry(2,2),m);o.frustumCulled=false;s.add(o);return{s,m,x:null}};
const traz=(v,f)=>new Promise((ok,no)=>{if(window[v])return ok();const s=document.createElement('script');s.src=(window.BASE||'')+'js/'+f+'.js?v=20270102.1308';s.onload=ok;s.onerror=no;document.head.append(s)});
// imagens da Terra: pela rede vêm como arquivos e são decodificadas fora da linha principal; em file:// o navegador exige o formato embutido
const imagem=async p=>{const m=await createImageBitmap(await p,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}),t=new T.Texture(m);t.flipY=false;t.needsUpdate=true;return t};
// em rede lenta o voo começa com a Terra pequena; a grande entra assim que chega
const pelaRede=async()=>{const P=window.Espera?.terra;if(!P)throw 0;const g=imagem(P.dia),[agua,nuvens,dia]=await Promise.all([imagem(P.agua),imagem(P.nuvens),Promise.race([g.catch(()=>imagem(P['dia-p'])),imagem(P['dia-p']).then(async p=>{await new Promise(r=>setTimeout(r,350));return p})])]);return[dia,agua,nuvens,g]};
const embutida=()=>traz('TERRA','terra').then(()=>Promise.all(['dia','agua','nuvens'].map(k=>new T.TextureLoader().loadAsync(window.TERRA[k]))));
const carrega=()=>pelaRede().catch(embutida).then(([dia,agua,nuvens,g])=>{const pr=t=>{t.anisotropy=8;t.wrapS=T.RepeatWrapping;return t},cor=t=>{t.colorSpace=T.SRGBColorSpace;return pr(t)};cor(dia);pr(agua);pr(nuvens);const r={dia,agua,nuvens};Object.defineProperty(r,'maior',{value:g&&g.then(t=>t===dia?null:cor(t),()=>null)});return r});
export const cria=(ROTAS={})=>function start(el,{onCaption=()=>{},onEnd=()=>{},onCarga=()=>{},onPerda=()=>{},direto=false,parado=false,saida='sp',leve=false}={}){
 const rt=ROTAS[saida]||{},cidade=rt.voa,DUR=rt.DUR||0,destino=saida==='rio'?'NY':'MA';
 const curta=leve&&!direto,EX=curta?0:rt.extra||0,FULL=cheia(DUR,rt.extra||0),{T1,T2,TC,T3,T4,MOSTRA}=curta?LIGHT:FULL,LEG=curta?[[.3,0],[1.85,3],[CURTA.POUSO/CURTA.RITMO,-1]]:[[.4,0],...(rt.nomeA||[]),[4.9+EX,1],[7.3+EX,2],[10.4+EX,-1],...(rt.nomes||[]).map(([a,i])=>[T2+a,i]),[TC+.9,3],[T3-.65,-1]];
 const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});let pr=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);R.setPixelRatio(pr);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=!!cidade;R.shadowMap.type=T.PCFSoftShadowMap;R.autoClear=false;el.appendChild(R.domElement);
 const fus=fusao(),cam=new T.PerspectiveCamera(38,1,.02,1500);let A=null,G=null,N=null,M=null,vivo=true,manual=false,raf=0,t0=0,t=0,li=-2,fim=false,ult=0,am=[],tm=0,id='',lerdo=0;const prMax=pr,fraca=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((x=>{const e=x.getExtension('WEBGL_debug_renderer_info');return e?x.getParameter(e.UNMASKED_RENDERER_WEBGL):''})(R.getContext()));
 // janela: retângulo da tela em que o globo aparece. k=0 tela cheia, k=1 encaixado no portal do login
 let jan=null,mexe=0,giro=0,pula=0,espera=0,vivoA=true;
 const foco=()=>{const W=el.clientWidth||innerWidth,H=el.clientHeight||innerHeight;if(!jan){cam.clearViewOffset();R.setScissorTest(false);return}
  const{x,y,w,h,k}=jan,dg=2*H*.5*Math.tan(Math.asin(1/cam.position.length()))/Math.tan(cam.fov*Math.PI/360),alvo=Math.min(w,h)*.9/dg,s=Math.pow(alvo,k);
  cam.setViewOffset(W*s,H*s,W*s/2-x-w/2,H*s/2-y-h/2,W,H);R.setScissorTest(true);R.setScissor(Math.max(0,x-2),Math.max(0,H-y-h-2),w+4,h+4)};
 const tam=()=>{const w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=54;cam.updateProjectionMatrix();G?.tamanho();if(vivo&&G&&parado)quadro(T4+6,T4+6)};
 const lim=(a,b)=>{const c=cam.near!==a||cam.far!==b;cam.near=a;cam.far=b;if(c)cam.updateProjectionMatrix()};
 // ângulo de visão: em tela de pé abre o bastante para nada importante ficar fora dos lados
 const angulo=(q,k=1)=>{const a=cam.aspect,f=a>=.8?38:q==='G'?54:54+(Math.min(76,Math.atan(Math.tan(.335)/a)*114.6)-54)*k;if(Math.abs(f-cam.fov)>1e-3){cam.fov=f;cam.updateProjectionMatrix()}};
 const cenas={
  A(tt,rel,ret){
   // o avião termina a subida na mesma pose que terá no globo: posição, tamanho e inclinação na tela
   let pose=null;if(A.encaixe&&G&&tt>T1-3.1){cenas.G(Math.max(tt,T1-.55),rel);const v=G.aviao;v.updateMatrixWorld(true);cam.updateMatrixWorld();const e=v.getWorldScale(new T.Vector3()).x,m=cam.matrixWorld.clone().invert().multiply(v.matrixWorld),p=new T.Vector3(),q=new T.Quaternion();m.decompose(p,q,new T.Vector3());pose={p:p.divideScalar(e),q,k:sm(T1-3,T1-.62,tt)}}
   lim(.2,1400);angulo('A',1-sm(2.4+EX,3.3+EX,tt));R.toneMappingExposure=.95;A.quadro(Math.min(tt,T1+.7),cam,rel,ret);if(pose&&pose.k>0){const v=A.aviao;v.updateMatrixWorld();const m=new T.Matrix4().compose(v.position,v.quaternion,new T.Vector3(1,1,1)).multiply(new T.Matrix4().compose(pose.p,pose.q,new T.Vector3(1,1,1)).invert()),p=new T.Vector3(),q=new T.Quaternion();m.decompose(p,q,new T.Vector3());cam.position.sub(v.position).lerp(p.sub(v.position),pose.k).add(v.position);cam.quaternion.slerp(q,pose.k);cam.updateMatrixWorld();A.depois?.(cam)}return A},
  G(tt,rel){lim(.01,60);angulo('G');R.toneMappingExposure=1.05;if(curta){G.quadro(tt,cam,rel,clamp((tt-T3)/(T4-T3)),Math.max(0,tt-T3-.7),giro);return G}const mg=tt<T3-1?sm(T2-1.15,T2+.55,tt):1-sm(T3-.55,T3+1.5,tt);G.quadro(tt<T3-1?clamp(tt-T1,0,5.7):5.7,cam,rel,tt<T3?0:clamp((tt-T3)/(T4-T3)),Math.max(0,tt-T3-.7),giro,mg);return G},
  M(tt,rel,ret){lim(.03,1200);angulo('M');R.toneMappingExposure=.92;M.quadro(tt-T2,cam,rel,ret);return M},
  N(tt,rel,ret){lim(.2,1400);angulo('N');R.toneMappingExposure=.92;N.quadro(tt-TC,cam,rel,ret);return N}};
 // [instante, meia duração, cena que sai, cena que entra, o avião fica inteiro por cima]
 const TROCA=[[T1,.55,'A','G',1],[T2,.5,'G','M',0],[TC,XF,'M','N',1],[T3,.5,'N','G',0]],tem=q=>({A,G,M,N})[q];
 function funde([c,x,de,pa,av],tt,rel,ret){const g=R.getDrawingBufferSize(new T.Vector2()),k=clamp((tt-c+x)/(2*x));if(!fus.x||fus.x.image.width!==g.x||fus.x.image.height!==g.y){fus.x?.dispose();fus.x=new T.FramebufferTexture(g.x,g.y);fus.m.uniforms.q.value=fus.x}
  const X=cenas[de](tt,rel,ret);if(X.encaixe)av=0;if(av)X.aviao.visible=false;R.render(X.S,cam);if(av)X.aviao.visible=true;R.copyFramebufferToTexture(fus.x);R.clear();
  const Y=cenas[pa](tt,rel,ret);R.render(Y.S,cam);fus.m.uniforms.k.value=k;fus.m.uniforms.a.value=cam.aspect;R.render(fus.s,cam);
  // o avião por cima, inteiro, sem se misturar com o fundo que troca
  if(av){const s=R.shadowMap.autoUpdate,b=Y.S.background;Y.S.background=null;R.shadowMap.autoUpdate=false;R.clearDepth();cam.layers.set(1);R.render(Y.S,cam);cam.layers.set(0);R.shadowMap.autoUpdate=s;Y.S.background=b}}
 function quadro(tt,rel){const ret=cam.aspect<.8;if(tt<T3+.5){cam.clearViewOffset();R.setScissorTest(false)}R.clear();
  const f=TROCA.find(f=>Math.abs(tt-f[0])<f[1]&&tem(f[2])&&tem(f[3]));if(f)return funde(f,tt,rel,ret);
  const q=tt<T1||!G?'A':tt>=T2&&tt<TC&&M?'M':tt>=TC&&tt<T3&&N?'N':'G';if(!tem(q))return;const c=cenas[q](tt,rel,ret);if(q==='G'&&tt>=T3+.5)foco();R.render(c.S,cam)}
 const qual=tt=>tt<T1||!G?'A':tt>=T2&&tt<TC+XF?'M':tt>=TC+XF&&tt<T3?'N':'G';
 let gG=0;   // do Rio para o globo a nitidez não muda no meio da fusão
 function passo(tt,rel){{const q=qual(tt);if(q!==id){if(q==='G'&&id==='A'&&A?.encaixe&&!manual){gG||=PR.G;PR.G=pr}else if(q!=='G'&&gG){PR.G=gG;gG=0}id=q;if(!manual&&PR[q]!==pr){pr=PR[q];am=[];tm=0;R.setPixelRatio(pr);tam()}}}let l=-1;for(const[a,i]of LEG)if(tt>=a)l=i;if(l!==li){li=l;onCaption(l)}quadro(tt,rel);if(tt>=(pula||MOSTRA)&&!fim){fim=true;onEnd();setTimeout(()=>{if(!manual){solta(A);solta(N);solta(M);A=N=M=null}},2500)}}
 const solta=c=>c?.S.traverse(m=>{m.geometry?.dispose();[].concat(m.material||[]).forEach(q=>{q.map?.dispose();q.dispose()})});
 function anda(n){if(!vivo)return;raf=requestAnimationFrame(anda);if(document.hidden){ult=0;return}if(manual)return;
  // globo do login em repouso: 30 quadros por segundo bastam e poupam bateria; ao deslizar o portal volta ao máximo
  const calma=fim&&t>MOSTRA+1&&n-mexe>900;if(calma&&ult&&n-ult<30)return;
  if(!ult)t0=n-t*1000; // primeiro quadro, ou volta de outra aba: o relógio só anda quando a tela anda
  if(ult){const d=n-ult;if(d>80)t0+=d-80;lerdo=d>130?lerdo+Math.min(d,400):Math.max(0,lerdo-d*2);if(lerdo>3500&&t<MOSTRA-1.6&&!fim&&!window.__semMedida){lerdo=-1e9;api.skip()}if(d<700&&!calma){am.push(d);tm+=d;if(am.length>8&&tm>1400){const m=am.sort((a,b)=>a-b)[am.length*.6|0];am=[];tm=0;const mn=Math.min(1,prMax)*.66;if(m>27&&pr>mn){PR[id]=pr=Math.max(mn,pr*(m>45?.74:.86));R.setPixelRatio(pr);tam()}else if(m>40&&id==='M')M?.nivel(.5)}}}ult=n;t=(n-t0)/1000;if((!vivoA||fim)&&t<T3){if(!okG)return;t0=n-(T4+.7)*1000;t=T4+.7}const e=t>=T1-.55&&t<T2&&!okG?T1-.55:t>=T2-.5&&t<TC&&!okM?T2-.5:t>=TC-XF&&t<T3&&!okN?TC-XF:0;if(e){t0=n-e*1000;t=e;espera+=.012}if(!curta&&t>=T1+.9&&okG&&!pM&&t<T2)fazM().catch(falha);if(okM&&!pN&&t>=T2+.9&&t<T3)fazN().catch(falha);passo(t,t+espera)}
 // Preparo: tudo é montado antes do voo começar, para nada travar no meio. Se o aparelho for lento demais,
 // o voo começa com o que já está pronto e espera dentro das nuvens pela cena seguinte.
 const alvoT=new T.WebGLRenderTarget(64,64);alvoT.isXRRenderTarget=true;alvoT.texture.colorSpace=T.SRGBColorSpace;const resp=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
 const compila=c=>{c.S.traverse(o=>{if(o.isLight)o.layers.enable(1)});c.aviao?.traverse(o=>o.layers.enable(1));if(!vivo)return c.comp=Promise.resolve();const p=c.comp=R.compileAsync(c.S,cam);fazendo.add(p);const f=()=>fazendo.delete(p);p.then(f,f);return p};const fazendo=new Set();
 const aquece=async(c,fs)=>{await(c.comp||compila(c));if(!vivo)return;await resp();const g=jan;jan=null;R.setScissorTest(false);cam.clearViewOffset();let um=0;for(const f of fs){f();/* no primeiro quadro tudo aparece, mesmo fora da vista: malhas e texturas vão para a placa agora, e não no meio do voo */const v=[];if(!um++)c.S.traverse(o=>{if(o!==c.S){v.push([o,o.visible,o.frustumCulled]);o.visible=true;o.frustumCulled=false}});R.setRenderTarget(alvoT);R.render(c.S,cam);R.setRenderTarget(null);for(const[o,a,b]of v){o.visible=a;o.frustumCulled=b}await resp()}jan=g};
 let tx=null,pG=null,pN=null,pM=null,okG=false,okN=false,okM=false,roda=false,passa=null;const pulado=new Promise(r=>passa=r);
 // construção: monta a cena e já manda a placa compilar, sem esperar; assim as cenas compilam ao mesmo tempo
 const obra={},ergue=(k,f)=>obra[k]??=(async()=>{const c=await f();if(c&&vivo)compila(c);return c})(),cG=()=>ergue('G',async()=>{tx=tx||await carrega();return vivo?globo(R,tx,saida==='rio',curta,destino):null}),cM=()=>ergue('M',async()=>{if(rt.estatua)await traz('ESTATUA','estatua');await resp();return vivo?cidade(R,innerWidth<700,fraca):null}),cN=()=>ergue('N',async()=>{await resp();return vivo?rt.pousa(R):null});
 const fazG=()=>pG??=(async()=>{const g=await cG();if(!vivo||!g)return;for(const k in tx)R.initTexture(tx[k]);await aquece(g,[()=>{lim(.01,60);g.quadro(2,cam,0)}]);if(!vivo)return;G=g;G.tamanho();okG=true;tx.maior?.then(t=>{if(t&&vivo){R.initTexture(t);g.novaTerra(t)}})})();
 const fazM=()=>pM??=(async()=>{await fazG();const n=await cM();if(!vivo||!n)return;const q=t=>()=>{lim(.03,1200);n.quadro(t,cam,0)};await aquece(n,(n.amostras||[1,4,9.5,14.6,17.5]).map(q));if(!vivo)return;M=n;okM=true})();
 const fazN=()=>pN??=(async()=>{await fazM();const n=await cN();if(!vivo||!n)return;const q=t=>()=>{lim(.2,1400);n.quadro(t,cam,0,false)};await aquece(n,[q(1),q(4)]);if(!vivo)return;N=n;okN=true})();
 const falha=e=>{console.warn('abertura',e);if(!fim){fim=true;onEnd()}};
 R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!vivo)return;vivo=false;console.warn('abertura: placa de vídeo reiniciou');const f=fim;fim=true;onPerda(f)});
 /* mede o custo real de um quadro pesado em duas resoluções e escolhe a nitidez que mantém o voo fluido */
 const PR=fraca?{A:Math.min(prMax,.85),G:Math.min(prMax,1.15),M:Math.min(prMax,.72),N:Math.min(prMax,.85)}:{A:prMax,G:prMax,M:prMax,N:prMax};
 async function calibra(){if(window.__semMedida||parado)return;const gl=R.getContext(),px=new Uint8Array(4),muda=p=>{pr=p;R.setPixelRatio(p);tam()};
  const custo=f=>{f();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const s=performance.now();f();f();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return(performance.now()-s)/2};
  const ve=async(k,f,mn)=>{const a=prMax*.5,b=prMax*.85;muda(a);const ca=custo(f);await resp();if(ca>70){PR[k]=mn;return ca}muda(b);const cb=custo(f);await resp();const m=Math.max(.01,(cb-ca)/(b*b-a*a)),fx=Math.max(0,ca-m*a*a);PR[k]=Math.min(prMax,Math.max(mn,Math.sqrt(Math.max(0,13.5-fx)/m)));return fx};
  const mn=Math.min(1,prMax)*.70;if(curta){await ve('G',()=>quadro(5,1),mn);muda(PR.G);return}const fx=await ve('M',()=>quadro(T2+(DUR>25?21.6:15),1),mn);if(fx>11&&M){M.nivel(fx>20?.45:.7)}await ve('N',()=>quadro(TC+3.6,1),mn);PR.A=Math.min(prMax,Math.max(PR.N*.95,mn));PR.G=Math.min(prMax,Math.max(PR.N*1.25,mn));muda(PR.A)}
 const pronto=(async()=>{const im=carrega();im.catch(()=>{});await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load('500 40px Poppins')]);
  if(direto){tx=await im;await fazG()}else if(curta){onCarga(.15);tx=await im;onCarga(.5);await fazG();if(!vivo)return;onCarga(.9);tam();if(vivoA)await calibra();onCarga(1)}else{const i0=performance.now(),lento=innerWidth<700?14000:13000;onCarga(.06);if(rt.antes)await traz(...rt.antes).catch(()=>{});if(!vivo)return;const c=rt.parte(R);compila(c);R.compileAsync(fus.s,cam).catch(()=>{});const segue=()=>vivo&&vivoA&&!roda,antes=(async()=>{await resp();for(const f of[cM,cN]){if(!segue())return;await f()}})();antes.catch(()=>{});lim(.2,1400);await aquece(c,(c.amostras||[1,3]).map(q=>()=>c.quadro(q,cam,0)));if(!vivo)return;A=c;onCarga(.25);
   const resto=(async()=>{for(const[f,p]of[[fazG,.42],[fazM,.80],[fazN,.95]]){if(!vivo||!vivoA)return;await f();onCarga(p)}if(vivo&&vivoA&&!roda){tam();await calibra()}onCarga(1)})();resto.catch(falha);await Promise.race([resto,pulado,new Promise(r=>setTimeout(r,Math.max(0,lento-performance.now()+i0)))]);if(!vivoA)await fazG()}
  if(!vivo)return;tam();roda=true;t=direto?T4+.7:0;ult=0;t0=performance.now()-(direto?(T4+.7)*1000:0);if(parado)quadro(T4+6,T4+6);else raf=requestAnimationFrame(anda)})();pronto.catch(falha);
 addEventListener('resize',tam);
 const api={FIM:MOSTRA,pronto,tudo:()=>curta?pronto:pronto.then(fazN),nitido(){const p=PR.G;if(pr<p){pr=p;am=[];R.setPixelRatio(pr);tam()}},skip(){if(!roda||!G){vivoA=false;passa();if(!fim){fim=true;onEnd()}return}if(t<MOSTRA-.6){const n=t<T3?T4-(curta?1.25:1.5):t;t=n;t0=performance.now()-n*1000;pula=n+(curta?1.25:1.5)}},
  janela(r){jan=r;mexe=performance.now();if(parado&&G)quadro(T4+6,T4+6)},gira(g){giro=g},get cedo(){return !G},get _d(){return{R,A,G,N,M,cam,cena:(q,a,b,c)=>cenas[q](a,b,c)}},seek(x){manual=true;t=x;passo(x,x)},
  dispose(){vivo=false;cancelAnimationFrame(raf);removeEventListener('resize',tam);R.domElement.remove();const L=[A,G,N,M],fim=()=>{if(fazendo.size)return setTimeout(fim,120);L.forEach(solta);R.dispose();R.forceContextLoss()};setTimeout(fim,0)}};return api}
