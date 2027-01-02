/* Onde os rascunhos ficam. Duas versões com as mesmas funções: nuvem (Supabase) e demonstração (só neste navegador). */
window.Dados=(()=>{
'use strict';
const C=window.CONFIG,nuvem=!!(C.url&&C.chave);
if(/service_role|sb_secret/.test(C.chave))throw new Error('Chave secreta em config.js. Troque pela chave publishable.');
if(nuvem&&!/^https:\/\//.test(C.url))throw new Error('O endereço do Supabase precisa começar com https://');
const erro=(cod,m)=>Object.assign(new Error(m||cod),{cod});
/* junta duas versões: o que mudou aqui vale; o resto vem do servidor */
const ig=(a,b)=>JSON.stringify(a)===JSON.stringify(b),ob=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
/* listas (filhos, viagens, empregos): junta linha por linha. Linhas novas dos dois lados ficam. Se alguém removeu uma linha, vale a lista de quem salva */
function juntaLista(b,m,s){const A=Array.isArray;if(!A(b)||!A(m)||!A(s)||ig(b,s)||m.length<b.length||s.length<b.length||![...b,...m,...s].every(ob))return m;
 const L=b.map((x,i)=>juntar(x,m[i],s[i])),novas=s.slice(b.length);return[...L,...novas,...m.slice(b.length).filter(x=>!novas.some(y=>ig(x,y)))]}
function juntar(base,meu,srv){const o={...srv};
 for(const k of new Set([...Object.keys(base),...Object.keys(meu)])){if(ig(base[k],meu[k]))continue;
  if(k==='_q'||k==='_s'||k==='xdocs'||k==='xsup'||k==='ydocs'||k==='_d')o[k]={...(srv[k]||{}),...(meu[k]||{})};else if(meu[k]===undefined)delete o[k];else o[k]=juntaLista(base[k],meu[k],srv[k])}
 return o}
/* texto livre com duas versões: junta quando as duas só acrescentaram no fim; senão mostra os dois textos, um depois do outro */
function juntaTexto(base,meu,srv,sep){if(meu===srv||srv===base)return meu;if(meu===base)return srv;if(base&&meu.startsWith(base)&&srv.startsWith(base))return srv+(/\n$/.test(srv)||/^\n/.test(meu.slice(base.length))?'':'\n')+meu.slice(base.length);return[meu,sep,srv].filter(x=>x.trim()).join('\n\n')}
/* leitura segura: um valor fora do formato da pergunta (gravado por fora da tela) não pode travar o painel de todos */
const CPS={},mapa=L=>{const m=new Map;for(const f of L)if(f.k)m.has(f.k)?m.get(f.k).push(f):m.set(f.k,[f]);return m},SUBS=new WeakMap,subs=f=>{let m=SUBS.get(f);if(!m)SUBS.set(f,m=mapa(f.fields));return m};
/* percorre as respostas que existem, e não todas as perguntas do serviço: o painel lê centenas de rascunhos de uma vez */
const arruma=(d,M)=>{for(const k of Object.keys(d))for(const f of M.get(k)||[]){const x=d[k];if(x===undefined)break;if(f.t==='rep')d[k]=(Array.isArray(x)?x:[]).filter(ob).map(l=>f.fields?arruma({...l},subs(f)):l);
  else if(f.t==='multi')d[k]=(Array.isArray(x)?x:[]).filter(y=>typeof y==='string');else if(x!==null&&typeof x==='object'&&!['docs','dlist'].includes(f.t)||x===null)delete d[k]}return d};
function sao(D,v){const d=ob(D)?{...D}:{},G=window.DS,M=CPS[v]??=(()=>{const L=(G?.MOD[v]||G?.PAGES||[]).flatMap(p=>p.f),m=mapa(L),ks=new Set(m.keys());
  // listas de outros serviços também: as regras do caso olham as mesmas chaves
  for(const P of[G?.PAGES||[],...Object.values(G?.MOD||{})])for(const p of P)for(const f of p.f)if(f.k&&['rep','multi'].includes(f.t)&&!ks.has(f.k)){ks.add(f.k);m.set(f.k,[f])}return m})();
 for(const k of['_q','_s','_d','xdocs','xsup','ydocs'])if(k in d&&!ob(d[k]))delete d[k];return arruma(d,M)}

function criarNuvem(){
 let manter=true;try{manter=localStorage.getItem('saes_manter')!=='0'}catch{}
 const gav=()=>manter?localStorage:sessionStorage;
 const sb=supabase.createClient(C.url,C.chave,{auth:{storageKey:'saes_sessao',storage:{getItem:k=>localStorage.getItem(k)??sessionStorage.getItem(k),setItem:(k,v)=>gav().setItem(k,v),removeItem:k=>{localStorage.removeItem(k);sessionStorage.removeItem(k)}}}});
 const ver=r=>{if(r.error){const m=r.error.message||'',c=r.error.code||'';throw erro(/Invalid login/i.test(m)?'login':/TOTP|mfa/i.test(m+c)?'codigo':/not confirmed/i.test(m)?'confirmar':/already registered/i.test(m)?'existe':/password/i.test(m)&&/weak|least|should/i.test(m+c)?'senha':/rate|too many/i.test(m+c)?'espera':/fetch|network/i.test(m)?'rede':/limite de rascunhos/.test(m)?'limite':/JWT|session/i.test(m)?'sessao':'outro',m)}return r.data};
 const linha=r=>({id:r.id,dono:r.dono,visto:r.visto,dados:{...sao(r.dados,r.visto),visa:r.visto},situacao:r.situacao,rev:r.rev,em:r.atualizado_em,criado:r.criado_em||'',acomp:r.acomp||{eq:null,env:{},rev:0},cliente:r.perfis||null});
 const SEM='id,dono,visto,situacao,rev,criado_em,atualizado_em',ler=async a=>ver(await sb.rpc('ler_rascunhos',a)).map(linha);
 const eu=async()=>{const{data}=await sb.auth.getSession();if(!data.session)return null;const p=ver(await sb.from('perfis').select('*').eq('id',data.session.user.id).single());return{id:p.id,email:p.email,nome:p.nome,papel:p.papel,idioma:p.idioma}};
 return{nuvem:true,sessao:eu,
  aoRecuperar:cb=>sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY')setTimeout(cb)}),
  async entrar(email,senha,m){manter=m;try{localStorage.setItem('saes_manter',m?'1':'0')}catch{}ver(await sb.auth.signInWithPassword({email,password:senha}));return eu()},
  async cadastrar(nome,email,senha,idioma){const d=ver(await sb.auth.signUp({email,password:senha,options:{data:{nome,idioma,consentiu:'sim'},emailRedirectTo:location.origin+location.pathname}}));return d.session?eu():null},
  async sair(){await sb.auth.signOut({scope:'local'})},
  async esqueci(email){ver(await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname}))},
  async novaSenha(s){ver(await sb.auth.updateUser({password:s}))},
  async idioma(id,l){await sb.from('perfis').update({idioma:l}).eq('id',id)},
  // segundo fator da equipe: null quando já conferido; senão, o que mostrar na tela
  async mfa(){if(ver(await sb.auth.mfa.getAuthenticatorAssuranceLevel()).currentLevel==='aal2')return null;const f=ver(await sb.auth.mfa.listFactors()),ok=f.totp.find(x=>x.status==='verified');if(ok)return{tipo:'codigo',id:ok.id};
   for(const x of f.all.filter(x=>x.factor_type==='totp'&&x.status!=='verified'))await sb.auth.mfa.unenroll({factorId:x.id});const n=ver(await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'Saes '+Date.now()}));return{tipo:'novo',id:n.id,qr:n.totp.qr_code,segredo:n.totp.secret}},
  async mfaConfere(id,codigo){ver(await sb.auth.mfa.challengeAndVerify({factorId:id,code:codigo}))},
  // o conteúdo é cifrado no banco: a leitura passa por funções que conferem quem está pedindo
  async meus(){return(await ler({p_meus:true})).sort((a,b)=>a.criado.localeCompare(b.criado))},
  async todos(){return ler({})},
  async um(id){const l=await ler({p_id:id});if(!l.length)throw erro('outro');return l[0]},
  async criar(dono,visto,dados){return{...linha(ver(await sb.from('rascunhos').insert({visto,dados}).select(SEM).single())),dados:{...dados,visa:visto}}},
  async gravar(id,rev,muda){const d=ver(await sb.from('rascunhos').update(muda).eq('id',id).eq('rev',rev).select(SEM));return d.length?linha(d[0]):null},
  async acompanhar(id,rev,eq){return ver(await sb.rpc('acompanhar',{p_id:id,p_rev:rev,p_dados:eq}))},
  async marcarDoc(id,doc,st){return ver(await sb.rpc('marcar_doc',{p_id:id,p_doc:doc,p_st:st}))},
  async responderDoc(id,doc,tx){return ver(await sb.rpc('responder_doc',{p_id:id,p_doc:doc,p_tx:tx}))},
  async modelos(){return Object.fromEntries((ver(await sb.from('modelos').select('visto,dados,rev'))||[]).map(m=>[m.visto,m]))},
  async gravarModelo(v,rev,dados){return ver(await sb.rpc('gravar_modelo',{p_visto:v,p_rev:rev,p_dados:dados}))},
  // plano e nível do caso: só a equipe lê e grava. Sem as tabelas novas, o painel segue com os valores padrão
  async fichas(){try{return Object.fromEntries((ver(await sb.from('fichas').select('rascunho,plano,nivel'))||[]).map(f=>[f.rascunho,f]))}catch{return{}}},
  async gravarFicha(id,f){ver(await sb.from('fichas').upsert({rascunho:id,plano:f.plano||null,nivel:f.nivel||null,por:(await sb.auth.getSession()).data.session?.user.id,atualizado_em:new Date().toISOString()}))},
  /* dados de pagamento da Saes e tradutor de cada invoice: só a equipe lê, e o banco guarda criptografado */
  async reservado(){try{return ver(await sb.rpc('ler_reservado'))||{}}catch{return{}}},async gravarReservado(k,rev,d){return ver(await sb.rpc('gravar_reservado',{p_chave:k,p_rev:rev,p_dados:d}))},
  async ajustes(){try{return ver(await sb.from('ajustes').select('dados,rev').eq('chave','tiers'))?.[0]||null}catch{return null}},
  async gravarAjustes(rev,dados){return ver(await sb.rpc('gravar_ajuste',{p_chave:'tiers',p_rev:rev,p_dados:dados}))},
  async apagar(id){const d=ver(await sb.from('rascunhos').delete().eq('id',id).select('id'));if(!d.length)throw erro('trabalho')},
  async pedidos(ids){return ids.length?ver(await sb.from('pedidos').select('*').in('rascunho',ids).order('criado_em')):[]},
  // pedidos que o cliente respondeu e a equipe ainda não conferiu. Sem a coluna nova no banco, a fila segue sem eles
  async respondidos(){try{return ver(await sb.from('pedidos').select('id,rascunho,feito_em').eq('feito',true).is('visto_em',null).limit(1000))||[]}catch(e){if(e.cod==='rede')throw e;return[]}},
  async pedir(rascunho,texto){ver(await sb.from('pedidos').insert({rascunho,texto}))},
  async feito(id,feito){ver(await sb.from('pedidos').update({feito}).eq('id',id))},
  async conferePedidos(id){ver(await sb.from('pedidos').update({visto_em:new Date().toISOString()}).eq('rascunho',id).eq('feito',true).is('visto_em',null))},
  async tirarPedido(id){ver(await sb.from('pedidos').delete().eq('id',id))},
  // registro de quem da equipe abriu ou mudou o caso: o banco grava sozinho e só a equipe lê
  async historico(id){try{return ver(await sb.from('acessos').select('email,acao,em').eq('rascunho',id).order('em',{ascending:false}).limit(60))||[]}catch{return[]}},
  // nota com versão. Se o banco ainda não recebeu o SQL novo, segue pelo caminho antigo, sem versão (rev null)
  async nota(rascunho){const r=await sb.rpc('abrir_nota',{p_id:rascunho});if(r.error?.code==='PGRST202')return{t:ver(await sb.rpc('ler_nota',{p_id:rascunho}))||'',rev:null};return ver(r)||{t:'',rev:0}},
  async anotar(rascunho,texto,rev){if(rev==null){ver(await sb.rpc('gravar_nota',{p_id:rascunho,p_texto:texto}));return{rev:null}}return ver(await sb.rpc('salvar_nota',{p_id:rascunho,p_texto:texto,p_rev:rev}))}};
}

function criarDemo(){
 const K='saes_demo_v1',id=()=>crypto.randomUUID?.()||String(Math.random()).slice(2),ag=()=>new Date().toISOString(),cp=x=>JSON.parse(JSON.stringify(x));
 /* exemplos dos pedidos de imigração: entram também em demonstrações já abertas neste navegador */
 const exemplos=()=>{if(b.im)return;b.im=1;const c=b.us.find(u=>u.email==='cliente@exemplo.com');if(!c)return;const x={id:id(),nome:'Lucas Exemplo',email:'lucas@exemplo.com',papel:'cliente',idioma:'en',senha:'saes-demo'};b.us.push(x);b.rs.push({id:id(),dono:x.id,visto:'AOS',dados:DS.exemplo('AOS'),situacao:'enviado',rev:1,em:ag()})};
 let b=null;try{b=JSON.parse(localStorage.getItem(K))}catch{}
 /* duas abas abertas: quando a outra salva, a próxima operação lê de novo antes de gravar, e quem está logado vale só para a aba */
 const KA='saes_demo_aba',le=()=>{if(!velho)return;velho=false;try{const x=JSON.parse(localStorage.getItem(K));if(x?.us)b=x}catch{}};let velho=false;addEventListener('storage',e=>{if(e.key===K)velho=true});let aba={t:'',eu:null};
 const abaS=()=>{try{sessionStorage.setItem(KA,JSON.stringify(aba))}catch{}},quem=()=>b.us.find(u=>u.id===aba.eu),loga=i=>{aba.eu=i;if(i||b.euT===aba.t||!b.euT){b.eu=i;b.euT=aba.t}guarda();abaS()};
 const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(b))}catch{}};
 if(!b){
  const f1=DS.sample('F1'),f2=DS.sample('F2');
  Object.assign(f1,{sur:'EJEMPLO ROJAS',giv:'DIEGO',native:'DIEGO EJEMPLO ROJAS',bstate:'CUNDINAMARCA',sex:'MALE',nat:'CO',bcountry:'CO',bcity:'BOGOTA',mail:'diego@exemplo.com',post:'OTHER',postx:'BOGOTA, COLOMBIA',ref:'YES',refx:'Me negaron la visa B2 en 2023, en Bogotá.',negs:[{t:'VISA',v:'B1/B2',d:'2023-06-15',ap:'APPROXIMATE',cid:'BOGOTA',est_na:true,pai:'CO',aj:'ALONE',idi:'SPANISH',dur:'1-3 MIN',per:'¿A dónde va?\n¿Quién paga?\n¿Qué hace en Colombia?',res:'A Miami, de paseo.\nMi mamá.\nEstaba buscando trabajo.',err:'NO',doc:'NO',ner:'A LOT',nerx:'Cuando me preguntó por mi trabajo, me quedé callado.',ofi:['cold','insisted','typing'],dit:'Lo siento, hoy no califica.',lei:'214(B)',car:'HAVE'}],xmudou:'Empecé la universidad y trabajo medio tiempo desde 2024.',payer:'OTHER PERSON',pysur:'EJEMPLO',pygiv:'ROSA',pyrel:'PARENT',xeng:'BASIC',_q:{sev:true}});
  for(const k of['sev','sch','crs','scst1','sccity','scstate','sczip','pexp','piss','pemp','ac','pytel','xties','xdocs','xsup','xbens','xbem','xrot','edus'])delete f1[k];delete f1.pysame;
  const f3={visa:'F2',f2rel:f2.f2rel,sur:'EXEMPLO COSTA',giv:'JULIANA',post:'SAO PAULO, BRAZIL',marital:'MARRIED'};
  const u=(nome,email,papel,idioma='pt')=>({id:id(),nome,email,papel,idioma,senha:'saes-demo'});
  const us=[u('Mariana Exemplo','cliente@exemplo.com','cliente'),u('Equipe Saes','equipe@exemplo.com','equipe'),u('Diego Ejemplo','diego@exemplo.com','cliente','es'),u('Juliana Exemplo','juliana@exemplo.com','cliente')];
  const m=DS.sample('B2');delete m.xdocs;delete m.fadob;m._q={ref:true};
  const r=(d,x,s,h)=>({id:id(),dono:us[d].id,visto:x.visa,dados:x,situacao:s,rev:1,em:new Date(Date.now()-h*36e5).toISOString()});
  b={us,rs:[r(0,m,'editando',2),r(2,f1,'enviado',20),r(3,f3,'editando',190)],ps:[],ns:{},eu:null};exemplos();
  b.ps.push({id:id(),rascunho:b.rs[0].id,texto:'Oi, Mariana! Pode confirmar a data de nascimento do seu pai?',feito:false,criado_em:ag()});guarda()}
 if(!b.im){exemplos();guarda()}
 if(!b.v32){b.v32=1;const r=b.rs[0],em=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);if(r){const L=GUIA.docs(r.visto,r.dados);L[0].s='ok';L[0].em=ag();const o=L.find(d=>d.t==='opt');if(o){o.s='can';o.m='Não precisa no seu caso.';o.em=ag()}(b.ac??={})[r.id]={eq:{prazo:em(5),final:em(40),obs:'Oi! Já conferimos o seu passaporte. Agora falta a foto.',docs:L},env:{[L[1].id]:{s:'env',em:ag()}},rev:1}}guarda()}
 /* checklists oficiais e Tiers: refaz a lista de exemplo e dá um plano a cada cliente fictício */
 if(!b.v41){b.v41=1;b.fi??={};{const D0=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10),poe=(nome,mail,v,o,st)=>{const u={id:id(),nome,email:mail,papel:'cliente',idioma:'pt',senha:'saes-demo'},x={...DS.exemplo(v),...o};b.us.push(u);b.rs.push({id:id(),dono:u.id,visto:v,dados:x,situacao:st,rev:1,em:ag()});return b.rs.at(-1).id};
   poe('Rafael Exemplo','rafael@exemplo.com','ROC',{b_sur:'EXEMPLO DIAS',b_giv:'RAFAEL',gce:D0(52),gcd:''},'editando');
   poe('Paula Exemplo','paula@exemplo.com','AOS',{b_sur:'EXEMPLO ROCHA',b_giv:'PAULA',b_ewi:'NO INSPECTION',b_now:'NO STATUS',b_im7:'YES',b_im1:'YES',b_im4:'YES',b_xmar:'YES',b_xmars:[{sur:'EXEMPLO',giv:'ANTIGO',m1:'2012-03-10',m2:'2018-08-02',h:'DIVORCE'}],p_js:'NO'},'analise')}
  b.rs.forEach((r,i)=>{b.fi[r.id]??={plano:['p2','p1',null,'p3','p2','p3'][i%6],nivel:null};const a=b.ac?.[r.id];if(a?.eq?.docs){const V=new Map(a.eq.docs.map(d=>[d.id,d])),L=GUIA.docs(r.visto,r.dados);a.eq.docs=L.map(d=>{const x=V.get(d.id);return x?{...d,s:x.s,...(x.m?{m:x.m}:{}),...(x.em?{em:x.em}:{})}:d});if(!a.eq.docs.some(d=>d.s==='ok')){a.eq.docs[0].s='ok';a.eq.docs[0].em=ag()}}});guarda()}
 /* um caso já em andamento, para mostrar as etapas */
 if(!b.v43){b.v43=1;const D0=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10),u={id:id(),nome:'Helena Exemplo',email:'helena@exemplo.com',papel:'cliente',idioma:'pt',senha:'saes-demo'},x={...DS.exemplo('NAT'),sur:'EXEMPLO MOTA',giv:'HELENA'},r={id:id(),dono:u.id,visto:'NAT',dados:x,situacao:'analise',rev:1,em:ag()},L=GUIA.docs('NAT',x).map(d=>d.t==='req'?{...d,s:'ok',em:D0(-40)}:d);
  b.us.push(u);b.rs.push(r);(b.ac??={})[r.id]={eq:{prazo:'',final:D0(75),obs:'',docs:L,et:{env:{s:'ok',d:D0(-60),em:D0(-60)},rec:{s:'ok',d:D0(-48),em:D0(-48)},bio:{s:'ok',d:D0(-20),em:D0(-20)},ent:{s:'m',d:D0(6),em:ag()}}},env:{},rev:1};(b.fi??={})[r.id]={plano:'p2',nivel:null};guarda()}
 /* um caso pelo consulado, casal que mora longe */
 if(!b.v70){b.v70=1;const d=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10),u={id:id(),nome:'Bruna Exemplo',email:'bruna@exemplo.com',papel:'cliente',idioma:'pt',senha:'saes-demo'},x=DS.enche({visa:'IV'},{i130:'APPROVED',cat:'IR1/CR1 SPOUSE OF U.S. CITIZEN',ptrel:'SPOUSE',marital:'MARRIED',sur:'EXEMPLO NUNES',giv:'BRUNA',ptsur:'SAMPLE',ptgiv:'DANIEL',spon:'PETITIONER',pt_tp:'EMPLOYED',pt_inc:'52000',pt_hh:'2',vvez:'4',vult:d(-95),vcom:'WhatsApp todos os dias, à noite, e vídeo no fim de semana.'}),r={id:id(),dono:u.id,visto:'IV',dados:x,situacao:'editando',rev:1,em:ag()};b.us.push(u);b.rs.push(r);(b.fi??={})[r.id]={plano:'p1',nivel:null};guarda()}
 /* mudança e extensão de status: um caso no começo, um com feedback e orçamento, um quase pronto */
 if(!b.v110&&DS.VISA.COS&&DS.VISA.EOS){b.v110=1;const D0=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10),H=n=>new Date(Date.now()+n*36e5).toISOString(),poe=(nome,mail,v,o,st,cfg)=>{const u={id:id(),nome,email:mail,papel:'cliente',idioma:'pt',senha:'saes-demo'},x={...DS.exemplo(v),...o},r={id:id(),dono:u.id,visto:v,dados:x,situacao:st,rev:1,em:ag()};b.us.push(u);b.rs.push(r);(b.fi??={})[r.id]={plano:'p2',nivel:null};if(cfg){const L=GUIA.docs(v,x),livre=L.filter(d=>!GUIA.LIGA?.[v]?.[d.id]&&d.g!=='tr'),eq={prazo:D0(9),final:'',obs:'',docs:L},env={};cfg(livre,eq,env);(b.ac??={})[r.id]={eq,env,rev:1}}};
  const ap=(d,q)=>Object.assign(d,{s:'ok',em:H(-q)}),fb=(d,k,tx)=>Object.assign(d,{fbk:k,fb:tx,fbe:H(-3)}),orc=(L,eq)=>{const T=L.filter(d=>d.t==='req').slice(-3);eq.tr={num:'T-'+D0(0).slice(0,4)+'-0001',sol:D0(-1),ent:D0(6),v:'25',it:T.map((d,i)=>({k:d.id,d:d.id,n:d.n,l:'es',p:i+1,v:'25'})),pay:{z:'pagamentos@exemplo.com\nTitular: Empresa Exemplo',m:'@empresa-exemplo',t:'Banco Exemplo. Dados fictícios desta demonstração.'},obs:'O prazo das traduções é de cinco dias úteis depois da aprovação.',em:H(-2),env:true}};
  poe('Carla Exemplo','carla@exemplo.com','COS',{cos:'B2',sur:'EXEMPLO SILVA',giv:'CARLA'},'editando',(T,eq,env)=>{const L=[/^Passaporte: p/,/^Visto am/,/^Extratos banc/].map(x=>T.find(d=>x.test(d.n)));if(L[0]){ap(L[0],30);fb(L[0],'ok','Foto nítida e completa. Obrigada!')}if(L[1]){env[L[1].id]={s:'env',em:H(-20)};fb(L[1],'fix','A página está cortada no lado direito. Pode tirar de novo, com o documento inteiro?')}if(L[2])fb(L[2],'dica','Mande em PDF, direto do aplicativo do banco. Fica mais legível que foto.')});
  poe('Andre Exemplo','andre@exemplo.com','COS',{cos:'F1',sur:'EXEMPLO ROCHA',giv:'ANDRE',mail:'andre@exemplo.com',st_now:'B-2',st_ds:'NO',ent_d:D0(-110),s2:'NO',s2r:[],s3:'NO',s3r:[]},'editando');
  poe('Sofia Exemplo','sofia@exemplo.com','EOS',{sur:'EXEMPLO VEGA',giv:'SOFIA'},'analise',(L,eq)=>{L.slice(0,-2).forEach((d,i)=>{if(d.t==='req')ap(d,40+i)});orc(L,eq)});b.rv={pagamento:{d:{z:'pagamentos@exemplo.com\nTitular: Empresa Exemplo',m:'@empresa-exemplo',t:'Banco Exemplo. Dados fictícios desta demonstração.',v:'25',obs:''},rev:1}};guarda()}
 try{aba=JSON.parse(sessionStorage.getItem(KA))||aba}catch{}
 if(!aba.t){aba={t:id(),eu:b.eu}}else if(!b.euT||b.euT===aba.t)aba.eu=b.eu;
 abaS();
 const pub=u=>u&&{id:u.id,email:u.email,nome:u.nome,papel:u.papel,idioma:u.idioma},ac=i=>(b.ac??={})[i]??={eq:null,env:{},rev:0},lin=r=>({...cp(r),dados:{...sao(r.dados,r.visto),visa:r.visto},acomp:cp(ac(r.id)),cliente:pub(b.us.find(u=>u.id===r.dono))}),ach=i=>b.rs.find(r=>r.id===i);
 const notaD=i=>{const n=b.ns[i];return typeof n==='string'?{t:n,rev:0}:n||{t:'',rev:0}},eqp=()=>quem()?.papel==='equipe',pode=i=>{const r=ach(i);if(!r||!quem()||!eqp()&&r.dono!==aba.eu)throw erro('outro');return r},soEq=()=>{if(!eqp())throw erro('outro')};
 const reg=(i,acao)=>{const u=quem();if(u?.papel!=='equipe')return;const L=b.lg??=[];if(L.some(x=>x.r===i&&x.email===u.email&&x.acao===acao&&Date.now()-new Date(x.em)<6e5))return;L.push({r:i,email:u.email,acao,em:ag()});if(L.length>400)L.splice(0,L.length-400);guarda()};
 const api={nuvem:false,async sessao(){return pub(quem())||null},aoRecuperar(){},
  async entrar(e,s){const u=b.us.find(u=>u.email===e.toLowerCase()&&u.senha===s);if(!u)throw erro('login');loga(u.id);return pub(u)},
  async cadastrar(nome,email){if(b.us.some(u=>u.email===email.toLowerCase()))throw erro('existe');const u={id:id(),nome,email:email.toLowerCase(),papel:'cliente',idioma:arguments[3]||'pt',senha:arguments[2]};b.us.push(u);loga(u.id);return pub(u)},
  async sair(){loga(null)},async esqueci(){throw erro('demo')},async novaSenha(){},
  async idioma(i,l){const u=b.us.find(u=>u.id===i);if(u){u.idioma=l;guarda()}},
  async meus(){return b.rs.filter(r=>r.dono===aba.eu).map(lin)},async todos(){return b.rs.filter(r=>eqp()||r.dono===aba.eu).sort((x,y)=>y.em.localeCompare(x.em)).map(lin)},async um(i){const r=pode(i);reg(i,'abriu');return lin(r)},
  async historico(i){soEq();return cp((b.lg||[]).filter(x=>x.r===i).reverse().slice(0,60))},
  async criar(dono,visto,dados){if(!eqp()&&b.rs.filter(r=>r.dono===dono).length>=12)throw erro('limite');const r={id:id(),dono,visto,dados:{...cp(dados),visa:visto},situacao:'editando',rev:1,em:ag()};b.rs.push(r);guarda();return lin(r)},
  async gravar(i,rev,m){const r=pode(i);if(r.rev!==rev)return null;reg(i,m.situacao&&m.situacao!==r.situacao?'situacao: '+m.situacao:'alterou');Object.assign(r,cp(m),{rev:rev+1,em:ag()});guarda();return lin(r)},
  async acompanhar(i,rev,eq){soEq();const x=ac(i);if(x.rev!==rev)return null;x.eq=cp(eq);x.rev++;reg(i,'documentos e prazos');guarda();return cp(x)},
  async marcarDoc(i,d,st){pode(i);const x=ac(i);const v=x.env[d],rp=v?.r?{r:v.r,rem:v.rem}:null;if(st==='ag'){if(rp)x.env[d]=rp;else delete x.env[d]}else x.env[d]={...rp,s:st,em:ag()};guarda();return cp(x.env)},
  async responderDoc(i,d,tx){tx=String(tx||'').trim();if(!tx||tx.length>600||ach(i)?.dono!==aba.eu)throw erro('outro');const x=ac(i),v=x.env[d];x.env[d]={...(typeof v==='string'?{s:'env',em:v}:v),r:tx,rem:ag()};guarda();return cp(x.env)},
  async modelos(){return cp(b.mo||{})},
  async gravarModelo(v,rev,dados){const m=(b.mo??={})[v]??={visto:v,dados:null,rev:0};if(m.rev!==rev)return null;m.dados=cp(dados);m.rev++;guarda();return cp(m)},
  async fichas(){return eqp()?cp(b.fi||{}):{}},async gravarFicha(i,f){soEq();(b.fi??={})[i]=cp(f);guarda()},
  async reservado(){return eqp()?cp(b.rv||{}):{}},async gravarReservado(k,rev,d){soEq();const m=(b.rv??={})[k]??={d:null,rev:0};if(m.rev!==rev)return null;m.d=cp(d);m.rev++;guarda();return cp(m)},
  async ajustes(){return eqp()?cp(b.aj||null):null},async gravarAjustes(rev,dados){const m=b.aj??={dados:null,rev:0};if(m.rev!==rev)return null;m.dados=cp(dados);m.rev++;guarda();return cp(m)},
  async apagar(i){const r=pode(i);if(!eqp()&&(r.situacao!=='editando'||b.ac?.[i]?.eq||notaD(i).t))throw erro('trabalho');delete b.ac?.[i];delete b.fi?.[i];delete b.rv?.[i];b.rs=b.rs.filter(r=>r.id!==i);b.ps=b.ps.filter(p=>p.rascunho!==i);delete b.ns[i];guarda()},
  async pedidos(ids){return cp(b.ps.filter(p=>ids.includes(p.rascunho)))},async respondidos(){soEq();return cp(b.ps.filter(p=>p.feito&&!p.visto_em))},async pedir(rascunho,texto){b.ps.push({id:id(),rascunho,texto,feito:false,criado_em:ag()});guarda()},
  async feito(i,f){const p=b.ps.find(p=>p.id===i);pode(p.rascunho);p.feito=f;p.feito_em=f?ag():null;p.visto_em=null;guarda()},
  async conferePedidos(i){soEq();for(const p of b.ps)if(p.rascunho===i&&p.feito&&!p.visto_em)p.visto_em=ag();guarda()},async tirarPedido(i){b.ps=b.ps.filter(p=>p.id!==i);guarda()},
  async nota(i){soEq();return cp(notaD(i))},async anotar(i,t,rev){soEq();const n=notaD(i);if(rev!=null&&n.rev!==rev)return{...n,outro:true};b.ns[i]={t,rev:n.rev+1};guarda();return{rev:n.rev+1}}};
 return Object.fromEntries(Object.entries(api).map(([k,f])=>[k,typeof f==='function'&&k!=='aoRecuperar'?async(...a)=>{le();return f(...a)}:f]))}
/* Cofre do aparelho: o que ainda não subiu para a nuvem fica cifrado (AES-256-GCM).
   A chave é criada aqui, não pode ser lida nem copiada pela página, e é destruída ao sair. Sem suporte, a cópia fica só na memória. */
const cofre=(()=>{const m=new Map(),PR='saes_pend_',B='saes_cofre';let K=null,fila=Promise.resolve();
 const bd=(modo,f)=>new Promise((ok,no)=>{const q=indexedDB.open(B,1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onerror=()=>no(q.error);q.onsuccess=()=>{const x=q.result.transaction('k',modo),z=f(x.objectStore('k'));x.oncomplete=()=>{ok(z?.result);q.result.close()};x.onerror=()=>no(x.error)}});
 const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},de=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),chaves=()=>Object.keys(localStorage).filter(k=>k.startsWith(PR));
 const poe=async(k,v)=>{if(!K)return;const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(k)},K,new TextEncoder().encode(v)));if(m.get(k)===v)localStorage.setItem(k,'c1.'+b64(iv)+'.'+b64(c))};
 return{async abre(){if(!nuvem)return;try{K=await bd('readonly',o=>o.get('v1'))||null;if(!K){K=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);await bd('readwrite',o=>o.put(K,'v1'))}}catch{K=null}
   try{for(const k of chaves()){if(m.has(k))continue;const v=localStorage.getItem(k),[c1,iv,c]=v.split('.');if(c1!=='c1'){m.set(k,v);localStorage.removeItem(k);await poe(k,v);continue}try{m.set(k,new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:de(iv),additionalData:new TextEncoder().encode(k)},K,de(c))))}catch{localStorage.removeItem(k)}}}catch{}},
  g(k){if(nuvem)return m.get(k)??null;try{return localStorage.getItem(k)}catch{return null}},
  s(k,v){if(!nuvem){try{localStorage.setItem(k,v)}catch{}return}m.set(k,v);fila=fila.then(()=>m.get(k)===v?poe(k,v):0).catch(()=>{})},
  r(k){m.delete(k);try{localStorage.removeItem(k)}catch{}},
  async destroi(){if(!nuvem)return;await fila.catch(()=>{});m.clear();K=null;try{chaves().forEach(k=>localStorage.removeItem(k));await bd('readwrite',o=>o.delete('v1'))}catch{}}}})();
return{...(nuvem?criarNuvem():criarDemo()),juntar,juntaTexto,sao,cofre};
})();
