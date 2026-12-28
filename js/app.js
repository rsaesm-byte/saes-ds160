/* Telas do sistema: abertura, entrada, painel do cliente, formulário e painel da equipe. */
(()=>{
'use strict';
const $=s=>document.querySelector(s),raiz=$('#app'),dlg=$('#dlg'),cena=$('#cena');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const loja={g(k,o=localStorage){try{return o.getItem(k)}catch{return null}},s(k,v,o=localStorage){try{o.setItem(k,v)}catch{}},r(k){try{localStorage.removeItem(k)}catch{}}};

/* ── idioma ── */
let lg=loja.g('saes_idioma')==='es'?'es':'pt';
const falta=window.__falta=new Set();
const tr=(l,s,o)=>{let x=s;if(l==='es'&&s){x=ES[s];if(x===undefined){falta.add(s);x=s}}return o?x.replace(/\{(\w+)\}/g,(_,k)=>o[k]):x};
const t=(s,o)=>tr(lg,s,o),h=(s,o)=>esc(t(s,o));
const BAND={pt:'<svg viewBox="0 0 30 21" aria-hidden="true"><rect width="30" height="21" fill="#009739"/><path d="M15 2.4 27 10.5 15 18.6 3 10.5z" fill="#FEDD00"/><circle cx="15" cy="10.5" r="4.4" fill="#012169"/><path d="M10.8 9.6c3-.5 6 .4 8.2 2.5" stroke="#fff" stroke-width=".9" fill="none"/></svg>',
 es:'<svg viewBox="0 0 30 21" aria-hidden="true"><rect width="30" height="21" fill="#AA151B"/><rect y="5.25" width="30" height="10.5" fill="#F1BF00"/><rect x="6.5" y="8" width="4" height="5" rx="1" fill="#AA151B"/></svg>'};
let virou='';
// interruptores: as duas opções sempre à vista; a escolhida fica acesa e a outra apagada
const chave=(id,nome,dir,ops)=>`<div class="idi ${id}${dir?' dir':''}${virou===id?' virou':''}" role="group" aria-label="${nome}"><i aria-hidden="true"></i>${ops.map(([v,on,tit,html,l])=>`<button data-a="${id}" data-v="${v}"${l?` lang="${l}"`:''} title="${tit}" aria-pressed="${on}">${html}</button>`).join('')}</div>`;
const btIdi=()=>chave('idioma','Idioma',lg==='es',[['pt',lg==='pt','Português',BAND.pt+'<b>Português</b>','pt-BR'],['es',lg==='es','Español',BAND.es+'<b>Español</b>','es']]);
// toda visita abre na Light, pousando em Massachusetts; ao rever, o pouso é em Nova York. A Full só toca quando a pessoa pede
let light=true,destino='MA';const traz=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/'+f+'.js?v=27';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
const btFull=()=>`<button class="vfull" data-a="full">${h('Versão full da animação')}</button>`;
const barra=()=>`<div class="barra">${btIdi()}</div>`;
const NAS={'Does Not Apply':'Não se aplica','Do Not Know':'Não sei','No Expiration':'Sem validade','Do not have I-20 yet':'Ainda não tenho o I-20'};
const SIT={editando:'Em preenchimento',enviado:'Enviado',analise:'Em análise',devolvido:'Devolvido para ajuste',concluido:'Concluído'};
const ERR={login:'E-mail ou senha incorretos.',confirmar:'Confirme seu e-mail pelo link que enviamos e tente de novo.',existe:'Já existe uma conta com esse e-mail. Use a opção Entrar.',senha:'Escolha uma senha mais forte, com pelo menos 10 caracteres.',espera:'Muitas tentativas. Espere alguns minutos.',rede:'Sem conexão. Verifique a internet.',sessao:'Sua sessão terminou. Entre de novo.',demo:'Na demonstração não há envio de e-mail.',outro:'Não foi possível concluir. Tente de novo em instantes.'};
const quando=x=>{const d=new Date(x);return d.toLocaleString(lg==='es'?'es':'pt-BR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})};
const pais=(c,l=lg)=>{try{return new Intl.DisplayNames([l==='es'?'es':'pt-BR'],{type:'region'}).of(c)||c}catch{return c}};
let av;const aviso=s=>{$('#aviso').textContent=s;clearTimeout(av);av=setTimeout(()=>$('#aviso').textContent='',4200)};
const falhou=e=>{console.error(e.cod||e.message);if(e.cod==='sessao'){eu=null;kP=1;entrada();}aviso(t(ERR[e.cod]||ERR.outro))};
function pergunta(tit,tx,bts,html=''){dlg.innerHTML=`<h2>${esc(tit)}</h2>${tx?`<p>${esc(tx)}</p>`:''}${html}<div class="linha" style="margin-top:18px">${bts.map((b,i)=>`<button data-b="${i}" class="${b[2]||''}">${esc(b[0])}</button>`).join('')}</div>`;
 dlg.onclick=e=>{const b=e.target.closest('[data-b]');if(b){dlg.close();bts[b.dataset.b][1]?.()}};if(!dlg.open)dlg.showModal()}
const logo=()=>`<img class="logo" src="${esc(CONFIG.logo)}" alt="Saes Professional Services" data-logo>`;
const logoBt=()=>`<button type="button" class="lgb" data-a="rever" title="${h('Ver a animação de novo')}" aria-label="Saes Professional Services. ${h('Ver a animação de novo')}">${logo()}</button>`;
addEventListener('error',e=>{if(e.target.matches?.('[data-logo]')){const s=document.createElement('span');s.className='marca';s.innerHTML='SAES<small>Professional Services</small>';e.target.replaceWith(s)}},true);

let eu=null,tela='',modo='cliente',aba='entrar',ani=null;

/* ── abertura e entrada ──
   O globo da abertura não some: ele encolhe até virar a janela do portal de login.
   A janela desliza e cobre um dos lados: cliente à esquerda, equipe à direita. */
const LEG=['Do Brasil para o mundo','Português, español, English','Estudar, conhecer, viver outra cultura','Estados Unidos'];
const POUCO=matchMedia('(prefers-reduced-motion:reduce)');
let kP=0,pP=0,anim=0,capa=null;                      // kP: abertura do portal (0 a 1); pP: lado (0 cliente, 1 equipe)
const estreita=()=>innerWidth<860;
const suave=x=>x<.5?16*x**5:1-(-2*x+2)**5/2,mis=(a,b,t)=>a+(b-a)*t;
function alvo(p){if(estreita()){const h=Math.round(Math.min(innerHeight*.36,330)),g=Math.sin(Math.PI*p)*16;return{x:g,y:g,w:innerWidth-2*g,h:h-2*g,r:g*2}}
 const q=$('.portal')?.getBoundingClientRect();if(!q)return{x:0,y:0,w:innerWidth,h:innerHeight,r:0};const m=q.width/2,e=Math.sin(Math.PI*p)*70;return{x:q.left+10+(1-p)*m-e*(1-p),y:q.top+10,w:m-20+e,h:q.height-20,r:20}}
function posiciona(){if(tela!=='entrada')return;const a=alvo(pP),k=kP,x=mis(0,a.x,k),y=mis(0,a.y,k),w=mis(innerWidth,a.w,k),q=mis(innerHeight,a.h,k),r=a.r*Math.min(1,k*3);
 cena.style.clipPath=k<=0?'none':`inset(${y}px ${innerWidth-x-w}px ${innerHeight-y-q}px ${x}px round ${r}px)`;ani?.janela(k<=0?null:{x,y,w,h:q,k});ani?.gira(pP);
 const po=$('.portal');if(po){po.style.setProperty('--p',pP);po.style.setProperty('--k',k)}
 if(capa){Object.assign(capa.style,{left:x+'px',top:y+'px',width:w+'px',height:q+'px',borderRadius:r+'px',opacity:Math.max(0,(k-.72)/.28)});capa.style.setProperty('--b',Math.sin(Math.PI*Math.min(1,k))+Math.sin(Math.PI*pP));capa.style.setProperty('--t',Math.abs(pP*2-1));capa.classList.toggle('eq',pP>=.5)}}
function tween(dur,f,fim){cancelAnimationFrame(anim);if(POUCO.matches){f(1);posiciona();fim?.();return}const t0=performance.now();const n=()=>{const x=Math.min(1,(performance.now()-t0)/dur);f(suave(x));posiciona();if(x<1)anim=requestAnimationFrame(n);else fim?.()};n()}
const acorda=()=>document.querySelectorAll('.lado').forEach(l=>l.inert=l.dataset.l!==modo);
let perdas=0;
function abrirCena(direto){let eu_=null;if(ani)return;const cl=()=>document.querySelector('.intro')?.remove(),cheia=!direto&&!light;
 if(cheia&&!window.Completa){traz('completa').catch(()=>{light=true}).then(()=>{if(!tela&&!ani)abrirCena(false)});return}
 try{cena.classList.toggle('some',direto);ani=(cheia?Completa:Abertura).start(cena,{direto,saida:Espera.saida,leve:light,destino,parado:POUCO.matches,onPerda:()=>{cl();const n=perdas++;setTimeout(()=>{if(ani!==eu_)return;ani=null;cena.replaceChildren();if(tela&&tela!=='entrada'){cena.hidden=true;return}if(n<2)abrirCena(true);if(tela!=='entrada'){kP=1;if(eu)abrePortal();else entrada()}},700)},onCarga:c=>window.Espera?.progresso(c),onCaption:i=>{const p=$('.intro');if(!p)return;Espera.sai();p.querySelector('p')?.remove();if(i>=0&&i<4){const x=document.createElement('p');x.textContent=t(LEG[i]);x.dataset.i=i;p.prepend(x)}},
  onEnd:()=>{cl();Espera.sai(true);if(!tela)abrePortal()}});window.__ani=ani;eu_=ani;ani.pronto.then(()=>{if(ani===eu_){cena.classList.remove('some');posiciona()}})}catch(e){ani=null;cl();Espera.sai(true);if(!tela){kP=1;entrada()}}}
function abrePortal(){if(eu){fecharCena();eu.papel==='equipe'?painel():cliente();return}kP=0;pP=modo==='equipe'?1:0;entrada();tween(light?1300:1700,x=>kP=x,()=>ani?.nitido())}
const fecharCena=()=>{cancelAnimationFrame(anim);ani?.dispose();ani=null;capa?.remove();capa=null;cena.hidden=true;cena.style.clipPath='none'};
function inicio(ver,mesma){tela='';cena.hidden=false;const pula=!ver&&POUCO.matches;
 if(pula){kP=1;pP=modo==='equipe'?1:0;entrada();return}
 Espera.mostra(mesma);cena.style.clipPath='none';raiz.innerHTML=`<div class="intro"><div class="acoes">${light?btFull():''}<button data-a="pular">${h('Pular abertura')}</button></div></div>${barra()}`;abrirCena(false)}
function formEntrada(l){const eq=l==='equipe',nov=aba==='nova'&&!eq,esq=aba==='esqueci'&&modo===l,s=eq?'2':'';
 return`<section class="lado ${eq?'eqp':'cli'}" data-l="${l}">${logoBt()}<h1>${h(esq?'Criar nova senha':eq?'Painel da equipe':nov?'Crie sua conta':'Seu rascunho do DS-160')}</h1>
 <p class="p">${h(esq?'Enviaremos um link para o seu e-mail.':eq?'Acesso exclusivo para colaboradores da Saes.':'Reúna aqui o seu histórico, com calma e em um só lugar. A nossa equipe usa essas respostas para preencher o DS-160 oficial.')}</p>
 <form data-f="${esq?'esqueci':nov?'nova':'entrar'}">${nov?`<label class="c">${h('Nome completo')}<input id="nm" required maxlength="120" autocomplete="name"></label>`:''}
 <label class="c">${h('E-mail')}<input id="em${s}" name="email" type="email" required autocomplete="username" inputmode="email"></label>
 ${esq?'':`<label class="c">${h('Senha')}<input id="pw${s}" name="senha" type="password" required ${nov?'minlength="10" autocomplete="new-password"':'autocomplete="current-password"'}></label>`}
 ${nov?`<p class="p">${h('Use pelo menos 10 caracteres.')}</p><label class="cb"><input type="checkbox" id="lgpd" required><span>${h('Autorizo a Saes Professional Services a guardar meus dados para preparar o meu pedido de visto. Posso pedir a exclusão quando quiser.')}</span></label>`:''}
 ${!nov&&!esq&&Dados.nuvem?`<label class="cb"><input type="checkbox" name="mant"><span>${h('Manter conectado neste aparelho')}</span></label>`:''}
 <p class="erro err" role="alert"></p><button class="go larga">${h(esq?'Enviar link':nov?'Criar conta':'Entrar')}</button></form>
 <div class="linha" style="justify-content:center">${eq?'':`<button class="lk" data-a="aba" data-v="${nov?'entrar':'nova'}">${h(nov?'Já tenho conta':'Criar minha conta')}</button>`}${nov?'':`<button class="lk" data-a="aba" data-v="${esq?'entrar':'esqueci'}">${h(esq?'Voltar':'Esqueci a senha')}</button>`}</div>
 ${Dados.nuvem?'':`<div class="demo"><b>${h('Modo demonstração')}</b><br>${h('Dados fictícios, salvos só neste navegador. Não use informações reais.')}<button class="larga" data-a="demo" data-v="${l}">${h(eq?'Entrar como equipe de exemplo':'Entrar como cliente de exemplo')}</button></div>`}</section>`}
function entrada(){tela='entrada';if(cena.hidden){cena.hidden=false;kP=1;pP=modo==='equipe'?1:0}
 raiz.innerHTML=`<div class="palco">${barra()}<div class="portal"><div class="trilho">${formEntrada('cliente')}${formEntrada('equipe')}</div></div></div>`;
 capa?.remove();capa=document.createElement('div');capa.className='capa';capa.innerHTML=[['cliente','Trabalha na Saes?','Acompanhe os rascunhos dos clientes.','equipe','Entrar como equipe'],['equipe','É cliente da Saes?','Comece ou continue o seu DS-160.','cliente','Entrar como cliente']].map(([de,a,b,v,c])=>`<div class="cx ${de}"><h2>${h(a)}</h2><p>${h(b)}</p><button data-a="modo" data-v="${v}">${h(c)}</button></div>`).join('')+`<div class="rv"><button data-a="rever">${h('Rever abertura')}</button>${btFull()}</div>`;document.body.append(capa);
 acorda();if(!ani)abrirCena(true);posiciona()}
addEventListener('resize',()=>requestAnimationFrame(posiciona));
async function entrou(u){eu=u;if(!u){entrada();return}fecharCena();if(u.idioma!==lg&&!loja.g('saes_idioma')){lg=u.idioma}document.documentElement.lang=lg==='es'?'es':'pt-BR';
 history.replaceState({v:'casa'},'');await casa()}
const casa=()=>eu.papel==='equipe'?painel():cliente();

/* ── topo e sincronização ── */
let sinc='ok',ultimo=null,lido=null;
const topo=()=>`${Dados.nuvem?'':`<div class="fdemo">${h('Demonstração: dados fictícios, só neste navegador')}</div>`}<header class="topo">${logoBt()}<div class="meio"></div><button class="sinc" data-a="sinc" id="sinc"></button><button class="ic" data-a="casa"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20"/></svg><b>${h('Início')}</b></button>${btIdi()}<button class="ic" data-a="sair"><b>${h('Sair')}</b><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/></svg></button></header>`;
function pintaSinc(){const b=$('#sinc');if(!b)return;b.className='sinc '+({ok:'',pend:'pend',off:'off'}[sinc]);b.innerHTML=`<i></i>${h(sinc==='pend'?'Salvando':sinc==='off'?'Sem conexão':'Salvo')}`;b.title=t('Sincronizar agora')+(ultimo?' · '+quando(ultimo):'')}
const mostra=html=>{if(tela!=='treino')trParar();raiz.innerHTML=topo()+html;pintaSinc()};
const carregando=()=>mostra(`<p class="car">${h('Carregando')}</p>`);

/* ── rascunho aberto: salva sozinho e resolve conflitos ── */
let cur=null,base=null,timer=0,fila=Promise.resolve(),pag='',erros=false;
const kp=id=>'saes_pend_'+id;
function abre(r){const p=loja.g(kp(r.id));cur=r;ligaArq();base=JSON.parse(JSON.stringify(r.dados));
 if(p)try{const x=JSON.parse(p);if(x.dono===eu.id){cur.dados=Dados.juntar(x.base,x.dados,r.dados);mudou()}}catch{loja.r(kp(r.id))}}
function mudou(){sinc='pend';pintaSinc();loja.s(kp(cur.id),JSON.stringify({dono:eu.id,base,dados:cur.dados}));clearTimeout(timer);timer=setTimeout(()=>grava(),1200);gravaArq()}
function grava(extra){clearTimeout(timer);const c=cur;if(!c)return Promise.resolve();
 return fila=fila.catch(()=>{}).then(async()=>{
  for(let i=0;i<4;i++){const env=JSON.parse(JSON.stringify(c.dados));const{visa,...dados}=env;
   if(!extra&&JSON.stringify(env)===JSON.stringify(base)){sinc='ok';loja.r(kp(c.id));pintaSinc();return true}
   try{const r=await Dados.gravar(c.id,c.rev,{dados:Dados.nuvem?dados:env,...extra});
    if(r){c.rev=r.rev;c.situacao=r.situacao;c.em=ultimo=r.em;if(cur===c)base=env;const novo=JSON.stringify(c.dados)!==JSON.stringify(env);if(!novo){sinc='ok';loja.r(kp(c.id))}pintaSinc();return true}
    const s=await Dados.um(c.id);                       // outra pessoa salvou antes: junta e tenta de novo
    c.dados=Dados.juntar(base,c.dados,s.dados);base=JSON.parse(JSON.stringify(s.dados));c.rev=s.rev;
    if(eu.papel!=='equipe'&&!['editando','devolvido'].includes(s.situacao)){c.situacao=s.situacao;loja.r(kp(c.id));sinc='ok';pintaSinc();aviso(t('Este rascunho já está com a equipe e não pode ser alterado agora.'));return false}
   }catch(e){sinc='off';pintaSinc();if(e.cod==='sessao')throw e;if(extra)throw e;timer=setTimeout(()=>grava(),8000);return false}}
  return false})}
addEventListener('online',()=>cur&&sinc!=='ok'&&grava());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cur&&sinc==='pend')grava()});

/* ── arquivo JSON: cópia do rascunho no aparelho da pessoa ──
   Conectado (Chrome e Edge no computador), o arquivo é regravado a cada alteração. Nos outros, baixar e abrir manualmente. */
const J={h:null,id:null,nome:'',pede:false,timer:0,quando:''},podeArq=()=>!!window.showSaveFilePicker;
const idb=(m,f)=>new Promise((ok,no)=>{const q=indexedDB.open('saes_arquivos',1);q.onupgradeneeded=()=>q.result.createObjectStore('h');q.onerror=()=>no(q.error);q.onsuccess=()=>{const x=q.result.transaction('h',m),z=f(x.objectStore('h'));x.oncomplete=()=>{ok(z?.result);q.result.close()};x.onerror=()=>no(x.error)}});
const pacote=r=>JSON.stringify({app:'saes-ds160',formato:1,visto:r.visto,salvoEm:new Date().toISOString(),dados:r.dados},null,1);
const nomeArq=r=>`ds160-${r.visto}-${nomeR(r).normalize('NFD').replace(/[^A-Za-z\d]+/g,'_').replace(/^_|_$/g,'')||'rascunho'}.json`;
async function ligaArq(){Object.assign(J,{h:null,id:cur.id,nome:'',pede:false,quando:''});if(!podeArq())return;const id=cur.id;try{const x=await idb('readonly',o=>o.get(eu.id+id));if(!x||cur?.id!==id)return;J.h=x;J.nome=x.name;J.pede=await x.queryPermission({mode:'readwrite'})!=='granted';pintaArq();if(!J.pede)gravaArq()}catch{}}
function gravaArq(ja){clearTimeout(J.timer);if(!J.h||J.pede||J.id!==cur?.id)return;const r=cur,H=J.h;J.timer=setTimeout(async()=>{try{const w=await H.createWritable();await w.write(pacote(r));await w.close();J.quando=quando(new Date());pintaArq()}catch{J.pede=true;pintaArq()}},ja?0:1500)}
const stArq=()=>!J.h?t(podeArq()?'Nenhum arquivo conectado.':'Baixe uma cópia quando quiser.'):J.pede?t('Clique para voltar a salvar em {n}.',{n:J.nome}):t('Salvando em {n}',{n:J.nome})+(J.quando?` (${J.quando})`:'');
const pintaArq=()=>document.querySelectorAll('.jarq span').forEach(e=>e.textContent=stArq());
const blocoArq=()=>`<div class="jarq"><button data-a="arq">${h('Arquivo JSON')}</button><span>${esc(stArq())}</span></div>`;
/* só aceita o formato do sistema: textos, marcações e listas conhecidas */
function limpaJSON(o){if(!o||o.app!=='saes-ds160'||typeof o.dados!=='object'||!o.dados)throw erroJ('formato');if(o.visto!==cur.visto)throw erroJ('visto');const S={};
 const v=x=>typeof x==='string'?x.slice(0,2000):typeof x==='boolean'?x:undefined,ob=x=>{const y={};for(const[k,z]of Object.entries(x))if(/^[\w.]{1,60}$/.test(k)&&k!=='__proto__'){const q=Array.isArray(z)?z.filter(w=>typeof w==='string').slice(0,20).map(w=>w.slice(0,200)):v(z)??(z===1?1:undefined);if(q!==undefined)y[k]=q}return y};
 for(const[k,x]of Object.entries(o.dados)){if(!/^[A-Za-z_]\w{0,40}$/.test(k)||k==='visa'||k==='__proto__')continue;if(Array.isArray(x)&&x.length&&x.every(z=>typeof z==='string'))S[k]=x.slice(0,20).map(z=>z.slice(0,200));else if(['_q','_s','xdocs','xsup','_d'].includes(k)){if(x&&typeof x==='object')S[k]=ob(x)}else if(Array.isArray(x))S[k]=x.filter(z=>z&&typeof z==='object'&&!Array.isArray(z)).slice(0,30).map(ob);else{const q=v(x);if(q!==undefined)S[k]=q}}
 return S}
const erroJ=m=>Object.assign(new Error(m),{j:m});
async function leArq(f){try{const S=limpaJSON(JSON.parse(await f.text())),n=[S.giv,S.sur].filter(Boolean).join(' ')||t('Sem nome ainda');
  pergunta(t('Abrir esta cópia?'),t('As respostas de {n} vão substituir as deste rascunho. O que estiver só aqui continua.',{n}),[[t('Cancelar')],[t('Abrir cópia'),()=>{Object.assign(cur.dados,S);mudou();formulario();aviso(t('Cópia aberta e salva'))},'go']])}
 catch(e){pergunta(t('Não foi possível abrir'),t(e.j==='visto'?'Essa cópia é de outro tipo de visto.':'Escolha um arquivo .json salvo por este sistema.'),[[t('Entendi'),null,'go']])}}

/* ── para que serve o rascunho ── */
const PEDE=[['Você','Dados pessoais, documentos, contatos e redes sociais.'],['Família','Pais, cônjuge, filhos, casamentos anteriores e parentes nos EUA.'],['Estudos e trabalho','Onde estudou, onde trabalhou e o que faz hoje.'],['Viagem','Datas, onde vai ficar e quem viaja com você.'],['Sustento','Como você se mantém hoje e como vai se manter nos EUA.'],['Vínculos','Pessoas, bens e compromissos que fazem você voltar.'],['Motivo e plano','Por que ir agora, roteiro, hospedagem, custos e o que muda na sua vida.'],['Histórico','Viagens, vistos, recusas anteriores e perguntas de segurança.'],['Documentos','O que você já tem e o que falta conseguir.']];
const PASSO=[['Você preenche','Pode parar e continuar depois, no celular ou no computador. Tudo é salvo sozinho.'],['Você envia a foto','Mostramos como tirar no padrão do visto americano.'],['Nós revisamos','Se faltar algo ou houver dúvida, avisamos por aqui.'],['Preenchemos o DS-160 oficial','Você confere tudo e assina antes do envio.']];
const explica=aberta=>`<details class="ficha como" ${aberta?'open':''}><summary><h2>${h('Para que serve este rascunho')}</h2></summary><p class="lead">${h('Este não é o DS-160 oficial. É o lugar onde você reúne as suas informações, organizadas, para a nossa equipe passar para o formulário oficial sem erros, rasuras ou dados faltando.')}</p>
 <h3>${h('O que vamos perguntar')}</h3><dl class="pede">${PEDE.map(([a,b])=>`<div><dt>${h(a)}</dt><dd>${h(b)}</dd></div>`).join('')}</dl>
 <h3>${h('Como funciona')}</h3><ol class="como4">${PASSO.map(([a,b])=>`<li><b>${h(a)}</b><span>${h(b)}</span></li>`).join('')}</ol>
 <p class="nota">${h('Responda sempre a verdade, igual aos seus documentos. Não sabe ou ficou em dúvida? Marque Tenho dúvida e siga em frente.')}</p><div class="linha"><button data-a="foto">${h('Ver como tirar a foto')}</button></div></details>`;

/* ── foto do visto: regras de travel.state.gov, com recorte feito no próprio aparelho ── */
const FT={im:null,z:1,x:.5,y:.5};
const OFI='https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos';
const molde=()=>`<svg class="molde" viewBox="0 0 460 340" role="img" aria-label="${h('Medidas da foto: cabeça entre 50% e 69% da altura e olhos entre 56% e 69%, contando de baixo para cima')}"><rect x="70" y="20" width="300" height="300" fill="#fff" stroke="#205B5B" stroke-width="2"/><clipPath id="mq"><rect x="71" y="21" width="298" height="298"/></clipPath><g clip-path="url(#mq)"><path d="M112 330c4-52 44-74 84-80h48c40 6 80 28 84 80z" fill="#205B5B"/><path d="M194 215h52v36c-10 16-42 16-52 0z" fill="#d9a483"/><path d="M152 134c0-60 30-84 68-84s68 24 68 84c0 24-4 44-8 58l-14-8H174l-14 8c-4-14-8-34-8-58z" fill="#4a3326"/><path d="M168 134c0-40 22-54 52-54s52 14 52 54c0 58-26 100-52 100s-52-42-52-100z" fill="#e8b897"/><path d="M168 130c6-30 24-44 46-46 28 0 50 12 58 46-14-10-30-26-44-34-14 14-38 24-60 34z" fill="#4a3326"/><g fill="#2b2320"><ellipse cx="199" cy="144" rx="5.5" ry="4"/><ellipse cx="241" cy="144" rx="5.5" ry="4"/></g><path d="M188 131q11-6 21 0M231 131q11-6 21 0" stroke="#4a3326" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M220 150v24q-6 4-7 0" stroke="#c08a68" stroke-width="2.4" fill="none"/><path d="M205 199h30" stroke="#a4604c" stroke-width="3.6" stroke-linecap="round"/></g>
 <g stroke="#b5741a" stroke-width="1.6" fill="none"><path d="M60 50H160M60 234H176M46 50V234M40 50h12M40 234h12"/><path stroke-dasharray="5 4" d="M186 144H396"/><path d="M394 144V320M388 144h12M388 320h12"/></g><g font-size="14" font-weight="600" fill="#5c3a08" text-anchor="middle"><text transform="translate(32 142) rotate(-90)">${h('Cabeça: 50 a 69%')}</text><text transform="translate(418 232) rotate(-90)">${h('Olhos: 56 a 69%')}</text></g></svg>`;
const guiaFoto=()=>`<div class="fotog"><p class="lead">${h('A foto entra no DS-160 oficial e precisa seguir o padrão do governo americano. Você pode tirar com o celular, se seguir estas regras.')}</p>
 <div class="duas">${molde()}<div><h2 class="sec">${h('O que o consulado exige')}</h2><ul class="lis"><li>${h('Colorida, tirada há menos de 6 meses.')}</li><li>${h('Fundo branco ou quase branco, liso e sem sombra.')}</li><li>${h('Rosto inteiro, de frente, olhando para a câmera.')}</li><li>${h('Expressão neutra, com os dois olhos abertos.')}</li><li>${h('Quadrada: 5 x 5 cm no papel, ou de 600 a 1200 pixels no digital.')}</li><li>${h('Arquivo JPEG de até 240 KB. O recorte abaixo já faz isso.')}</li></ul></div></div>
 <div class="duas"><div><h2 class="sec">${h('Não pode')}</h2><ul class="lis nao"><li>${h('Óculos, mesmo de grau.')}</li><li>${h('Boné, chapéu ou fone de ouvido.')}</li><li>${h('Uniforme. Use roupa do dia a dia.')}</li><li>${h('Filtro, retoque ou inteligência artificial que mude a aparência.')}</li><li>${h('Selfie, foto de documento, foto de corpo inteiro ou outra pessoa junto.')}</li></ul></div>
 <div><h2 class="sec">${h('Exceções')}</h2><ul class="lis neu"><li>${h('Lenço ou véu religioso de uso diário: pode, com o rosto todo visível e sem sombra.')}</li><li>${h('Óculos por motivo médico: só com declaração médica assinada. Fale com a gente antes.')}</li><li>${h('Aparelho auditivo de uso diário: pode.')}</li><li>${h('Bebê: deite sobre um lençol branco, com a cabeça apoiada, sozinho na foto e de olhos abertos.')}</li></ul></div></div>
 <h2 class="sec">${h('Como tirar com o celular')}</h2><ol class="como4"><li><b>${h('Fundo')}</b><span>${h('Fique a dois passos de uma parede branca, para não fazer sombra.')}</span></li><li><b>${h('Luz')}</b><span>${h('Fique de frente para uma janela, de dia. Não use flash.')}</span></li><li><b>${h('Distância')}</b><span>${h('Peça para outra pessoa tirar, a cerca de um metro e meio, com a câmera na altura dos seus olhos.')}</span></li><li><b>${h('Espaço')}</b><span>${h('Deixe sobra acima da cabeça e mostre os ombros. O recorte vem depois.')}</span></li></ol>
 <h2 class="sec">${h('Recortar no tamanho certo')}</h2><p class="dica">${h('A foto não sai do seu aparelho. O sistema só recorta e reduz, sem mudar a sua aparência.')}</p>
 <div class="corte"><label class="bt go">${h('Escolher foto')}<input type="file" id="ftarq" class="oculto" accept="image/*"></label><div id="ftbox" hidden><div class="quadro"><canvas id="ftc" width="900" height="900" tabindex="0" aria-label="${h('Arraste para posicionar. No teclado, use as setas.')}"></canvas><svg viewBox="0 0 100 100" aria-hidden="true"><rect y="31" width="100" height="13" fill="#E2AE53" opacity=".30"/><ellipse cx="50" cy="41" rx="22" ry="30" fill="none" stroke="#205B5B" stroke-width=".7" stroke-dasharray="2 1.4"/><path d="M30 11h40M30 71h40" stroke="#205B5B" stroke-width=".7"/></svg></div>
 <p class="dica">${h('Encaixe o topo do cabelo na linha de cima, o queixo na linha de baixo e os olhos na faixa amarela.')}</p><label class="c">${h('Zoom')}<input type="range" id="ftz" min="1" max="6" step="0.01" value="1"></label><p class="erro" id="fter" role="status"></p><div class="linha"><button data-a="ftgira">${h('Girar')}</button><button class="go" data-a="ftbaixa">${h('Baixar foto pronta')}</button>${navigator.canShare?`<button data-a="ftmanda" id="ftm">${h('Compartilhar')}</button>`:''}</div></div></div>
 <h2 class="sec">${h('Como enviar para a Saes')}</h2><ul class="lis neu"><li>${h('No WhatsApp, envie como documento. Como foto comum, o aplicativo diminui a qualidade.')}</li><li>${h('Por e-mail, mande como anexo e escreva o nome completo no assunto.')}</li><li>${h('Cada viajante precisa da própria foto, inclusive bebês.')}</li></ul>
 <div class="linha"><a class="bt" href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">${h('Abrir o WhatsApp da Saes')}</a><a class="bt" href="mailto:${esc(CONFIG.email)}?subject=${encodeURIComponent(t('Foto para o visto'))}">${h('Enviar por e-mail')}</a></div>
 <p class="p">${h('O consulado decide se aceita a foto e pode pedir outra. Alguns também pedem uma cópia impressa na entrevista.')} ${h('Fonte')}: <a href="${OFI}.html" target="_blank" rel="noopener">${h('regras oficiais')}</a>, <a href="${OFI}/photo-composition-template.html" target="_blank" rel="noopener">${h('medidas')}</a>, <a href="${OFI}/photo-examples.html" target="_blank" rel="noopener">${h('exemplos')}</a>.</p></div>`;
const ftLado=()=>Math.min(FT.im.width,FT.im.height)/FT.z;                    // lado do recorte, em pixels da foto original
function ftPrende(){const l=ftLado()/2,p=(v,t)=>Math.max(l/t,Math.min(1-l/t,v));FT.x=p(FT.x,FT.im.width);FT.y=p(FT.y,FT.im.height)}
function ftDesenha(c,n){const l=ftLado(),x=c.getContext('2d');c.width=c.height=n;x.imageSmoothingQuality='high';x.fillStyle='#fff';x.fillRect(0,0,n,n);x.drawImage(FT.im,FT.x*FT.im.width-l/2,FT.y*FT.im.height-l/2,l,l,0,0,n,n)}
function ftPinta(){const c=$('#ftc');if(!c||!FT.im)return;$('#ftbox').hidden=false;ftPrende();ftDesenha(c,900);$('#ftz').value=FT.z;$('#fter').textContent=ftLado()<600?t('A foto ficou pequena neste zoom. Aproxime a câmera ou use uma foto com mais resolução.'):''}
async function ftAbre(f){try{FT.im=await createImageBitmap(f,{imageOrientation:'from-image'});FT.z=1;FT.x=.5;FT.y=.45;ftPinta()}catch{pergunta(t('Não foi possível abrir'),t('Use uma foto em JPEG ou PNG. No iPhone, envie a foto original pelo WhatsApp e nós convertemos.'),[[t('Entendi'),null,'go']])}}
async function ftArquivo(){if(ftLado()<600)throw Object.assign(new Error('foto'),{cod:'foto'});const c=document.createElement('canvas');let n=Math.min(1200,Math.max(600,Math.round(ftLado()))),b=null;for(;;){ftDesenha(c,n);for(let q=.95;q>=.6;q-=.05){b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));if(b.size<=240000)break}if(b.size<=240000||n<=600)break;n=Math.max(600,Math.round(n*.85))}
 const nm=(cur?nomeR(cur):eu?.nome||'foto').normalize('NFD').replace(/[^\w ]/g,'').trim().replace(/\s+/g,'-');return new File([b],`foto-visto-${nm}.jpg`,{type:'image/jpeg'})}
function telaFoto(){tela='foto';mostra(`<div class="wrap"><button class="lk" data-a="casa">${h('Voltar')}</button><h1>${h('Sua foto')}</h1>${guiaFoto()}</div>`);ftPinta();scrollTo(0,0)}

/* ── documentos, orientação e treino da entrevista ── */
const li=(a,c='')=>`<ul class="lis ${c}">${a.map(x=>`<li>${h(x)}</li>`).join('')}</ul>`;
const TS='https://travel.state.gov/content/travel/en/us-visas/';
const rascunho=()=>cur||meus.find(aberto)||meus[0]||null;
function telaApoio(){tela='apoio';const r=rascunho(),D=r?.dados,meu=D?GUIA.itens(D).map(x=>x.k):[];
 mostra(`<div class="wrap apoio"><button class="lk" data-a="casa">${h('Voltar')}</button><h1>${h('Documentos e preparação')}</h1>
 <p class="lead">${h('Os documentos não convencem sozinhos. Eles confirmam a história que você conta no DS-160 e na entrevista. Aqui você aprende a escolher, organizar e apresentar cada um.')}</p>
 <nav class="ind">${[['a1','Por que levar'],['a2','A sua história'],['a3','Lista de documentos'],['a4','Como separar'],['a5','Se o seu caso é difícil'],['a6','Como melhorar as chances']].map(([i,n])=>`<button data-a="vai" data-v="${i}">${h(n)}</button>`).join('')}</nav>
 <section id="a1"><h2>${h('Por que levar documentos')}</h2><p>${h('Para visitante e estudante, a lei americana parte da ideia de que a pessoa quer ficar. Cabe a você mostrar que tem um motivo claro, dinheiro para a viagem e razões fortes para voltar.')}</p><p>${h('O oficial pode pedir provas do motivo da viagem, de que você vai voltar e de que consegue pagar. Ele também pode não pedir nada: a entrevista é curta e a conversa pesa muito.')}</p></section>
 <section id="a2"><h2>${h('A sua história em quatro respostas')}</h2><p>${h('Uma boa história responde a quatro perguntas. Para cada resposta, separe pelo menos um documento que confirme.')}</p><dl class="quatro">${GUIA.PERG.map(([a,b])=>`<div><dt>${h(a)}</dt><dd>${h(b)}</dd></div>`).join('')}</dl>
  <p class="nota">${h('Exemplo: "Sou técnica de enfermagem há quatro anos e tenho dez dias de férias em maio. Vou a Orlando com a minha irmã, com dinheiro que juntei em um ano. Volto no dia 16 porque meu plantão recomeça no dia 18." Cada frase tem um papel que prova: carteira de trabalho, aviso de férias, extrato e escala.')}</p></section>
 <section id="a3"><h2>${h('Lista de documentos')}</h2><p>${h(D?'Os marcados com "No seu caso" combinam com as respostas do seu rascunho.':'Comece um formulário para ver quais combinam com o seu caso.')}</p>${Object.entries(GUIA.G).map(([g,n])=>{const L=GUIA.I.filter(x=>x.g===g),q=L.filter(x=>meu.includes(x.k)).length;return`<details class="ficha gr" ${q?'open':''}><summary><h3>${h(n)}</h3>${q?`<span class="p">${h('{n} no seu caso',{n:q})}</span>`:''}</summary>${L.map(x=>`<div class="dcx ${meu.includes(x.k)?'seu':''}"><h4>${h(x.n)}${meu.includes(x.k)?` <span class="st enviado">${h('No seu caso')}</span>`:''}</h4><p><b>${h('Por que ajuda')}.</b> ${h(x.pq)}</p><p><b>${h('Como apresentar')}.</b> ${h(x.como)}</p></div>`).join('')}</details>`}).join('')}</section>
 <section id="a4"><h2>${h('Como separar e apresentar')}</h2><ol class="pastas">${GUIA.PASTAS.map(([a,b])=>`<li><b>${h(a)}</b><span>${h(b)}</span></li>`).join('')}</ol>${li(GUIA.COMO,'neu')}</section>
 <section id="a5"><h2>${h('Se o seu caso é difícil')}</h2><p>${h('Nenhum perfil está perdido, e nenhum documento garante o visto. O que funciona é encarar o ponto fraco com a verdade e mostrar o conjunto da sua vida.')}</p>${GUIA.PERFIL.map(([a,b])=>`<div class="dcx"><h4>${h(a)}</h4><p>${h(b)}</p></div>`).join('')}</section>
 <section id="a6"><h2>${h('Como melhorar as chances')}</h2><div class="duas"><div><h3>${h('Faça')}</h3>${li(GUIA.MELHORA)}</div><div><h3>${h('Nunca faça')}</h3>${li(GUIA.NUNCA,'nao')}</div></div><p class="nota">${h('Informação falsa ou documento falso pode impedir vistos para sempre. Se algo do passado preocupa você, conte para a nossa equipe antes.')}</p>
 <div class="linha"><button class="go" data-a="treino">${h('Treinar para a entrevista')}</button><button data-a="foto">${h('Ver como tirar a foto')}</button></div>
 <p class="p">${h('A decisão é sempre do oficial consular. Estas orientações não são aconselhamento jurídico.')} ${h('Fonte')}: <a href="${TS}tourism-visit/visitor.html" target="_blank" rel="noopener">${h('visto de visitante')}</a>, <a href="${TS}study/student-visa.html" target="_blank" rel="noopener">${h('visto de estudante')}</a>, <a href="${TS}visa-information-resources/visa-denials.html" target="_blank" rel="noopener">${h('recusas')}</a>.</p></section></div>`)}
/* treino: uma pergunta por vez, com o que o cliente escreveu no rascunho. As notas ficam só neste aparelho. */
const TR={i:0,ver:false,n:{},id:'',seg:0,tm:0,rec:null,url:''};
const trParar=()=>{clearInterval(TR.tm);TR.tm=0;try{speechSynthesis.cancel()}catch{}if(TR.rec){const r=TR.rec;TR.rec=null;try{r.stop()}catch{}}if(TR.url){URL.revokeObjectURL(TR.url);TR.url=''}};
const trLista=()=>GUIA.treino(rascunho()?.dados||{visa:'B2'});
function telaTreino(){tela='treino';const r=rascunho(),id='saes_treino_'+(r?.id||'geral');if(TR.id!==id){TR.id=id;TR.i=0;TR.ver=false;try{TR.n=JSON.parse(loja.g(id)||'{}')}catch{TR.n={}}}
 const L=trLista(),q=L[TR.i],bom=L.filter(x=>TR.n[x.k]==='ok').length,rev=L.filter(x=>TR.n[x.k]==='re');
 const corpo=q?`<section class="ficha tq"><p class="p">${h('Pergunta {a} de {b}',{a:TR.i+1,b:L.length})}</p><h2>${h(q.p)}</h2><p class="en" lang="en">${esc(q.en)}</p>
  <div class="linha"><button data-a="trouve" data-v="en">${h('Ouvir em inglês')}</button><button data-a="trouve" data-v="l">${h(lg==='es'?'Ouvir em espanhol':'Ouvir em português')}</button>${navigator.mediaDevices&&window.MediaRecorder?`<button data-a="trgrava" id="trg">${h('Gravar minha resposta')}</button>`:`<button data-a="trtempo">${h('Marcar o tempo')}</button>`}</div>
  <p id="trs" role="status" class="trs"></p><div id="trp"></div>
  ${TR.ver?`<div class="orient"><h3>${h('O que o oficial quer saber')}</h3><p>${h(q.quer)}</p><h3>${h('Evite')}</h3><p>${h(q.evite)}</p>${r&&q.seu(r.dados)?`<h3>${h('No seu rascunho está assim')}</h3><blockquote>${esc(q.seu(r.dados))}</blockquote>`:''}</div>`:`<button class="lk" data-a="trver">${h('Já respondi. Ver a orientação')}</button>`}
  <div class="linha tn"><button data-a="trnota" data-v="re">${h('Preciso treinar mais')}</button><button class="go" data-a="trnota" data-v="ok">${h('Respondi bem')}</button></div></section>`
 :`<section class="ficha"><h2>${h(rev.length?'Boa. Agora repita as que faltam':'Você respondeu bem a todas')}</h2><p>${h('{a} de {b} respostas boas.',{a:bom,b:L.length})}</p>${rev.map(x=>`<div class="ped"><span class="tx">${h(x.p)}</span><button data-a="trir" data-v="${x.k}">${h('Treinar')}</button></div>`).join('')}<div class="linha" style="margin-top:14px"><button class="go" data-a="trzera">${h('Começar de novo')}</button></div></section>`;
 mostra(`<div class="wrap treino"><button class="lk" data-a="casa">${h('Voltar')}</button><h1>${h('Treino para a entrevista')}</h1><p class="lead">${h('Leia ou ouça a pergunta e responda em voz alta, em até 30 segundos. Depois veja a orientação e dê a sua nota.')}</p>${r&&frase(r.dados)?`<details class="ficha"><summary><b>${h('Sua viagem em um minuto')}</b></summary><blockquote>${esc(frase(r.dados))}</blockquote><button data-a="trresumo">${h('Ouvir o resumo')}</button></details>`:''}<div class="prog"><i style="width:${Math.round(Object.keys(TR.n).filter(k=>L.some(x=>x.k===k)).length/L.length*100)}%"></i></div>${corpo}
 <section class="ficha"><h2>${h('Para ficar calmo no dia')}</h2>${li(GUIA.CALMA,'neu')}<p class="p">${h('Não decore frases. Saiba os fatos e conte com naturalidade, sempre com a verdade. A gravação e as notas ficam só neste aparelho.')}</p></section></div>`)}
function trTempo(){clearInterval(TR.tm);TR.seg=0;const f=()=>{const e=$('#trs');if(!e){clearInterval(TR.tm);return}e.textContent=t(TR.seg<=30?'{n} segundos':'{n} segundos. Tente ser mais breve.',{n:TR.seg});e.classList.toggle('mais',TR.seg>30);TR.seg++};f();TR.tm=setInterval(f,1000)}
const ATR={
 apoio(){history.pushState({v:'apoio'},'');telaApoio();scrollTo(0,0)},treino(){history.pushState({v:'treino'},'');trParar();telaTreino();scrollTo(0,0)},vai(b){document.getElementById(b.dataset.v)?.scrollIntoView({behavior:POUCO.matches?'auto':'smooth',block:'start'})},
 trouve(b){const q=trLista()[TR.i],en=b.dataset.v==='en';if(!window.speechSynthesis){aviso(t('Este navegador não lê em voz alta.'));return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(en?q.en:t(q.p));u.lang=en?'en-US':lg==='es'?'es-419':'pt-BR';u.rate=.95;speechSynthesis.speak(u)},
 trresumo(){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(frase(rascunho().dados));u.lang=lg==='es'?'es-419':'pt-BR';speechSynthesis.speak(u)},
 trver(){clearInterval(TR.tm);TR.ver=true;const p=TR.url;telaTreino();if(p)$('#trp').innerHTML=`<audio controls src="${p}"></audio>`},trtempo(){trTempo()},
 async trgrava(b){if(TR.rec){TR.rec.stop();return}let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch{aviso(t('Sem acesso ao microfone. Responda em voz alta e acompanhe o tempo.'));trTempo();return}
  const P=[],r=new MediaRecorder(st);TR.rec=r;r.ondataavailable=e=>P.push(e.data);r.onstop=()=>{st.getTracks().forEach(x=>x.stop());clearInterval(TR.tm);const dono=TR.rec===r;TR.rec=null;const g=$('#trg');if(!dono||!g)return;if(TR.url)URL.revokeObjectURL(TR.url);TR.url=URL.createObjectURL(new Blob(P,{type:r.mimeType}));$('#trp').innerHTML=`<audio controls src="${TR.url}"></audio>`;g.textContent=t('Gravar de novo')};r.start();b.textContent=t('Parar gravação');trTempo()},
 trnota(b){const L=trLista();TR.n[L[TR.i].k]=b.dataset.v;loja.s(TR.id,JSON.stringify(TR.n));trParar();TR.ver=false;TR.i=TR.so?L.length:TR.i+1;TR.so=false;telaTreino();scrollTo(0,0)},
 trir(b){trParar();TR.i=trLista().findIndex(x=>x.k===b.dataset.v);TR.so=true;TR.ver=false;telaTreino();scrollTo(0,0)},trzera(){TR.n={};loja.r(TR.id);TR.i=0;TR.so=false;telaTreino()}};
const preparo=()=>`<section class="ficha prepa"><h2>${h('Prepare-se para o consulado')}</h2><div class="tres"><button data-a="apoio"><b>${h('Documentos e preparação')}</b><span>${h('O que levar, por que ajuda e como organizar a pasta.')}</span></button><button data-a="treino"><b>${h('Treino para a entrevista')}</b><span>${h('Perguntas comuns do seu tipo de visto, com gravação e orientação.')}</span></button><button data-a="foto"><b>${h('Sua foto')}</b><span>${h('Regras oficiais e recorte no tamanho certo.')}</span></button></div></section>`;

/* ── cliente: início ── */
let meus=[],peds=[];
async function cliente(){tela='cliente';if(cur&&sinc!=='ok')await grava();cur=null;carregando();
 try{meus=await Dados.meus(eu.id);peds=await Dados.pedidos(meus.map(r=>r.id))}catch(e){falhou(e);if(!eu)return}pintaCliente()}
const nomeR=r=>[r.dados.giv,r.dados.sur].filter(Boolean).join(' ')||t('Sem nome ainda');
const aberto=r=>['editando','devolvido'].includes(r.situacao);
function pintaCliente(){const pa=peds.filter(p=>!p.feito);
 mostra(`<div class="wrap"><h1>${h('Olá, {n}',{n:eu.nome.split(' ')[0]||eu.email})}</h1>
 ${meus.length?'':explica(true)}
 ${pa.length||peds.length?`<section class="ficha"><h2>${h('Pedidos da equipe Saes')}</h2>${peds.map(p=>`<label class="ped ${p.feito?'ok':''}"><input type="checkbox" data-ped="${esc(p.id)}" ${p.feito?'checked':''}><span class="tx">${esc(p.texto)}</span></label>`).join('')}<p class="p">${h('Marque quando tiver respondido ou enviado.')}</p></section>`:''}
 ${meus.map(r=>{const s=DS.stats(r.dados),ed=aberto(r);return`<section class="ficha dest"><div class="linha"><div class="cresce"><h2>${esc(nomeR(r))}</h2><span class="p">${esc(r.visto)}, ${h(DS.VISA[r.visto].n)}</span></div><span class="st ${esc(r.situacao)}">${h(SIT[r.situacao])}</span></div>
  <div class="linha" style="margin:14px 0 8px"><span class="pct">${s.pct}%</span><span class="cresce">${h(s.pend.length?s.pend.length===1?'Falta 1 resposta':'Faltam {n} respostas':'Tudo preenchido',{n:s.pend.length})}</span></div><div class="prog"><i style="width:${s.pct}%"></i></div>
  <div class="linha" style="margin-top:16px"><button data-a="abrir" data-id="${esc(r.id)}">${h(ed?'Continuar preenchendo':'Ver respostas')}</button>${ed||r.visto==='F2'?'':''}${r.visto==='F1'?`<button data-a="fam" data-id="${esc(r.id)}" data-v="F2" style="background:none;color:#fff">${h('Adicionar cônjuge ou filho (F2)')}</button>`:r.visto==='B2'?`<button data-a="fam" data-id="${esc(r.id)}" data-v="B2" style="background:none;color:#fff">${h('Adicionar familiar')}</button>`:''}${r.situacao==='editando'&&meus.length>1?`<button class="lk" style="color:#fff;border:0;background:none" data-a="apagar" data-id="${esc(r.id)}">${h('Excluir')}</button>`:''}</div></section>`}).join('')}
 <h2 style="margin:30px 0 12px">${h(meus.length?'Começar outro formulário':'Qual visto você vai pedir?')}</h2><div class="vistos">${Object.entries(DS.VISA).map(([k,v])=>`<button data-a="novo" data-v="${k}"><b>${k}</b><strong>${h(v.n)}</strong><span>${h(v.p)}</span></button>`).join('')}</div>
 ${preparo()}
 ${meus.length?explica(false):''}
 <p class="p" style="margin-top:26px">${h('Cada viajante precisa do próprio formulário, inclusive crianças.')}</p>
 <p><a href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">${h('Falar com a Saes no WhatsApp')}</a></p></div>`)}

/* ── formulário ── */
const ICO={ok:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#55A891"/><path d="M5.8 10.2l2.8 2.8 5.6-6" stroke="#fff" stroke-width="2.2" fill="none"/></svg>',meio:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="#fff" stroke="#E2AE53" stroke-width="3"/><path d="M10 2a8 8 0 0 1 0 16z" fill="#E2AE53"/></svg>',no:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="#fff" stroke="#8b98a0" stroke-width="1.6"/></svg>'};
const lista=()=>[...DS.pages(cur.dados),{id:'fim',pt:'Revisar e enviar',t:''}];
const visto=p=>(cur.dados._s||{})[p.id];
const estado=p=>p.id==='fim'?'no':!DS.errors(p,cur.dados).length?(p.optPage&&p.optPage(cur.dados)&&!visto(p)?'no':'ok'):visto(p)?'meio':'no';
const NE={ok:'completa',meio:'com pendências',no:'não preenchida'};
const passos=()=>`<ol class="passos">${lista().map(p=>{const e=estado(p);return`<li><button data-a="ir" data-v="${p.id}" ${p.id===pag?'aria-current="step"':''}>${ICO[e]}<span>${h(p.pt)}</span><span class="en" hidden>${h(NE[e])}</span></button></li>`}).join('')}</ol>`;
const at=path=>{const p=path.split('.');let r=cur.dados;while(p.length>1)r=r[p.shift()];return[r,p[0]]};
const opt=(o,l=lg)=>{const[e,p]=o.split('=');return[e,p?tr(l,p):e]};
/* atalho no alto da página (ou de cada ficha): marca de uma vez tudo o que está no mesmo documento */
const temDoc=(f,r)=>f.doc&&DS.shown(f,r,cur.dados)&&!(f.na&&r[f.k+'_na']),dd=(f,r)=>DS.doDoc(f,r,cur.dados);
function blocoDoc(d,a,r,pre){const on=a.every(f=>dd(f,r)),id='dp-'+(pre||'p').replace(/\./g,'-')+d;return`<label class="docp ${on?'on':''}"><input type="checkbox" id="${id}" data-dp="${d}" data-pre="${pre}" ${on?'checked':''}><span><b>${h('Igual ao documento')}: ${h(DS.DOC[d])}</b><br>${h(on?'{n} perguntas resolvidas. A nossa equipe copia do documento.':'Marque e pule {n} perguntas. A nossa equipe copia do documento que você enviar.',{n:a.length})}<br><span class="p">${h('O que enviar')}: ${h(DS.DOCX[d].env)}</span></span></label>`}
/* campos de uma página ou ficha; o atalho do documento fica logo antes da primeira pergunta que ele resolve */
function campos(L,r,pre){const g={},ja={};L.forEach(f=>{if(temDoc(f,r))(g[f.doc]??=[]).push(f)});const cli=eu.papel!=='equipe';return L.map(f=>{const d=f.doc,n=d&&g[d]?.length||0,p=n>1&&!ja[d]&&g[d][0]===f,so=cli&&n>1&&dd(f,r);if(p)ja[d]=1;
 // resolvidas pelo documento: ficam recolhidas logo abaixo do atalho
 const rec=p&&cli?g[d].filter(x=>dd(x,r)):[];return(p?blocoDoc(d,g[d],r,pre)+(rec.length?`<details class="cmo rec"><summary>${h('Ver as {n} perguntas resolvidas ou responder alguma',{n:rec.length})}</summary>${rec.map(x=>campo(x,r,pre,1)).join('')}</details>`:''):'')+(so?'':campo(f,r,pre,n>1))}).join('')}
/* página "Documentos que vou enviar" */
function listaPapel(D){return DS.papeis(D).map(k=>{const on=!!(D._d||{})[k],q=DS.cobre(D,k).map(x=>t(x));return`<label class="docp ${on?'on':''}"><input type="checkbox" id="pap-${k}" data-pap="${k}" ${on?'checked':''}><span><b>${h(DS.DOC[k])}</b><br>${h('O que enviar')}: ${h(DS.DOCX[k].env)}${q.length?`<br><span class="p">${h('Resolve')}: ${esc(q.join(', '))}.</span>`:''}</span></label>`}).join('')}
/* resumo vivo do plano e dos custos, e a base da resposta na entrevista */
const dt=v=>v?new Date(v+'T12:00').toLocaleDateString(lg==='es'?'es':'pt-BR',{day:'numeric',month:'long'}):'';
const junta=a=>a.length>1?a.slice(0,-1).join(', ')+(lg==='es'?' y ':' e ')+a.at(-1):a[0]||'';
const din=(n,m)=>{try{return new Intl.NumberFormat(lg==='es'?'es':'pt-BR',{style:'currency',currency:m,maximumFractionDigits:0}).format(n)}catch{return n+' '+m}};
const ponto=x=>{x=String(x||'').trim();return x&&!/[.!?]$/.test(x)?x+'.':x};
function frase(D){const v=DS.viagem(D),c=[...new Set([...(D.xrot||[]),...(D.xhos||[])].map(x=>String(x.c||'').split(',')[0].trim()).filter(Boolean))],P=DS.PAGES.find(p=>p.id==='plano').f.find(f=>f.k==='xobj').opts,o=(D.xobj||[]).slice(0,3).map(k=>opt(P.find(z=>z.startsWith(k+'='))||k)[1]),hs=[...new Set((D.xhos||[]).map(x=>String(x.n||'').trim()).filter(Boolean))],L=[];
 if(c.length&&v.noites)L.push(t('Vou a {c}, de {a} a {b}.',{c:junta(c),a:dt(D.xpi),b:dt(D.xpv)}));if(o.length)L.push(t('Quero {o}.',{o:junta(o)}));if(hs.length)L.push(t('Vou ficar em: {h}.',{h:junta(hs)}));if(v.total)L.push(t('A viagem custa cerca de {v}.',{v:din(v.total,v.moeda)}));
 const pg={SELF:'Eu pago com o meu dinheiro.','OTHER PERSON':'Outra pessoa paga, e eu sei explicar por quê.','PRESENT EMPLOYER':'A empresa onde trabalho paga.'}[D.payer];if(pg&&v.total)L.push(t(pg));if(D.xpr)L.push(t('Por que volto')+': '+ponto(D.xpr));return L.join(' ')}
const ROT={gpas:'Passagens',ghos:'Hospedagem',gali:'Alimentação',gtra:'Transporte',gpsi:'Passeios',gcur:'Curso e taxas',gseg:'Seguro',gcom:'Compras',gvis:'Visto',gout:'Outros'};
function resumo(k,D){const v=DS.viagem(D),av=v.av.length?`<ul class="lis nao">${v.av.map(([m,o])=>`<li>${h(m,o)}</li>`).join('')}</ul>`:'',n=(a,b,c='')=>`<div class="${c}"><dt>${h(a)}</dt><dd>${esc(b)}</dd></div>`,fr=frase(D);
 return`<h2>${h(k==='custo'?'A conta da viagem':'O seu plano até aqui')}</h2><dl class="nums">${n('Duração',v.noites?t('{n} noites',{n:v.noites}):'?')}${k==='custo'?n('Custo total',v.total?din(v.total,v.moeda):'?')+n('Média por dia',v.dia?din(v.dia,v.moeda):'?')+n(v.saldo<0?'Falta':'Sobra',v.total&&v.tem?din(Math.abs(v.saldo),v.moeda):'?',v.saldo<0&&v.tem?'neg':''):n('Hospedagem',v.faltam?t('faltam {n} noites',{n:v.faltam}):(D.xhos||[]).some(x=>x.a&&x.b)?t('completa'):'?')}</dl>
 ${k==='custo'&&v.total?`<ul class="barras">${v.partes.map(([a,x])=>`<li><span>${h(ROT[a])}</span><i style="width:${Math.max(2,Math.round(x/Math.max(...v.partes.map(y=>y[1]))*100))}%"></i><b>${esc(din(x,v.moeda))}</b></li>`).join('')}</ul>`:''}${av}
 ${fr?`<h3>${h('Como contar na entrevista')}</h3><blockquote>${esc(fr)}</blockquote><p class="p">${h('Use só como base e conte com as suas palavras. Tudo precisa ser verdade.')}</p>`:''}`}
function campo(f,r,pre,curto){const D=cur.dados;if(!DS.shown(f,r,D))return'';const en=f.en&&f.en!==f.pt?`<span class="en" lang="en">${esc(f.en)}</span>`:'';
 if(f.t==='h')return`<h2 class="sec">${h(f.pt)}</h2>${f.tip?`<p class="dica">${h(f.tip)}</p>`:''}`;
 if(f.t==='calc')return`<section class="ficha resu" id="resumo" data-r="${f.k}" aria-live="polite">${resumo(f.k,D)}</section>`;if(f.t==='dlist')return listaPapel(D);
 const path=pre+f.k,id='f-'+path.replace(/\./g,'-'),tip=f.tip?`<p class="dica" id="${id}-d">${h(f.tip)}</p>`:'';
 if(f.t==='fix')return`<div class="q"><span class="t">${h(f.pt)}</span>${en}<p>${f.k==='purpose'?h(D.visa==='B2'?'Visitante temporário (B)':'Estudante acadêmico ou de idiomas (F)'):h(DS.VISA[D.visa].n)+' ('+D.visa+')'}</p></div>`;
 if(f.t==='rep'){const a=DS.rows(r,f),m=f.min||1;return`<div class="q"><span class="t">${h(f.pt)}</span>${en}${tip}${a.map((x,i)=>`<div class="it"><header><span>${i+1}</span>${a.length>m?`<button type="button" class="lk" data-a="tira" data-p="${path}" data-i="${i}">${h('Remover')}</button>`:''}</header>${campos(f.fields,x,`${path}.${i}.`)}</div>`).join('')}${a.length<(f.max||20)?`<button type="button" data-a="mais" data-p="${path}">${h('Adicionar outro')}</button>`:''}</div>`}
 const v=r[f.k]??'',na=f.na&&r[f.k+'_na'],dc=dd(f,r)&&!na,tv=dc&&eu.papel!=='equipe',m=erros?DS.check(f,r,D):'',du=(D._q||{})[path],b=`id="${id}" data-p="${path}" aria-describedby="${id}-e${f.tip?` ${id}-d`:''}" ${tv?'disabled':''}`;let c='';
 if(f.t==='conf')return`<div class="q ${m?'ruim':''}" data-c="${path}"><label class="cb conf"><input type="checkbox" ${b} data-cf ${v==='YES'?'checked':''}><span>${h(f.pt)}</span></label><div class="erro" id="${id}-e">${m?h(m):''}</div></div>`;
 const ops=(L,vz)=>`<option value="">${h(vz||'Escolha')}</option>`+L.map(([k,n])=>`<option value="${esc(k)}" ${v===k?'selected':''}>${esc(n)}</option>`).join('');
 if(f.t==='yn')c=`<div class="op" role="radiogroup" aria-label="${h(f.pt)}">${[['YES','Sim'],['NO','Não']].map(([o,n],i)=>`<label><input type="radio" name="${id}" id="${id}${i?'-n':''}" data-p="${path}" value="${o}" ${v===o?'checked':''}>${h(n)}</label>`).join('')}</div>`;
 else if(f.t==='sel')c=`<select ${b}>${ops(f.opts.map(o=>opt(o)))}</select>`;
 else if(f.t==='country'){const L=DS.PAIS.map(k=>[k,pais(k)]).sort((x,y)=>x[1].localeCompare(y[1],lg));const topo=(lg==='es'?['CO','MX','PE','AR','EC','US','BR']:['BR','US','PT']).map(k=>[k,pais(k)]);c=`<select ${b}>${ops(topo.concat(L.filter(x=>!topo.some(y=>y[0]===x[0]))))}</select>`}
 else if(f.t==='area')c=`<textarea ${b} maxlength="2000">${esc(v)}</textarea>`;
 else if(f.t==='multi')c=`<div class="op">${f.opts.map(o=>{const[k,n]=opt(o);return`<label><input type="checkbox" id="${id}-${k}" data-m="${path}" value="${k}" ${(v||[]).includes(k)?'checked':''}>${esc(n)}</label>`}).join('')}</div>`;
 else if(f.t==='docs'){let g='';c=DS.docl(f,D).map(([k,n,x])=>{const cab=x&&x.g!==g?`<h3 class="dg">${h(GUIA.G[g=x.g])}</h3>`:'';return`${cab}<div class="doc"><div><label for="${id}-${k}">${h(n)}</label>${x?`<p class="dica">${h(x.pq)}</p><details class="cmo"><summary>${h('Como apresentar')}</summary><p>${h(x.como)}</p></details>`:''}</div><select id="${id}-${k}" data-d="${k}" data-k="${path}">${[['','Escolha'],['HAVE','Já tenho'],['WILL','Vou providenciar'],['NO','Não tenho']].map(([k2,n2])=>`<option value="${k2}" ${(v[k]||'')===k2?'selected':''}>${h(n2)}</option>`).join('')}</select></div>`}).join('')}
 else c=`<input ${b} type="${f.t==='date'?'date':f.kind==='mail'?'email':f.kind==='phone'?'tel':'text'}" ${f.t==='date'?'min="1900-01-01" max="2099-12-31"':'maxlength="140"'} ${f.t==='num'?'inputmode="numeric"':''} autocomplete="off" value="${esc(v)}" ${na?'disabled':''}>`;
 const op=(f.opt||f.optw&&f.optw(r))&&!/opcional/.test(f.pt)?` <span class="p">(${h('opcional')})</span>`:'';
 return`<div class="q ${m?'ruim':''} ${du?'duv':''} ${dc?'doq':''} ${f.cola?.(r)?'cola':''}" data-c="${path}">${['yn','multi','docs'].includes(f.t)?`<span class="t">${h(f.pt)}${op}</span>`:`<label class="t" for="${id}">${h(f.pt)}${op}</label>`}${en}${c}${tip}<div class="erro" id="${id}-e">${m?h(m):''}</div>
 <div class="pe">${f.na?`<label class="na"><input type="checkbox" id="${id}-na" data-na="${path}" ${na?'checked':''}>${h(NAS[f.na])}</label>`:''}${f.doc&&!na?`<label class="na dcm"><input type="checkbox" id="${id}-doc" data-doc="${path}" ${dc?'checked':''}>${h('Igual ao documento')}${curto?'':': '+h(DS.DOC[f.doc])}</label>`:''}<label class="dv"><input type="checkbox" id="${id}-dv" data-dv="${path}" ${du?'checked':''}>${h('Tenho dúvida')}</label></div></div>`}
function formulario(mantem){tela='form';if(pag==='plano'&&!mantem)DS.prep(cur.dados);const L=lista();let i=L.findIndex(p=>p.id===pag);if(i<0){i=0;pag=L[0].id}const p=L[i],s=DS.stats(cur.dados),foco=mantem&&document.activeElement?.id,y=scrollY;
 const corpo=p.id==='fim'?fim(s):`${p.note?`<div class="nota">${h(p.note)}</div>`:''}${p.optPage&&p.optPage(cur.dados)?`<div class="nota">${h('Página opcional para dependentes. Preencha se puder.')}</div>`:''}${p.id==='foto'?guiaFoto():p.id==='extra'?`<p><button data-a="apoio">${h('Ver como organizar e apresentar')}</button></p>`:''}<form autocomplete="off">${campos(p.f,cur.dados,'')}</form>`;
 mostra(`<div class="prog mini" role="progressbar" aria-valuenow="${s.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${h('Preenchido')}"><i style="width:${s.pct}%"></i></div><div class="fgrid"><nav class="lado" aria-label="${h('Páginas')}"><p style="margin:0 10px 10px"><b class="pct" style="font-size:32px;color:var(--verde)">${s.pct}%</b><br><span class="p">${esc(nomeR(cur))}, ${esc(cur.visto)}</span></p>${blocoArq()}${passos()}</nav>
 <main class="fm"><h1>${h(p.pt)}</h1><p class="sub">${h('Página {a} de {b}',{a:i+1,b:L.length})}${p.t?`. DS-160: ${esc(p.t)}`:''}</p>${corpo}</main></div>
 <footer class="rod"><button data-a="${i?'ant':'casa'}">${h(i?'Voltar':'Sair do formulário')}</button><button class="mn" data-a="menu">${s.pct}%</button>${p.id==='fim'?'':`<button class="go" data-a="prox">${h('Avançar')}</button>`}</footer>`);
 if(p.id==='foto')ftPinta();
 if(mantem){scrollTo(0,y);if(foco)document.getElementById(foco)?.focus({preventScroll:true})}else scrollTo(0,0);
 const n=$('nav.lado'),on=n?.querySelector('[aria-current]');if(on)n.scrollTop=on.offsetTop-220}
const listaDoc=(D,eq)=>{const L=Object.entries(DS.porDoc(D));return L.length?`<section class="ficha ldoc"><h2>${h(eq?'Copiar dos documentos':'Documentos que faltam nos enviar')}</h2><p class="p">${h(eq?'O cliente marcou estas respostas como iguais ao documento. Confira o papel e preencha.':'Você marcou respostas iguais a estes documentos. Envie uma foto nítida ou PDF de cada um pelo canal em que já fala com a Saes.')}</p>${L.map(([k,a])=>`<div class="ped"><div class="tx"><b>${h(DS.DOC[k])}</b><br><span class="p">${[...new Set(a.map(x=>t(x.f.pt)))].map(esc).join('; ')}</span></div>${eq?'':`<button data-a="ir" data-v="${a[0].p.id}">${h('Ver')}</button>`}</div>`).join('')}</section>`:''};
function fim(s){const g={};s.pend.forEach(x=>(g[x.p.id]??={p:x.p,n:[]}).n.push(x));const c=DS.coherence(cur.dados);
 return`<section class="ficha"><h2>${h(s.pend.length?'Ainda falta':'Tudo preenchido')}</h2>${s.pend.length?Object.values(g).map(x=>`<div class="ped"><div class="tx"><b>${h(x.p.pt)}</b><br><span class="p">${x.n.slice(0,4).map(y=>h(y.f.pt)).join('; ')}${x.n.length>4?` ${h('e mais {n}',{n:x.n.length-4})}`:''}</span></div><button data-a="falta" data-v="${x.p.id}">${h('Completar')}</button></div>`).join(''):`<p>${h('Confira as respostas pelo menu e envie para a nossa equipe.')}</p>`}</section>
 ${listaDoc(cur.dados)}
 ${s.duv.length?`<div class="nota">${h('Você marcou dúvida em {n} pergunta(s). A equipe vai ajudar com elas.',{n:s.duv.length})}</div>`:''}
 ${c.length?`<section class="ficha"><h2>${h('Vale conferir')}</h2>${c.map(x=>`<div class="ped"><span class="tx">${h(x.m)}</span>${x.p==='sign'?'':`<button data-a="ir" data-v="${x.p}">${h('Ver')}</button>`}</div>`).join('')}</section>`:''}
 ${eu.papel==='equipe'?`<button class="go" data-a="detalhe" data-id="${esc(cur.id)}">${h('Voltar ao painel do cliente')}</button>`:`<button class="go" data-a="enviar">${h('Enviar para a Saes')}</button><p class="p">${h('Depois de enviar, você só altera se a equipe devolver para ajuste.')}</p>`}<p>${btPDF()}</p>`}
function ir(id,push=true){erros=false;(cur.dados._s??={})[pag]=1;mudou();pag=id;erros=!!visto({id});if(push)history.pushState({v:'form',id:cur.id,p:id},'');formulario()}
const anda=n=>{const L=lista(),i=L.findIndex(p=>p.id===pag);ir(L[Math.max(0,Math.min(L.length-1,i+n))].id)};
function comeca(r){abre(r);const L=lista();pag=(L.find(p=>p.id!=='fim'&&!visto(p))||L.find(p=>p.id!=='fim'&&DS.errors(p,r.dados).length)||L[L.length-1]).id;erros=!!visto({id:pag});history.pushState({v:'form',id:r.id,p:pag},'');formulario()}

/* ── respostas no formato do DS-160 ── */
const ofi=(f,l,D)=>DS.doDoc(f,l,D)&&!(f.na&&l[f.k+'_na'])?`${t('Copiar do documento')}: ${t(DS.DOC[f.doc])}`:DS.official(f,l,D);
function respostas(r,copia){const D=r.dados,q=D._q||{};let out='';
 for(const p of DS.pages(D)){out+=`<section class="ficha"><h2>${esc(p.t)}</h2><p class="p">${h(p.pt)}</p><dl style="margin:8px 0 0">`;let ant='';
  DS.walk(p.f.flatMap(f=>f.t==='fix'?[{...f,t:'fixo'}]:[f]),D,D,(f,l,path)=>{const s=path.split('.');if(s.length>1){const g=s.slice(0,-1).join('.');if(g!==ant){ant=g;const pf=p.f.find(x=>x.k===s[0]);out+=`<div class="rs"><div class="cab">${esc(pf?.en||'')} ${+s[1]+1}</div></div>`}}
   const fx=f.t==='fixo';let v=fx?f.val(D):f.t==='docs'?DS.docl(f,D).map(([i,d])=>`${t(d)}: ${t({HAVE:'Já tenho',WILL:'Vou providenciar',NO:'Não tenho'}[(l[f.k]||{})[i]]||'Sem resposta')}`).join('\n'):f.t==='multi'?(l[f.k]||[]).map(k=>opt(f.opts.find(o=>o.startsWith(k+'='))||k)[1]).join(', '):ofi(f,l,D);
   const m=fx?'':DS.check(f,l,D),e=!v;if(e&&!m)return;
   out+=`<div class="rs"><dt>${esc(f.en||t(f.pt))}${q[path]?` <span class="st enviado">${h('Tem dúvida')}</span>`:''}</dt><dd class="${m?'f':''}" style="white-space:pre-line">${e?h('Sem resposta'):esc(v)}${m&&!e?`<br><span class="erro p">${h(m)}</span>`:''}</dd>${copia&&!e&&!p.extra&&f.t!=='conf'&&!DS.doDoc(f,l,D)?`<button data-a="copiar" data-v="${esc(v)}">${h('Copiar')}</button>`:''}</div>`});
  out+='</dl></section>'}
 return out}
/* PDF: folha própria, com a marca d'água do projeto de invoices repetida em todas as páginas */
async function pdf(r){document.getElementById('folha')?.remove();const D=r.dados,s=DS.stats(D),q=D._q||{},o=document.createElement('div');o.id='folha';let c='';
 for(const p of DS.pages(D)){let L='',ant='';DS.walk(p.f.flatMap(f=>f.t==='fix'?[{...f,t:'fixo'}]:[f]),D,D,(f,l,path)=>{const fx=f.t==='fixo',m=fx?'':DS.check(f,l,D);
   let v=fx?f.val(D):f.t==='docs'?DS.docl(f,D).map(([i,d])=>`${t(d)}: ${t({HAVE:'Já tenho',WILL:'Vou providenciar',NO:'Não tenho'}[(l[f.k]||{})[i]]||'Sem resposta')}`).join('\n'):f.t==='multi'?(l[f.k]||[]).map(k=>opt(f.opts.find(z=>z.startsWith(k+'='))||k)[1]).join(', '):ofi(f,l,D);if(!v&&!m)return;
   const g=path.split('.');if(g.length>1){const k=g.slice(0,-1).join('.');if(k!==ant){ant=k;const pf=p.f.find(z=>z.k===g[0]);L+=`<div class="gr">${esc(pf?.en||'')} ${+g[1]+1}</div>`}}
   L+=`<div class="ln"><span><b>${esc(f.en||t(f.pt))}</b><i>${h(f.pt)}</i></span><span class="${v?'':'vz'}">${v?esc(v):h('Sem resposta')}${q[path]?` <em>${h('Tem dúvida')}</em>`:''}</span></div>`});
  if(L)c+=`<h2>${esc(p.t)}<small>${h(p.pt)}</small></h2>${L}`}
 o.innerHTML=`<div class="mede"><header>${logo()}<div><h1>${esc(nomeR(r))}</h1><p>${esc(r.visto)}, ${h(DS.VISA[r.visto].n)}. ${h('Preenchido')}: ${s.pct}%. ${new Date().toLocaleDateString(lg==='es'?'es':'pt-BR')}</p></div></header><p class="av">${h('Rascunho para uso da Saes Professional Services. Não é o DS-160 oficial.')}</p>${c}</div>`;
 document.body.append(o);await document.fonts?.ready;await Promise.all([...o.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));
 // monta as páginas A4 uma a uma: título nunca fica sozinho no fim, e o fundo cobre a folha inteira
 const md=o.querySelector('.mede'),mm=md.offsetWidth/180,H=(297-17-17)*mm,B=[...md.children],alt=B.map(b=>b.getBoundingClientRect().height),pgs=[[]];let y=0;B.forEach((b,i)=>{const ti=b.matches('h2,.gr'),pr=ti?alt[i]+(alt[i+1]||0)+(B[i+1]?.matches('.gr')?alt[i+2]||0:0):alt[i];if(y+pr>H&&y){pgs.push([]);y=0}pgs.at(-1).push(b);y+=alt[i]});
 o.replaceChildren(...pgs.map((l,i)=>{const g=document.createElement('div');g.className='pg';g.innerHTML='<img class="fundo" src="img/marca-dagua.jpg" alt=""><div class="ct"></div><footer><span>Saes Professional Services</span><span></span></footer>';g.querySelector('.ct').append(...l);g.querySelector('footer span+span').textContent=`${i+1} / ${pgs.length}`;return g}));
 await Promise.all([...o.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));const tt=document.title;document.title=nomeArq(r).replace('.json','');const fim=()=>{o.remove();document.title=tt;removeEventListener('afterprint',fim)};addEventListener('afterprint',fim);if(window.__semPrint)return;print()}
const btPDF=()=>`<button data-a="imprimir" class="np">${h('Gerar PDF com as respostas')}</button>`;
function leitura(r){lido=r;tela='leitura';cur=null;mostra(`<div class="wrap"><button class="lk np" data-a="casa">${h('Voltar')}</button><h1>${esc(nomeR(r))}</h1><div class="nota">${h('Este rascunho está com a equipe Saes. Se precisar mudar algo, fale com a gente.')}</div>${btPDF()}${respostas(r)}</div>`);scrollTo(0,0)}

/* ── equipe ── */
let todos=[],filtro='todos',busca='',det=null,guia='pend',nota='',dped=[];
const FIL={todos:['Clientes',()=>1],incompletos:['Incompletos',(r,s)=>s.pct<100],enviados:['Para revisar',r=>r.situacao==='enviado'],duvidas:['Com dúvidas',(r,s)=>s.duv.length>0],parados:['Parados há 7 dias',r=>aberto(r)&&Date.now()-new Date(r.em)>6048e5]};
async function painel(){tela='painel';if(cur&&sinc!=='ok')await grava();cur=null;if(!todos.length)carregando();try{todos=await Dados.todos()}catch(e){falhou(e);if(!eu)return}pintaPainel()}
function pintaPainel(){const L=todos.map(r=>({r,s:DS.stats(r.dados)})),q=busca.toLowerCase(),V=L.filter(x=>FIL[filtro][1](x.r,x.s)&&(!q||(nomeR(x.r)+' '+x.r.cliente?.nome+' '+x.r.cliente?.email+' '+x.r.visto).toLowerCase().includes(q)));
 mostra(`<div class="wrap"><h1>${h('Rascunhos dos clientes')}</h1><div class="nums">${Object.entries(FIL).map(([k,[n,f]])=>`<button data-a="filtro" data-v="${k}" aria-pressed="${k===filtro}"><b>${L.filter(x=>f(x.r,x.s)).length}</b>${h(n)}</button>`).join('')}</div>
 <input type="search" id="busca" value="${esc(busca)}" placeholder="${h('Buscar por nome, e-mail ou visto')}" aria-label="${h('Buscar por nome, e-mail ou visto')}" style="width:100%;max-width:440px;margin-bottom:14px">
 ${V.length?`<table class="tab"><thead><tr>${['Cliente','Visto','Preenchido','Pendências','Situação','Última alteração'].map(x=>`<th>${h(x)}</th>`).join('')}</tr></thead><tbody>${V.map(({r,s})=>`<tr data-a="detalhe" data-id="${esc(r.id)}"><td><button class="lk">${esc(nomeR(r))}</button><br><span class="p">${esc(r.cliente?.email||'')}</span></td><td data-l="${h('Visto')}">${esc(r.visto)}</td><td data-l="${h('Preenchido')}"><span class="prog"><i style="width:${s.pct}%"></i></span>${s.pct}%</td><td data-l="${h('Pendências')}">${s.pend.length}${s.duv.length?` <span class="st enviado">${h('{n} dúvida(s)',{n:s.duv.length})}</span>`:''}</td><td><span class="st ${esc(r.situacao)}">${h(SIT[r.situacao])}</span></td><td data-l="${h('Última alteração')}">${quando(r.em)}</td></tr>`).join('')}</tbody></table>`:`<p class="car">${h(todos.length?'Nenhum cliente neste filtro.':'Nenhum cliente começou ainda. Envie o link do sistema para o primeiro.')}</p>`}</div>`)}
async function detalhe(id,g){if(cur&&sinc!=='ok')await grava();cur=null;tela='detalhe';if(g)guia=g;try{[det,nota,dped]=await Promise.all([Dados.um(id),Dados.nota(id),Dados.pedidos([id])])}catch(e){falhou(e);return}pintaDet();scrollTo(0,0)}
function mensagem(r,s){const l=r.cliente?.idioma||'pt',x=(a,o)=>tr(l,a,o),g={};s.pend.forEach(y=>(g[y.p.id]??={p:y.p,n:new Set()}).n.add(x(y.f.pt)));
 return x('Olá, {n}! Aqui é da Saes Professional Services.',{n:(r.cliente?.nome||'').split(' ')[0]})+'\n\n'+(s.pend.length?x('Para seguir com o seu DS-160, faltam estas informações:')+'\n\n'+Object.values(g).map(y=>`*${x(y.p.pt)}*\n${[...y.n].slice(0,12).map(z=>'- '+z).join('\n')}${y.n.size>12?'\n- '+x('e mais {n}',{n:y.n.size-12}):''}`).join('\n\n')+'\n\n'+x('Você pode completar no sistema, com o seu e-mail e senha.')+(Dados.nuvem?'\n'+location.origin+location.pathname:''):x('Recebemos todas as informações do seu rascunho. Obrigado!'))}
/* transforma a dica da equipe em pedido educado, no idioma do cliente */
function paraCliente(a,b){const l=det.cliente?.idioma||'pt',es=l==='es';if(b)return(es?'Por favor, envíe: ':'Por favor, envie: ')+tr(l,b);
 const m=tr(l,a).match(es?/\b[Pp]ida ([^.]*)/:/(?:^|[ :])[Pp]eça ([^.]*)/);return m?(es?'Por favor, envíe ':'Por favor, envie ')+m[1].replace(es?/ del cliente| al cliente.*/g:/ do cliente| ao cliente.*/g,'')+'.':''}
function pintaDet(){const r=det,D=r.dados,s=DS.stats(D),co=DS.coherence(D),di=DS.staffTips(D),G={pend:['Pendências',s.pend.length],dicas:['O que pedir',di.length],resp:['Respostas do DS-160'],pedidos:['Pedidos ao cliente',dped.filter(p=>!p.feito).length],notas:['Notas internas']};let c='';
 if(guia==='pend'){const g={};s.pend.forEach(x=>(g[x.p.id]??={p:x.p,n:[]}).n.push(x));
  c=`${listaDoc(D,1)}${co.length?`<section class="ficha"><h2>${h('Alertas')}</h2>${co.map(x=>`<div class="ped"><span class="tx">${h(x.m)}</span></div>`).join('')}</section>`:''}
  ${s.duv.length?`<section class="ficha"><h2>${h('Dúvidas marcadas pelo cliente')}</h2>${s.duv.map(k=>{let q='';for(const p of DS.pages(D))DS.walk(p.f,D,D,(f,_,pa)=>{if(pa===k)q=`<b>${h(p.pt)}</b><br>${h(f.pt)}`});return q&&`<div class="ped"><span class="tx">${q}</span></div>`}).join('')}</section>`:''}
  <section class="ficha"><h2>${h(s.pend.length?'Falta preencher':'Tudo preenchido')}</h2>${Object.values(g).map(x=>`<div class="ped"><div class="tx"><b>${h(x.p.pt)}</b> <span class="p">${x.n.length}</span><br><span class="p">${[...new Set(x.n.map(y=>t(y.f.pt)))].map(esc).join('; ')}</span></div></div>`).join('')}</section>
  <section class="ficha"><h2>${h('Mensagem pronta para o cliente')}</h2><p class="p">${h('Escrita no idioma do cliente. Revise antes de enviar.')}</p><textarea class="msg" id="msg" aria-label="${h('Mensagem pronta para o cliente')}">${esc(mensagem(r,s))}</textarea><div class="linha" style="margin-top:10px"><button class="go" data-a="copmsg">${h('Copiar mensagem')}</button><button data-a="msgped">${h('Enviar como pedido no sistema')}</button></div></section>`}
 else if(guia==='dicas')c=`<section class="ficha"><h2>${h('O que pedir a este cliente')}</h2><p class="p">${h('Sugestões geradas pelas respostas. Não substituem a avaliação de um advogado de imigração.')}</p>${di.map(x=>{const[a,b]=x.x.split('§'),tx=t(a)+(b?t(b):''),pc=paraCliente(a,b);return`<div class="dic n${x.lv}"><b>${h(x.g)}</b><span>${esc(tx)}</span>${pc?`<button data-a="dped" data-v="${esc(pc)}" class="np">${h('Pedir')}</button>`:'<span></span>'}<span class="p">${h(x.y)}</span></div>`}).join('')}</section>`;
 else if(guia==='resp')c=`<div class="linha np"><button data-a="editar">${h('Abrir formulário e editar')}</button>${btPDF()}</div><p class="p">${h('Na ordem do DS-160, em inglês, maiúsculas e sem acento. Textos livres ficam como o cliente escreveu: traduza antes de copiar.')}</p>${respostas(r,true)}`;
 else if(guia==='pedidos')c=`<section class="ficha"><h2>${h('Pedidos ao cliente')}</h2><p class="p">${h('O cliente vê estes pedidos assim que entra no sistema.')}</p><form data-f="pedir"><label class="c">${h('Novo pedido')}<textarea id="np" required maxlength="1000"></textarea></label><button class="go">${h('Adicionar pedido')}</button></form><div style="margin-top:16px">${dped.map(p=>`<div class="ped ${p.feito?'ok':''}"><span class="tx">${esc(p.texto)}</span><span class="p">${h(p.feito?'Respondido':'Aguardando')}</span><button class="lk" data-a="tiraped" data-id="${esc(p.id)}">${h('Remover')}</button></div>`).join('')||`<p class="p">${h('Nenhum pedido ainda.')}</p>`}</div></section>`;
 else c=`<section class="ficha"><h2>${h('Notas internas')}</h2><p class="p">${h('Só a equipe vê estas notas.')}</p><textarea class="msg" id="nota" maxlength="8000" aria-label="${h('Notas internas')}">${esc(nota)}</textarea><button class="go" data-a="salvanota">${h('Salvar notas')}</button></section>`;
 mostra(`<div class="wrap"><button class="lk np" data-a="casa">${h('Todos os clientes')}</button><div class="linha"><div class="cresce"><h1>${esc(nomeR(r))}</h1><p class="p">${esc(r.visto)}, ${h(DS.VISA[r.visto].n)}. ${esc(r.cliente?.nome||'')}, ${esc(r.cliente?.email||'')}. ${h('Última alteração')}: ${quando(r.em)}</p></div><span class="pct" style="color:var(--verde)">${s.pct}%</span></div><div class="prog"><i style="width:${s.pct}%"></i></div>
 <div class="linha np" style="margin-top:14px"><label for="sit">${h('Situação')}</label><select id="sit">${Object.entries(SIT).map(([k,n])=>`<option value="${k}" ${k===r.situacao?'selected':''}>${h(n)}</option>`).join('')}</select><span class="cresce p">${h(aberto(r)?'O cliente pode editar.':'O cliente não pode editar.')}</span><button class="lk" data-a="baixar">${h('Baixar cópia')}</button><button class="lk" style="color:var(--erro)" data-a="apagar" data-id="${esc(r.id)}">${h('Excluir')}</button></div>
 <div class="guias" role="tablist">${Object.entries(G).map(([k,[n,q]])=>`<button role="tab" aria-selected="${k===guia}" data-a="guia" data-v="${k}">${h(n)}${q?` (${q})`:''}</button>`).join('')}</div>${c}</div>`)}
const copiar=async v=>{try{await navigator.clipboard.writeText(v);aviso(t('Copiado'))}catch{aviso(t('Não foi possível copiar. Selecione o texto e copie.'))}};

/* ── ações ── */
const redesenha=()=>({entrada,cliente:pintaCliente,form:()=>formulario(true),painel:pintaPainel,detalhe:pintaDet,leitura:casa,foto:telaFoto,apoio:telaApoio,treino:telaTreino}[tela]||inicioTxt)();
const inicioTxt=()=>{Espera.idioma(lg);const b=$('.barra');if(b)b.innerHTML=btIdi();const s=$('.intro [data-a=pular]');if(s)s.textContent=t('Pular abertura');const f=$('.intro .vfull');if(f)f.textContent=t('Versão full da animação');const p=$('.intro p');if(p)p.textContent=t(LEG[p.dataset.i])};
const A={
 async full(){if(cur&&sinc!=='ok')await grava();cur=null;fecharCena();kP=0;light=false;inicio(true,!tela)},
 idioma(b){if(b.dataset.v===lg)return;lg=b.dataset.v;virou='idioma';loja.s('saes_idioma',lg);document.documentElement.lang=lg==='es'?'es':'pt-BR';if(eu)Dados.idioma(eu.id,lg).catch(()=>{});const v=['em','em2','pw','pw2','nm','msg','nota','np'].map(i=>[i,document.getElementById(i)?.value]);redesenha();virou='';v.forEach(([i,x])=>{const e=document.getElementById(i);if(e&&x&&i!=='msg')e.value=x});$(`.idioma [data-v=${lg}]`)?.focus({preventScroll:true})},
 foto(){history.pushState({v:'foto'},'');telaFoto()},
 async ftgira(){const c=document.createElement('canvas');c.width=FT.im.height;c.height=FT.im.width;const x=c.getContext('2d');x.translate(c.width,0);x.rotate(Math.PI/2);x.drawImage(FT.im,0,0);FT.im=await createImageBitmap(c);FT.x=.5;FT.y=.45;ftPinta()},
 async ftbaixa(){let f;try{f=await ftArquivo()}catch{ftPinta();return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3);aviso(t('Foto salva. Agora envie para a Saes.'))},
 async ftmanda(){let f;try{f=await ftArquivo()}catch{ftPinta();return}if(!navigator.canShare({files:[f]})){await A.ftbaixa();return}try{await navigator.share({files:[f]})}catch{}},
 pular(){if(ani)ani.skip();else if(!tela){Espera.sai(true);if(eu){abrePortal();return}kP=1;entrada()}},modo(b){const v=b.dataset.v;if(v===modo)return;modo=v;const de=pP,para=v==='equipe'?1:0;acorda();document.querySelectorAll('.err').forEach(e=>e.textContent='');tween(1050,x=>pP=mis(de,para,x),()=>{if(aba!=='entrar'){aba='entrar';entrada()}if(!estreita())$(`.lado[data-l=${modo}] input`)?.focus({preventScroll:true})})},async rever(){if(cur&&sinc!=='ok')await grava();cur=null;fecharCena();kP=0;destino='NY';light=true;inicio(true)},aba(b){aba=b.dataset.v;entrada()},
 async demo(b){await entrou(await Dados.entrar(b.dataset.v==='equipe'?'equipe@exemplo.com':'cliente@exemplo.com','saes-demo'))},
 async casa(){history.pushState({v:'casa'},'');await casa()},
 async sinc(){try{if(cur){await grava();const s=await Dados.um(cur.id);cur.dados=Dados.juntar(base,cur.dados,s.dados);base=JSON.parse(JSON.stringify(s.dados));cur.rev=s.rev;formulario(true)}else if(tela==='detalhe')await detalhe(det.id);else if(tela!=='entrada')await casa();(await navigator.serviceWorker?.getRegistration())?.update();ultimo=new Date().toISOString();if(sinc!=='off'){sinc='ok';pintaSinc();aviso(t('Tudo atualizado'))}}catch(e){falhou(e)}},
 async sair(){if(cur&&sinc!=='ok'){await grava();if(sinc!=='ok'){pergunta(t('Ainda há respostas não salvas'),t('Você está sem conexão. Se sair agora, elas serão perdidas.'),[[t('Continuar aqui'),null,'go'],[t('Sair mesmo assim'),()=>{loja.r(kp(cur.id));cur=null;A.sair()},'mal']]);return}}
  cur=null;clearTimeout(timer);try{await Dados.sair()}catch{}eu=null;todos=[];meus=[];det=null;peds=[];aba='entrar';history.replaceState({},'');kP=1;pP=modo==='equipe'?1:0;entrada()},
 async novo(b){const r=await Dados.criar(eu.id,b.dataset.v,{mail:eu.email});comeca(r)},
 async fam(b){const o=meus.find(r=>r.id===b.dataset.id),{visa,...d}=DS.family(o.dados,b.dataset.v);comeca(await Dados.criar(eu.id,b.dataset.v,d));aviso(t('Copiamos endereço e viagem. Complete os dados desta pessoa.'))},
 abrir(b){const r=meus.find(r=>r.id===b.dataset.id);if(aberto(r))comeca(r);else{history.pushState({v:'ler',id:r.id},'');leitura(r)}},
 apagar(b){pergunta(t('Excluir este rascunho?'),t('Todas as respostas serão apagadas e não dá para desfazer.'),[[t('Cancelar'),null,'go'],[t('Excluir'),async()=>{try{await Dados.apagar(b.dataset.id);loja.r(kp(b.dataset.id));todos=todos.filter(r=>r.id!==b.dataset.id);await A.casa()}catch(e){falhou(e)}},'mal']])},
 ir(b){if(dlg.open)dlg.close();ir(b.dataset.v)},falta(b){ir(b.dataset.v);erros=true;formulario();$('.q.ruim')?.scrollIntoView({block:'center'})},ant(){anda(-1)},prox(){anda(1)},
 menu(){dlg.innerHTML=`<h2>${h('Páginas')}</h2>${blocoArq()}${passos()}<div class="linha" style="margin-top:14px"><button data-a="fechar">${h('Fechar')}</button><button class="lk" data-a="sairform">${h('Sair do formulário')}</button></div>`;dlg.onclick=null;dlg.showModal();dlg.querySelector('[aria-current]')?.scrollIntoView({block:'center'})},
 fechar(){dlg.close()},async sairform(){dlg.close();await A.casa()},
 arq(){if(J.h&&J.pede){J.h.requestPermission({mode:'readwrite'}).then(p=>{J.pede=p!=='granted';if(!J.pede)gravaArq(true);pintaArq()}).catch(()=>{});return}
  const B=[];if(podeArq())B.push([t(J.h?'Trocar arquivo':'Conectar arquivo (salva sozinho)'),()=>A.conecta(),J.h?'':'go']);if(J.h)B.push([t('Desconectar'),()=>{idb('readwrite',o=>o.delete(eu.id+cur.id)).catch(()=>{});J.h=null;J.nome='';pintaArq()}]);B.push([t('Baixar cópia'),()=>A.baixar()],[t('Abrir uma cópia'),()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=()=>i.files[0]&&leArq(i.files[0]);i.click()}]);
  pergunta(t('Arquivo JSON'),t('Uma cópia das suas respostas no seu aparelho. Ela tem dados pessoais: não use em computador compartilhado.'),B,`<p class="p">${esc(stArq())}</p>`)},
 async conecta(){try{const x=await showSaveFilePicker({suggestedName:nomeArq(cur),types:[{description:'JSON',accept:{'application/json':['.json']}}]});Object.assign(J,{h:x,id:cur.id,nome:x.name,pede:false,quando:''});idb('readwrite',o=>o.put(x,eu.id+cur.id)).catch(()=>{});gravaArq(true);pintaArq();aviso(t('Arquivo conectado. Ele será salvo a cada alteração.'))}catch(e){if(e.name!=='AbortError')aviso(t(ERR.outro))}},
 mais(b){const[r,k]=at(b.dataset.p);r[k].push({});mudou();formulario(true)},tira(b){const[r,k]=at(b.dataset.p);r[k].splice(+b.dataset.i,1);for(const q of Object.keys(cur.dados._q||{}))if(q.startsWith(b.dataset.p+'.'))cur.dados._q[q]=false;mudou();formulario(true)},
 enviar(){const n=DS.stats(cur.dados).pend.length;pergunta(t(n?'Enviar com {n} pendência(s)?':'Enviar para a Saes?',{n}),t(n?'A equipe pode começar, mas vai precisar do que falta.':'A nossa equipe vai revisar e falar com você.'),[[t('Ainda não')],[t('Enviar'),async()=>{try{if(await grava({situacao:'enviado'})){cur=null;aviso(t('Enviado para a equipe Saes'));await A.casa()}}catch(e){falhou(e)}},'go']])},
 filtro(b){filtro=b.dataset.v;pintaPainel()},async detalhe(b){history.pushState({v:'det',id:b.dataset.id},'');await detalhe(b.dataset.id,'pend')},guia(b){guia=b.dataset.v;pintaDet()},
 copiar(b){copiar(b.dataset.v)},copmsg(){copiar($('#msg').value)},
 async msgped(){await Dados.pedir(det.id,$('#msg').value.replace(/\*/g,'').slice(0,1000));await detalhe(det.id,'pedidos');aviso(t('Pedido enviado'))},
 dped(b){pergunta(t('Pedir ao cliente'),t('Ajuste o texto. O cliente vai ler assim que entrar.'),[[t('Cancelar')],[t('Enviar pedido'),async()=>{const v=dlg.querySelector('textarea').value.trim();if(v)try{await Dados.pedir(det.id,v);await detalhe(det.id);aviso(t('Pedido enviado'))}catch(e){falhou(e)}},'go']],`<textarea class="msg" style="min-height:130px" maxlength="1000" aria-label="${h('Novo pedido')}">${esc(b.dataset.v)}</textarea>`)},
 async tiraped(b){await Dados.tirarPedido(b.dataset.id);await detalhe(det.id)},async salvanota(){nota=$('#nota').value;await Dados.anotar(det.id,nota);aviso(t('Notas salvas'))},
 editar(){comeca(det)},async imprimir(){await pdf(tela==='leitura'?lido:cur||det)},
 baixar(){const r=cur||det,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pacote(r)],{type:'application/json'}));a.download=nomeArq(r);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}
};
Object.assign(A,ATR);
addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;e.preventDefault();b.disabled=true;try{await A[b.dataset.a](b)}catch(x){falhou(x)}finally{b.disabled=false}});
addEventListener('submit',async e=>{e.preventDefault();const f=e.target.dataset.f;if(!f)return;const b=e.target.querySelector('button.go'),er=e.target.querySelector('.err'),cp=n=>e.target.elements[n];if(b.disabled)return;b.disabled=true;if(er)er.textContent='';
 try{const v=i=>document.getElementById(i)?.value.trim();
  if(f==='entrar'){const u=await Dados.entrar(cp('email').value.trim(),cp('senha').value,!!cp('mant')?.checked);if(modo==='equipe'&&u.papel!=='equipe'){await Dados.sair();er.textContent=t('Esta conta é de cliente. Entre pelo lado do cliente.')}else await entrou(u)}
  if(f==='nova'){const u=await Dados.cadastrar(v('nm'),cp('email').value.trim(),cp('senha').value,lg);if(u)await entrou(u);else{aba='entrar';entrada();pergunta(t('Confirme seu e-mail'),t('Enviamos um link de confirmação. Depois de clicar nele, volte aqui e entre.'),[[t('Entendi'),null,'go']])}}
  if(f==='esqueci'){await Dados.esqueci(cp('email').value.trim());aba='entrar';entrada();aviso(t('Se houver uma conta com esse e-mail, o link chega em instantes.'))}
  if(f==='pedir'){await Dados.pedir(det.id,v('np'));await detalhe(det.id);aviso(t('Pedido enviado'))}
  if(f==='senha'){await Dados.novaSenha($('#ns').value);dlg.close();aviso(t('Senha alterada'));await entrou(await Dados.sessao())}
 }catch(x){if(er&&er.isConnected)er.textContent=t(ERR[x.cod]||ERR.outro);else falhou(x)}finally{b.disabled=false}});
{let d=null;addEventListener('pointerdown',e=>{if(e.target.id!=='ftc')return;d=[e.clientX,e.clientY];e.target.setPointerCapture(e.pointerId)});addEventListener('pointermove',e=>{if(!d||!FT.im)return;const k=ftLado()/e.target.clientWidth;FT.x-=(e.clientX-d[0])*k/FT.im.width;FT.y-=(e.clientY-d[1])*k/FT.im.height;d=[e.clientX,e.clientY];ftPinta()});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>d=null);
 addEventListener('keydown',e=>{if(e.target.id!=='ftc'||!FT.im)return;const s={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!s)return;e.preventDefault();FT.x+=s[0]*ftLado()*.01/FT.im.width;FT.y+=s[1]*ftLado()*.01/FT.im.height;ftPinta()})}
addEventListener('input',e=>{const x=e.target;if(x.id==='ftz'){FT.z=+x.value;ftPinta();return}if(x.id==='busca'){busca=x.value;const p=x.selectionStart;pintaPainel();const n=$('#busca');n.focus();n.setSelectionRange(p,p);return}
 const p=x.dataset.p;if(!p||!cur||x.type==='radio'||x.tagName==='SELECT')return;const[r,k]=at(p);if('cf'in x.dataset)return;r[k]=x.value;desconf(p);mudou();vivo()});
const vivo=()=>{const e=$('#resumo');if(e)e.innerHTML=resumo(e.dataset.r,cur.dados)};
// mudou o endereço: a confirmação precisa ser refeita
const desconf=p=>{const m=/^(h|us)(st1|st2|city|state|zip|country)$/.exec(p);if(m&&cur.dados[m[1]+'conf']){cur.dados[m[1]+'conf']='';const c=document.getElementById('f-'+m[1]+'conf');if(c)c.checked=false}};
addEventListener('change',async e=>{const x=e.target,d=x.dataset;if(x.id==='ftarq'){if(x.files[0])await ftAbre(x.files[0]);x.value='';return}
 if(d.ped){const p=peds.find(p=>p.id===d.ped);p.feito=x.checked;pintaCliente();Dados.feito(p.id,p.feito).catch(falhou);return}
 if(x.id==='sit'){const s=x.value;try{const r=await Dados.gravar(det.id,det.rev,{situacao:s});if(!r)aviso(t('O cliente acabou de alterar. Atualizamos a tela, tente de novo.'));else aviso(t('Situação alterada'));await detalhe(det.id)}catch(z){falhou(z)}return}
 if(!cur)return;const D=cur.dados;
 if(d.na){const[r,k]=at(d.na);r[k+'_na']=x.checked;if(x.checked)r[k]='';mudou();formulario(true);return}
 if(d.pap){DS.promete(D,d.pap,x.checked);if(d.pap==='RES')D.hconf='';if(d.pap==='RESV')D.usconf='';mudou();formulario(true);return}
 if(d.doc){const[r,k]=at(d.doc);r[k+'_doc']=x.checked;if(x.checked)r[k]='';desconf(d.doc);mudou();formulario(true);return}
 if(d.dp){const p=DS.pages(D).find(p=>p.id===pag),a=d.pre.split('.'),r=d.pre?D[a[0]][+a[1]]:D,L=d.pre?p.f.find(f=>f.k===a[0]).fields:p.f;L.forEach(f=>{if(f.doc!==d.dp||!temDoc(f,r))return;r[f.k+'_doc']=x.checked;if(x.checked)r[f.k]='';if(!d.pre)desconf(f.k)});mudou();formulario(true);return}
 if('cf'in d){D[d.p]=x.checked?'YES':'';mudou();const q=x.closest('.q');q.classList.remove('ruim');q.querySelector('.erro').textContent='';return}
 if(d.dv){(D._q??={})[d.dv]=x.checked;x.closest('.q').classList.toggle('duv',x.checked);mudou();return}
 if(d.m){const[r,k]=at(d.m);let a=new Set(r[k]||[]);if(x.checked){if(x.value==='none')a=new Set();else a.delete('none');a.add(x.value)}else a.delete(x.value);r[k]=[...a];mudou();formulario(true);return}
 if(d.k){D[d.k]={...(D[d.k]||{}),[d.d]:x.value};mudou();return}
 if(!d.p)return;const[r,k]=at(d.p);r[k]=x.value;if(x.tagName==='SELECT')desconf(d.p);mudou();vivo();
 if(x.type==='radio'||x.tagName==='SELECT'){formulario(true);return}
 let f=null;DS.walk(DS.pages(D).find(p=>p.id===pag).f,D,D,(g,_,pa)=>{if(pa===d.p)f=g});const m=x.value&&f?DS.check(f,r,D):'',q=x.closest('.q');q.classList.toggle('ruim',!!m);q.querySelector('.erro').textContent=m?t(m):''});
addEventListener('popstate',async e=>{const s=e.state||{};if(dlg.open)dlg.close();if(!eu)return;
 if(s.v==='form'&&cur?.id===s.id){pag=s.p;erros=!!visto({id:pag});formulario()}else if(s.v==='foto')telaFoto();else if(s.v==='apoio'){telaApoio();scrollTo(0,0)}else if(s.v==='treino'){telaTreino()}else if(s.v==='det')await detalhe(s.id);else if(s.v==='form'){try{const r=await Dados.um(s.id);if(eu.papel==='equipe'||aberto(r)){abre(r);pag=s.p;formulario()}else leitura(r)}catch(x){falhou(x)}}else await casa()});

/* ── partida ── */
document.documentElement.lang=lg==='es'?'es':'pt-BR';
Dados.aoRecuperar(()=>{dlg.onclick=null;dlg.innerHTML=`<h2>${h('Criar nova senha')}</h2><form data-f="senha"><label class="c">${h('Nova senha')}<input id="ns" type="password" minlength="10" required autocomplete="new-password"></label><button class="go">${h('Salvar senha')}</button></form>`;if(!dlg.open)dlg.showModal()});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
document.fonts?.load('700 100px "Exo 2"').catch(()=>{});
(async()=>{let u=null;try{u=await Dados.sessao()}catch{}if(u)await entrou(u);else inicio();if(!$('.intro'))Espera.sai(true)})();
window.__t={portal(k,p){cancelAnimationFrame(anim);kP=k;pP=p;posiciona()},get cur(){return cur},grava};
})();
