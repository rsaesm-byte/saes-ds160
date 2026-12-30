/* Andamento do caso depois do rascunho, regras recentes de cada serviço, dicas novas para a equipe e agenda (.ics).
   Regras conferidas em 29/12/2026 nas páginas ligadas em cada item. Não é aconselhamento jurídico. */
(()=>{
'use strict';
const X=s=>{const[p,e,n]=s.split('|');if(e)ES[p]??=e;if(n)EN[p]??=n;return p};
/* tipo: m = marco com data, c = compromisso (vai para a agenda), p = resposta com prazo. opc = só aparece se a equipe usar */
const F=(id,k,n,o,opc)=>({id,k,n:X(n),o:X(o),opc:!!opc});
const REC=F('rec','m','Carta de recebimento|Carta de recibo|Receipt notice','Chega pelo correio. Guarde a original e mande uma foto para a nossa equipe.|Llega por correo. Guarde el original y envíe una foto a nuestro equipo.|It arrives by mail. Keep the original and send our team a photo.'),
 BIO=F('bio','c','Biometria|Biometría|Biometrics','Leve a carta de convocação e um documento com foto. Chegue 15 minutos antes.|Lleve la carta de cita y un documento con foto. Llegue 15 minutos antes.|Bring the appointment letter and a photo ID. Arrive 15 minutes early.'),
 RFE=F('rfe','p','Pedido de mais provas|Solicitud de más pruebas|Request for more evidence','O governo pediu mais documentos. A resposta tem data final. Fale com a nossa equipe hoje.|El gobierno pidió más documentos. La respuesta tiene fecha límite. Hable hoy con nuestro equipo.|The government asked for more documents. There is a deadline. Talk to our team today.',1),
 DEC=F('dec','m','Decisão|Decisión|Decision','A resposta chega pelo correio e pela conta online.|La respuesta llega por correo y por la cuenta en línea.|The decision arrives by mail and in the online account.'),
 VIS=[F('env','m','DS-160 enviado|DS-160 enviado|DS-160 submitted','Confira o número do passaporte na página de confirmação.|Revise el número de pasaporte en la página de confirmación.|Check the passport number on the confirmation page.'),
  F('tax','m','Taxa paga|Tasa pagada|Fee paid','Guarde o comprovante. Sem ele, não dá para agendar.|Guarde el comprobante. Sin él, no se puede programar la cita.|Keep the receipt. You cannot schedule without it.'),
  F('bio','c','Coleta de digitais e foto|Toma de huellas y foto|Fingerprints and photo','Leve o passaporte e a confirmação do DS-160.|Lleve el pasaporte y la confirmación del DS-160.|Bring your passport and the DS-160 confirmation.'),
  F('ent','c','Entrevista no consulado','Leve os originais. Faça o treino mais uma vez na véspera.|Lleve los originales. Practique una vez más el día anterior.|Bring the originals. Practice once more the day before.'),
  F('adm','p','Análise adicional do consulado|Análisis adicional del consulado|Additional consular review','O consulado pediu algo a mais antes de decidir. Siga a folha que você recebeu e avise a nossa equipe.|El consulado pidió algo más antes de decidir. Siga la hoja que recibió y avise a nuestro equipo.|The consulate needs something else before deciding. Follow the sheet you were given and tell our team.',1),
  F('dec','m','Passaporte de volta','Confira nome, datas e tipo do visto assim que receber.|Revise nombre, fechas y tipo de visa apenas lo reciba.|Check the name, dates and visa type as soon as you get it.')];
GUIA.FASES={B2:VIS,F1:VIS,F2:VIS,
AOS:[F('env','m','Pedido enviado ao USCIS|Solicitud enviada al USCIS|Case filed with USCIS','A partir daqui, avise a nossa equipe antes de viajar ou mudar de endereço.|Desde ahora, avise a nuestro equipo antes de viajar o cambiar de dirección.|From now on, tell our team before you travel or move.'),REC,BIO,RFE,
  F('ead','m','Permissão de trabalho|Permiso de trabajo|Work permit','Só trabalhe depois de receber o cartão. Confira nome e validade.|Trabaje solo después de recibir la tarjeta. Revise nombre y vigencia.|Only work after you receive the card. Check the name and expiration date.',1),
  F('ent','c','Entrevista|Entrevista|Interview','O casal vai junto. Levem os originais e provas recentes da vida em comum.|La pareja va junta. Lleven los originales y pruebas recientes de la vida en común.|The couple attends together. Bring the originals and recent evidence of your life together.'),DEC],
IV:[F('pet','m','I-130 aprovado|I-130 aprobado|I-130 approved','O caso segue para o NVC, que manda o número do caso por e-mail.|El caso pasa al NVC, que envía el número de caso por correo electrónico.|The case goes to the NVC, which emails the case number.'),
  F('tax','m','Taxas do NVC pagas|Tasas del NVC pagadas|NVC fees paid','Depois do pagamento, o DS-260 é liberado.|Después del pago, se habilita el DS-260.|After payment, the DS-260 becomes available.'),
  F('env','m','DS-260 enviado|DS-260 enviado|DS-260 submitted','Imprima a confirmação e guarde para a entrevista.|Imprima la confirmación y guárdela para la entrevista.|Print the confirmation and keep it for the interview.'),
  F('doc','m','Documentos aceitos pelo NVC|Documentos aceptados por el NVC|Documents accepted by the NVC','Agora é esperar o consulado abrir vaga. Mantenha o passaporte válido.|Ahora hay que esperar a que el consulado abra cupo. Mantenga vigente el pasaporte.|Now you wait for an interview slot. Keep your passport valid.'),
  F('med','c','Exame médico','Só com médico credenciado. Leve passaporte, carta da entrevista e carteira de vacinação.|Solo con médico autorizado. Lleve pasaporte, carta de la entrevista y cartilla de vacunas.|Only with an approved physician. Bring your passport, interview letter and vaccine records.'),
  F('ent','c','Entrevista no consulado','Leve os originais. Faça o treino mais uma vez na véspera.'),
  F('adm','p','Análise adicional do consulado','O consulado pediu algo a mais antes de decidir. Siga a folha que você recebeu e avise a nossa equipe.',1),
  F('dec','m','Visto de imigrante emitido|Visa de inmigrante emitida|Immigrant visa issued','Pague a taxa do green card no site do USCIS e viaje antes do vencimento do visto.|Pague la tarifa de la green card en el sitio del USCIS y viaje antes del vencimiento de la visa.|Pay the green card fee on the USCIS website and travel before the visa expires.'),
  F('che','m','Chegada aos EUA','Confira se o green card chegou no endereço informado. Se demorar, avise a nossa equipe.|Verifique que la green card llegue a la dirección informada. Si tarda, avise a nuestro equipo.|Make sure the green card arrives at the address you gave. If it is late, tell our team.')],
ROC:[F('env','m','I-751 enviado|I-751 enviado|I-751 filed','Continue guardando provas da vida em comum até a decisão.|Siga guardando pruebas de la vida en común hasta la decisión.|Keep collecting evidence of your life together until the decision.'),
  F('rec','m','Carta de recebimento','Ela prolonga a sua residência. Ande com ela junto do green card vencido.|Prolonga su residencia. Llévela junto con la green card vencida.|It extends your residence. Carry it with the expired green card.'),BIO,RFE,
  F('ent','c','Entrevista','O casal vai junto. Levem os originais e provas recentes da vida em comum.',1),DEC],
NAT:[F('env','m','N-400 enviado|N-400 enviado|N-400 filed','Avise a nossa equipe se viajar, mudar de endereço ou receber multa.|Avise a nuestro equipo si viaja, cambia de dirección o recibe una multa.|Tell our team if you travel, move or get a citation.'),REC,BIO,RFE,
  F('ent','c','Entrevista e prova','Leve green card, passaportes e a carta de convocação. Revise as 128 perguntas.|Lleve la green card, los pasaportes y la carta de cita. Repase las 128 preguntas.|Bring your green card, passports and appointment letter. Review the 128 questions.'),DEC,
  F('jur','c','Juramento','Responda o formulário N-445 e devolva o green card na cerimônia.|Responda el formulario N-445 y devuelva la green card en la ceremonia.|Complete Form N-445 and return your green card at the ceremony.')]};
/* fases de um cliente, já com situação e data */
GUIA.fases=r=>{const e=r.acomp?.eq?.et||{};return GUIA.FASES[r.visto].map(f=>({...f,...(e[f.id]||{s:'',d:''})}))};

/* ── regras recentes: o que mudou, com a página oficial ── */
const V='https://travel.state.gov/content/travel/en/News/visas-news',U='https://www.uscis.gov/',N=(n,o,u)=>({n:X(n),o:X(o),u});
const NIV=N('Entrevista no país onde você mora|Entrevista en el país donde vive|Interview in the country where you live','O agendamento é no país da sua nacionalidade ou da sua residência. Quem usa a residência precisa provar que mora lá.|La cita se programa en el país de su nacionalidad o de su residencia. Quien usa la residencia debe probar que vive allí.|Schedule in your country of nationality or residence. If you use residence, you must prove you live there.',V+'/adjudicating-niv-applicants-in-their-country-of-residence.html'),
 SOC=N('Redes sociais abertas|Redes sociales abiertas|Public social media','Estudantes e dependentes precisam deixar os perfis públicos durante a análise. Não apague contas: liste todas no formulário.|Estudiantes y dependientes deben dejar sus perfiles públicos durante el análisis. No borre cuentas: indíquelas todas en el formulario.|Students and dependents must keep their profiles public during review. Do not delete accounts: list them all on the form.',V+'/announcement-of-expanded-screening-and-vetting-for-visa-applicants.html'),
 PAG=N('Pagamento sem cheque|Pago sin cheque|No paper checks','Nos pedidos em papel, o USCIS recebe a taxa por cartão (G-1450) ou débito em conta americana (G-1650).|En las solicitudes en papel, el USCIS recibe la tarifa con tarjeta (G-1450) o débito de una cuenta estadounidense (G-1650).|For paper filings, USCIS takes the fee by card (G-1450) or debit from a U.S. bank account (G-1650).',U+'newsroom/news-releases/uscis-to-mandate-electronic-payments-for-applications');
GUIA.NOVO={B2:[NIV,N('Caução para alguns países|Fianza para algunos países|Bond for some countries','Cidadãos de 50 países, como Venezuela e Nicarágua, deixam uma caução de US$ 10 mil a US$ 20 mil. Brasil e Colômbia não estavam na lista em outubro de 2026. Só pague se o oficial mandar.|Ciudadanos de 50 países, como Venezuela y Nicaragua, dejan una fianza de US$ 10.000 a US$ 20.000. Brasil y Colombia no estaban en la lista en octubre de 2026. Pague solo si el oficial lo indica.|Citizens of 50 countries, such as Venezuela and Nicaragua, post a bond of $10,000 to $20,000. Brazil and Colombia were not listed as of October 2026. Pay only if the officer tells you to.','https://travel.state.gov/en/newsroom/visas/2026/countries-subject-to-visa-bonds.html')],
F1:[SOC,NIV],F2:[SOC,NIV],
AOS:[N('O oficial avalia o caso todo|El oficial evalúa todo el caso|The officer weighs the whole case','Desde maio de 2026, o USCIS reforçou que pedir o green card dentro dos EUA depende da avaliação do oficial, mesmo para quem cumpre os requisitos. Por isso perguntamos sobre família, trabalho, impostos e motivos.|Desde mayo de 2026, el USCIS reforzó que pedir la green card dentro de EE. UU. depende de la evaluación del oficial, incluso para quien cumple los requisitos. Por eso preguntamos sobre familia, trabajo, impuestos y motivos.|Since May 2026, USCIS has stressed that applying inside the U.S. depends on the officer\'s judgment, even for people who qualify. That is why we ask about family, work, taxes and reasons.',U+'sites/default/files/document/memos/PM-602-0199-AdjustmentOfStatusAndDiscretion-20260521.pdf'),
  N('Sustento com regra nova|Sustento con regla nueva|New rule on financial support','Pedidos enviados desde 18/09/2026 seguem uma análise mais ampla de renda, saúde, estudo e benefícios públicos, e usam o I-485 novo.|Las solicitudes enviadas desde el 18/09/2026 siguen un análisis más amplio de ingresos, salud, estudios y beneficios públicos, y usan el nuevo I-485.|Cases filed since September 18, 2026 get a broader review of income, health, education and public benefits, and use the new Form I-485.',U+'newsroom/alerts/uscis-issues-guidance-on-making-public-charge-inadmissibility-determination'),PAG],
IV:[N('Fim da pausa para 75 países|Fin de la pausa para 75 países|Pause for 75 countries ended','A pausa que incluía o Brasil e a Colômbia deixou de valer em 21/08/2026, por ordem da Justiça. O governo ainda revisa as regras, e o ritmo muda de um consulado para outro.|La pausa que incluía a Brasil y Colombia dejó de aplicarse el 21/08/2026, por orden judicial. El gobierno aún revisa las reglas, y el ritmo cambia de un consulado a otro.|The pause that included Brazil and Colombia stopped applying on August 21, 2026, by court order. The government is still reviewing its rules, and the pace varies by consulate.','https://travel.state.gov/en/newsroom/visas/2026/immigrant-visa-processing-updates-for-nationalities-at-high-risk-of-public-benefits-usage.html'),
  N('Prova de sustento mais forte|Prueba de sustento más fuerte|Stronger proof of support','O consulado olha com mais rigor quem vai sustentar você. Em alguns casos, pode pedir uma caução depois de uma negativa.|El consulado examina con más rigor quién lo mantendrá. En algunos casos, puede pedir una fianza después de una negativa.|Consulates look harder at who will support you. In some cases they may ask for a bond after a denial.',V+'/public-charge-bonds-for-immigrant-visa-applicants.html'),
  N('Entrevista no país onde você mora','A entrevista é marcada onde você mora ou, se você pedir, no país da sua nacionalidade.|La entrevista se programa donde usted vive o, si lo pide, en el país de su nacionalidad.|The interview is scheduled where you live or, if you ask, in your country of nationality.',V+'/adjudicating-iv-applicants-in-their-country-of-residence.html')],
ROC:[PAG],
NAT:[N('Visita e consulta a vizinhos|Visita y consulta a vecinos|Neighborhood checks','Desde agosto de 2026, o USCIS pode conversar com vizinhos e colegas de trabalho sobre os últimos cinco anos. Cartas de quem conhece você ajudam.|Desde agosto de 2026, el USCIS puede hablar con vecinos y compañeros de trabajo sobre los últimos cinco años. Las cartas de quienes lo conocen ayudan.|Since August 2026, USCIS may talk to neighbors and coworkers about your last five years. Letters from people who know you help.',U+'sites/default/files/document/policy-manual-updates/20260825-InvestigationsForNatzEligibility.pdf'),
  N('Formulário novo em janeiro|Formulario nuevo en enero|New form in January','A partir de 19/01/2027, o USCIS só aceita o N-400 com data de 30/01/2026.|Desde el 19/01/2027, el USCIS solo acepta el N-400 con fecha 30/01/2026.|From January 19, 2027, USCIS only accepts the N-400 dated 01/30/26.',U+'n-400'),PAG]};
for(const v of['AOS','ROC','NAT'])GUIA.FONTES[v].push([X('Taxas (G-1055)|Tarifas (G-1055)|Fees (G-1055)'),U+'g-1055']);

/* ── dicas novas para a equipe ── */
DS.DICAS.push(D=>{const a=[],v=D.visa,add=(g,x,y,lv=0)=>a.push({g:X(g),x:X(x),y:X(y),lv}),IMI='Regras de 2026|Reglas de 2026|2026 rules';
 if(/^F/.test(v)&&D.xpub!=='YES')add(IMI,'Confirme se as redes sociais estão públicas antes da entrevista.|Confirme que las redes sociales estén públicas antes de la entrevista.|Confirm that social media is public before the interview.','Vale para F-1 e F-2. Compare os perfis com a lista do DS-160.|Aplica a F-1 y F-2. Compare los perfiles con la lista del DS-160.|This applies to F-1 and F-2. Compare the profiles with the DS-160 list.',1);
 if(v==='B2'&&['VE','NI'].includes(D.nat))add(IMI,'Nacionalidade sujeita a caução no B1/B2: explique o valor e o prazo antes de marcar.|Nacionalidad sujeta a fianza en B1/B2: explique el monto y el plazo antes de la cita.|Nationality subject to a B1/B2 bond: explain the amount and terms before scheduling.','De US$ 10 mil a US$ 20 mil, definido na entrevista. Confira a lista oficial no dia.|De US$ 10.000 a US$ 20.000, definido en la entrevista. Revise la lista oficial ese día.|From $10,000 to $20,000, set at the interview. Check the official list that day.',2);
 if(v==='AOS'){add(IMI,'Monte uma pasta de fatores positivos: família, trabalho, impostos, estudos e vida na comunidade.|Arme una carpeta de factores positivos: familia, trabajo, impuestos, estudios y vida comunitaria.|Build a file of positive factors: family, work, taxes, education and community life.','O memorando PM-602-0199 manda o oficial pesar pontos bons e ruins. Cumprir os requisitos pode não bastar.|El memorando PM-602-0199 ordena pesar puntos buenos y malos. Cumplir los requisitos puede no bastar.|Memo PM-602-0199 tells officers to weigh good and bad points. Meeting the requirements may not be enough.',1);
  if(['EXPIRED','NO STATUS'].includes(D.b_now)||D.b_im5==='YES'||D.b_im6==='YES'||D.b_mint==='BEFORE')add(IMI,'Há ponto que pode pesar contra na avaliação do oficial. Peça a análise de um advogado antes de enviar.|Hay un punto que puede pesar en contra en la evaluación del oficial. Pida el análisis de un abogado antes de enviar.|There is a point that may weigh against the case. Get an attorney\'s review before filing.','Status vencido, trabalho sem autorização ou intenção de ficar já na entrada. Uma negativa pode levar à corte de imigração.|Estatus vencido, trabajo sin autorización o intención de quedarse desde la entrada. Una negativa puede llevar a la corte de inmigración.|Expired status, unauthorized work or intent to stay at entry. A denial may lead to immigration court.',2)}
 if(v==='IV'){add(IMI,'Reforce o sustento: imposto, W-2, carta do empregador, extratos e, se preciso, segundo sponsor.|Refuerce el sustento: impuestos, W-2, carta del empleador, extractos y, si hace falta, segundo sponsor.|Strengthen financial support: taxes, W-2s, employer letter, statements and, if needed, a joint sponsor.','Os consulados foram treinados em 2026 para analisar o sustento com mais rigor.|En 2026 los consulados fueron capacitados para analizar el sustento con más rigor.|In 2026 consulates were trained to review financial support more strictly.',1);
  if(D.pt_dom==='NO')add('Sustento','Peticionário mora fora dos EUA: peça provas de que vai voltar a morar lá.|El peticionario vive fuera de EE. UU.: pida pruebas de que volverá a vivir allí.|The petitioner lives abroad: request proof that they will move back.','O I-864 exige domicílio nos EUA, ou plano concreto de voltar.|El I-864 exige domicilio en EE. UU., o un plan concreto de regresar.|Form I-864 requires U.S. domicile or a concrete plan to return.',2);
  if(D.spon==='JOINT SPONSOR'&&!D.js_n)add('Sustento','Falta o nome do segundo sponsor. Peça também a prova de status dele nos EUA.|Falta el nombre del segundo sponsor. Pida también la prueba de su estatus en EE. UU.|The joint sponsor\'s name is missing. Also request proof of their U.S. status.','Ele precisa ser cidadão ou residente, morar nos EUA e assinar o próprio I-864.|Debe ser ciudadano o residente, vivir en EE. UU. y firmar su propio I-864.|They must be a citizen or resident, live in the U.S. and sign their own Form I-864.',1)}
 if(v==='AOS'||v==='IV')add('Sustento','Pergunte se o sponsor tem bloqueio de crédito (credit freeze).|Pregunte si el sponsor tiene bloqueo de crédito (credit freeze).|Ask whether the sponsor has a credit freeze.','O bloqueio pode impedir o USCIS de conferir o I-864. Se pedirem a liberação, responda logo.|El bloqueo puede impedir que el USCIS verifique el I-864. Si piden levantarlo, responda pronto.|A freeze may keep USCIS from verifying Form I-864. If they ask to lift it, respond quickly.',0);
 if(v==='NAT')add(IMI,'Peça duas ou três cartas de vizinhos, colegas ou empregador.|Pida dos o tres cartas de vecinos, compañeros o empleador.|Request two or three letters from neighbors, coworkers or an employer.','Com nome, endereço, telefone, status nos EUA e de onde conhece o cliente. Podem ajudar a dispensar a visita ao bairro.|Con nombre, dirección, teléfono, estatus en EE. UU. y cómo conoce al cliente. Pueden ayudar a evitar la visita al vecindario.|With name, address, phone, U.S. status and how they know the client. They may help avoid a neighborhood visit.',D.nviz==='NO'?1:0);
 if(['AOS','ROC','NAT'].includes(v))add('Taxa|Tarifa|Fee','Taxa por cartão (G-1450) ou conta americana (G-1650). Confira o valor em uscis.gov/g-1055 no dia.|Tarifa con tarjeta (G-1450) o cuenta estadounidense (G-1650). Revise el monto en uscis.gov/g-1055 ese día.|Fee by card (G-1450) or U.S. bank account (G-1650). Check the amount at uscis.gov/g-1055 that day.','Valor errado ou cheque devolve o pacote. Use um formulário de pagamento para cada pedido.|Un monto incorrecto o un cheque devuelve el paquete. Use un formulario de pago por cada solicitud.|A wrong amount or a check gets the package rejected. Use one payment form per filing.',0);
 return a});

/* ── agenda: arquivo .ics com os compromissos, sem números de documento ── */
GUIA.ics=ev=>{const z=s=>String(s).replace(/([\\;,])/g,'\\$1').replace(/\n/g,'\\n'),d=s=>s.replace(/-/g,''),mais=s=>{const x=new Date(s+'T12:00');x.setDate(x.getDate()+1);return`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`},
  /* linhas de até 74 bytes, como o padrão pede */
  dobra=l=>{const o=[];let a='',n=0;for(const c of l){const b=new TextEncoder().encode(c).length;if(n+b>73){o.push(a);a=' ';n=1}a+=c;n+=b}o.push(a);return o.join('\r\n')},ag=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
 return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Saes Professional Services//Rascunho//PT','CALSCALE:GREGORIAN',...ev.flatMap(e=>['BEGIN:VEVENT','UID:'+e.id+'@saesprofessional.com','DTSTAMP:'+ag,'DTSTART;VALUE=DATE:'+d(e.d),'DTEND;VALUE=DATE:'+d(mais(e.d)),'SUMMARY:'+z(e.n),...(e.o?['DESCRIPTION:'+z(e.o)]:[]),'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+z(e.n),`TRIGGER:-P${e.av||2}D`,'END:VALARM','END:VEVENT']),'END:VCALENDAR'].map(dobra).join('\r\n')+'\r\n'};

X('As suas redes sociais estão públicas?|¿Sus redes sociales están públicas?|Are your social media profiles public?');X('O consulado pede que estudantes e dependentes deixem os perfis abertos durante a análise. Nunca informe senhas.|El consulado pide que estudiantes y dependientes dejen los perfiles abiertos durante el análisis. Nunca informe contraseñas.|The consulate asks students and dependents to keep profiles open during review. Never share passwords.');
/* textos das telas */
`Andamento do caso|Avance del caso|Case progress
O cliente vê este andamento e recebe um aviso a cada mudança. Não há campo para número de recibo, de propósito.|El cliente ve este avance y recibe un aviso con cada cambio. No hay campo para número de recibo, a propósito.|The client sees this progress and is notified of each change. There is no field for receipt numbers, on purpose.
A fazer|Por hacer|To do
Marcado|Programado|Scheduled
Em andamento|En curso|In progress
Responder|Responder|Respond
Feito|Hecho|Done
Data|Fecha|Date
Salvar andamento|Guardar avance|Save progress
Andamento salvo|Avance guardado|Progress saved
Coloque a data final em: {x}|Ponga la fecha límite en: {x}|Enter the deadline for: {x}
Responder até {x}|Responder hasta el {x}|Respond by {x}
Marcado para {x}|Programado para el {x}|Scheduled for {x}
Feito em {x}|Hecho el {x}|Done on {x}
Próxima etapa|Próxima etapa|Next stage
Próximo passo|Próximo paso|Next step
Pedido concluído|Solicitud concluida|Case complete
Guarde cópias de tudo. Se algo mudar, fale com a nossa equipe.|Guarde copias de todo. Si algo cambia, hable con nuestro equipo.|Keep copies of everything. If anything changes, talk to our team.
Responda ao pedido da nossa equipe|Responda a la solicitud de nuestro equipo|Answer our team's request
Envie de novo o documento recusado|Envíe de nuevo el documento rechazado|Resend the declined document
Continue o formulário|Continúe el formulario|Continue the form
Falta 1 resposta. Tudo o que você escreve é salvo sozinho.|Falta 1 respuesta. Todo lo que escribe se guarda solo.|1 answer left. Everything you write saves itself.
Faltam {n} respostas. Tudo o que você escreve é salvo sozinho.|Faltan {n} respuestas. Todo lo que escribe se guarda solo.|{n} answers left. Everything you write saves itself.
Envie o formulário para a nossa revisão|Envíe el formulario para nuestra revisión|Send the form for our review
Está tudo preenchido. Abra, confira e envie.|Todo está completo. Ábralo, revíselo y envíelo.|Everything is filled in. Open it, check it and send it.
Envie os documentos que faltam|Envíe los documentos que faltan|Send the missing documents
Falta 1 documento obrigatório.|Falta 1 documento obligatorio.|1 required document is missing.
Faltam {n} documentos obrigatórios.|Faltan {n} documentos obligatorios.|{n} required documents are missing.
Ver documentos|Ver documentos|See documents
Agora é com a nossa equipe|Ahora le toca a nuestro equipo|Our team has it from here
Avisamos por aqui quando precisarmos de algo ou quando o caso andar.|Le avisamos aquí cuando necesitemos algo o cuando el caso avance.|We will let you know here when we need something or the case moves.
Pôr as datas no meu calendário|Poner las fechas en mi calendario|Add dates to my calendar
Baixar datas para o calendário|Descargar fechas para el calendario|Download dates for the calendar
Nenhuma data futura para o calendário|No hay fechas futuras para el calendario|No upcoming dates for the calendar
Arquivo de calendário baixado. Abra para adicionar as datas.|Archivo de calendario descargado. Ábralo para agregar las fechas.|Calendar file downloaded. Open it to add the dates.
O que mudou nas regras|Qué cambió en las reglas|What changed in the rules
Página oficial|Página oficial|Official page
Conferido em {d}.|Verificado el {d}.|Checked on {d}.
Para fazer hoje|Para hacer hoy|To do today
Nada urgente agora.|Nada urgente por ahora.|Nothing urgent right now.
Ver tudo ({n})|Ver todo ({n})|See all ({n})
Ver menos|Ver menos|See less
{x}: responder ({y})|{x}: responder ({y})|{x}: respond ({y})
Revisar o formulário enviado|Revisar el formulario enviado|Review the submitted form
Conferir {n} documento(s)|Verificar {n} documento(s)|Check {n} document(s)
Orientar: o cliente não tem {n} documento(s)|Orientar: al cliente le falta(n) {n} documento(s)|Guide the client: {n} document(s) unavailable
Responder {n} dúvida(s)|Responder {n} duda(s)|Answer {n} question(s)
Enviar o I-751 ({x})|Enviar el I-751 ({x})|File the I-751 ({x})
Preparar o cliente: {x} ({y})|Preparar al cliente: {x} ({y})|Prepare the client: {x} ({y})
Atualizar o andamento: {x} já passou|Actualizar el avance: {x} ya pasó|Update progress: {x} already happened
Definir o prazo dos documentos|Definir el plazo de los documentos|Set the documents deadline
Parado há {n} dias: cobrar o cliente|Sin avance hace {n} días: contactar al cliente|Idle for {n} days: follow up with the client
Histórico|Historial|History
Histórico de acessos|Historial de accesos|Access history
Quem da equipe abriu ou mudou este caso, e quando. O registro não pode ser editado.|Quién del equipo abrió o cambió este caso, y cuándo. El registro no se puede editar.|Which staff member opened or changed this case, and when. The log cannot be edited.
Nenhum acesso registrado ainda.|Aún no hay accesos registrados.|No access recorded yet.
Abriu o caso|Abrió el caso|Opened the case
Mudou respostas|Cambió respuestas|Changed answers
Mudou documentos, prazos ou andamento|Cambió documentos, plazos o avance|Changed documents, deadlines or progress
Mudou a situação para: {x}|Cambió la situación a: {x}|Changed the status to: {x}`.split('\n').forEach(X);
})();
