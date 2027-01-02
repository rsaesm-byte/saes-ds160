/* Resumo do caso para a equipe: janela de aplicação, histórico, corte, divórcio, sponsor e o Tier calculado.
   Lê só as respostas do cliente. Não é avaliação jurídica: a equipe confirma e pode mudar o Tier.
   Regras conferidas em 30/12/2026: I-751 (90 dias antes do vencimento) e N-400 (90 dias antes de completar 3 ou 5 anos). */
(()=>{
'use strict';
const X=s=>{const[p,e,n]=s.split('|');if(e)ES[p]??=e;if(n)EN[p]??=n;return p};
const ISO=/^\d{4}-\d\d-\d\d$/,dt=s=>ISO.test(s||'')?new Date(s+'T12:00'):null,iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mais=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)},anos=(s,n)=>{const d=dt(s),m=d.getMonth();d.setFullYear(d.getFullYear()+n);if(d.getMonth()!==m)d.setDate(0);return iso(d)};
/* sim, não ou sem resposta, juntando várias perguntas */
const junta=(D,k)=>{const v=k.filter(x=>x!=='vis5'||D.vis!=='NO').map(x=>D[x]);return v.includes('YES')?'YES':v.length&&v.every(x=>x==='NO')?'NO':''};
const PERG={
 ja:{B2:['pet','vis'],F1:['pet','vis'],F2:['pet','vis'],IV:['vis'],AOS:['b_im1','b_out3','b_cons','p_pet']},
 neg:{B2:['ref','vis5'],F1:['ref','vis5'],F2:['ref','vis5'],IV:['ref','vis5','vio0','vio1'],AOS:['b_im3','b_im4']},
 corte:{B2:['s4_1'],F1:['s4_1'],F2:['s4_1'],IV:['vio4','vio5','vio9','s4_1'],AOS:['b_im7','b_im8','b_im9','b_im10'],ROC:['b_rem'],NAT:['n11c11','n11c12']},
 pol:{B2:['s2_0'],F1:['s2_0'],F2:['s2_0'],IV:['xpri','s2_0'],AOS:['b_xpri','b_cr0','b_cr1'],ROC:['b_xpri'],NAT:['xpri','n11c0']},
 fraude:{B2:['s4_0'],F1:['s4_0'],F2:['s4_0'],IV:['s4_0','vio11'],NAT:['n11a0']},
 status:{IV:['vio3','vio14','vio15'],AOS:['b_im5','b_im6']}};
const P539={ja:['ext'],neg:[],corte:['s1'],pol:['q3'],status:['s0']};
/* c = cor: ok, at (atenção), al (alerta), na (sem resposta), nt (neutro). v aceita {x} com data em d */
/* DS.vivas devolve o mesmo objeto enquanto as respostas não mudam: o resumo é feito uma vez por dia e por rascunho */
const JA=new WeakMap,ver=(r,hoje)=>{const D=DS.vivas(r.dados||{},r.visto),H=hoje||iso(new Date()),m=JA.get(D);if(m&&m.H===H&&m.v===r.visto)return m.x;const x=faz(r.visto,D,H);JA.set(D,{H,v:r.visto,x});return x};
function faz(v,D,H){const L=[],m3=[],m2=[],fa=[],I5=v==='COS'||v==='EOS',p=k=>I5?k==='neg'?D.ext==='YES'?(D.exts||[]).some(x=>x.s==='DENIED')?'YES':'NO':D.ext==='NO'?'NO':'':P539[k]?junta(D,P539[k]):null:PERG[k][v]?junta(D,PERG[k][v]):null;
 const add=(k,n,val,c,o={})=>L.push({k,n:X(n),v:X(val),c,...o});
 const sn=(k,n,cs,simTx,naoTx)=>{const x=p(k);if(x===null)return null;if(!x)fa.push(k);add(k,n,x==='YES'?simTx:x==='NO'?naoTx:'Sem resposta|Sin respuesta|No answer',x==='YES'?cs:x==='NO'?'ok':'na');return x};
 /* janela para dar entrada */
 let jan=null;const J=(s,tx,o={})=>{jan={s,...o};add('jan','Janela para aplicar|Ventana para aplicar|Filing window',tx,s==='aberta'?'ok':s==='passou'?'al':s==='falta'?'na':s==='abre'?'at':'nt',o)};
 if(v==='ROC'){const f=dt(D.gce)?D.gce:dt(D.gcd)?anos(D.gcd,2):null,so=['DIVORCE','DEATH','HARDSHIP','WAIVER'].includes(D.base);
  if(so)J('livre','Sem o cônjuge: pode enviar a qualquer momento|Sin el cónyuge: puede enviar en cualquier momento|Without the spouse: may be filed at any time',f?{d:f,ex:X('Green card vence em {x}|La green card vence el {x}|Green card expires on {x}')}:{});
  else if(!f)J('falta','Falta a data do green card|Falta la fecha de la green card|Green card date is missing');
  else{const a=mais(f,-90);if(H<a)J('abre','Abre em {x}|Abre el {x}|Opens on {x}',{d:a,fim:f});else if(H<=f)J('aberta','Aberta até {x}|Abierta hasta el {x}|Open until {x}',{d:f,fim:f});else J('passou','Venceu em {x}|Venció el {x}|Expired on {x}',{d:f,fim:f})}
  if(D.base==='SEPARATED')m2.push(X('separado, ainda casado|separado, aún casado|separated, still married'));if(jan.s==='passou')m3.push(X('prazo do I-751 vencido|plazo del I-751 vencido|I-751 deadline passed'))}
 else if(v==='NAT'){const n=/^3/.test(D.nb||'')?3:/^5/.test(D.nb||'')?5:0;if(!dt(D.ngc)||!D.nb)J('falta','Falta a data do green card ou a regra|Falta la fecha de la green card o la regla|Green card date or rule is missing');else if(!n)J('livre','Regra especial: a equipe confere|Regla especial: el equipo verifica|Special rule: the team checks');
  else{const a=mais(anos(D.ngc,n),-90);if(H<a)J('abre','Abre em {x}',{d:a});else J('aberta','Aberta desde {x}|Abierta desde el {x}|Open since {x}',{d:a})}}
 else if(v==='AOS'){const c=/CITIZEN/.test(D.p_st||'');if(!D.p_st)J('falta','Falta o status do peticionário|Falta el estatus del peticionario|Petitioner\'s status is missing');else if(D.b_ewi==='NO INSPECTION')J('depende','Precisa de análise: entrada sem inspeção|Requiere análisis: entrada sin inspección|Needs review: entry without inspection');else if(c)J('aberta','Aberta: cônjuge de cidadão não espera fila|Abierta: el cónyuge de ciudadano no espera turno|Open: a citizen\'s spouse does not wait in line');else J('depende','Depende do Visa Bulletin (F2A)|Depende del Visa Bulletin (F2A)|Depends on the Visa Bulletin (F2A)')}
 else if(v==='IV')J('depende','Conforme o NVC. Falar com o NVC pelo menos uma vez por ano|Según el NVC. Contactar al NVC al menos una vez al año|Set by the NVC. Contact the NVC at least once a year');
 else if(I5){const q=GUIA.prazo539(D);if(!q.f)J('falta',q.ds?'Falta o término do programa|Falta el término del programa|Program end date is missing':'Falta a data do I-94|Falta la fecha del I-94|I-94 date is missing');else if(q.s==='passou')J('passou',q.ds?'Programa terminou em {x}|El programa terminó el {x}|Program ended on {x}':'I-94 venceu em {x}|El I-94 venció el {x}|I-94 expired on {x}',{d:q.f,fim:q.f});else J('aberta',q.ds?'Aberta: programa até {x}|Abierta: programa hasta el {x}|Open: program until {x}':'Aberta: I-94 até {x}|Abierta: I-94 hasta el {x}|Open: I-94 until {x}',{d:q.f,fim:q.f});if(q.s==='passou')m3.push(X('prazo do I-94 vencido|plazo del I-94 vencido|I-94 deadline passed'));else if(q.s==='curto')m2.push(X('prazo do I-94 em 45 dias ou menos|plazo del I-94 en 45 días o menos|I-94 deadline within 45 days'))}
 else{const c=dt(D.arr)?D.arr:dt(D.arr2)?D.arr2:null;c?J(c<H?'passou':'livre',c<H?'Viagem marcada para {x}, já passou|Viaje previsto para el {x}, ya pasó|Trip planned for {x}, already past':'Sem janela fixa. Viagem em {x}|Sin ventana fija. Viaje el {x}|No fixed window. Trip on {x}',{d:c}):J('livre','Sem janela fixa|Sin ventana fija|No fixed window')}
 const ja=sn('ja','Já aplicou antes|Ya aplicó antes|Applied before','at','Sim|Sí|Yes','Não|No|No'),neg=sn('neg','Negativa anterior|Negativa anterior|Prior denial','al','Sim','Não'),co=sn('corte','Corte ou deportação|Corte o deportación|Court or removal','al','Sim','Não'),po=sn('pol','Polícia ou tribunal|Policía o tribunal|Police or court record','al','Sim','Não');
 if(neg==='YES'&&Array.isArray(D.negs)&&D.negs.length)L.at(-3).q=D.negs.length;
 if(ja==='YES')m2.push(X('pedido anterior|solicitud anterior|prior filing'));if(neg==='YES')m2.push(X('negativa anterior|negativa anterior|prior denial'));if(co==='YES')m3.push(X('corte ou deportação|corte o deportación|court or removal'));if(po==='YES')m3.push(X('polícia ou tribunal|policía o tribunal|police or court record'));
 /* estado civil: divórcio atual ou de casamentos anteriores */
 {const at=D.marital||(v==='AOS'?'MARRIED':v==='ROC'?({DIVORCE:'DIVORCED',DEATH:'WIDOWED',SEPARATED:'SEPARATED',JOINT:'MARRIED'})[D.base]||D.b_mst:''),an=v==='AOS'?['b_xmar','p_xmar']:['xmar'],xm=v==='ROC'?'NO':junta(D,an),reps=v==='AOS'?[...(D.b_xmars||[]),...(D.p_xmars||[])]:D.xmars||[],dv=reps.filter(x=>x.h==='DIVORCE').length,E={MARRIED:'Casado(a)|Casado(a)|Married',SINGLE:'Solteiro(a)|Soltero(a)|Single',DIVORCED:'Divorciado(a)|Divorciado(a)|Divorced',WIDOWED:'Viúvo(a)|Viudo(a)|Widowed',SEPARATED:'Separado(a)|Separado(a)|Separated','LEGALLY SEPARATED':'Separado(a)','COMMON LAW MARRIAGE':'União estável|Unión de hecho|Common-law marriage','CIVIL UNION/DOMESTIC PARTNERSHIP':'União estável',ANNULLED:'Casamento anulado|Matrimonio anulado|Marriage annulled'};for(const k in E)X(E[k]);
  const jd=at==='DIVORCED'||dv>0;add('civ','Estado civil|Estado civil|Marital status',E[at]||(at?'Outro|Otro|Other':'Sem resposta'),at==='DIVORCED'||at==='SEPARATED'||at==='LEGALLY SEPARATED'?'at':at?'ok':'na');
  add('div','Divórcio|Divorcio|Divorce',jd?'Sim':xm==='YES'?'Casamento anterior|Matrimonio anterior|Prior marriage':xm==='NO'||at==='SINGLE'?'Não':'Sem resposta',jd||xm==='YES'?'at':xm==='NO'||at==='SINGLE'?'ok':'na',dv>1?{q:dv}:{});if(jd||xm==='YES')m2.push(X('divórcio ou casamento anterior|divorcio o matrimonio anterior|divorce or prior marriage'))}
 /* quem sustenta o pedido */
 if(v==='AOS'){const s=D.p_js;add('spo','Sponsor|Sponsor|Sponsor',s==='NOT NEEDED'?'Peticionário basta|El peticionario basta|Petitioner is enough':s==='YES'?'Segundo sponsor definido|Segundo sponsor definido|Joint sponsor set':s==='NO'?'Precisa e ainda não tem|Lo necesita y aún no lo tiene|Needed, not found yet':s?'Não sabe se precisa|No sabe si lo necesita|Not sure if needed':'Sem resposta',s==='NOT NEEDED'?'ok':s==='NO'?'al':s?'at':'na',s==='YES'&&D.p_jsn?{ex:D.p_jsn,cru:1}:{});if(s==='NO')m3.push(X('sem sponsor|sin sponsor|no sponsor'));else if(s&&s!=='NOT NEEDED')m2.push(X('segundo sponsor|segundo sponsor|joint sponsor'));if(!s)fa.push('spo')}
 else if(v==='IV'){const n=[D.ptgiv,D.ptsur].filter(Boolean).join(' '),j=D.spon==='JOINT SPONSOR',ex=j?D.js_n:n;add('spo','Sponsor',j?(D.js_n?'Segundo sponsor definido':'Precisa e ainda não tem'):D.spon==='DO NOT KNOW'?'Não sabe se precisa':D.spon||n?'Peticionário|Peticionario|Petitioner':'Sem resposta',j?(D.js_n?'at':'al'):D.spon==='DO NOT KNOW'?'at':D.spon||n?'ok':'na',ex?{ex,cru:1}:{});if(j)m2.push(X('segundo sponsor'));if(D.pt_dom==='NO'){add('dom','Peticionário nos EUA|Peticionario en EE. UU.|Petitioner in the U.S.','Não','at');m2.push(X('peticionário mora fora dos EUA|el peticionario vive fuera de EE. UU.|petitioner lives abroad'))}}
 else if(I5)add('spo','Quem paga|Quién paga|Who pays',!D.fs?'Sem resposta':D.fs==='SELF'?'O próprio cliente|El propio cliente|The client':D.fs==='BOTH'?'Cliente e patrocinador|Cliente y patrocinador|Client and sponsor':'Patrocinador|Patrocinador|Sponsor',!D.fs?'na':D.fs==='SELF'?'ok':'at',D.sp_n?{ex:D.sp_n,cru:1}:{});
 else if(DS.VISA[v].g!=='im'){const o=['OTHER PERSON','OTHER COMPANY/ORGANIZATION'].includes(D.payer);add('spo','Quem paga|Quién paga|Who pays',!D.payer?'Sem resposta':o?'Outra pessoa ou empresa|Otra persona o empresa|Another person or company':D.payer==='SELF'?'O próprio cliente|El propio cliente|The client':'Empregador|Empleador|Employer',!D.payer?'na':o?'at':'ok')}
 else add('spo','Sponsor','Não se aplica|No aplica|Not applicable','nt');
 /* pontos do tipo de pedido */
 if(v==='AOS'){const e=D.b_ewi,n=D.b_now;add('ent','Entrada nos EUA|Entrada a EE. UU.|U.S. entry',e==='NO INSPECTION'?'Sem inspeção|Sin inspección|Without inspection':e?'Com inspeção|Con inspección|Inspected':'Sem resposta',e==='NO INSPECTION'?'al':e?'ok':'na');if(e==='NO INSPECTION')m3.push(X('entrada sem inspeção|entrada sin inspección|entry without inspection'));
  add('sta','Status atual|Estatus actual|Current status',n==='IN STATUS'?'Em dia|Al día|In status':n==='EXPIRED'||n==='NO STATUS'?'Vencido ou sem status|Vencido o sin estatus|Expired or no status':n==='PENDING APPLICATION'?'Pedido pendente|Solicitud pendiente|Pending application':n?'Não sabe|No sabe|Not sure':'Sem resposta',n==='IN STATUS'?'ok':n?'at':'na',dt(D.b_eexp)?{d:D.b_eexp,ex:X('I-94 até {x}|I-94 hasta el {x}|I-94 until {x}')}:{});if(n&&n!=='IN STATUS')m2.push(X('status vencido ou incerto|estatus vencido o incierto|expired or unclear status'));
  if(D.p_st)add('pet','Peticionário',/CITIZEN/.test(D.p_st)?'Cidadão americano|Ciudadano estadounidense|U.S. citizen':'Residente|Residente|Permanent resident',/CITIZEN/.test(D.p_st)?'ok':'at');if(D.p_st&&!/CITIZEN/.test(D.p_st))m2.push(X('peticionário residente|peticionario residente|resident petitioner'));if(D.b_im12==='YES')m3.push(X('regra de dois anos do J-1|regla de dos años del J-1|J-1 two-year rule'))}
 if(I5){const N={B2:'B-2, turista|B-2, turista|B-2 visitor',F1:'F-1, estudante|F-1, estudiante|F-1 student',F2:'F-2, dependente|F-2, dependiente|F-2 dependent',EOS:'B-2, mais tempo|B-2, más tiempo|B-2, more time'},a=v==='EOS'?'EOS':D.cos;add('ped','Pedido|Solicitud|Request',N[a]||'Sem resposta',a?'ok':'na');
  add('sta','Status atual',D.st_now==='OTHER'?'Outro':D.st_now?D.st_now+'|'+D.st_now+'|'+D.st_now:'Sem resposta',D.st_now==='OTHER'?'at':D.st_now?'ok':'na');
  const j=v==='COS'&&(/^J/.test(D.st_now||'')||D.s3==='YES'),w=D.j212==='YES'&&D.j212w==='YES';if(j){add('j21','Regra de dois anos do J-1|Regla de dos años de la J-1|J-1 two-year rule',D.j212==='NO'?'Não se aplica|No se aplica|Does not apply':w?'Com perdão (waiver)|Con exención (waiver)|Waived':D.j212==='YES'?'Se aplica, sem perdão|Se aplica, sin exención|Applies, no waiver':'Conferir o DS-2019|Revisar el DS-2019|Check the DS-2019',D.j212==='NO'?'ok':w?'at':D.j212==='YES'?'al':'at');if(D.j212==='YES'&&!w)m3.push(X('regra de dois anos do J-1'));else if(D.j212!=='NO')m2.push(X('regra de dois anos do J-1'))}
  const sem=D.s2==='YES'&&(D.s2r||[]).some(x=>x.au&&x.au!=='YES');if(D.s2==='YES')add('tra','Trabalho nos EUA|Trabajo en EE. UU.|U.S. work',sem?'Sem autorização confirmada|Sin autorización confirmada|Authorization not confirmed':'Com autorização|Con autorización|Authorized',sem?'al':'ok');if(sem)m3.push(X('trabalho sem autorização confirmada|trabajo sin autorización confirmada|work without confirmed authorization'));
  if([0,1,2].some(i=>D['q'+i]==='YES'))m3.push(X('pedido de imigrante|petición de inmigrante|immigrant filing'));if([...[0,1,2,3,4].flatMap(i=>['h'+i,'m'+i])].some(k=>D[k]==='YES'))m3.push(X('resposta sensível de segurança|respuesta delicada de seguridad|sensitive security answer'));
  if(D.cu_ja==='YES'&&/^B/.test(D.st_now||''))m3.push(X('curso começado em B-1 ou B-2|curso comenzado en B-1 o B-2|course started in B-1 or B-2'));if(D.st_par==='YES')m3.push(X('programa parou antes|programa terminado antes|program stopped early'));if(D.viaj==='YES')m2.push(X('viagem antes da resposta|viaje antes de la respuesta|travel before the decision'));if(D.out==='YES')m2.push(X('outro pedido pendente|otra solicitud pendiente|another pending request'))}
 if(v==='ROC'){const B={JOINT:'Junto com o cônjuge|Junto con el cónyuge|Jointly with spouse',SEPARATED:'Separados, sem divórcio|Separados, sin divorcio|Separated, not divorced',DIVORCE:'Dispensa por divórcio|Exención por divorcio|Divorce waiver',DEATH:'Viuvez|Viudez|Widowed spouse',HARDSHIP:'Dispensa por dificuldade extrema|Exención por dificultad extrema|Extreme hardship waiver',WAIVER:'Dispensa especial|Exención especial|Special waiver',CHILD:'Filho em pedido separado|Hijo en petición separada|Child filing separately'};for(const k in B)X(B[k]);add('bas','Tipo de pedido|Tipo de petición|Type of petition',B[D.base]||'Sem resposta',D.base==='JOINT'?'ok':D.base?'at':'na');if(['DIVORCE','HARDSHIP','WAIVER'].includes(D.base))m3.push(X('pedido sem o cônjuge|petición sin el cónyuge|filing without the spouse'));if(D.base==='DEATH')m2.push(X('viuvez|viudez|widowed'))}
 if(v==='NAT'){if(D.nb)add('reg','Regra|Regla|Rule',/^3/.test(D.nb)?'3 anos, casado com cidadão|3 años, casado con ciudadano|3 years, married to a citizen':/^5/.test(D.nb)?'5 anos|5 años|5 years':'Especial|Especial|Special','ok');const T=(D.trips||[]).map(x=>dt(x.d1)&&dt(x.d2)?Math.round((dt(x.d2)-dt(x.d1))/864e5):0),mx=Math.max(0,...T);add('via','Viagem mais longa|Viaje más largo|Longest trip',D.xtrip==='NO'?'Nenhuma|Ninguno|None':mx?'{n} dias|{n} días|{n} days':'Sem resposta',mx>=365?'al':mx>=180?'at':mx||D.xtrip==='NO'?'ok':'na',mx?{nn:mx}:{});if(mx>=365)m3.push(X('viagem de um ano ou mais|viaje de un año o más|trip of a year or more'));else if(mx>=180)m2.push(X('viagem de mais de seis meses|viaje de más de seis meses|trip over six months'));
  const im=(D.impo||[]).some(x=>x.dv==='YES'||x.f==='NO')||D.n11a2==='YES';if(D.impo?.length||D.n11a2)add('imp','Impostos|Impuestos|Taxes',im?'Pendência|Pendiente|Issue to review':'Em dia',im?'at':'ok');if(im)m2.push(X('pendência de imposto|pendiente de impuestos|tax issue'))}
 if(p('fraude')==='YES'){add('fra','Fraude ou falsa cidadania|Fraude o falsa ciudadanía|Fraud or false citizenship claim','Sim','al');m3.push(X('fraude ou falsa cidadania|fraude o falsa ciudadanía|fraud or false citizenship claim'))}
 if(p('status')==='YES'){add('vio','Trabalho ou permanência irregular|Trabajo o permanencia irregular|Unauthorized work or stay','Sim','at');(v==='IV'?m3:m2).push(X('trabalho ou permanência irregular|trabajo o permanencia irregular|unauthorized work or stay'))}
 {const x=v==='AOS'?D.b_pe:D.pexp;if(dt(x)){const f=Math.round((dt(x)-dt(H))/864e5);add('pas','Passaporte|Pasaporte|Passport',f<0?'Venceu em {x}':'Vale até {x}|Válido hasta el {x}|Valid until {x}',f<0?'al':f<240&&v!=='AOS'?'at':'ok',{d:x})}}
 const n=m3.length?3:m2.length?2:1;return{L,jan,n,mot:[...new Set([...m3,...m2])],prov:fa.length>0}}
/* data do I-94 de COS e EOS; vazio com D/S */
window.CASO={ver,i94:D=>D&&D.st_ds!=='YES'&&dt(D.st_exp)?D.st_exp:''};
['Venceu em {x}','Peticionário|Peticionario|Petitioner','Em dia|Al día|In status'].forEach(X);
/* Tiers: nomes, emojis e cores. A equipe muda tudo em Configurações */
CASO.padrao={niveis:[{id:1,n:X('Tier 1: Simples|Tier 1: Simple|Tier 1: Simple'),e:'🟢',c:1},{id:2,n:X('Tier 2: Atenção|Tier 2: Atención|Tier 2: Attention'),e:'🟡',c:2},{id:3,n:X('Tier 3: Complexo|Tier 3: Complejo|Tier 3: Complex'),e:'🔴',c:3}],planos:[{id:'p1',n:X('Essencial|Esencial|Essential'),e:'🥉',c:5},{id:'p2',n:'Plus',e:'🥈',c:4},{id:'p3',n:'Premium',e:'🥇',c:6}]};
CASO.EMOJI='🟢 🟡 🟠 🔴 🔵 🟣 ⚪ ⚫ 🥇 🥈 🥉 🏆 🏅 👑 💎 ⭐ 🌟 ✨ 🚀 ✈️ 🛫 🗽 🌎 🏠 🛡️ ⚖️ 📌 📎 📋 ⏳ ⚡ 🔥 🌱 🍀 🧭 🎯 💼 🤝 👨‍👩‍👧 ❤️ 🔔 ⚠️ ✅ 🧩'.split(' ');
`Resumo do caso|Resumen del caso|Case summary
Resumo|Resumen|Summary
Configurações|Configuración|Settings
Tiers dos clientes|Tiers de los clientes|Client tiers
Mude o nome, o emoji e a cor. Só a equipe vê os Tiers.|Cambie el nombre, el emoji y el color. Solo el equipo ve los Tiers.|Change the name, emoji and color. Only the team sees Tiers.
Complexidade do caso|Complejidad del caso|Case complexity
O sistema calcula pelas respostas. A equipe pode mudar em cada cliente.|El sistema lo calcula según las respuestas. El equipo puede cambiarlo en cada cliente.|Calculated from the answers. The team can change it for each client.
Plano contratado|Plan contratado|Service plan
A equipe escolhe em cada cliente.|El equipo lo elige en cada cliente.|The team chooses it for each client.
Adicionar plano|Agregar plan|Add plan
Novo plano|Nuevo plan|New plan
Nome do Tier|Nombre del Tier|Tier name
Escolher emoji|Elegir emoji|Choose emoji
Outro emoji|Otro emoji|Another emoji
Cor {n}|Color {n}|Color {n}
Salvar configurações|Guardar configuración|Save settings
Configurações salvas|Configuración guardada|Settings saved
Voltar aos nomes originais|Volver a los nombres originales|Reset to original names
Dê um nome a cada Tier.|Póngale nombre a cada Tier.|Give each Tier a name.
Sem plano|Sin plan|No plan
Automático: {x}|Automático: {x}|Automatic: {x}
Tier alterado|Tier cambiado|Tier updated
Por quê: {x}|Por qué: {x}|Why: {x}
Nenhum ponto de atenção nas respostas.|Ningún punto de atención en las respuestas.|No points of concern in the answers.
Provisório: faltam respostas importantes.|Provisional: faltan respuestas importantes.|Provisional: important answers are missing.
Definido pela equipe|Definido por el equipo|Set by the team
Calculado pelas respostas do cliente. Confirme com ele e, nos casos com alerta, com um advogado de imigração.|Calculado según las respuestas del cliente. Confírmelo con él y, en los casos con alerta, con un abogado de inmigración.|Based on the client's answers. Confirm with the client and, for flagged cases, with an immigration attorney.
Prazo do cliente|Plazo del cliente|Client deadline
Não definido|No definido|Not set
Cartões|Tarjetas|Cards
Lista|Lista|List
Todos os Tiers|Todos los Tiers|All Tiers
Filtrar por Tier|Filtrar por Tier|Filter by Tier
{a} de {b} documentos aprovados|{a} de {b} documentos aprobados|{a} of {b} documents approved
As mudanças nas configurações serão perdidas.|Los cambios en la configuración se perderán.|Your settings changes will be lost.
Este plano está em uso por {n} cliente(s).|Este plan está en uso por {n} cliente(s).|This plan is in use by {n} client(s).
Checklists e Tiers|Listas y Tiers|Checklists and Tiers
Cancelado|Cancelado|Cancelled
Manual|Manual|Manual
Manual da equipe|Manual del equipo|Team manual
Como usar esta aba|Cómo usar esta pestaña|How to use this tab
Buscar no manual|Buscar en el manual|Search the manual
Índice do manual|Índice del manual|Manual index
Partes do manual|Partes del manual|Parts of the manual
As partes do manual|Las partes del manual|The parts of the manual
Parte {n}|Parte {n}|Part {n}
Capítulos|Capítulos|Chapters
capítulos|capítulos|chapters
serviços|servicios|services
termos no glossário|términos en el glosario|glossary terms
{n} capítulo|{n} capítulo|{n} chapter
{n} capítulos|{n} capítulos|{n} chapters
Capítulo {a} de {b}|Capítulo {a} de {b}|Chapter {a} of {b}
{a} de {b} capítulos lidos|{a} de {b} capítulos leídos|{a} of {b} chapters read
Você está em|Usted está en|You are in
Já li este capítulo|Ya leí este capítulo|I have read this chapter
Lido|Leído|Read
Anterior|Anterior|Previous
Próximo|Siguiente|Next
Dica|Consejo|Tip
Atenção|Atención|Important
Diga ao cliente|Dígale al cliente|Tell the client
Copiar em|Copiar en|Copy in
Tudo o que você precisa para atender bem|Todo lo que necesita para atender bien|Everything you need to serve clients well
Do primeiro contato à decisão do governo. Cada aba é uma parte, e cada parte tem capítulos curtos.|Del primer contacto a la decisión del gobierno. Cada pestaña es una parte, y cada parte tiene capítulos cortos.|From first contact to the government's decision. Each tab is a part, and each part has short chapters.
Começar a leitura|Empezar la lectura|Start reading
Continuar: {x}|Continuar: {x}|Continue: {x}
Você leu o manual inteiro.|Usted leyó todo el manual.|You have read the whole manual.
Como usar este manual|Cómo usar este manual|How to use this manual
Escolha uma parte|Elija una parte|Choose a part
Pelas abas coloridas ou pelos cartões abaixo.|Por las pestañas de colores o las tarjetas de abajo.|Use the colored tabs or the cards below.
Leia um capítulo por vez|Lea un capítulo a la vez|Read one chapter at a time
Marque o que já leu para saber onde parou.|Marque lo que ya leyó para saber dónde quedó.|Mark what you have read so you know where you stopped.
Ou busque|O busque|Or search
Digite uma palavra na busca do manual, como prazo ou carta.|Escriba una palabra en la búsqueda del manual, como plazo o carta.|Type a word in the manual search, such as deadline or letter.
Quem está começando|Quien está empezando|New to the team
Leia estes cinco capítulos no primeiro dia.|Lea estos cinco capítulos el primer día.|Read these five chapters on your first day.
1 capítulo fala de “{q}”|1 capítulo habla de “{q}”|1 chapter mentions “{q}”
{n} capítulos falam de “{q}”|{n} capítulos hablan de “{q}”|{n} chapters mention “{q}”
Nada encontrado para “{q}”|Nada encontrado para “{q}”|Nothing found for “{q}”
Tente uma palavra mais curta, como prazo, senha ou carta.|Pruebe una palabra más corta, como plazo, contraseña o carta.|Try a shorter word, such as deadline, password or letter.
Não foi possível abrir o manual. Verifique a internet e tente de novo.|No se pudo abrir el manual. Revise internet e intente de nuevo.|The manual could not be opened. Check your connection and try again.
O cliente responde|El cliente responde|The client answers
A equipe revisa e pede o que falta|El equipo revisa y pide lo que falta|The team reviews and asks for what is missing
Os documentos são conferidos|Se revisan los documentos|Documents are checked
A equipe copia para o site oficial|El equipo copia al sitio oficial|The team copies into the official site
O cliente treina para a entrevista|El cliente practica para la entrevista|The client practices for the interview
O caso é concluído|El caso se concluye|The case is closed
O cliente marca Enviado, a equipe confere e aprova. Se algo estiver errado, recusa com o motivo e o cliente envia de novo.|El cliente marca Enviado, el equipo revisa y aprueba. Si algo está mal, lo rechaza con el motivo y el cliente envía de nuevo.|The client marks Sent, the team reviews and approves. If something is wrong, it is rejected with a reason and the client sends it again.
Tier 2: Atenção|Tier 2: Atención|Tier 2: Attention
Aberta|Abierta|Open
Janela para aplicar|Ventana para aplicar|Filing window
Negativa anterior|Negativa anterior|Prior denial
Sem resposta|Sin respuesta|No answer
Nome, serviço e situação do formulário.|Nombre, servicio y situación del formulario.|Name, service and form status.
Complexidade do caso e plano contratado.|Complejidad del caso y plan contratado.|Case complexity and service plan.
Até quando enviar os documentos e quando o pedido pode ser enviado.|Hasta cuándo enviar los documentos y cuándo se puede enviar la solicitud.|Document deadline and when the case can be filed.
O histórico que muda a estratégia: pedidos, negativa, corte, divórcio e sponsor.|El historial que cambia la estrategia: solicitudes, negativa, corte, divorcio y sponsor.|History that changes the strategy: filings, denials, court, divorce and sponsor.
Quanto do formulário e dos documentos está pronto.|Cuánto del formulario y de los documentos está listo.|How much of the form and documents is ready.
Tiers|Tiers|Tiers
Planos|Planes|Plans
Situações|Situaciones|Statuses
Etapas do caso|Etapas del caso|Case stages
Painel e abas|Panel y pestañas|Dashboard and tabs
Grupos de documentos|Grupos de documentos|Document groups
Nome|Nombre|Name
Cor|Color|Color
Ocultar|Ocultar|Hide
Mostrar|Mostrar|Show
português|portugués|Portuguese
espanhol|español|Spanish
inglês|inglés|English
Nome em português|Nombre en portugués|Name in Portuguese
Nome em espanhol|Nombre en español|Name in Spanish
Nome em inglês|Nombre en inglés|Name in English
Serviço|Servicio|Service
Tipo de etapa|Tipo de etapa|Stage type
Marco: só registra que aconteceu|Hito: solo registra que ocurrió|Milestone: only records that it happened
Compromisso: tem dia marcado|Compromiso: tiene día fijado|Appointment: has a set date
Resposta com prazo: gera alerta|Respuesta con plazo: genera alerta|Response with a deadline: creates an alert
Só mostrar ao cliente quando a equipe usar|Mostrar al cliente solo cuando el equipo la use|Show to the client only once the team uses it
Voltar ao original|Volver al original|Back to original
Voltar ao padrão|Volver al estándar|Reset to default
Voltar esta aba ao padrão|Volver esta pestaña al estándar|Reset this tab to default
Nomes, cores e ordem voltam ao original. O que a equipe criou e já está em uso continua na lista. Só vale depois de salvar.|Nombres, colores y orden vuelven al original. Lo que el equipo creó y ya está en uso sigue en la lista. Solo vale después de guardar.|Names, colors and order go back to the original. Items your team created that are in use stay on the list. It only applies once you save.
O sistema calcula os três originais pelas respostas. Os que você criar, a equipe escolhe em cada cliente.|El sistema calcula los tres originales según las respuestas. Los que usted cree, el equipo los elige en cada cliente.|The system assigns the three original Tiers from the answers. The ones you create are chosen by the team for each client.
Adicionar Tier|Agregar Tier|Add Tier
Novo Tier|Nuevo Tier|New Tier
Situação do formulário|Situación del formulario|Form status
O cliente também vê estes nomes. Dá para mudar nome, cor e ordem. Não dá para criar ou apagar, porque cada situação decide se o cliente pode editar.|El cliente también ve estos nombres. Puede cambiar nombre, color y orden. No se pueden crear ni borrar, porque cada situación decide si el cliente puede editar.|Clients see these names too. You can change name, color and order. You cannot add or delete them, because each status decides whether the client can edit.
O cliente vê estas etapas na linha do tempo do serviço. Etapa que já tem data em um cliente continua aparecendo para ele, mesmo oculta.|El cliente ve estas etapas en la línea de tiempo del servicio. Una etapa ya registrada en un cliente sigue apareciendo para él, aunque esté oculta.|Clients see these stages on the service timeline. A stage already recorded for a client stays visible to them, even if hidden.
Adicionar etapa|Agregar etapa|Add stage
Nova etapa|Nueva etapa|New stage
Adicionar grupo|Agregar grupo|Add group
Novo grupo|Nuevo grupo|New group
Números do topo do painel|Números de la parte superior del panel|Numbers at the top of the dashboard
Mude o nome e a ordem, ou oculte o que a equipe não usa.|Cambie el nombre y el orden, u oculte lo que el equipo no usa.|Change names and order, or hide what the team does not use.
Abas dentro do cliente|Pestañas dentro del cliente|Tabs inside a client
A primeira aba da lista fica à esquerda. O Resumo não pode ser oculto.|La primera pestaña de la lista queda a la izquierda. El Resumen no se puede ocultar.|The first tab on the list goes on the left. Summary cannot be hidden.
Os títulos que separam a lista de documentos. O cliente também vê. Um grupo novo aparece nos Detalhes de cada documento, em Checklists por serviço.|Los títulos que separan la lista de documentos. El cliente también los ve. Un grupo nuevo aparece en los Detalles de cada documento, en Listas por servicio.|The headings that split the document list. Clients see them too. A new group appears under each document's Details, in Service checklists.
Mude nomes, cores e ordem. Vale para toda a equipe.|Cambie nombres, colores y orden. Vale para todo el equipo.|Change names, colors and order. It applies to the whole team.
Está em uso em {n} lugar(es). Oculte em vez de apagar, para não perder o que já foi registrado.|Está en uso en {n} lugar(es). Ocúltelo en vez de borrarlo, para no perder lo ya registrado.|It is in use in {n} place(s). Hide it instead of deleting it, so nothing already recorded is lost.
Este Tier está em uso por {n} cliente(s). Eles voltam para o Tier calculado.|Este Tier está en uso por {n} cliente(s). Vuelven al Tier calculado.|This Tier is in use by {n} client(s). They return to the calculated Tier.
Dê um nome a cada item.|Póngale nombre a cada elemento.|Give each item a name.
Modo de exibição|Modo de visualización|View mode`.split('\n').forEach(X);
})();
