/* Página de cada serviço: explicação, etapas e a lista inicial de documentos.
   Textos em português | espanhol | inglês. A equipe ajusta a lista de cada cliente no painel. */
(()=>{
'use strict';
const X=s=>{const[p,e,n]=s.split('|');if(e)ES[p]??=e;if(n)EN[p]??=n;return p},par=l=>l.map(([a,b])=>[X(a),X(b)]);
/* o que é, para quem serve e o que acontece no fim */
GUIA.SOBRE={
B2:['Visto de visitante para passeio, visita a parentes e amigos ou tratamento de saúde. Não permite trabalhar nem estudar em curso que dá diploma.|Visa de visitante para paseo, visita a familiares y amigos o tratamiento de salud. No permite trabajar ni estudiar una carrera con título.|A visitor visa for tourism, visiting family and friends, or medical treatment. It does not allow work or study toward a degree.',
 'Quem mora fora dos EUA, tem um motivo claro para a viagem e vai voltar para o seu país.|Quien vive fuera de EE. UU., tiene un motivo claro para el viaje y va a regresar a su país.|People who live outside the U.S., have a clear reason for the trip and will return home.',
 'Com o visto aprovado, você pode viajar. Na chegada, o oficial da fronteira define por quanto tempo você pode ficar.|Con la visa aprobada, puede viajar. A la llegada, el oficial de frontera define cuánto tiempo puede quedarse.|Once the visa is approved, you can travel. On arrival, the border officer decides how long you may stay.'],
F1:['Visto para estudar nos EUA em tempo integral: escola, faculdade, pós ou curso de inglês em instituição autorizada.|Visa para estudiar en EE. UU. a tiempo completo: escuela, universidad, posgrado o curso de inglés en una institución autorizada.|A visa for full-time study in the U.S.: school, college, graduate program or English course at an authorized institution.',
 'Quem já foi aceito por uma escola e recebeu o I-20.|Quien ya fue aceptado por una escuela y recibió el I-20.|People already accepted by a school who have received Form I-20.',
 'Você pode entrar até 30 dias antes do início das aulas e fica enquanto mantiver a matrícula em dia.|Puede entrar hasta 30 días antes del inicio de clases y se queda mientras mantenga su matrícula al día.|You may enter up to 30 days before classes start and stay while you keep your enrollment in good standing.'],
F2:['Visto para acompanhar quem tem o visto de estudante F1. Não permite trabalhar.|Visa para acompañar a quien tiene la visa de estudiante F1. No permite trabajar.|A visa to accompany someone with an F1 student visa. It does not allow work.',
 'Cônjuge e filhos solteiros menores de 21 anos do estudante. Cada pessoa precisa do próprio pedido e do próprio I-20.|Cónyuge e hijos solteros menores de 21 años del estudiante. Cada persona necesita su propia solicitud y su propio I-20.|The student\'s spouse and unmarried children under 21. Each person needs their own application and their own I-20.',
 'O prazo de permanência acompanha o do estudante.|El plazo de permanencia acompaña al del estudiante.|Your length of stay follows the student\'s.'],
AOS:['Pedido de residência permanente para quem se casou com cidadão ou residente e já está nos EUA. Tudo acontece sem sair do país.|Solicitud de residencia permanente para quien se casó con un ciudadano o residente y ya está en EE. UU. Todo ocurre sin salir del país.|An application for permanent residence for someone married to a citizen or resident who is already in the U.S. Everything happens without leaving the country.',
 'O casal faz junto: o peticionário é o cidadão ou residente, e o beneficiário é quem vai receber o green card.|La pareja lo hace junta: el peticionario es el ciudadano o residente, y el beneficiario es quien recibirá la green card.|The couple applies together: the petitioner is the citizen or resident, and the beneficiary is the person who will get the green card.',
 'Se o casamento tiver menos de dois anos na aprovação, o green card vale dois anos e depois é preciso remover as condições. Se tiver mais, vale dez.|Si el matrimonio tiene menos de dos años al aprobarse, la green card vale dos años y luego hay que remover las condiciones. Si tiene más, vale diez.|If the marriage is less than two years old at approval, the green card lasts two years and conditions must be removed later. If older, it lasts ten.'],
IV:['Pedido de residência permanente feito pelo consulado americano no país de origem, depois que a petição do parente nos EUA é aprovada.|Solicitud de residencia permanente hecha por el consulado de EE. UU. en el país de origen, después de aprobada la petición del familiar en EE. UU.|An application for permanent residence made through the U.S. consulate in the home country, after the relative\'s petition is approved.',
 'Quem mora fora dos EUA e tem cônjuge, pai, mãe, filho ou irmão que fez a petição.|Quien vive fuera de EE. UU. y tiene un cónyuge, padre, madre, hijo o hermano que hizo la petición.|People living outside the U.S. whose spouse, parent, child or sibling filed a petition.',
 'Com o visto de imigrante, você entra nos EUA como residente e o green card chega pelo correio.|Con la visa de inmigrante, entra a EE. UU. como residente y la green card llega por correo.|With the immigrant visa, you enter the U.S. as a resident and the green card arrives by mail.'],
ROC:['Troca do green card de dois anos, dado a casamentos recentes, pelo definitivo de dez anos.|Cambio de la green card de dos años, otorgada a matrimonios recientes, por la definitiva de diez años.|The step that replaces the two-year green card given to recent marriages with the ten-year one.',
 'Quem recebeu o green card condicional por casamento. Em geral, o casal pede junto nos 90 dias antes do vencimento.|Quien recibió la green card condicional por matrimonio. En general, la pareja la pide junta en los 90 días antes del vencimiento.|People with a conditional green card through marriage. The couple usually files together in the 90 days before it expires.',
 'Aprovado o pedido, você recebe o green card de dez anos. Perder o prazo pode custar a residência.|Aprobada la solicitud, recibe la green card de diez años. Perder el plazo puede costar la residencia.|Once approved, you receive the ten-year green card. Missing the deadline can cost you your residence.'],
NAT:['Pedido para deixar de ser residente e virar cidadão americano, com direito a votar e a ter passaporte dos EUA.|Solicitud para dejar de ser residente y convertirse en ciudadano estadounidense, con derecho a votar y a tener pasaporte de EE. UU.|The application to go from resident to U.S. citizen, with the right to vote and hold a U.S. passport.',
 'Residentes há cinco anos, ou há três se casados e morando com cidadão americano, que cumprem os requisitos.|Residentes desde hace cinco años, o tres si están casados y viven con un ciudadano estadounidense, que cumplen los requisitos.|Residents for five years, or three if married to and living with a U.S. citizen, who meet the requirements.',
 'Depois da entrevista e da prova, você faz o juramento e recebe o certificado de cidadania.|Después de la entrevista y el examen, hace el juramento y recibe el certificado de ciudadanía.|After the interview and test, you take the oath and receive your certificate of citizenship.']};
GUIA.CURTO={B2:X('Visto de turismo'),F1:X('Visto de estudante'),F2:X('Dependente de estudante|Dependiente de estudiante|Student\'s dependent'),AOS:X('Green card nos EUA|Green card en EE. UU.|Green card inside the U.S.'),IV:X('Green card pelo consulado|Green card por el consulado|Green card through the consulate'),ROC:X('Remoção de condições'),NAT:X('Cidadania|Ciudadanía|Citizenship')};
for(const k in GUIA.SOBRE)GUIA.SOBRE[k]=GUIA.SOBRE[k].map(X);
const visto=(extra)=>par([
 ['Você responde o rascunho|Usted responde el borrador|You fill in the draft','Com calma e em um só lugar. Tudo é salvo sozinho.|Con calma y en un solo lugar. Todo se guarda solo.|At your own pace and in one place. Everything saves itself.'],
 ...extra,
 ['Preparamos o DS-160|Preparamos el DS-160|We prepare the DS-160','A nossa equipe revisa, tira dúvidas com você e preenche o formulário oficial.|Nuestro equipo revisa, aclara dudas con usted y llena el formulario oficial.|Our team reviews your answers, checks with you and completes the official form.'],
 ['Taxa e agendamento|Tasa y cita|Fee and appointment','A taxa do governo é paga à parte. Depois, marcamos a coleta de digitais e a entrevista.|La tasa del gobierno se paga aparte. Después, programamos la toma de huellas y la entrevista.|The government fee is paid separately. Then we schedule fingerprints and the interview.'],
 ['Entrevista no consulado|Entrevista en el consulado|Consular interview','Leve os originais. Use o treino para chegar tranquilo.|Lleve los originales. Use la práctica para llegar tranquilo.|Bring the originals. Use the practice tool to arrive calm.'],
 ['Passaporte de volta|Pasaporte de vuelta|Passport returned','Se o visto for aprovado, o passaporte volta com ele. Confira nome e datas.|Si la visa es aprobada, el pasaporte vuelve con ella. Revise nombre y fechas.|If approved, your passport comes back with the visa. Check the name and dates.']]);
const I20=['I-20 e taxa SEVIS|I-20 y tasa SEVIS|I-20 and SEVIS fee','A escola emite o I-20. Assine e pague a taxa SEVIS antes da entrevista.|La escuela emite el I-20. Fírmelo y pague la tasa SEVIS antes de la entrevista.|The school issues Form I-20. Sign it and pay the SEVIS fee before the interview.'],I20b=['I-20 do dependente|I-20 del dependiente|Dependent\'s I-20','A escola do estudante emite um I-20 para cada pessoa da família.|La escuela del estudiante emite un I-20 para cada persona de la familia.|The student\'s school issues an I-20 for each family member.'];
GUIA.ETAPAS={B2:visto([]),F1:visto([I20]),F2:visto([I20b]),...Object.fromEntries(['AOS','IV','ROC','NAT'].map(k=>[k,GUIA.SERV[k].passos]))};
/* lista inicial de documentos, montada pelas respostas. A equipe pode mudar tudo depois. */
const cod=n=>{let k=5381;for(let i=0;i<n.length;i++)k=(k*33^n.charCodeAt(i))>>>0;return'd'+k.toString(36)};
const padrao=(v,D={})=>{const F='Foto 5 x 5 cm, fundo branco, tirada há menos de seis meses',im=!!DS.LISTA[v],a=im?DS.LISTA[v](D).map(([i,n])=>({id:'l'+i,n,t:'req'})):[...DS.VISA[v].docs.map((n,i)=>({id:'v'+i,n,t:/^Tratamento/.test(n)?'opt':'req'})).filter(d=>!/nós geramos/.test(d.n)),{id:'foto',n:F,t:'req'}];
 const o=im?OP[v].map((n,i)=>({id:'o'+i,n,t:'opt'})):GUIA.itens({...D,visa:v}).map(x=>({id:'g_'+x.k,n:x.n,t:'opt'}));return[...a,...o].map(x=>({s:'pend',...x,id:cod(x.n)}))};
/* checklist de cada serviço, editado pela equipe em Checklists por serviço. Sem edição, vale a lista padrão.
   resp: soma os documentos que dependem das respostas do cliente e tira os que não se aplicam a ele */
GUIA.MOD={};GUIA.padrao=padrao;
GUIA.modelo=v=>GUIA.MOD[v]?.dados||{docs:padrao(v).map(({s,...d})=>d),resp:true};
GUIA.docs=(v,D)=>{const m=GUIA.MOD[v]?.dados;if(!m)return padrao(v,D||{});let L=m.docs.map(d=>({...d,s:'pend'}));if(D&&m.resp){const base=new Set(padrao(v).map(d=>d.id)),dele=padrao(v,D),tem=new Set(dele.map(d=>d.id)),ja=new Set(L.map(d=>d.id));L=[...L.filter(d=>!base.has(d.id)||tem.has(d.id)),...dele.filter(d=>!base.has(d.id)&&!ja.has(d.id))]}return L};
X('Foto 5 x 5 cm, fundo branco, tirada há menos de seis meses|Foto 5 x 5 cm, fondo blanco, tomada hace menos de seis meses|2 x 2 inch photo, white background, taken within the last six months');
const OP={AOS:['Contas de casa nos dois nomes|Cuentas de la casa a nombre de ambos|Household bills in both names','Seguro de saúde, carro ou vida com o cônjuge|Seguro de salud, auto o vida con el cónyuge|Health, car or life insurance with your spouse','Declarações de parentes e amigos que conhecem o casal|Declaraciones de familiares y amigos que conocen a la pareja|Statements from relatives and friends who know the couple','Certidão de nascimento dos filhos em comum|Acta de nacimiento de los hijos en común|Birth certificates of children together'],
IV:['Diplomas e comprovantes de trabalho|Diplomas y comprobantes de trabajo|Diplomas and proof of employment','Conversas, viagens e visitas do casal|Conversaciones, viajes y visitas de la pareja|Messages, trips and visits as a couple','Certificado militar|Certificado militar|Military record'],
ROC:['Certidão de nascimento dos filhos em comum|Acta de nacimiento de los hijos en común|Birth certificates of children together','Contas de casa nos dois nomes|Cuentas de la casa a nombre de ambos|Household bills in both names','Cartões, financiamentos e carros nos dois nomes|Tarjetas, préstamos y autos a nombre de ambos|Cards, loans and cars in both names'],
NAT:['Social Security e carteira de motorista|Social Security y licencia de conducir|Social Security card and driver\'s license','Comprovantes de pensão alimentícia em dia|Comprobantes de pensión alimenticia al día|Proof that child support is current','Certidões de divórcio ou óbito de casamentos anteriores|Actas de divorcio o defunción de matrimonios anteriores|Divorce decrees or death certificates from prior marriages','Registro do Selective Service|Registro del Selective Service|Selective Service registration']};
for(const k in OP)OP[k]=OP[k].map(X);
/* textos das telas */
`Checklists por serviço|Listas por servicio|Checklists by service
Defina os documentos de cada serviço. Clientes novos já entram com esta lista.|Defina los documentos de cada servicio. Los clientes nuevos ya entran con esta lista.|Set the documents for each service. New clients start with this list.
Arraste para mover|Arrastre para mover|Drag to move
Mover para cima|Mover hacia arriba|Move up
Mover para baixo|Mover hacia abajo|Move down
Detalhes|Detalles|Details
Apagar|Eliminar|Delete
Desfazer|Deshacer|Undo
Item apagado|Elemento eliminado|Item deleted
Orientação para o cliente|Orientación para el cliente|Instructions for the client
Ex.: frente e verso, colorido|Ej.: anverso y reverso, a color|E.g., both sides, in color
Nome em espanhol|Nombre en español|Name in Spanish
Nome em inglês|Nombre en inglés|Name in English
Nome em português|Nombre en portugués|Name in Portuguese
Novo documento|Nuevo documento|New document
Adicionar|Agregar|Add
Somar os documentos que dependem das respostas do cliente|Sumar los documentos que dependen de las respuestas del cliente|Add documents that depend on the client's answers
Exemplo: certidão de divórcio só para quem já foi casado.|Ejemplo: acta de divorcio solo para quien ya estuvo casado.|Example: a divorce decree only for those previously married.
Salvar checklist|Guardar lista|Save checklist
Descartar mudanças|Descartar cambios|Discard changes
Voltar à lista padrão|Volver a la lista estándar|Reset to the standard list
A lista editada será trocada pela lista original do sistema.|La lista editada se reemplazará por la lista original del sistema.|The edited list will be replaced by the system's original list.
Mudanças não salvas|Cambios sin guardar|Unsaved changes
Checklist salvo|Lista guardada|Checklist saved
Sair sem salvar?|¿Salir sin guardar?|Leave without saving?
As mudanças no checklist serão perdidas.|Los cambios en la lista se perderán.|Your checklist changes will be lost.
Continuar editando|Seguir editando|Keep editing
Sair sem salvar|Salir sin guardar|Leave without saving
Atualizar clientes em andamento?|¿Actualizar clientes en curso?|Update current clients?
{n} cliente(s) deste serviço já têm uma lista própria. Aplicar o checklist novo mantém o que já foi enviado ou aprovado.|{n} cliente(s) de este servicio ya tienen una lista propia. Aplicar la lista nueva conserva lo que ya fue enviado o aprobado.|{n} client(s) of this service already have their own list. Applying the new checklist keeps what was already sent or approved.
Agora não|Ahora no|Not now
Aplicar aos clientes|Aplicar a los clientes|Apply to clients
Checklist aplicado a {n} cliente(s)|Lista aplicada a {n} cliente(s)|Checklist applied to {n} client(s)
Editar a lista deste cliente|Editar la lista de este cliente|Edit this client's list
Lista de documentos deste cliente|Lista de documentos de este cliente|This client's document list
As mudanças valem só para este cliente.|Los cambios valen solo para este cliente.|Changes apply to this client only.
Trazer o checklist do serviço|Traer la lista del servicio|Bring in the service checklist
Lista atualizada com o checklist do serviço. Confira e salve.|Lista actualizada con la del servicio. Revise y guarde.|List updated from the service checklist. Review and save.
Dê um nome a cada documento.|Póngale nombre a cada documento.|Give each document a name.
{n} item(ns), {o} obrigatório(s)|{n} elemento(s), {o} obligatorio(s)|{n} item(s), {o} required
Não tenho|No lo tengo|I don't have it
Aguardando|En espera|Waiting
Enviado|Enviado|Sent
Aguardando revisão|En revisión|Under review
Aguardando o cliente|Esperando al cliente|Waiting for the client
Pedir de novo|Pedir de nuevo|Request again
Situação do documento|Estado del documento|Document status
Diga a situação de cada documento. Depois de enviar por WhatsApp ou e-mail, marque Enviado. A nossa equipe revisa e aprova.|Indique el estado de cada documento. Después de enviarlo por WhatsApp o correo, marque Enviado. Nuestro equipo revisa y aprueba.|Set the status of each document. After sending it by WhatsApp or email, choose Sent. Our team reviews and approves it.
Marque o que você conferiu ou escolha a situação. O cliente é avisado.|Marque lo que revisó o elija el estado. Se avisa al cliente.|Check what you have reviewed or choose a status. The client is notified.
A nossa equipe recebeu e está conferindo.|Nuestro equipo lo recibió y lo está revisando.|Our team received it and is reviewing it.
Fale com a nossa equipe: vemos juntos como conseguir ou substituir.|Hable con nuestro equipo: vemos juntos cómo conseguirlo o reemplazarlo.|Talk to our team: we will see together how to get or replace it.
O que o cliente precisa corrigir|Qué debe corregir el cliente|What the client needs to fix
Ex.: a foto saiu escura, envie de novo|Ej.: la foto salió oscura, envíela de nuevo|E.g., the photo is too dark, please resend
Documento em revisão|Documento en revisión|Document under review
Novo envio pedido|Nuevo envío solicitado|New copy requested
O cliente disse que enviou|El cliente dice que lo envió|The client says it was sent
O cliente disse que não tem|El cliente dice que no lo tiene|The client says they don't have it
{n} documento(s) que o cliente não tem|{n} documento(s) que el cliente no tiene|{n} document(s) the client does not have
Documentos em revisão: {n}|Documentos en revisión: {n}|Documents under review: {n}
Envie de novo|Envíelo de nuevo|Please send again
{a} enviados, {b} em revisão, {c} que o cliente não tem|{a} enviados, {b} en revisión, {c} que el cliente no tiene|{a} sent, {b} under review, {c} the client doesn't have
Serviços|Servicios|Services
Todos os serviços|Todos los servicios|All services
Seu serviço|Su servicio|Your service
O que é|Qué es|What it is
Para quem|Para quién|Who it is for
O que acontece no fim|Qué pasa al final|What happens at the end
Como funciona|Cómo funciona|How it works
Sobre o serviço|Sobre el servicio|About this service
Enviar documentos até|Enviar documentos hasta|Send documents by
Previsão de conclusão|Fecha estimada de finalización|Expected completion
A nossa equipe vai definir|Nuestro equipo lo definirá|Our team will set this
hoje|hoy|today
amanhã|mañana|tomorrow
faltam {n} dias|faltan {n} días|{n} days left
passou há {n} dias|pasó hace {n} días|{n} days ago
passou ontem|venció ayer|was yesterday
Recado da equipe|Mensaje del equipo|Message from the team
Documentos|Documentos|Documents
{a} de {b} aprovados|{a} de {b} aprobados|{a} of {b} approved
Pendentes|Pendientes|Pending
Aprovados|Aprobados|Approved
Cancelados|Cancelados|Cancelled
Opcionais e adicionais|Opcionales y adicionales|Optional and additional
Já enviei|Ya lo envié|I sent it
Enviado, aguardando a nossa conferência|Enviado, en espera de nuestra revisión|Sent, waiting for our review
Marque "Já enviei" depois de mandar por WhatsApp ou e-mail. A nossa equipe confere e aprova.|Marque "Ya lo envié" después de mandarlo por WhatsApp o correo. Nuestro equipo revisa y aprueba.|Check "I sent it" after sending by WhatsApp or email. Our team reviews and approves.
Nada pendente. Tudo o que é obrigatório já foi conferido.|Nada pendiente. Todo lo obligatorio ya fue revisado.|Nothing pending. Everything required has been reviewed.
Nenhum documento aprovado ainda.|Ningún documento aprobado todavía.|No approved documents yet.
Não são mais necessários neste pedido.|Ya no son necesarios en esta solicitud.|No longer needed for this case.
Ajudam o seu caso, mas não travam o pedido.|Ayudan a su caso, pero no frenan la solicitud.|They help your case but do not hold it up.
opcional|opcional|optional
adicional|adicional|additional
Obrigatório|Obligatorio|Required
Opcional|Opcional|Optional
Adicional|Adicional|Additional
Começar este serviço|Comenzar este servicio|Start this service
Documentos que costumam ser pedidos|Documentos que suelen pedirse|Documents usually requested
Ver página do serviço|Ver página del servicio|View service page
Serviço e documentos|Servicio y documentos|Service and documents
Prazos|Plazos|Dates
O cliente vê estas datas na página do serviço.|El cliente ve estas fechas en la página del servicio.|The client sees these dates on the service page.
Recado para o cliente|Mensaje para el cliente|Message to the client
Não escreva números de documento.|No escriba números de documento.|Do not write document numbers.
Salvar prazos e recado|Guardar plazos y mensaje|Save dates and message
Marque o que você conferiu. O documento vai para Aprovados, e o cliente é avisado.|Marque lo que revisó. El documento pasa a Aprobados, y se avisa al cliente.|Check what you have reviewed. The document moves to Approved, and the client is notified.
Cancelar|Cancelar|Cancel
Restaurar|Restaurar|Restore
Motivo, se quiser explicar ao cliente|Motivo, si quiere explicarlo al cliente|Reason, if you want to tell the client
Cancelar documento|Cancelar documento|Cancel document
Voltar|Volver|Back
Adicionar documento|Agregar documento|Add document
Nome do documento|Nombre del documento|Document name
Tipo|Tipo|Type
O cliente avisou que enviou|El cliente avisó que lo envió|The client says it was sent
Sugestões pelas respostas do cliente|Sugerencias según las respuestas del cliente|Suggestions from the client's answers
Outro colaborador salvou antes. Atualizamos a tela, confira e tente de novo.|Otro colaborador guardó antes. Actualizamos la pantalla, revise e intente de nuevo.|Another team member saved first. We refreshed the screen; check it and try again.
Prazos salvos|Plazos guardados|Dates saved
Documento aprovado|Documento aprobado|Document approved
Documento cancelado|Documento cancelado|Document cancelled
Documento restaurado|Documento restaurado|Document restored
Voltou para pendentes|Volvió a pendientes|Moved back to pending
Documento adicionado|Documento agregado|Document added
Prazo|Plazo|Due
Com prazo perto|Con plazo cercano|Due soon
Avisos|Avisos|Notifications
Nenhum aviso agora.|Ningún aviso por ahora.|No notifications right now.
Entendi|Entendido|Got it
Lembrar em|Recordar en|Remind me in
Lembrar amanhã|Recordar mañana|Remind me tomorrow
Ativar avisos neste aparelho|Activar avisos en este dispositivo|Turn on notifications on this device
Avisos ativos neste aparelho enquanto o sistema estiver aberto.|Avisos activos en este dispositivo mientras el sistema esté abierto.|Notifications are on for this device while the system is open.
O navegador bloqueou os avisos. Libere nas permissões do site.|El navegador bloqueó los avisos. Habilítelos en los permisos del sitio.|The browser blocked notifications. Allow them in the site permissions.
Som ligado|Sonido activado|Sound on
Som desligado|Sonido desactivado|Sound off
Pedido da equipe|Solicitud del equipo|Request from the team
Prazo dos documentos: {x}|Plazo de los documentos: {x}|Documents due: {x}
{n} documento(s) aprovado(s)|{n} documento(s) aprobado(s)|{n} document(s) approved
{n} documento(s) cancelado(s)|{n} documento(s) cancelado(s)|{n} document(s) cancelled
Seu formulário voltou para ajustes|Su formulario volvió para ajustes|Your form came back for changes
Seu pedido foi concluído|Su solicitud fue concluida|Your case is complete
enviou o formulário|envió el formulario|submitted the form
{n} documento(s) para conferir|{n} documento(s) por revisar|{n} document(s) to review
Conclusão prevista: {x}|Finalización prevista: {x}|Completion due: {x}
Há uma novidade no seu pedido. Abra para ver.|Hay una novedad en su solicitud. Abra para ver.|There is an update on your case. Open to see it.
Um cliente precisa da sua atenção. Abra para ver.|Un cliente necesita su atención. Abra para ver.|A client needs your attention. Open to see it.
Atualizar|Actualizar|Update
Nova versão pronta|Nueva versión lista|New version ready
Você está na versão de {a}; a nova é de {b}.|Usted tiene la versión del {a}; la nueva es del {b}.|You have the version from {a}; the new one is from {b}.
As suas respostas não são apagadas|Sus respuestas no se borran|Your answers are not erased
Antes de atualizar, tudo é salvo|Antes de actualizar, todo se guarda|Everything is saved before updating
Leva só alguns segundos|Toma solo unos segundos|It takes only a few seconds
Atualizar agora|Actualizar ahora|Update now
Atualizando|Actualizando|Updating
Salvando as respostas|Guardando las respuestas|Saving your answers
Conferindo com a nuvem|Verificando con la nube|Checking with the cloud
Baixando a versão nova|Descargando la versión nueva|Downloading the new version
Pronto! Reiniciando|¡Listo! Reiniciando|Done! Restarting
Vamos lembrar depois. O botão de atualizar continua marcado.|Se lo recordaremos después. El botón de actualizar sigue marcado.|We will remind you later. The update button stays marked.
Versão instalada|Versión instalada|Installed version
Procurando atualização|Buscando actualización|Looking for updates
Você está na versão mais recente|Tiene la versión más reciente|You have the latest version
Nova versão disponível. Clique para atualizar.|Nueva versión disponible. Haga clic para actualizar.|New version available. Click to update.
Não foi possível verificar agora|No se pudo verificar ahora|Could not check right now
Fechar e lembrar depois|Cerrar y recordar después|Close and remind me later
Não deu para salvar tudo. Verifique a internet e tente de novo.|No se pudo guardar todo. Verifique la internet e intente de nuevo.|We could not save everything. Check your connection and try again.`.split('\n').forEach(X);
})();
