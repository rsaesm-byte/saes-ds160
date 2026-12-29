/* Onde os rascunhos ficam. Duas versões com as mesmas funções: nuvem (Supabase) e demonstração (só neste navegador). */
window.Dados=(()=>{
'use strict';
const C=window.CONFIG,nuvem=!!(C.url&&C.chave);
if(/service_role|sb_secret/.test(C.chave))throw new Error('Chave secreta em config.js. Troque pela chave publishable.');
const erro=(cod,m)=>Object.assign(new Error(m||cod),{cod});
/* junta duas versões: o que mudou aqui vale; o resto vem do servidor */
function juntar(base,meu,srv){const o={...srv},ig=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(const k of new Set([...Object.keys(base),...Object.keys(meu)])){if(ig(base[k],meu[k]))continue;
  if(k==='_q'||k==='_s'||k==='xdocs'||k==='xsup'||k==='ydocs'||k==='_d')o[k]={...(srv[k]||{}),...(meu[k]||{})};else if(meu[k]===undefined)delete o[k];else o[k]=meu[k]}
 return o}

function criarNuvem(){
 let manter=true;try{manter=localStorage.getItem('saes_manter')!=='0'}catch{}
 const gav=()=>manter?localStorage:sessionStorage;
 const sb=supabase.createClient(C.url,C.chave,{auth:{storageKey:'saes_sessao',storage:{getItem:k=>localStorage.getItem(k)??sessionStorage.getItem(k),setItem:(k,v)=>gav().setItem(k,v),removeItem:k=>{localStorage.removeItem(k);sessionStorage.removeItem(k)}}}});
 const ver=r=>{if(r.error){const m=r.error.message||'',c=r.error.code||'';throw erro(/Invalid login/i.test(m)?'login':/not confirmed/i.test(m)?'confirmar':/already registered/i.test(m)?'existe':/password/i.test(m)&&/weak|least|should/i.test(m+c)?'senha':/rate|too many/i.test(m+c)?'espera':/fetch|network/i.test(m)?'rede':/JWT|session/i.test(m)?'sessao':'outro',m)}return r.data};
 const linha=r=>({id:r.id,dono:r.dono,visto:r.visto,dados:{...r.dados,visa:r.visto},situacao:r.situacao,rev:r.rev,em:r.atualizado_em,cliente:r.perfis||null});
 const eu=async()=>{const{data}=await sb.auth.getSession();if(!data.session)return null;const p=ver(await sb.from('perfis').select('*').eq('id',data.session.user.id).single());return{id:p.id,email:p.email,nome:p.nome,papel:p.papel,idioma:p.idioma}};
 return{nuvem:true,sessao:eu,
  aoRecuperar:cb=>sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY')setTimeout(cb)}),
  async entrar(email,senha,m){manter=m;try{localStorage.setItem('saes_manter',m?'1':'0')}catch{}ver(await sb.auth.signInWithPassword({email,password:senha}));return eu()},
  async cadastrar(nome,email,senha,idioma){const d=ver(await sb.auth.signUp({email,password:senha,options:{data:{nome,idioma,consentiu:'sim'},emailRedirectTo:location.origin+location.pathname}}));return d.session?eu():null},
  async sair(){await sb.auth.signOut({scope:'local'})},
  async esqueci(email){ver(await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname}))},
  async novaSenha(s){ver(await sb.auth.updateUser({password:s}))},
  async idioma(id,l){await sb.from('perfis').update({idioma:l}).eq('id',id)},
  async meus(id){return ver(await sb.from('rascunhos').select('*').eq('dono',id).order('criado_em')).map(linha)},
  async todos(){return ver(await sb.from('rascunhos').select('*,perfis(nome,email,idioma)').order('atualizado_em',{ascending:false}).limit(1000)).map(linha)},
  async um(id){return linha(ver(await sb.from('rascunhos').select('*,perfis(nome,email,idioma)').eq('id',id).single()))},
  async criar(dono,visto,dados){return linha(ver(await sb.from('rascunhos').insert({visto,dados}).select().single()))},
  async gravar(id,rev,muda){const d=ver(await sb.from('rascunhos').update(muda).eq('id',id).eq('rev',rev).select());return d.length?linha(d[0]):null},
  async apagar(id){const d=ver(await sb.from('rascunhos').delete().eq('id',id).select('id'));if(!d.length)throw erro('outro')},
  async pedidos(ids){return ids.length?ver(await sb.from('pedidos').select('*').in('rascunho',ids).order('criado_em')):[]},
  async pedir(rascunho,texto){ver(await sb.from('pedidos').insert({rascunho,texto}))},
  async feito(id,feito){ver(await sb.from('pedidos').update({feito}).eq('id',id))},
  async tirarPedido(id){ver(await sb.from('pedidos').delete().eq('id',id))},
  async nota(rascunho){return ver(await sb.from('notas').select('texto').eq('rascunho',rascunho).maybeSingle())?.texto||''},
  async anotar(rascunho,texto){ver(await sb.from('notas').upsert({rascunho,texto,atualizado_em:new Date().toISOString()}))}};
}

function criarDemo(){
 const K='saes_demo_v1',id=()=>crypto.randomUUID?.()||String(Math.random()).slice(2),ag=()=>new Date().toISOString(),cp=x=>JSON.parse(JSON.stringify(x));
 /* exemplos dos pedidos de imigração: entram também em demonstrações já abertas neste navegador */
 const exemplos=()=>{if(b.im)return;b.im=1;const c=b.us.find(u=>u.email==='cliente@exemplo.com');if(!c)return;const x={id:id(),nome:'Lucas Exemplo',email:'lucas@exemplo.com',papel:'cliente',idioma:'en',senha:'saes-demo'};b.us.push(x);b.rs.push({id:id(),dono:x.id,visto:'AOS',dados:DS.exemplo('AOS'),situacao:'enviado',rev:1,em:ag()})};
 let b=null;try{b=JSON.parse(localStorage.getItem(K))}catch{}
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
 const pub=u=>u&&{id:u.id,email:u.email,nome:u.nome,papel:u.papel,idioma:u.idioma},lin=r=>({...cp(r),cliente:pub(b.us.find(u=>u.id===r.dono))}),ach=i=>b.rs.find(r=>r.id===i);
 return{nuvem:false,async sessao(){return pub(b.us.find(u=>u.id===b.eu))||null},aoRecuperar(){},
  async entrar(e,s){const u=b.us.find(u=>u.email===e.toLowerCase()&&u.senha===s);if(!u)throw erro('login');b.eu=u.id;guarda();return pub(u)},
  async cadastrar(nome,email){if(b.us.some(u=>u.email===email.toLowerCase()))throw erro('existe');const u={id:id(),nome,email:email.toLowerCase(),papel:'cliente',idioma:arguments[3]||'pt',senha:arguments[2]};b.us.push(u);b.eu=u.id;guarda();return pub(u)},
  async sair(){b.eu=null;guarda()},async esqueci(){throw erro('demo')},async novaSenha(){},
  async idioma(i,l){const u=b.us.find(u=>u.id===i);if(u){u.idioma=l;guarda()}},
  async meus(i){return b.rs.filter(r=>r.dono===i).map(lin)},async todos(){return[...b.rs].sort((x,y)=>y.em.localeCompare(x.em)).map(lin)},async um(i){return lin(ach(i))},
  async criar(dono,visto,dados){const r={id:id(),dono,visto,dados:{...cp(dados),visa:visto},situacao:'editando',rev:1,em:ag()};b.rs.push(r);guarda();return lin(r)},
  async gravar(i,rev,m){const r=ach(i);if(r.rev!==rev)return null;Object.assign(r,cp(m),{rev:rev+1,em:ag()});guarda();return lin(r)},
  async apagar(i){b.rs=b.rs.filter(r=>r.id!==i);b.ps=b.ps.filter(p=>p.rascunho!==i);delete b.ns[i];guarda()},
  async pedidos(ids){return cp(b.ps.filter(p=>ids.includes(p.rascunho)))},async pedir(rascunho,texto){b.ps.push({id:id(),rascunho,texto,feito:false,criado_em:ag()});guarda()},
  async feito(i,f){b.ps.find(p=>p.id===i).feito=f;guarda()},async tirarPedido(i){b.ps=b.ps.filter(p=>p.id!==i);guarda()},
  async nota(i){return b.ns[i]||''},async anotar(i,t){b.ns[i]=t;guarda()}};
}
return{...(nuvem?criarNuvem():criarDemo()),juntar};
})();
