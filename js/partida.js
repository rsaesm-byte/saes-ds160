/* Partida antecipada da abertura Light: o voo começa assim que os arquivos dele chegam, enquanto o resto do sistema
   ainda carrega. Quando o app.js fica pronto, ele assume a animação por Partida.liga. Quem já está conectado não vê a abertura. */
window.Partida=(()=>{
'use strict';
const P={ani:null,h:null,cap:null,fim:false,liga(h){P.h=h;const c=P.cap;if(c!==null)h.onCaption(c);if(P.fim)h.onEnd()}};
let dentro=false;try{dentro=!!(localStorage.getItem('saes_sessao')||sessionStorage.getItem('saes_sessao')||JSON.parse(localStorage.getItem('saes_demo_v1')||'{}').eu)}catch{}
if(dentro||/access_token|type=recovery|code=/.test(location.hash+location.search)||matchMedia('(prefers-reduced-motion:reduce)').matches||!window.Abertura)return P;
const cena=document.getElementById('cena');cena.hidden=false;cena.style.clipPath='none';
try{P.ani=Abertura.start(cena,{direto:false,saida:Espera.saida,leve:true,parado:false,onCarga:c=>Espera.progresso(c),onPerda:()=>P.h?.onPerda(),
 onCaption:i=>{P.cap=i;Espera.sai();P.h?.onCaption(i)},onEnd:()=>{P.fim=true;P.h?.onEnd()}});P.ani.pronto.catch(()=>{})}catch{P.ani=null;cena.replaceChildren()}
return P})();
