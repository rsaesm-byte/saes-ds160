/* Tela de espera: aparece antes de qualquer outro arquivo pesado e fica até a animação começar.
   É a janela do avião: as nuvens andam só com CSS, então não travam enquanto a cena 3D é montada. */
window.Espera=(()=>{
'use strict';
const NY={pt:'Nova York',es:'Nueva York',en:'New York'};let es='pt';try{es=localStorage.getItem('saes_idioma')||'pt'}catch{}
const TX={pt:['Preparando o seu voo','','Estados Unidos',['Tudo o que você escreve é salvo sozinho.','Pode parar e continuar depois, no celular ou no computador.','Deixe o passaporte por perto. Ele ajuda em várias perguntas.','A nossa equipe usa o seu rascunho para preencher o formulário oficial.']],
 es:['Preparando su vuelo','','Estados Unidos',['Todo lo que escribe se guarda solo.','Puede parar y continuar después, en el celular o en la computadora.','Tenga el pasaporte cerca. Ayuda en varias preguntas.','Nuestro equipo usa su borrador para llenar el formulario oficial.']],
 en:['Preparing your flight','','United States',['Everything you type is saved automatically.','You can stop and continue later, on your phone or computer.','Keep your passport nearby. It helps with several questions.','Our team uses your draft to fill in the official form.']]};
 if(!TX[es])es='pt';
const ver=(document.currentScript?.src.match(/\?.*/)||[''])[0];
const terra=/^http/.test(location.protocol)&&window.createImageBitmap?Object.fromEntries(['dia-p','agua','nuvens','dia'].map(k=>{const p=fetch('img/terra/'+k+'.webp'+ver,{priority:k==='dia'?'low':'high'}).then(r=>{if(!r.ok)throw 0;return r.blob()});p.catch(()=>{});return[k,p]})):null;
let el=null,p=0,meta=0,tm=0;
const nuv=(n,y,s,o)=>`<i class="nv" style="--y:${y}%;--s:${s};--d:${n}s;--o:${o}"></i>`;
const pinta=()=>{if(!el)return;const x=TX[es];el.querySelector('h1').textContent=x[0];const r=el.querySelectorAll('.rota b');r[0].textContent=E.saida==='rio'?'Rio de Janeiro':'São Paulo';r[1].textContent=E.saida==='rio'?NY[es]:'Boston';el.querySelectorAll('.dicas span').forEach((e,i)=>e.textContent=x[3][i])};
const poe=v=>{p=Math.max(p,Math.min(1,v));el?.style.setProperty('--c',p.toFixed(3))};
/* a cada abertura o voo sai de uma cidade: São Paulo, depois Rio, depois São Paulo... */
const troca=()=>{let u='rio';try{u=localStorage.getItem('saes_saida')||'rio'}catch{}E.saida=u==='rio'?'sp':'rio';try{localStorage.setItem('saes_saida',E.saida)}catch{}};
function mostra(mesma){if(el)return;if(!mesma)troca();p=0;meta=.22;el=document.createElement('div');el.id='espera';
 el.innerHTML=`<div class="jan"><div class="ceu"><u></u>${nuv(26,58,1.5,.75)}${nuv(17,30,1,.9)}${nuv(11,74,1.9,1)}<svg class="asa" viewBox="0 0 300 200" aria-hidden="true"><path d="M300 128 52 66l-14 5 176 82 86 24z" fill="#dfe6e7"/><path d="M300 150 214 134 52 72l-14-1 176 82 86 24z" fill="#a9b7ba"/><path d="M52 66 22 22l-9-1 13 50 12 0z" fill="#205B5B"/><path d="M22 22l-9-1 4 14 11-3z" fill="#E2AE53"/><path d="M232 151c22-3 44 2 54 12l-8 14c-20 4-44-2-52-12z" fill="#205B5B"/></svg></div></div>
 <div class="info"><img src="${window.CONFIG?.logo||''}" alt="Saes Professional Services"><h1></h1><div class="rota" role="progressbar" aria-label="${{pt:'Carregando',es:'Cargando',en:'Loading'}[es]}"><b></b><div class="tr"><i></i><s><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 12c0-.9-.8-1.6-1.8-1.6h-5L9.6 2.5H7.7l2.6 7.9H5.6L3.8 8H2.3l1.1 4-1.1 4h1.5l1.8-2.4h4.7l-2.6 7.9h1.9l5.6-7.9h5c1 0 1.8-.7 1.8-1.6z"/></svg></s></div><b></b></div><p class="dicas"><span></span><span></span><span></span><span></span></p></div>`;
 const im=el.querySelector('img');im.onerror=()=>{const s=document.createElement('strong');s.textContent='SAES Professional Services';im.replaceWith(s)};
 document.body.prepend(el);pinta();
 // enquanto os arquivos chegam, a rota anda devagar; depois segue o preparo real das cenas
 clearInterval(tm);tm=setInterval(()=>poe(p+Math.max(0,meta-p)*.09),300)}
function sai(rapido){clearInterval(tm);if(!el)return;const e=el;el=null;e.style.setProperty('--c',1);e.classList.add(rapido?'fim':'vai');setTimeout(()=>e.remove(),rapido?450:1300)}
const E={saida:'sp',terra,mostra,sai,idioma(l){es=l;pinta()},progresso(c){meta=Math.min(.99,.22+c*.78+.05);poe(.22+c*.76)}};
mostra();return E;
})();
