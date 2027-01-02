/* Motor do rascunho DS-160: perguntas, regras, porcentagem e dicas.
   Ordem e perguntas conferidas com o modelo público do DS-160 (B2, F1 e F2). */
window.DS=(()=>{
'use strict';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());
const plus=(days,from)=>{const d=from?new Date(from+'T12:00'):new Date();d.setDate(d.getDate()+days);return iso(d)};
const days=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const age=b=>{const n=new Date(),d=new Date(b+'T12:00');let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a};
const MON='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
const usDate=v=>/^\d{4}-\d\d-\d\d$/.test(v)?v.slice(8)+'-'+MON[+v.slice(5,7)-1]+'-'+v.slice(0,4):v;
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[ºª°]/g,'').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,'-');
const PAIS='AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF MM BI CV KH CM CA CF TD CL CN CO KM CD CG CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK KN LC VC SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'.split(' ');
const EN={US:'UNITED STATES OF AMERICA',KP:'KOREA, DEMOCRATIC REPUBLIC OF (NORTH)',KR:'KOREA, REPUBLIC OF (SOUTH)',CD:'CONGO, DEMOCRATIC REPUBLIC OF THE',CG:'CONGO, REPUBLIC OF THE',MM:'BURMA',CZ:'CZECH REPUBLIC',TR:'TURKEY',CI:"COTE D'IVOIRE"};
const nomeEN=new Intl.DisplayNames(['en'],{type:'region'});
const paisEN=c=>{if(EN[c])return EN[c];let n=c;try{n=nomeEN.of(c)||c}catch{/* código fora do padrão, gravado por fora da tela */}return plain(String(n)).toUpperCase()};
const STATE=('ALABAMA|ALASKA|ARIZONA|ARKANSAS|CALIFORNIA|COLORADO|CONNECTICUT|DELAWARE|DISTRICT OF COLUMBIA|FLORIDA|GEORGIA|HAWAII|IDAHO|ILLINOIS|INDIANA|IOWA|KANSAS|KENTUCKY|LOUISIANA|MAINE|MARYLAND|MASSACHUSETTS|MICHIGAN|MINNESOTA|MISSISSIPPI|MISSOURI|MONTANA|NEBRASKA|NEVADA|NEW HAMPSHIRE|NEW JERSEY|NEW MEXICO|NEW YORK|NORTH CAROLINA|NORTH DAKOTA|OHIO|OKLAHOMA|OREGON|PENNSYLVANIA|PUERTO RICO|RHODE ISLAND|SOUTH CAROLINA|SOUTH DAKOTA|TENNESSEE|TEXAS|UTAH|VERMONT|VIRGINIA|WASHINGTON|WEST VIRGINIA|WISCONSIN|WYOMING').split('|');
// opções no formato "INGLÊS=tradução"
const L=s=>s.split('|');
const UNIT=L('DAY(S)=Dias|WEEK(S)=Semanas|MONTH(S)=Meses|YEAR(S)=Anos|LESS THAN 24 HOURS=Menos de 24 horas');
const REL=L('PARENT=Pai ou mãe|SPOUSE=Cônjuge|CHILD=Filho(a)|OTHER RELATIVE=Outro parente|FRIEND=Amigo(a)|OTHER=Outro');
const USSTATUS=L('U.S. CITIZEN=Cidadão americano|U.S. LEGAL PERMANENT RESIDENT (LPR)=Residente permanente (green card)|NONIMMIGRANT=Visto temporário|OTHER/I DON\'T KNOW=Outro / não sei');
const JOB=L('AGRICULTURE=Agricultura|ARTIST/PERFORMER=Artista|BUSINESS=Negócios / administração|COMMUNICATIONS=Comunicação|COMPUTER SCIENCE=Informática / TI|CULINARY/FOOD SERVICES=Culinária / alimentação|EDUCATION=Educação|ENGINEERING=Engenharia|GOVERNMENT=Governo|HOMEMAKER=Do lar|LEGAL PROFESSION=Direito|MEDICAL/HEALTH=Saúde|MILITARY=Militar|NATURAL SCIENCE=Ciências naturais|NOT EMPLOYED=Sem emprego|PHYSICAL SCIENCES=Ciências físicas|RELIGIOUS VOCATION=Religioso|RESEARCH=Pesquisa|RETIRED=Aposentado|SOCIAL SCIENCE=Ciências sociais|STUDENT=Estudante|OTHER=Outro');
const NOJOB=['HOMEMAKER','RETIRED','NOT EMPLOYED'];
const SOCIAL=L('NONE=Nenhuma|FACEBOOK|FLICKR|GOOGLE+|INSTAGRAM|LINKEDIN|MYSPACE|PINTEREST|REDDIT|TUMBLR|TWITTER=X / Twitter|VINE|VKONTAKTE (VK)|YOUTUBE');

/* ───────────── construtores de campo ─────────────
   k chave · en/pt pergunta · t tipo · na caixa "não se aplica" · opt opcional · w(linha,D) quando aparece · tip dica · c(v,linha,D) checagem extra */
const F=(t,k,en,pt,o={})=>({t,k,en,pt,...o});
const T=(...a)=>F('text',...a),DT=(...a)=>F('date',...a),YN=(...a)=>F('yn',...a),AR=(...a)=>F('area',...a);
const S=(k,en,pt,opts,o)=>F('sel',k,en,pt,{opts,...o});
const C=(k,en,pt,o)=>F('country',k,en,pt,o),US=(k,en,pt,o)=>S(k,en,pt,STATE,o);
const R=(k,en,pt,fields,o)=>F('rep',k,en,pt,{fields,...o});
const H=(en,pt,o={})=>({t:'h',en,pt,...o});
const DNA='Does Not Apply',DNK='Do Not Know';
const yes=k=>r=>r[k]==='YES', no=k=>r=>r[k]==='NO';
const both=(w,o)=>({...o,w:o&&o.w?(r,d)=>w(r,d)&&o.w(r,d):w});
const when=(w,list)=>list.map(f=>both(w,f));
const NAME={kind:'name'};
const past={c:v=>v>today()?'A data não pode ser no futuro.':''};
const future={c:v=>v<today()?'A data precisa ser no futuro.':''};
const PHONE={kind:'phone'},MAIL={kind:'mail'};
const addr=(p,w)=>[T(p+'st1','Street Address (Line 1)','Endereço (linha 1)'),T(p+'st2','Street Address (Line 2)','Endereço (linha 2, opcional)',{opt:1}),T(p+'city','City','Cidade'),
  T(p+'state','State/Province','Estado',{na:DNA}),T(p+'zip','Postal Zone/ZIP Code','CEP',{na:DNA}),C(p+'country','Country/Region','País')].map(f=>w?both(w,f):f);
const usAddr=(p,w,zipReq)=>[T(p+'st1','U.S. Street Address (Line 1)','Endereço nos EUA (linha 1)'),T(p+'st2','U.S. Street Address (Line 2)','Endereço nos EUA (linha 2, opcional)',{opt:1}),T(p+'city','City','Cidade'),US(p+'state','State','Estado'),
  T(p+'zip','ZIP Code (if known)','CEP americano (se souber)',{opt:!zipReq,kind:'zip'})].map(f=>w?both(w,f):f);
const EXPL='Explain';
/* o endereço de casa e o endereço nos EUA são sempre escritos e confirmados pelo cliente */
const CONF=(k,pt)=>F('conf',k,'Address confirmed by the applicant',pt);

const isF=d=>d.visa!=='B2', isF1=d=>d.visa==='F1', isF2=d=>d.visa==='F2';
const VISA={
 B2:{n:'Visto de turismo',p:'Passeio, visita a família e amigos ou tratamento de saúde.',purpose:'TEMP. BUSINESS OR PLEASURE VISITOR (B)',spec:'TOURISM/MEDICAL TREATMENT (B2)',
  docs:['Passaporte válido (e os antigos com visto americano, se houver)','Comprovante da taxa e do agendamento','Página de confirmação do DS-160 (nós geramos)','Provas de vínculo com o seu país: emprego, estudo, família, bens','Prova de como a viagem será paga','Tratamento médico: laudo e carta do médico ou hospital nos EUA']},
 F1:{n:'Visto de estudante',p:'Curso acadêmico ou de idioma, com I‑20 emitido pela escola.',purpose:'ACADEMIC OR LANGUAGE STUDENT (F)',spec:'STUDENT (F1)',
  docs:['Passaporte válido','Formulário I-20 assinado por você e pela escola','Comprovante da taxa SEVIS (I-901)','Comprovante da taxa do visto e do agendamento','Página de confirmação do DS-160 (nós geramos)','Histórico escolar, diplomas e testes exigidos pela escola','Provas de como vai pagar estudo e moradia']},
 F2:{n:'Visto para dependente de estudante',p:'Cônjuge ou filho solteiro menor de 21 anos de quem tem F1.',purpose:'ACADEMIC OR LANGUAGE STUDENT (F)',spec:'',
  docs:['Passaporte válido','I-20 próprio do dependente, emitido pela escola do F1','Cópia do I-20 e do visto do F1 (se já emitido)','Certidão de casamento (cônjuge) ou de nascimento (filho)','Comprovante da taxa do visto e do agendamento','Página de confirmação do DS-160 (nós geramos)','Provas de sustento da família']}};

/* ───────────── perguntas de segurança ───────────── */
const sec=(n,list)=>({id:'sec'+n,t:'Security and Background: Part '+n,pt:'Segurança e antecedentes, parte '+n,
 note:'Responda sempre a verdade. Um "Sim" não significa recusa automática, mas uma informação falsa pode impedir vistos futuros. Na dúvida, marque "Tenho dúvida" e nós ajudamos.',
 f:list.flatMap(([en,pt,vw],i)=>[YN(`s${n}_${i}`,en,pt,vw?{w:(r,d)=>vw(d)}:{}),AR(`s${n}_${i}x`,EXPL,'Explique o que aconteceu, quando e onde',{w:(r,d)=>r[`s${n}_${i}`]==='YES'&&(!vw||vw(d))})])});
const SEC=[
sec(1,[['Do you have a communicable disease of public health significance? (Such as active tuberculosis and certain sexually transmitted infections.)','Você tem doença contagiosa de importância para a saúde pública (como tuberculose ativa)?'],
['Do you have a mental or physical disorder that poses or is likely to pose a threat to the safety or welfare of yourself or others?','Você tem transtorno mental ou físico que represente ameaça à sua segurança ou à de outros?'],
['Are you or have you ever been a drug abuser or addict?','Você é ou já foi usuário abusivo ou dependente de drogas?']]),
sec(2,[['Have you ever been arrested or convicted for any offense or crime, even though subject of a pardon, amnesty, or other similar action?','Você já foi preso ou condenado por qualquer crime, mesmo que perdoado ou anistiado?'],
['Have you ever violated, or engaged in a conspiracy to violate, any law relating to controlled substances?','Você já violou, ou conspirou para violar, lei sobre substâncias controladas?'],
['Are you coming to the United States to engage in prostitution or unlawful commercialized vice or have you been engaged in prostitution or procuring prostitutes within the past 10 years?','Você vai aos EUA para prostituição ou exploração ilegal, ou esteve envolvido nisso nos últimos 10 anos?'],
['Have you ever been involved in, or do you seek to engage in, money laundering?','Você já se envolveu, ou pretende se envolver, em lavagem de dinheiro?'],
['Have you ever committed or conspired to commit a human trafficking offense in the United States or outside the United States?','Você já cometeu ou conspirou para cometer tráfico de pessoas?'],
['Have you ever knowingly aided, abetted, assisted or colluded with an individual who has committed, or conspired to commit a severe human trafficking offense?','Você já ajudou, de propósito, alguém que cometeu tráfico grave de pessoas?'],
['Are you the spouse, son, or daughter of an individual who has committed or conspired to commit a human trafficking offense and have you within the last five years, knowingly benefited from the trafficking activities?','Você é cônjuge ou filho de alguém que cometeu tráfico de pessoas e se beneficiou disso nos últimos cinco anos?']]),
sec(3,[['Do you seek to engage in espionage, sabotage, export control violations, or any other illegal activity while in the United States?','Você pretende praticar espionagem, sabotagem ou outra atividade ilegal nos EUA?'],
['Do you seek to engage in terrorist activities while in the United States or have you ever engaged in terrorist activities?','Você pretende praticar ou já praticou atividades terroristas?'],
['Have you ever or do you intend to provide financial assistance or other support to terrorists or terrorist organizations?','Você já deu ou pretende dar apoio financeiro ou outro a terroristas?'],
['Are you a member or representative of a terrorist organization?','Você é membro ou representante de organização terrorista?'],
['Are you the spouse, son, or daughter of an individual who has engaged in terrorist activity, including providing financial assistance or other support, in the last five years?','Você é cônjuge ou filho de alguém que praticou ou apoiou terrorismo nos últimos cinco anos?'],
['Have you ever ordered, incited, committed, assisted, or otherwise participated in genocide?','Você já participou de genocídio?'],
['Have you ever committed, ordered, incited, assisted, or otherwise participated in torture?','Você já participou de tortura?'],
['Have you committed, ordered, incited, assisted, or otherwise participated in extrajudicial killings, political killings, or other acts of violence?','Você já participou de execuções, assassinatos políticos ou outros atos de violência?'],
['Have you ever engaged in the recruitment or the use of child soldiers?','Você já recrutou ou usou crianças-soldado?'],
['Have you, while serving as a government official, been responsible for or directly carried out, at any time, particularly severe violations of religious freedom?','Como autoridade do governo, você já foi responsável por violações graves da liberdade religiosa?'],
['Have you ever been directly involved in the establishment or enforcement of population controls forcing a woman to undergo an abortion against her free choice or a man or a woman to undergo sterilization against his or her free will?','Você já participou de controle populacional com aborto ou esterilização forçados?'],
['Have you ever been directly involved in the coercive transplantation of human organs or bodily tissue?','Você já participou de transplante forçado de órgãos ou tecidos?']]),
sec(4,[['Have you ever sought to obtain or assist others to obtain a visa, entry into the United States, or any other United States immigration benefit by fraud or willful misrepresentation or other unlawful means?','Você já tentou obter, ou ajudou alguém a obter, visto ou benefício imigratório dos EUA por fraude ou mentira?'],
['Have you ever been removed or deported from any country?','Você já foi removido ou deportado de algum país?']]),
sec(5,[['Have you ever withheld custody of a U.S. citizen child outside the United States from a person granted legal custody by a U.S. court?','Você já reteve fora dos EUA uma criança americana cuja guarda legal foi dada a outra pessoa por um tribunal americano?'],
['Have you voted in the United States in violation of any law or regulation?','Você já votou nos EUA violando a lei?'],
['Have you ever renounced United States citizenship for the purposes of avoiding taxation?','Você já renunciou à cidadania americana para evitar impostos?'],
['Have you attended a public elementary school on student (F) status or a public secondary school after November 30, 1996 without reimbursing the school?','Você já estudou em escola pública americana com status F sem reembolsar a escola (ensino médio, após 30/11/1996)?',isF]])];

/* ───────────── cônjuge ───────────── */
const married=d=>['MARRIED','COMMON LAW MARRIAGE','CIVIL UNION/DOMESTIC PARTNERSHIP'].includes(d.marital);
const SP=[T('sp_sur','Surnames','Sobrenomes',NAME),T('sp_giv','Given Names','Nomes',NAME),DT('sp_dob','Date of Birth','Data de nascimento',past),C('sp_nat','Country/Region of Origin (Nationality)','Nacionalidade'),T('sp_bcity','City of Birth','Cidade de nascimento',{na:DNK}),C('sp_bcountry','Country/Region of Birth','País de nascimento')];

/* ───────────── páginas do formulário ───────────── */
const PAGES=[
{id:'start',t:'Getting Started',pt:'Início',f:[
 S('post','Select a location where you will be applying for this visa','Onde você vai pedir o visto',L('BRASILIA, BRAZIL|PORTO ALEGRE, BRAZIL|RECIFE, BRAZIL|RIO DE JANEIRO, BRAZIL|SAO PAULO, BRAZIL|OTHER=Outro consulado|TO BE DEFINED=Ainda não sei')),
 T('postx','Other location','Cidade e país do consulado',{w:r=>r.post==='OTHER'})]},
{id:'papel',t:'Documents you will send (not part of the DS-160)',pt:'Documentos que vou enviar',extra:1,note:'Comece por aqui para escrever menos. Marque os documentos que você vai mandar para a Saes. As perguntas que já estão neles ficam resolvidas em todas as páginas, e a nossa equipe copia as respostas.',f:[F('dlist','_d','Documents you will send','Documentos que vou enviar')]},
{id:'pers1',t:'Personal Information 1',pt:'Dados pessoais 1',f:[
 T('sur','Surnames','Sobrenomes',{...NAME,tip:'Todos os sobrenomes, como estão no passaporte.'}),
 T('giv','Given Names','Nomes',{...NAME,tip:'Nome e nomes do meio, como no passaporte. Sem primeiro nome no passaporte? Escreva FNU.'}),
 T('native','Full Name in Native Alphabet','Nome completo no alfabeto nativo',{na:DNA,kind:'native',tip:'Aqui pode usar acentos.'}),
 YN('oth','Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?','Já usou outros nomes (solteira, religioso, profissional, apelido)?',{tip:'Quem mudou de nome ao casar responde Sim e informa o nome de solteiro(a).'}),
 R('oths','Other Names Used','Outros nomes',[T('sur','Other Surnames Used','Outro sobrenome',NAME),T('giv','Other Given Names Used','Outro nome',NAME)],{w:yes('oth')}),
 YN('tele','Do you have a telecode that represents your name?','Você tem um telecode que represente seu nome?',{tip:'Telecode são números usados para nomes em alfabetos não latinos. Brasileiros normalmente respondem Não.'}),
 T('telesur','Telecode Surnames','Telecode do sobrenome',{w:yes('tele')}),T('telegiv','Telecode Given Names','Telecode do nome',{w:yes('tele')}),
 S('sex','Sex','Sexo',L('MALE=Masculino|FEMALE=Feminino')),
 S('marital','Marital Status','Estado civil',L('MARRIED=Casado(a)|COMMON LAW MARRIAGE=União estável|CIVIL UNION/DOMESTIC PARTNERSHIP=União civil / parceria doméstica|SINGLE=Solteiro(a)|WIDOWED=Viúvo(a)|DIVORCED=Divorciado(a)|LEGALLY SEPARATED=Separado(a) legalmente|OTHER=Outro'),{tip:'A resposta muda as páginas seguintes: casado abre a página do cônjuge, divorciado abre a do ex-cônjuge.'}),
 AR('maritalx',EXPL,'Explique',{w:r=>r.marital==='OTHER'}),
 DT('dob','Date of Birth','Data de nascimento',past),T('bcity','City of Birth','Cidade de nascimento'),T('bstate','State/Province of Birth','Estado de nascimento',{na:DNA}),C('bcountry','Country/Region of Birth','País de nascimento')]},
{id:'pers2',t:'Personal Information 2',pt:'Dados pessoais 2',f:[
 C('nat','Country/Region of Origin (Nationality)','País de origem (nacionalidade)'),
 YN('onat','Do you hold or have you held any nationality other than the one indicated above?','Tem ou já teve outra nacionalidade?'),
 R('onats','Other Nationalities','Outras nacionalidades',[C('c','Other Country/Region of Origin (Nationality)','País'),YN('p','Do you hold a passport for this country/region?','Tem passaporte desse país?'),T('n','Passport Number','Número do passaporte',{w:yes('p')})],{w:yes('onat')}),
 YN('pr','Are you a permanent resident of a country/region other than your country/region of origin (nationality) indicated above?','É residente permanente de outro país?'),
 R('prs','Permanent Residence','Residência permanente',[C('c','Other Permanent Resident Country/Region','País')],{w:yes('pr')}),
 T('nid','National Identification Number','Número de identificação nacional',{na:DNA,tip:'Brasileiros costumam informar o CPF.'}),
 T('ssn','U.S. Social Security Number','Número do seguro social americano',{na:DNA,tip:'Só para quem já teve esse número nos EUA. Caso contrário, marque Não se aplica.'}),
 T('itin','U.S. Taxpayer ID Number','Número de contribuinte nos EUA',{na:DNA})]},
{id:'travel',t:'Travel Information',pt:'Dados da viagem',f:[
 F('fix','purpose','Purpose of Trip to the U.S.','Motivo da viagem',{val:d=>VISA[d.visa].purpose}),
 F('fix','spec','Specify','Especifique',{w:(r,d)=>!isF2(d),val:d=>VISA[d.visa].spec,tip:'Já definido pelo visto escolhido.'}),
 S('f2rel','Specify','Especifique',L('SPOUSE OF AN F1 (F2)=Cônjuge de F1|CHILD OF AN F1 (F2)=Filho(a) de F1'),{w:(r,d)=>isF2(d)}),
 H('Principal Applicant Information','Dados de quem tem o F1',{w:(r,d)=>isF2(d)}),
 T('prsur','Surnames of Principal Applicant','Sobrenomes do titular',{...NAME,w:(r,d)=>isF2(d)}),T('prgiv','Given Names of Principal Applicant','Nomes do titular',{...NAME,w:(r,d)=>isF2(d)}),
 YN('plans','Have you made specific travel plans?','Já tem planos definidos de viagem?',{tip:'Sem passagem comprada, responda Não e informe datas aproximadas. Evite comprar passagem antes de ter o visto.'}),
 ...when(yes('plans'),[DT('arr','Date of Arrival in U.S.','Data de chegada',future),T('arrfl','Arrival Flight (if known)','Voo de chegada (se souber)',{opt:1}),T('arrcity','Arrival City','Cidade de chegada'),
  DT('dep','Date of Departure from U.S.','Data de saída',{c:(v,r)=>r.arr&&v<r.arr?'A saída não pode ser antes da chegada.':''}),T('depfl','Departure Flight (if known)','Voo de saída (se souber)',{opt:1}),T('depcity','Departure City','Cidade de saída'),
  R('locs','Locations you plan to visit in the U.S.','Lugares que pretende visitar',[T('l','Location','Lugar')])]),
 ...when(no('plans'),[DT('arr2','Intended Date of Arrival','Data prevista de chegada',{...future,tip:'Aluno F1 só pode entrar nos EUA a partir de 30 dias antes do início do curso indicado no I-20.'}),F('num','stay','Intended Length of Stay in U.S.','Quanto tempo pretende ficar nos EUA?',{w:r=>r.stayu!=='LESS THAN 24 HOURS'}),S('stayu','Length of Stay (unit)','Esse tempo é em dias, semanas ou meses?',UNIT,{cola:r=>r.stayu!=='LESS THAN 24 HOURS'})]),
 H('Address Where You Will Stay in the U.S.','Endereço onde vai ficar nos EUA',{tip:'Ainda não reservou? Informe o hotel, a casa ou a escola onde pretende ficar. Se mudar depois, avise a nossa equipe.'}),...usAddr('us',null,1),CONF('usconf','Confirmo que este é o endereço completo onde pretendo ficar'),
 S('payer','Person/Entity Paying for Your Trip','Quem paga a viagem',L('SELF=Eu mesmo|OTHER PERSON=Outra pessoa|PRESENT EMPLOYER=Empregador atual|EMPLOYER IN THE U.S.=Empregador nos EUA|OTHER COMPANY/ORGANIZATION=Outra empresa ou organização'),{tip:'Precisa combinar com sua renda e com os documentos que você levar.'}),
 ...when(r=>r.payer==='OTHER PERSON',[T('pysur','Surnames of Person Paying for Trip','Sobrenomes de quem paga',NAME),T('pygiv','Given Names of Person Paying for Trip','Nomes de quem paga',NAME),T('pytel','Telephone Number','Telefone',PHONE),T('pymail','Email Address','E-mail',{...MAIL,na:DNA}),S('pyrel','Relationship to You','Relação com você',REL),
  YN('pysame','Is the address of the party paying for your trip the same as your Home or Mailing Address?','O endereço de quem paga é o mesmo que o seu?'),...addr('py',no('pysame'))]),
 ...when(r=>r.payer==='OTHER COMPANY/ORGANIZATION',[T('poname','Name of Company/Organization Paying for Trip','Nome da empresa ou organização'),T('potel','Telephone Number','Telefone',PHONE),T('porel','Relationship to You','Relação com você'),...addr('po')])]},
{id:'comp',t:'Travel Companions Information',pt:'Quem viaja com você',f:[
 YN('comp','Are there other persons traveling with you?','Outras pessoas viajam com você?',{tip:'Conte família e amigos, mesmo que já tenham visto.'}),
 YN('grp','Are you traveling as part of a group or organization?','Viaja como parte de um grupo ou organização?',{w:yes('comp')}),
 T('grpn','Group Name','Nome do grupo',{w:r=>r.comp==='YES'&&r.grp==='YES'}),
 R('comps','Persons Traveling with You','Pessoas que viajam com você',[T('sur','Surnames','Sobrenomes',NAME),T('giv','Given Names','Nomes',NAME),S('rel','Relationship with Person','Relação',REL)],{w:r=>r.comp==='YES'&&r.grp==='NO'})]},
{id:'prev',t:'Previous U.S. Travel Information',pt:'Viagens anteriores aos EUA',f:[
 YN('been','Have you ever been in the U.S.?','Já esteve nos EUA?'),
 R('beens','Last U.S. Visits (up to five)','Últimas visitas (até cinco)',[DT('d','Date Arrived','Data de chegada',past),F('num','n','Length of Stay','Quanto tempo ficou?',{w:r=>r.u!=='LESS THAN 24 HOURS'}),S('u','Unit','Esse tempo é em dias, semanas ou meses?',UNIT,{cola:r=>r.u!=='LESS THAN 24 HOURS'})],{w:yes('been'),max:5}),
 YN('dl','Do you or did you ever hold a U.S. Driver\'s License?','Tem ou já teve carteira de motorista americana?',{w:yes('been')}),
 R('dls','U.S. Driver\'s Licenses','Carteiras de motorista',[T('n','Driver\'s License Number','Número',{na:DNK}),US('s','State of Driver\'s License','Estado')],{w:r=>r.been==='YES'&&r.dl==='YES'}),
 YN('vis','Have you ever been issued a U.S. Visa?','Já recebeu um visto americano?'),
 ...when(yes('vis'),[DT('visd','Date Last Visa Was Issued','Data do último visto',past),T('visn','Visa Number','Número do visto',{na:DNK,tip:'É o número vermelho no canto inferior direito do visto.'}),YN('vis1','Are you applying for the same type of visa?','Está pedindo o mesmo tipo de visto?'),YN('vis2','Are you applying in the same country or location where the visa above was issued, and is this country or location your place of principal residence?','Está pedindo no mesmo país em que recebeu o visto, e é onde você mora?'),YN('vis3','Have you been ten-printed?','Já coletaram suas dez digitais?'),
  YN('vis4','Has your U.S. Visa ever been lost or stolen?','Seu visto já foi perdido ou roubado?'),F('num','vis4y','Enter year visa was lost or stolen','Ano da perda ou roubo',{w:yes('vis4')}),AR('vis4x',EXPL,'Explique',{w:yes('vis4')}),
  YN('vis5','Has your U.S. Visa ever been cancelled or revoked?','Seu visto já foi cancelado ou revogado?'),AR('vis5x',EXPL,'Explique',{w:yes('vis5')})]),
 YN('ref','Have you ever been refused a U.S. Visa, or been refused admission to the United States, or withdrawn your application for admission at the port of entry?','Já teve visto negado, entrada recusada ou desistiu da entrada na fronteira?',{tip:'O consulado tem esse histórico. Se já foi negado, responda Sim e conte mês, ano, local e tipo de visto.'}),AR('refx',EXPL,'Explique',{w:yes('ref')}),
 YN('pet','Has anyone ever filed an immigrant petition on your behalf with the United States Citizenship and Immigration Services?','Alguém já fez petição de imigrante para você no USCIS?'),AR('petx',EXPL,'Explique',{w:yes('pet')})]},
{id:'neg',t:'Visa refusal details (not part of the DS-160)',pt:'Recusa anterior',extra:1,w:d=>d.ref==='YES',note:'Conte tudo o que lembrar, mesmo que pareça pequeno. Com esses detalhes, a nossa equipe entende o que pesou na decisão e prepara você melhor. Não lembra de algo? Escreva "não lembro".',f:[
 R('negs','Refusals','Recusas (uma ficha para cada)',[
  H('Where and when','Onde e quando'),
  S('t','What happened','O que aconteceu',L('VISA=Visto negado no consulado|ENTRY=Entrada recusada no aeroporto ou na fronteira|WITHDREW=Desisti do pedido de entrada')),
  S('v','Visa type','Tipo de visto pedido',L('B1/B2=Turismo ou negócios (B1/B2)|F1=Estudante (F1)|F2=Dependente (F2)|J1=Intercâmbio (J1)|OTHER=Outro')),
  DT('d','Date','Data (se não lembrar o dia, coloque uma aproximada)',past),S('ap','Date accuracy','Essa data é',L('EXACT=Exata|APPROXIMATE=Aproximada')),
  T('cid','City','Cidade'),T('est','State','Estado',{na:DNA}),C('pai','Country','País'),
  S('aj','Who helped','Quem ajudou você no pedido?',L('ALONE=Fiz sozinho(a)|AGENCY=Agência ou despachante|LAWYER=Advogado|SAES=Saes|OTHER=Outra pessoa')),T('com','Who was with you','Quem foi com você à entrevista?',{opt:1}),
  H('The interview','A entrevista'),
  S('idi','Interview language','Em que língua foi a entrevista?',L('PORTUGUESE=Português|SPANISH=Espanhol|ENGLISH=Inglês|MIXED=Mais de uma')),
  S('dur','Interview length','Quanto tempo durou, mais ou menos?',L('UP TO 1 MIN=Até 1 minuto|1-3 MIN=De 1 a 3 minutos|3-10 MIN=De 3 a 10 minutos|OVER 10 MIN=Mais de 10 minutos')),
  AR('per','Questions asked','Quais perguntas o oficial fez? Escreva uma por linha',{tip:'Tente lembrar a ordem. Ex.: Para onde você vai? Quem paga? Tem parentes lá?'}),
  AR('res','Answers given','O que você respondeu em cada uma?',{tip:'Escreva como falou na hora, e não como gostaria de ter falado.'}),
  YN('err','Any wrong or incomplete answer','Alguma resposta saiu errada, incompleta ou diferente do formulário?'),AR('errx','Which answer','Qual resposta, e qual seria a certa?',{w:yes('err')}),
  YN('doc','Documents requested','O oficial pediu ou olhou algum documento?'),AR('docx','Which documents','Quais documentos, e o que ele disse sobre eles?',{w:yes('doc')}),
  H('How it felt','Como foi o clima'),
  S('ner','Nervousness','Você ficou nervoso(a)?',L('NO=Não|A LITTLE=Um pouco|A LOT=Muito')),AR('nerx','Moment of nervousness','Em que momento, e o que aconteceu? Travou, tremeu, falou demais, esqueceu algo?',{w:r=>['A LITTLE','A LOT'].includes(r.ner)}),
  F('multi','ofi','Officer behavior','Como o oficial se comportou? Marque tudo o que lembrar',{opts:L('polite=Educado|cold=Sério ou frio|rushed=Com pressa|typing=Digitou muito|noeyes=Quase não olhou para mim|insisted=Insistiu no mesmo assunto|interrupted=Interrompeu as respostas|consulted=Chamou ou consultou outra pessoa|rude=Grosseiro|dontknow=Não lembro')}),
  AR('ofix','Officer behavior details','Em que assunto ele insistiu? Houve alguma mudança de tom?',{opt:1}),
  H('The decision','A decisão'),
  AR('dit','What the officer said','O que o oficial disse ao negar? Escreva as palavras, se lembrar'),
  S('lei','Reason on the letter','Que motivo veio na carta?',L('214(B)=214(b), não comprovou vínculos ou o tipo de visto|221(G)=221(g), faltou documento ou análise|212(A)=212(a), outro impedimento|NO LETTER=Não recebi carta|DO NOT KNOW=Não sei')),
  S('car','Refusal letter','Você ainda tem a carta?',L('HAVE=Sim, tenho|LOST=Perdi|NEVER=Nunca recebi')),
  AR('ach','Your opinion','Na sua opinião, por que negaram?')]),
 AR('xmudou','What changed since then','O que mudou na sua vida desde a última recusa?',{tip:'Emprego, renda, estudo, casamento, filhos, bens, viagens. Se nada mudou, escreva isso: é importante para decidir a hora certa de pedir de novo.'})]},
{id:'contact',t:'Address and Phone Information',pt:'Endereço, telefone e redes sociais',f:[
 H('Home Address','Endereço residencial'),...addr('h'),CONF('hconf','Confirmo que este é o meu endereço completo e atual'),
 YN('same','Is your Mailing Address the same as your Home Address?','O endereço de correspondência é o mesmo?'),...addr('m',no('same')),YN('dlv','Deliver the passport with the visa to the home address?','Quer receber o passaporte com o visto neste endereço?',{opt:1,tip:'Não vai no DS-160. A nossa equipe usa no agendamento, conforme as opções do consulado.'}),AR('dlvx','Passport delivery address or pickup location','Onde quer receber ou retirar?',{w:no('dlv'),opt:1}),
 T('tel','Primary Phone Number','Telefone principal',{...PHONE,tip:'Com código do país e da cidade. Ex.: +55 15 99999-0000.'}),T('tel2','Secondary Phone Number','Telefone secundário',{...PHONE,na:DNA}),T('telw','Work Phone Number','Telefone do trabalho',{...PHONE,na:DNA}),
 YN('otel','Have you used any other phone numbers during the last five years?','Usou outros números nos últimos cinco anos?'),R('otels','Additional Phone Numbers','Outros telefones',[T('n','Additional Phone Number','Telefone',PHONE)],{w:yes('otel')}),
 T('mail','Email Address','E-mail',MAIL),
 YN('omail','Have you used any other email addresses during the last five years?','Usou outros e-mails nos últimos cinco anos?'),R('omails','Additional Email Addresses','Outros e-mails',[T('n','Additional Email Address','E-mail',MAIL)],{w:yes('omail')}),
 R('soc','Social Media: list each platform used within the last five years','Redes sociais usadas nos últimos cinco anos',[S('p','Social Media Provider/Platform','Rede social',SOCIAL),T('u','Social Media Identifier','Nome de usuário',{kind:'free',w:r=>r.p&&r.p!=='NONE'})],{tip:'Informe o usuário, nunca a senha. Inclua contas antigas usadas nos últimos cinco anos.'}),
 YN('osoc','Do you wish to provide information about your presence on any other websites or applications you have used within the last five years to create or share content?','Quer informar outros sites ou apps em que publicou conteúdo nos últimos cinco anos?'),
 R('osocs','Additional Social Media','Outros sites ou apps',[T('p','Additional Social Media Platform','Site ou app'),T('u','Additional Social Media Handle','Nome de usuário',{kind:'free'})],{w:yes('osoc')})]},
{id:'pass',t:'Passport Information',pt:'Passaporte',f:[
 S('ptype','Passport/Travel Document Type','Tipo de passaporte',L('REGULAR=Comum|OFFICIAL=Oficial|DIPLOMATIC=Diplomático|LAISSEZ-PASSER|OTHER=Outro'),{tip:'O passaporte de turista é o comum.'}),AR('ptypex',EXPL,'Explique',{w:r=>r.ptype==='OTHER'}),
 T('pnum','Passport/Travel Document Number','Número do passaporte',{kind:'pass',tip:'No brasileiro: duas letras e seis números.'}),T('pbook','Passport Book Number','Número do livreto',{na:DNA,tip:'O passaporte brasileiro não tem esse número. Marque Não se aplica.'}),
 C('pcountry','Country/Authority that Issued Passport/Travel Document','País que emitiu'),T('pcity','City Where Issued','Cidade de emissão'),T('pstate','State/Province Where Issued (if shown on passport)','Estado de emissão (se constar)',{opt:1}),C('pwhere','Country/Region Where Issued','País onde foi emitido'),
 DT('piss','Issuance Date','Data de emissão',past),DT('pexp','Expiration Date','Data de validade',{na:'No Expiration',...future}),
 YN('lost','Have you ever lost a passport or had one stolen?','Já perdeu ou teve passaporte roubado?'),R('losts','Lost or Stolen Passports','Passaportes perdidos ou roubados',[T('n','Passport/Travel Document Number','Número',{na:DNK}),C('c','Country/Authority that Issued Passport','País emissor'),AR('x',EXPL,'Explique')],{w:yes('lost')})]},
{id:'uscon',t:'U.S. Point of Contact Information',pt:'Contato nos Estados Unidos',note:'Pode ser pessoa, hotel, empresa ou escola. Preencha a pessoa, a organização ou as duas. Para F1, normalmente é a escola do I-20.',f:[
 T('csur','Contact Person: Surnames','Sobrenomes do contato',{...NAME,na:DNK}),T('cgiv','Contact Person: Given Names','Nomes do contato',{...NAME,na:DNK}),
 T('corg','Organization Name','Nome da organização',{na:DNK,cna:r=>r.corg_na&&(r.csur_na||r.cgiv_na)?'Informe uma pessoa ou uma organização.':''}),
 S('crel','Relationship to You','Relação com você',L('RELATIVE=Parente|SPOUSE=Cônjuge|FRIEND=Amigo(a)|BUSINESS ASSOCIATE=Contato de negócios|EMPLOYER=Empregador|SCHOOL OFFICIAL=Funcionário da escola|OTHER=Outro (ex.: hotel)')),
 ...usAddr('c'),T('ctel','Phone Number','Telefone',PHONE),T('cmail','Email Address','E-mail',{...MAIL,na:DNA})]},
{id:'fam',t:'Family Information: Relatives',pt:'Família',f:[
 ...[['fa',"Father's",'do pai'],['mo',"Mother's",'da mãe']].flatMap(([p,e,b])=>[H(e+' Full Name and Date of Birth','Dados '+b),T(p+'sur','Surnames','Sobrenomes '+b,{...NAME,na:DNK}),T(p+'giv','Given Names','Nomes '+b,{...NAME,na:DNK}),DT(p+'dob','Date of Birth','Nascimento '+b,{...past,na:DNK}),
  YN(p+'us',`Is your ${p==='fa'?'father':'mother'} in the U.S.?`,p==='fa'?'Seu pai está nos EUA?':'Sua mãe está nos EUA?',{tip:'Se já faleceu, preencha os dados e responda Não.'}),S(p+'st','Status',"Situação nos EUA",USSTATUS,{w:yes(p+'us')})]),
 YN('rel','Do you have any immediate relatives, not including parents, in the United States?','Tem parentes imediatos nos EUA, sem contar os pais?',{tip:'Imediatos: cônjuge, noivo(a), filhos e irmãos.'}),
 R('rels','Immediate Relatives in the U.S.','Parentes imediatos nos EUA',[T('sur','Surnames','Sobrenomes',NAME),T('giv','Given Names','Nomes',NAME),S('r','Relationship to You','Relação',L('SPOUSE=Cônjuge|FIANCÉ/FIANCÉE=Noivo(a)|CHILD=Filho(a)|SIBLING=Irmão(ã)')),S('s',"Relative's Status",'Situação',USSTATUS)],{w:yes('rel')}),
 YN('rel2','Do you have any other relatives in the United States?','Tem outros parentes nos EUA?',{w:no('rel')})]},
{id:'spouse',t:'Family Information: Spouse or Partner',pt:'Cônjuge ou parceiro(a)',w:married,f:[...SP,
 S('sp_ad',"Spouse's Address",'Endereço do cônjuge',L('SAME AS HOME ADDRESS=O mesmo da minha casa|SAME AS MAILING ADDRESS=O mesmo da correspondência|SAME AS U.S. CONTACT ADDRESS=O mesmo do contato nos EUA|DO NOT KNOW=Não sei|OTHER (SPECIFY ADDRESS)=Outro')),...addr('spa',r=>String(r.sp_ad).startsWith('OTHER'))]},
{id:'widow',t:'Family Information: Deceased Spouse',pt:'Cônjuge falecido',w:d=>d.marital==='WIDOWED',f:SP.map(f=>({...f}))},
{id:'former',t:'Family Information: Former Spouse',pt:'Ex-cônjuge',w:d=>['DIVORCED','LEGALLY SEPARATED'].includes(d.marital),f:[
 R('ex','Former Spouses (list all)','Ex-cônjuges (liste todos)',[T('sur','Surnames','Sobrenomes',NAME),T('giv','Given Names','Nomes',NAME),DT('dob','Date of Birth','Data de nascimento',past),C('nat','Country/Region of Origin (Nationality)','Nacionalidade'),T('bc','City of Birth','Cidade de nascimento',{na:DNK}),C('bp','Country/Region of Birth','País de nascimento'),DT('m1','Date of Marriage','Data do casamento',past),DT('m2','Date Marriage Ended','Data do fim do casamento',{c:(v,r)=>v>today()?'A data não pode ser no futuro.':r.m1&&v<r.m1?'O fim não pode ser antes do casamento.':''}),AR('how','How the Marriage Ended','Como o casamento terminou'),C('wh','Country/Region Marriage was Terminated','País onde terminou')])]},
{id:'work1',t:'Present Work/Education/Training Information',pt:'Trabalho ou estudo atual',f:[
 S('job','Primary Occupation','Ocupação principal',JOB,{tip:'Só estuda? Escolha Estudante e informe a escola atual.'}),AR('jobx',EXPL,'Explique',{w:r=>['NOT EMPLOYED','OTHER'].includes(r.job)}),
 ...when(r=>r.job&&!NOJOB.includes(r.job),[T('emp','Present Employer or School Name','Empregador ou escola atual'),...addr('e'),T('etel','Phone Number','Telefone',PHONE),DT('estart','Start Date','Data de início',past),F('num','inc','Monthly Income in Local Currency (if employed)','Renda mensal na moeda do seu país (se empregado)',{na:DNA}),AR('duty','Briefly Describe Your Duties','Descreva o que você faz no trabalho',{tip:'Pode escrever no seu idioma, nós traduzimos. Diga o que faz no dia a dia, em duas ou três frases.'})])]},
{id:'work2',t:'Previous Work/Education/Training Information',pt:'Trabalho e estudo anteriores',f:[
 YN('pemp','Were you previously employed?','Já trabalhou antes?',{tip:'Considere os últimos cinco anos. Não repita o emprego atual.'}),
 R('pemps','Previous Employment','Empregos anteriores',[T('n','Employer Name','Empregador'),...addr('a'),T('tel','Telephone Number','Telefone',PHONE),T('title','Job Title','Cargo'),T('ssur',"Supervisor's Surname",'Sobrenome do supervisor',{...NAME,na:DNK}),T('sgiv',"Supervisor's Given Names",'Nome do supervisor',{...NAME,na:DNK}),DT('d1','Employment Date From','De',past),DT('d2','Employment Date To','Até',{c:(v,r)=>r.d1&&v<r.d1?'A data final é antes da inicial.':past.c(v)}),AR('x','Briefly describe your duties','Descreva suas funções')],{w:yes('pemp')}),
 YN('edu','Have you attended any educational institutions at a secondary level or above?','Estudou em instituição de nível secundário ou superior?',{tip:'Inclui ensino médio, técnico e faculdade.'}),
 R('edus','Educational Institutions Attended','Instituições de ensino',[T('n','Name of Institution','Instituição'),...addr('a'),T('c','Course of Study','Curso',{tip:'Ex.: Ensino Médio, Administração, Enfermagem.'}),DT('d1','Date of Attendance From','De',past),DT('d2','Date of Attendance To','Até',{c:(v,r)=>r.d1&&v<r.d1?'A data final é antes da inicial.':''})],{w:yes('edu')})]},
{id:'work3',t:'Additional Work/Education/Training Information',pt:'Informações adicionais',f:[
 YN('clan','Do you belong to a clan or tribe?','Pertence a um clã ou tribo?'),T('clann','Clan or Tribe Name','Nome do clã ou tribo',{w:yes('clan')}),
 R('lang','Languages You Speak','Idiomas que você fala',[T('l','Language Name','Idioma')]),
 YN('trv','Have you traveled to any countries/regions within the last five years?','Viajou para outros países nos últimos cinco anos?'),R('trvs','Countries/Regions Visited','Países visitados',[C('c','Country/Region','País')],{w:yes('trv')}),
 YN('org','Have you belonged to, contributed to, or worked for any professional, social, or charitable organization?','Já participou, contribuiu ou trabalhou para organização profissional, social ou beneficente?'),R('orgs','Organizations','Organizações',[T('n','Organization Name','Nome')],{w:yes('org')}),
 YN('skl','Do you have any specialized skills or training, such as firearms, explosives, nuclear, biological, or chemical experience?','Tem treinamento especializado em armas, explosivos ou materiais nucleares, biológicos ou químicos?'),AR('sklx',EXPL,'Explique',{w:yes('skl')}),
 YN('mil','Have you ever served in the military?','Já serviu nas forças armadas?',{tip:'Só alistamento com dispensa não é serviço militar prestado.'}),
 R('mils','Military Service','Serviço militar',[C('c','Name of Country/Region','País'),T('b','Branch of Service','Força'),T('r','Rank/Position','Posto'),T('s','Military Specialty','Especialidade'),DT('d1','Date of Service From','De',past),DT('d2','Date of Service To','Até')],{w:yes('mil')}),
 YN('par','Have you ever served in, been a member of, or been involved with a paramilitary unit, vigilante unit, rebel group, guerrilla group, or insurgent organization?','Já se envolveu com grupo paramilitar, de justiceiros, rebelde, guerrilheiro ou insurgente?'),AR('parx',EXPL,'Explique',{w:yes('par')})]},
...SEC,
{id:'addcon',t:'Additional Point of Contact Information',pt:'Contatos no país onde você mora',w:isF,optPage:isF2,note:'Pelo menos duas pessoas que possam confirmar o que você declarou. Não use parentes nem caixa postal.',f:[
 R('ac','Contacts','Contatos',[T('sur','Surnames','Sobrenomes',NAME),T('giv','Given Names','Nomes',NAME),...addr('a'),T('tel','Telephone Number','Telefone',{...PHONE,na:DNA}),T('mail','Email Address','E-mail',{...MAIL,na:DNA})],{min:2})]},
{id:'sevis',t:'SEVIS Information',pt:'Dados do SEVIS e da escola',w:isF,f:[
 T('sev','SEVIS ID','Seu número SEVIS',{kind:'sevis',na:'Do not have I-20 yet',tip:'Está no alto do seu I-20: letra N e dez números. O dependente F2 tem número próprio.'}),
 T('sevp','Principal Applicant SEVIS ID','Número SEVIS do titular F1',{kind:'sevis',w:(r,d)=>isF2(d)}),
 YN('study','Do you intend to study in the U.S.?','Pretende estudar nos EUA?',{w:(r,d)=>isF2(d),tip:'Filhos F2 podem frequentar a escola básica. Cônjuge F2 só pode estudar em tempo parcial; para tempo integral, precisa de status próprio, como F1.'}),
 ...when((r,d)=>isF1(d)||r.study==='YES',[T('sch','Name of School','Nome da escola'),T('crs','Course of Study','Curso',{tip:'Copie do I-20, no campo Major.'}),...usAddr('sc',null,1)])]},
{id:'hist',t:'Family history (not part of the DS-160)',pt:'Filhos e casamentos anteriores',extra:1,note:'O DS-160 não pergunta tudo sobre a sua família, mas o oficial pode perguntar na entrevista. Estas respostas ficam só com a nossa equipe.',f:[
 YN('xkid','Do you have children?','Você tem filhos?',{tip:'Conte todos, inclusive maiores de idade, enteados e adotivos.'}),
 R('xkids','Children','Filhos',[T('n','Full name','Nome completo',NAME),DT('d','Date of birth','Data de nascimento',past),S('l','Where the child lives','Onde mora',L('WITH ME=Comigo|WITH OTHER PARENT=Com o outro responsável|ALONE/OWN FAMILY=Sozinho(a) ou com a própria família|IN THE U.S.=Nos Estados Unidos|OTHER=Outro')),YN('v','Will this child travel with you?','Vai viajar com você?')],{w:yes('xkid')}),
 YN('xmar','Were you married before?','Você já foi casado(a) antes da situação atual?',{w:d=>!['DIVORCED','LEGALLY SEPARATED'].includes(d.marital),tip:'Inclui casamento no civil e união estável registrada. Quem está divorciado hoje já respondeu na página do ex-cônjuge.'}),
 R('xmars','Previous marriages','Casamentos anteriores',[T('n','Full name','Nome completo',NAME),DT('m1','Date of marriage','Data do casamento',past),DT('m2','Date marriage ended','Data do fim do casamento',{c:(v,r)=>v>today()?'A data não pode ser no futuro.':r.m1&&v<r.m1?'O fim não pode ser antes do casamento.':''}),S('h','How it ended','Como terminou',L('DIVORCE=Divórcio|DEATH=Falecimento|ANNULMENT=Anulação|OTHER=Outro'))],{w:d=>d.xmar==='YES'&&!['DIVORCED','LEGALLY SEPARATED'].includes(d.marital)})]},
{id:'means',t:'Financial support (not part of the DS-160)',pt:'Como você se mantém',extra:1,note:'O oficial quer entender quem paga as suas contas hoje e quem vai pagar enquanto você estiver nos EUA. Responda com a sua realidade: não existe resposta certa.',f:[
 F('multi','xlive','How you support yourself today','Como você se mantém hoje? Marque tudo o que for verdade',{opts:L('salary=Salário|business=Empresa ou trabalho por conta própria|family=Ajuda da família ou do cônjuge|pension=Aposentadoria ou pensão|invest=Aluguéis ou investimentos|scholar=Bolsa de estudos|savings=Economias guardadas|other=Outra forma')}),
 AR('xlivex','More about current support','Quer explicar melhor?',{opt:1}),
 YN('xdep','Does anyone depend on you financially?','Alguém depende do seu dinheiro?'),AR('xdepx','Who depends on you','Quem depende de você e como você ajuda?',{w:yes('xdep')}),
 F('multi','xusa','How you will support yourself in the U.S.','Como você vai se manter nos EUA? Marque tudo o que for verdade',{opts:L('savings=Minhas economias|income=Renda que continua no meu país|sponsor=Outra pessoa vai pagar|host=Vou ficar na casa de alguém|school=Bolsa ou ajuda da escola|company=Minha empresa ou empregador paga|work=Pretendo trabalhar nos EUA')}),
 AR('xfund','How the trip will be paid','Conte os detalhes: de onde vem o dinheiro para passagem, moradia, comida e curso, se houver?'),
 T('xamt','Amount available','Quanto você terá disponível, mais ou menos? Informe o valor e a moeda',{kind:'free',tip:'Ex.: R$ 20.000 ou US$ 4,000. O valor precisa combinar com os seus extratos.'})]},
{id:'porq',t:'Reason for the trip (not part of the DS-160)',pt:'O motivo da viagem',extra:1,note:'Aqui a sua história ganha sentido: por que ir, por que agora e o que muda quando você voltar. Escreva com as suas palavras, no seu idioma.',f:[
 AR('xwhy','Reason for the trip','Por que você quer fazer esta viagem? Conte como contaria a um amigo'),
 AR('xnow','Why now','Por que agora, e não no ano que vem?'),
 YN('xev','Events in the U.S.','Vai participar de congresso, palestra, curso curto, feira ou outro evento?'),
 R('xevs','Events','Eventos',[T('n','Event name','Nome do evento',{kind:'free'}),S('t','Event type','Tipo',L('CONFERENCE=Congresso|LECTURE=Palestra|SHORT COURSE=Curso curto|TRADE FAIR=Feira de negócios|LEGAL=Evento ou compromisso jurídico|SPORTS=Esporte|RELIGIOUS=Religioso|FAMILY=Casamento, formatura ou festa de família|OTHER=Outro')),DT('d','Date','Data'),T('c','City and state','Cidade e estado',{kind:'free'}),S('i','Registration','Inscrição',L('DONE=Já feita|WILL=Vou fazer|NOT NEEDED=Não precisa')),AR('l','Connection with your life','O que esse evento tem a ver com o seu trabalho, estudo ou vida?')],{w:yes('xev')}),
 AR('xcur','Related courses taken','Que cursos, palestras ou certificados você já fez, ou está fazendo, ligados a esse motivo?',{opt:1,tip:'Conte só o que é verdade. Um curso feito antes mostra que o interesse já existia.'}),
 AR('xcurf','Courses planned','Que curso ou evento no seu país você tem vontade real de fazer antes da viagem?',{opt:1,tip:'A nossa equipe pode ajudar a escolher um que combine com a sua história.'}),
 YN('xsau','Medical reason','A viagem tem relação com doença ou tratamento de saúde, seu ou de alguém da família?'),
 AR('xsaux','Medical details','Quem precisa, qual tratamento, em que hospital, quanto tempo e quem vai pagar?',{w:yes('xsau'),tip:'Escreva só o necessário. É informação íntima e fica com a nossa equipe.'}),
 H('What changes with this trip','O que muda com esta viagem'),
 AR('ximp','Impact on your life','Como esta viagem pode melhorar a sua vida, o seu trabalho ou os seus estudos?'),
 AR('ximpo','Impact on people around you','Como ela afeta as pessoas ao seu redor: família, colegas, clientes, comunidade?',{tip:'Conte o lado bom e o difícil. Ex.: quem cobre o seu trabalho, quem cuida dos filhos, o que você traz de volta para eles.'}),
 AR('xopp','Opportunities on return','Que oportunidade espera você na volta? Promoção, emprego, negócio, curso ou projeto no seu país',{opt:1}),
 AR('xback','Plans after the trip','O que você pretende fazer quando voltar?'),
 YN('xpub','Are all social media profiles set to public?','As suas redes sociais estão públicas?',{w:(r,d)=>isF(d),tip:'O consulado pede que estudantes e dependentes deixem os perfis abertos durante a análise. Nunca informe senhas.'}),S('xeng','English level','Nível de inglês',L('NONE=Não falo|BASIC=Básico|INTERMEDIATE=Intermediário|ADVANCED=Avançado'),{w:(r,d)=>isF(d)})]},
{id:'laco',t:'Ties to home country (not part of the DS-160)',pt:'Vínculos com o seu país',extra:1,note:'Vínculo é tudo o que faz você voltar: pessoas, trabalho, estudo, bens e compromissos. Marque só o que você consegue confirmar.',f:[
 F('multi','xties','Ties to home country','O que prende você ao seu país? Marque tudo o que for verdade',{opts:L('job=Emprego fixo|public=Cargo público ou concurso|business=Empresa própria|study=Estudo em andamento|property=Casa, apartamento ou sítio no meu nome|land=Terreno no meu nome|vehicle=Carro ou moto no meu nome|loan=Financiamento em dia|income=Aluguel ou outra renda|children=Filhos que ficam|spouse=Cônjuge que fica|parents=Pais que dependem de mim|care=Cuido de alguém|treatment=Tratamento de saúde em andamento|community=Função em igreja, clube ou associação|none=Nenhum destes')}),
 YN('xfic','People who stay','Alguém importante para você fica no seu país?'),
 R('xfics','People who stay','Quem fica',[T('n','Name','Nome',NAME),T('r','Relationship','O que é seu',{kind:'free'}),YN('d','Depends on you','Depende de você?'),AR('c','How','Como vocês se ajudam no dia a dia?',{opt:1})],{w:yes('xfic')}),
 YN('xbem','Assets','Você tem bens no seu nome?'),
 R('xbens','Assets','Bens',[S('t','Type','Tipo',L('HOUSE=Casa ou apartamento|LAND=Terreno|RURAL=Sítio, fazenda ou gado|VEHICLE=Carro ou moto|BUSINESS=Empresa ou equipamento|INVESTMENT=Aplicação ou poupança|OTHER=Outro')),T('n','Description','Descrição',{kind:'free',tip:'Ex.: apartamento em Sorocaba, comprado em 2021.'}),T('v','Approximate value','Valor aproximado',{kind:'free',opt:1}),S('p','Payment status','Situação',L('PAID=Quitado|FINANCED=Financiado, em dia|LATE=Financiado, com atraso|INHERITED=Herança'))],{w:yes('xbem')}),
 YN('xob','Obligations with a return date','Você tem algum compromisso com data para voltar?',{tip:'Trabalho, aulas, prova, audiência, tratamento, casamento, entrega para cliente.'}),
 R('xobs','Obligations','Compromissos',[S('t','Type','Tipo',L('WORK=Trabalho|SCHOOL=Aulas ou prova|LEGAL=Audiência ou obrigação legal|CARE=Cuidar de alguém|TREATMENT=Tratamento de saúde|LOAN=Pagamento ou contrato|EVENT=Evento ou festa|OTHER=Outro')),T('n','Description','Qual compromisso?',{kind:'free'}),DT('d','Date','Data')],{w:yes('xob')}),
 AR('xtiesx','More about ties','Quer contar mais sobre esses vínculos?',{opt:1})]},
{id:'plano',t:'Travel plan (not part of the DS-160)',pt:'Plano de viagem',extra:1,note:'Vamos montar a sua viagem do começo ao fim. Um plano claro ajuda você a decidir e vira a base das suas respostas na entrevista. Use datas previstas e não compre passagem antes de ter o visto. Estudante: planeje a chegada, o curso, as férias e a volta.',f:[
 H('When','Quando'),
 DT('xpi','Planned departure','Data prevista de ida',future),DT('xpv','Planned return','Data prevista de volta',{c:(v,r)=>r.xpi&&v<r.xpi?'A volta não pode ser antes da ida.':''}),
 S('xfer','Time off','Como você conseguiu esses dias livres?',L('APPROVED=Férias já aprovadas|WILL ASK=Vou pedir férias|SELF-EMPLOYED=Trabalho por conta própria e organizo a agenda|SCHOOL BREAK=Férias da escola ou faculdade|NOT WORKING=Não trabalho no momento|STUDY=Vou estudar nos EUA|OTHER=Outro')),
 AR('xpr','Reason for the return date','Por que você precisa voltar nessa data?',{tip:'Ex.: as férias terminam, as aulas começam, tenho uma obra em andamento.'}),
 AR('xcob','Who covers while away','Quem cuida do seu trabalho, da casa, dos filhos ou dos animais enquanto você viaja?',{tip:'Ex.: um colega cobre as minhas tarefas e a minha mãe fica com as crianças.'}),
 H('Where and what for','Para onde e para quê'),
 F('multi','xobj','Goals','O que você quer fazer lá? Marque tudo o que for verdade',{opts:L('parks=ir a parques e atrações|city=conhecer cidades e pontos famosos|museums=visitar museus e cultura|nature=conhecer a natureza|shopping=fazer compras|family=visitar família ou amigos|event=participar de um evento|celebrate=comemorar uma data especial|english=praticar ou estudar inglês|course=fazer o meu curso|health=fazer tratamento de saúde|school=visitar escolas ou universidades')}),
 AR('xdes','Why this destination','Por que esse lugar, e não outro?',{tip:'Um motivo ligado à sua vida convence mais do que "é bonito".'}),
 YN('xcon','Meeting someone','Vai visitar ou encontrar alguém que mora lá?'),AR('xconx','Who','Quem é, o que é seu, em que cidade mora e qual a situação dessa pessoa nos EUA?',{w:yes('xcon'),tip:'Precisa ser igual ao que você respondeu na página Família.'}),
 H('Where you will stay','Onde você vai ficar'),
 R('xhos','Accommodation','Hospedagem (uma ficha para cada lugar)',[S('t','Type','Tipo',L('HOTEL=Hotel ou pousada|RENTAL=Casa ou apartamento alugado|HOST=Casa de parente ou amigo|SCHOOL=Moradia da escola|OTHER=Outro')),T('n','Name','Nome do hotel ou de quem recebe você',{kind:'free'}),T('c','City and state','Cidade e estado',{kind:'free'}),DT('a','Check-in','Entrada'),DT('b','Check-out','Saída',{c:(v,r)=>r.a&&v<r.a?'A data final é antes da inicial.':''}),S('r','Booking','Situação',L('BOOKED=Reservado, com cancelamento grátis|CHOSEN=Escolhido, ainda sem reserva|LOOKING=Ainda procurando|AGREED=Combinado com quem me recebe'))]),
 H('What you will do','O que você vai fazer'),
 R('xrot','Itinerary','Roteiro, etapa por etapa',[DT('a','From','De'),DT('b','To','Até',{c:(v,r)=>r.a&&v<r.a?'A data final é antes da inicial.':''}),T('c','City and state','Cidade e estado',{kind:'free'}),S('m','Transport','Como você chega lá?',L('PLANE=Avião|RENTAL CAR=Carro alugado|BUS OR TRAIN=Ônibus ou trem|RIDE=Aplicativo ou táxi|HOST=Carona de quem me recebe')),AR('o','Activities','O que vai fazer nesses dias?')]),
 S('xseg','Travel insurance','Seguro de viagem',L('HAVE=Já tenho|WILL=Vou contratar|NO=Não pretendo|SCHOOL=A escola inclui'),{tip:'Não é exigido para o visto, mas atendimento médico nos EUA é muito caro.'}),
 F('calc','plano','','')]},
{id:'custo',t:'Trip budget (not part of the DS-160)',pt:'Custos da viagem',extra:1,note:'Coloque uma estimativa sincera, somando todos os dias e todas as pessoas que você paga. Use só números, sem centavos. O total aparece no fim da página.',f:[
 S('gmo','Currency','Em que moeda você quer calcular?',L('USD=Dólar americano|BRL=Real|COP=Peso colombiano|MXN=Peso mexicano|PEN=Sol peruano|ARS=Peso argentino|EUR=Euro')),
 F('num','gpas','Flights','Passagens de ida e volta',{tip:'Pesquise sem comprar.'}),F('num','ghos','Accommodation','Hospedagem',{tip:'Vai ficar na casa de alguém? Coloque 0.'}),F('num','gali','Food','Alimentação'),F('num','gtra','Transportation','Transporte lá: carro, gasolina, ônibus, aplicativo'),F('num','gpsi','Tours and tickets','Passeios e ingressos'),
 F('num','gcur','Tuition and school fees','Curso, taxas da escola e material, no primeiro ano',{w:(r,d)=>isF1(d)}),
 F('num','gseg','Insurance','Seguro de viagem ou de saúde',{opt:1}),F('num','gcom','Shopping','Compras',{opt:1}),F('num','gvis','Visa fees','Taxas do visto e deslocamento até o consulado',{opt:1}),F('num','gout','Other','Outros gastos e reserva para imprevistos',{opt:1}),
 H('How you will pay','Como você vai pagar'),
 F('num','gtem','Money available today','Quanto já existe hoje para esta viagem, na mesma moeda?',{tip:'Some a sua parte e a de quem ajuda. Precisa aparecer nos extratos.'}),F('num','gmes','Savings until the trip','Quanto ainda vai juntar até a data da viagem?',{opt:1}),
 F('multi','gpg','Payment method','Como vai pagar? Marque tudo o que for verdade',{opts:L('credit=Cartão de crédito|debit=Conta ou cartão internacional|cash=Dinheiro em espécie|paid=Uma parte já está paga|other=Outra pessoa paga direto')}),
 F('calc','custo','','')]},
{id:'extra',t:'Supporting documents (not part of the DS-160)',pt:'Documentos de apoio',extra:1,note:'A lista abaixo foi montada com as suas respostas. Marque a situação de cada documento. Ninguém precisa ter todos: poucos papéis, verdadeiros e bem organizados, valem mais que uma pilha.',f:[
 F('docs','xdocs','Required documents','Obrigatórios'),
 F('docs','xsup','Supporting documents','Os que contam a sua história',{sup:1})]},
{id:'foto',t:'Photo (uploaded by Saes in the DS-160)',pt:'Sua foto',extra:1,f:[
 S('xphoto','Photo status','Como está a sua foto?',L('SENT=Já enviei para a Saes|WILL=Vou tirar e enviar|HELP=Preciso de ajuda'))]}];


/* ───────────── "igual ao documento" ─────────────
   Respostas que já estão em um documento que o cliente vai enviar: ele marca e a equipe copia de lá.
   Endereços de casa, de estadia e de contato ficam de fora de propósito. */
const DOC={PASS:'Passaporte',RES:'Comprovante de endereço atual',ID:'Documento com o número (CPF ou identidade)',PAIS:'Identidade ou certidão de nascimento',CASAM:'Certidão de casamento ou de união estável',CDIV:'Certidão de casamento com o divórcio',OBITO:'Certidões de casamento e de óbito do cônjuge',NASC:'Certidão de nascimento dos filhos',WORK:'Carta do empregador, comprovante de salário ou declaração da escola',CTPS:'Carteira de trabalho ou carta do antigo empregador',DIPL:'Diploma ou histórico escolar',RESV:'Reserva da hospedagem ou dados de quem recebe você',PAGA:'Documentos de quem paga a viagem',I20:'Formulário I-20',I20T:'I-20 de quem tem o F1',VISA:'Visto americano anterior',CNH:'Carteira de motorista americana',CARTA:'Carta da recusa',MIL:'Certificado militar',INSC:'Inscrição no evento'};
/* o que mandar e quando o documento aparece na lista */
const DOCX={PASS:{env:'Foto da página com a sua foto, inteira e sem reflexo. Mande também as páginas com vistos e carimbos, inclusive dos passaportes antigos.',w:D=>1},
 RES:{env:'Conta de luz, água, internet ou fatura do banco, dos últimos três meses, com o endereço completo. Está no nome de outra pessoa? Mande também uma declaração simples dela dizendo que você mora lá.',w:D=>1},
 ID:{env:'Foto da frente e do verso.',w:D=>1},
 PAIS:{env:'O documento precisa mostrar o nome completo do seu pai e da sua mãe.',w:D=>1},
 CASAM:{env:'Certidão legível, frente e verso. Se faltar algum dado do cônjuge, mande também a identidade ou o passaporte dele.',w:D=>!D.marital||married(D)},
 CDIV:{env:'Certidão com a averbação do divórcio ou a sentença. Ela precisa mostrar a data do casamento e a data do fim. Uma para cada casamento.',w:D=>!D.marital||['DIVORCED','LEGALLY SEPARATED'].includes(D.marital)||D.xmar==='YES'},
 OBITO:{env:'As duas certidões, frente e verso.',w:D=>D.marital==='WIDOWED'},
 NASC:{env:'Uma para cada filho, mesmo que ele não viaje.',w:D=>D.xkid!=='NO'},
 WORK:{env:'Precisa mostrar nome, endereço e telefone da empresa ou escola, a data de entrada e o salário, se houver.',w:D=>!D.job||!NOJOB.includes(D.job)},
 CTPS:{env:'PDF completo da carteira de trabalho digital. Se não aparecer o endereço da empresa, a nossa equipe procura.',w:D=>D.pemp!=='NO'},
 DIPL:{env:'Do ensino médio em diante. Precisa mostrar o curso e as datas de início e fim.',w:D=>D.edu!=='NO'},
 RESV:{env:'Reserva com cancelamento grátis, ou uma mensagem de quem vai receber você. Precisa ter nome, endereço completo com ZIP e telefone.',w:D=>1},
 PAGA:{env:'Identidade e comprovante de endereço de quem paga, com telefone e e-mail.',w:D=>D.payer==='OTHER PERSON'},
 I20:{env:'Todas as páginas, com as assinaturas.',w:D=>isF(D)},
 I20T:{env:'Todas as páginas do I-20 do titular.',w:D=>isF2(D)},
 VISA:{env:'Foto nítida do visto, mesmo vencido.',w:D=>D.vis!=='NO'},
 CNH:{env:'Foto da frente e do verso.',w:D=>D.dl==='YES'},
 CARTA:{env:'A folha que o oficial entregou no dia.',w:D=>D.ref==='YES'},
 MIL:{env:'Certificado de reservista ou carta patente.',w:D=>D.mil==='YES'},
 INSC:{env:'Comprovante com nome do evento, data e cidade.',w:D=>D.xev==='YES'}};
{const M={"pers1": {"": [["PASS", "native sex dob bcity bstate bcountry"]], "oths": [["CASAM", "sur giv"]]}, "pers2": {"": [["PASS", "nat"], ["ID", "nid"]]}, "pass": {"": [["PASS", "ptype pnum pcountry pcity pstate pwhere piss pexp"]]}, "travel": {"": [["I20T", "prsur prgiv"], ["RESV", "usst1 usst2 uscity usstate uszip"], ["PAGA", "pysur pygiv pytel pymail pyst1 pyst2 pycity pystate pyzip pycountry"]]}, "prev": {"": [["VISA", "visd visn"]], "beens": [["PASS", "d"]], "dls": [["CNH", "n s"]]}, "neg": {"negs": [["CARTA", "v d lei"]]}, "contact": {"": [["RES", "hst1 hst2 hcity hstate hzip hcountry"]]}, "uscon": {"": [["RESV", "csur cgiv corg cst1 cst2 ccity cstate czip ctel cmail"]]}, "fam": {"": [["PAIS", "fasur fagiv mosur mogiv"]]}, "spouse": {"": [["CASAM", "sp_sur sp_giv sp_dob sp_nat sp_bcity sp_bcountry"]]}, "widow": {"": [["OBITO", "sp_sur sp_giv sp_dob sp_nat sp_bcity sp_bcountry"]]}, "former": {"ex": [["CDIV", "sur giv dob nat bc bp m1 m2 how wh"]]}, "work1": {"": [["WORK", "emp est1 est2 ecity estate ezip ecountry etel estart inc"]]}, "work2": {"pemps": [["CTPS", "n ast1 ast2 acity astate azip acountry tel title d1 d2"]], "edus": [["DIPL", "n ast1 ast2 acity astate azip acountry c d1 d2"]]}, "work3": {"mils": [["MIL", "c b r s d1 d2"]], "trvs": [["PASS", "c"]]}, "sevis": {"": [["I20", "sev sch crs scst1 scst2 sccity scstate sczip"], ["I20T", "sevp"]]}, "hist": {"xkids": [["NASC", "n d"]], "xmars": [["CDIV", "n m1 m2 h"]]}, "porq": {"xevs": [["INSC", "n d c"]]}};
 for(const p of PAGES)for(const[g,G]of Object.entries(M[p.id]||{})){const L=g?p.f.find(f=>f.k===g).fields:p.f;for(const[d,ks]of G)for(const k of ks.split(' ')){const fs=L.filter(x=>x.k===k);if(!fs.length)console.warn('sem campo',p.id,g,k);fs.forEach(f=>f.doc=d)}}}
/* vale a marca da pergunta; sem ela, vale a lista da página "Documentos que vou enviar" */
const doDoc=(f,r,D)=>!!(f.doc&&(r[f.k+'_doc']??(D._d||{})[f.doc])&&!String(r[f.k]??'').trim());
const papeis=D=>Object.keys(DOC).filter(k=>(DOCX[k].v||TEMP).includes(D.visa)).filter(k=>(D._d||{})[k]||DOCX[k].w(D));
/* perguntas que cada documento resolve, para mostrar na lista */
const cobre=(D,k)=>{const o=[];for(const p of pages(D))for(const f of p.f){if(!shown(f,D,D))continue;for(const x of f.t==='rep'?f.fields:[f])if(x.doc===k)o.push(x.pt)}return[...new Set(o)]};
/* marca ou desmarca o documento e apaga exceções antigas, para a lista valer em todas as páginas */
const promete=(D,k,on)=>{(D._d??={})[k]=on;for(const p of todas(D))for(const f of p.f)for(const[g,r]of f.t==='rep'?(D[f.k]||[]).flatMap(x=>f.fields.map(y=>[y,x])):[[f,D]])if(g.doc===k)delete r[g.k+'_doc']};
/* { PASS:[{f,path,p}], ... } com tudo o que a equipe vai copiar dos documentos */
const porDoc=D=>{const o={};for(const p of pages(D))walk(p.f,D,D,(f,r,path)=>{if(doDoc(f,r,D)&&!(f.na&&r[f.k+'_na']))(o[f.doc]??=[]).push({f,path,p})});return o};

/* ───────────── validação ───────────── */
const MUDO=['h','fix','calc','dlist'];
const shown=(f,r,D)=>!f.w||f.w(r,D);
/* cada tipo de pedido tem as suas páginas; os vistos temporários usam as do DS-160 */
const MOD={},LISTA={},CALC={},COER=[],DICAS=[],TEMP=['B2','F1','F2'],todas=D=>MOD[D.visa]||PAGES,imig=D=>VISA[D.visa]?.g==='im';
const pages=D=>todas(D).filter(p=>!p.w||p.w(D));
/* cópia só com as respostas visíveis: o que ficou escondido continua no rascunho, mas não conta em alertas, documentos e Tier.
   Guarda o último resultado de cada rascunho, para o painel não refazer a conta */
const VIV=new WeakMap,vivas=(D,v)=>{if(!D)return D;const m=VIV.get(D);if(m&&(m.n===D||m.fx))return m.n;const s=(D.visa||v)+JSON.stringify(D);if(m&&m.s===s)return m.n;
 const N={...D,visa:D.visa||v};for(let i=0;i<8;i++){const L=pages(N),vis=new Set;let mudou=0;for(const p of L)for(const f of p.f)if(f.k&&shown(f,N,N))vis.add(f.k);
  for(const p of todas(N))for(const f of p.f)if(f.k&&f.k in N&&!vis.has(f.k)){delete N[f.k];delete N[f.k+'_na'];mudou=1}
  for(const p of L)for(const f of p.f)if(f.t==='rep'&&Array.isArray(N[f.k]))N[f.k]=N[f.k].map(r=>{if(!r||typeof r!=='object')return r;let c=r;for(const g of f.fields)if(g.k&&g.k in c&&!shown(g,c,N)){if(c===r)c={...r};delete c[g.k];delete c[g.k+'_na'];mudou=1}return c});
  if(!mudou)break}
 VIV.set(D,{s,n:N});VIV.set(N,{s:'',n:N});return N},
 /* promessa de quem chama: estas respostas não mudam mais no lugar (lista do painel). Dispensa a comparação a cada uso */
 fixa=(D,v)=>{vivas(D,v);VIV.get(D).fx=1};
const digits=v=>String(v).replace(/\D/g,'');
function rows(r,f){if(!Array.isArray(r[f.k]))r[f.k]=[];while(r[f.k].length<(f.min||1))r[f.k].push(f.ini?f.ini(r[f.k].length):{});return r[f.k]}
/* documentos de uma pergunta: os do visto ou os de apoio, escolhidos pelas respostas */
const docl=(f,D)=>f.sup?GUIA.itens(D).map(x=>[x.k,x.n,x]):LISTA[D.visa]?LISTA[D.visa](D):VISA[D.visa].docs.map((d,i)=>[String(i),d]);
function check(f,r,D){
 if(MUDO.includes(f.t))return'';
 if(f.na&&r[f.k+'_na'])return f.cna?f.cna(r):'';
 if(f.t==='multi')return f.opt||Array.isArray(r[f.k])&&r[f.k].length?'':'Marque pelo menos uma opção.';
 if(f.t==='docs'){const o=r[f.k]||{};return docl(f,D).every(([k])=>o[k])?'':'Marque a situação de cada documento.'}
 if(doDoc(f,r,D))return'';
 const v=String(r[f.k]??'').trim();
 if(f.t==='conf')return v==='YES'?'':'Confira o endereço e marque a confirmação.';
 if(!v)return f.opt||(f.optw&&f.optw(r))?'':f.t==='yn'?'Responda Sim ou Não.':f.t==='sel'||f.t==='country'?'Escolha uma opção.':f.na?'Preencha ou marque a opção abaixo do campo.':'Preencha este campo.';
 if(f.t==='text'){
  if(f.kind==='name'&&/[^\p{L} '’\-.]/u.test(v))return'Use só letras neste campo.';
  if(f.kind==='phone'&&(digits(v).length<8||digits(v).length>15))return'Confira o telefone: inclua o código do país e da cidade.';
  if(f.kind==='mail'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))return'Esse e-mail parece incompleto.';
  if(f.kind==='zip'&&!/^\d{5}(-\d{4})?$/.test(v))return'O ZIP tem 5 números (ou 12345-6789).';
  if(f.kind==='pass'&&!/^[A-Za-z0-9]{5,20}$/.test(v))return'Use só letras e números, sem espaço.';
  if(f.kind==='sevis'&&!/^N\d{10}$/i.test(v))return'O número SEVIS é a letra N seguida de 10 números.';
 }
 if(f.t==='num'&&!/^\d+$/.test(v))return'Use só números, sem ponto nem vírgula.';
 if(f.t==='date'&&!/^(19|20)\d\d-\d\d-\d\d$/.test(v))return'Confira a data.';
 return f.c?f.c(v,r,D):'';
}
/* percorre os campos visíveis: cb(campo, linha, caminho) */
function walk(fields,r,D,cb,pre=''){for(const f of fields||[]){if(!shown(f,r,D))continue;
 if(f.t==='rep')rows(r,f).forEach((x,i)=>walk(f.fields,x,D,cb,`${pre}${f.k}.${i}.`));else if(!MUDO.includes(f.t))cb(f,r,pre+f.k)}}
function errors(p,D){const out=[];if(p.optPage&&p.optPage(D))return out;walk(p.f,D,D,(f,r,path)=>{const m=check(f,r,D);if(m)out.push({p,path,f,r,m})});return out}
/* porcentagem: campos obrigatórios visíveis já respondidos corretamente */
function stats(D){let tot=0,ok=0;const pend=[];for(const p of pages(D)){if(p.optPage&&p.optPage(D))continue;
 walk(p.f,D,D,(f,r,path)=>{if(f.opt||(f.optw&&f.optw(r)))return;tot++;const m=check(f,r,D);if(m)pend.push({p,path,f,r,m});else ok++})}
 return{tot,ok,pend,pct:tot?Math.floor(ok/tot*100):0,duv:Object.keys(D._q||{}).filter(k=>D._q[k])}}
/* resposta no formato do DS-160: inglês, maiúsculas, sem acento */
function official(f,r,D){
 if(f.t==='fix')return f.val(D);
 if(f.na&&r[f.k+'_na'])return f.na.toUpperCase();
 const v=r[f.k];if(v==null||v==='')return'';
 if(f.t==='country')return paisEN(v);if(f.t==='date')return VISA[D.visa].uscis&&/^\d{4}-/.test(v)?v.slice(5,7)+'/'+v.slice(8)+'/'+v.slice(0,4):usDate(v);
 if(f.t==='multi')return v.join(', ').toUpperCase();
 if(f.t==='yn'||f.t==='conf'||f.t==='sel'||f.t==='num')return String(v);
 if(f.kind==='native'||f.kind==='mail'||f.kind==='free'||f.t==='area')return String(v).trim();
 if(f.kind==='phone')return digits(v);
 return plain(String(v).trim()).toUpperCase().replace(/[^\x20-\x7E]/g,'');
}
/* números do plano: dias, noites sem hospedagem, total, sobra e avisos */
const GASTO=['gpas','ghos','gali','gtra','gpsi','gcur','gseg','gcom','gvis','gout'];
function viagem(D){const n=k=>/^\d+$/.test(String(D[k]??'').trim())?+D[k]:0,av=[],noites=D.xpi&&D.xpv&&D.xpv>=D.xpi?days(D.xpi,D.xpv):0,g=GASTO.filter(k=>k!=='gcur'||isF1(D)),total=g.reduce((a,k)=>a+n(k),0),tem=n('gtem')+n('gmes'),
 set=new Set();for(const h of D.xhos||[])if(h.a&&h.b&&h.b>h.a&&days(h.a,h.b)<800)for(let d=h.a;d<h.b;d=plus(1,d))if(d>=(D.xpi||'')&&d<(D.xpv||'9'))set.add(d);const faltam=(D.xhos||[]).some(h=>h.a&&h.b)?Math.max(0,noites-set.size):0;
 if(faltam)av.push(['Ainda faltam {n} noites sem lugar para ficar.',{n:faltam}]);
 if(D.xfer==='WILL ASK')av.push(['Peça as férias antes da entrevista e guarde a aprovação por escrito.']);
 if(noites>30&&!isF(D)&&['APPROVED','WILL ASK'].includes(D.xfer))av.push(['São {n} dias de viagem. Confira se as suas férias cobrem tudo isso.',{n:noites}]);
 if((D.xhos||[]).some(h=>h.t==='HOST')&&D.xcon==='NO')av.push(['Você vai ficar na casa de alguém, mas respondeu que não vai encontrar ninguém.']);
 if(total&&tem&&tem<total)av.push(['O custo passa do dinheiro disponível. Reduza dias ou gastos, ou explique quem completa o valor.']);
 if(total&&!n('gali'))av.push(['Falta estimar a alimentação.']);
 return{noites,faltam,total,tem,saldo:tem-total,dia:noites?Math.round(total/noites):0,moeda:D.gmo||'USD',partes:g.map(k=>[k,n(k)]).filter(x=>x[1]),av}}
/* traz para o plano as datas já respondidas em "Dados da viagem" */
function prep(D){const i=D.plans==='YES'?D.arr:D.arr2,u={'YEAR(S)':365,'MONTH(S)':30,'WEEK(S)':7,'DAY(S)':1}[D.stayu];if(!D.xpi&&i)D.xpi=i;if(!D.xpv&&D.xpi){if(D.plans==='YES'&&D.dep)D.xpv=D.dep;else if(D.arr2&&+D.stay&&u)D.xpv=plus(+D.stay*u,D.xpi)}}
/* coerência entre respostas */
function coherence(D){
 if(imig(D))return COER.flatMap(g=>g(D));
 const a=[],add=(p,m)=>a.push({p,m});
 const arr=D.plans==='YES'?D.arr:D.arr2, n=+D.stay||0;
 const per={'YEAR(S)':365,'MONTH(S)':30,'WEEK(S)':7,'DAY(S)':1}[D.stayu]||1;
 const len=D.plans==='YES'?(D.arr&&D.dep?days(D.arr,D.dep):0):n*per, back=arr?plus(len,arr):'';
 if(D.visa==='B2'&&len>183)add('travel','Estadia maior que seis meses como turista. Costuma gerar dúvida na entrevista.');
 else if(D.visa==='B2'&&len>60)add('travel','Estadia longa para turismo. Esteja pronto para explicar como fica o trabalho e o custo.');
 if(!D.pexp_na&&D.pexp&&back){if(D.pexp<back)add('pass','O passaporte vence antes do fim da viagem.');else if(D.pexp<plus(180,back))add('pass','O passaporte vence menos de seis meses depois da viagem. Confirme se a regra dos seis meses vale para o seu país.')}
 if(D.dob&&D.piss&&D.piss<D.dob)add('pass','O passaporte foi emitido antes do seu nascimento.');
 if(D.payer==='SELF'&&NOJOB.concat('STUDENT').includes(D.job))add('travel','Você disse que paga a própria viagem, mas não informou emprego. Tenha como explicar a origem do dinheiro.');
 if((D.xusa||[]).includes('work'))add('means','Marcou que pretende trabalhar nos EUA. O visto B2 e o F2 não permitem trabalho, e o F1 tem limites. A nossa equipe vai conversar com você antes de seguir.');
 if(D.payer==='SELF'&&(D.xusa||[]).includes('sponsor'))add('means','Em Dados da viagem você disse que paga a própria viagem, mas aqui marcou que outra pessoa vai pagar.');
 if((D.xkids||[]).some(k=>k.v==='YES')&&D.xkid==='YES'&&D.comp==='NO')add('comp','Um filho vai viajar com você, mas a página Quem viaja com você está como Não.');
 if(D.payer==='SELF'&&D.dob&&age(D.dob)<16)add('travel','Menor de 16 anos pagando a própria viagem. Não seria um dos pais?');
 if(D.been==='YES'&&D.vis==='NO')add('prev','Já esteve nos EUA, mas nunca teve visto. Confira se foi isso mesmo.');
 if(D.marital==='SINGLE'&&(D.comps||[]).some(c=>c.rel==='SPOUSE')&&D.comp==='YES')add('comp','Está como solteiro(a), mas viaja com cônjuge.');
 if(D.estart&&D.dob&&!NOJOB.includes(D.job)&&D.job!=='STUDENT'&&age(D.dob)-age(D.estart)<14)add('work1','O emprego começou antes dos 14 anos.');
 if(D.visa==='F2'){
  if(String(D.f2rel).startsWith('SPOUSE')){if(D.marital&&!married(D))add('pers1','Pediu F2 como cônjuge, mas o estado civil não é casado.');
   if(D.sp_sur&&D.prsur&&D.sp_sur.toUpperCase()!==D.prsur.toUpperCase())add('spouse','O sobrenome do cônjuge é diferente do titular F1 informado em Viagem.')}
  if(String(D.f2rel).startsWith('CHILD')){if(D.dob&&age(D.dob)>=21)add('pers1','Filho F2 precisa ter menos de 21 anos.');if(D.marital&&D.marital!=='SINGLE')add('pers1','Filho F2 precisa ser solteiro.')}
  if(D.sev&&D.sev===D.sevp)add('sevis','Seu SEVIS ID está igual ao do titular. Cada dependente tem o próprio número.');
  if(D.study==='YES'&&String(D.f2rel).startsWith('SPOUSE'))add('sevis','Cônjuge F2 só pode estudar em tempo parcial.');}
 if(D.visa==='F1'&&D.sch&&D.corg&&!D.corg_na&&D.sch.toUpperCase()!==D.corg.toUpperCase())add('uscon','O contato nos EUA não é a escola do SEVIS. Pode ser assim, mas confira.');
 if(isF(D)){const t=(D.ac||[]).map(x=>(x.sur||'')+'|'+(x.giv||'')).filter(x=>x!=='|');if(new Set(t).size<t.length)add('addcon','Os contatos estão repetidos. São necessárias duas pessoas diferentes.')}
 for(const p of SEC)for(const f of p.f)if(f.t==='yn'&&D[f.k]==='YES')add(p.id,'Há uma resposta "Sim" nesta parte. Se foi engano, corrija. Se é verdade, a nossa equipe vai falar com você antes de seguir.');
 if(D.ref==='YES'){const n=D.negs||[];if(!n.length||!String(D.xmudou||'').trim())add('neg','Recusa anterior: conte como foi a entrevista e o que mudou desde então.');if(n.some(x=>x.ner==='A LOT'))add('neg','O nervosismo pesou na outra entrevista. Use o treino da entrevista várias vezes antes da próxima.');if(n.some(x=>x.err==='YES'))add('neg','Uma resposta saiu errada na outra entrevista. O consulado tem o registro: a nossa equipe vai ajudar você a explicar a verdade.')}
 if(D.hcountry==='US')add('contact','O endereço residencial está nos Estados Unidos. O pedido precisa do seu endereço no país onde você mora.');
 if(D.xpv&&D.plans==='YES'&&D.dep&&D.xpv!==D.dep)add('plano','A volta no Plano de viagem é diferente da data de saída em Dados da viagem.');
 if(D.xpi&&arr&&D.xpi!==arr&&Math.abs(days(D.xpi,arr))>3)add('plano','A ida no Plano de viagem é diferente da chegada em Dados da viagem.');
 if(D.xpv&&(D.xrot||[]).some(x=>x.b&&x.b>D.xpv))add('plano','Uma etapa do roteiro termina depois da data de volta.');
 if(D.visa==='B2'&&D.xev==='YES'&&(D.xevs||[]).some(x=>x.t==='SHORT COURSE'))add('porq','Curso nos EUA pode exigir visto de estudante. Confirme com a nossa equipe antes de se inscrever.');
 for(const[m,o]of viagem(D).av)if(!o)add(m.startsWith('O custo')||m.startsWith('Falta')?'custo':'plano',m);
 if((D.xties||[]).includes('none')&&D.xfic!=='YES'&&D.xbem!=='YES')add('laco','Você não marcou nenhum vínculo. Pense em família, estudo, trabalho informal e compromissos: quase todo mundo tem algum.');
 if((D.xbens||[]).some(x=>x.p==='LATE')&&D.xbem==='YES')add('laco','Financiamento com atraso não ajuda como prova. Fale com a nossa equipe antes de levar esse documento.');
 if(D.dob&&age(D.dob)<16)add('sign','Menor de 16 anos: um dos pais ou responsável assina por ele.');
 return a.filter((x,i)=>a.findIndex(y=>y.p===x.p&&y.m===x.m)===i);
}

const bAddr=(p,st)=>({[p+'st1']:st,[p+'city']:'SOROCABA',[p+'state']:'SAO PAULO',[p+'zip']:'18000000',[p+'country']:'BR'});
function sample(v){
 const D={visa:v,post:'SAO PAULO, BRAZIL',secq:"WHAT IS THE NAME OF THE FIRST SCHOOL YOU ATTENDED?",seca:'ESCOLA MODELO',
 sur:'EXEMPLO PEREIRA',giv:'MARIANA',native:'MARIANA EXEMPLO PEREIRA',oth:'NO',tele:'NO',sex:'FEMALE',marital:'SINGLE',dob:'1996-05-14',bcity:'SOROCABA',bstate:'SAO PAULO',bcountry:'BR',
 nat:'BR',onat:'NO',pr:'NO',nid:'00000000000',ssn_na:true,itin_na:true,plans:'NO',arr2:plus(150),stay:'15',stayu:'DAY(S)',usst1:'100 EXAMPLE AVENUE',uscity:'ORLANDO',usstate:'FLORIDA',uszip:'32801',payer:'SELF',
 usconf:'YES',hconf:'YES',comp:'NO',been:'NO',vis:'NO',ref:'NO',pet:'NO',...bAddr('h','RUA EXEMPLO 100'),same:'YES',tel:'5515900000000',tel2_na:true,telw_na:true,otel:'NO',mail:'mariana@example.com',omail:'NO',soc:[{p:'INSTAGRAM',u:'mariana.exemplo'}],osoc:'NO',
 ptype:'REGULAR',pnum:'XX000000',pbook_na:true,pcountry:'BR',pcity:'SOROCABA',pstate:'SAO PAULO',pwhere:'BR',piss:plus(-400),pexp:plus(3250),lost:'NO',
 csur_na:true,cgiv_na:true,corg:'EXAMPLE HOTEL ORLANDO',crel:'OTHER',cst1:'100 EXAMPLE AVENUE',ccity:'ORLANDO',cstate:'FLORIDA',czip:'32801',ctel:'14070000000',cmail_na:true,
 fasur:'PEREIRA',fagiv:'CARLOS',fadob:'1966-03-02',faus:'NO',mosur:'EXEMPLO',mogiv:'HELENA',modob:'1969-11-20',mous:'NO',rel:'NO',rel2:'NO',
 job:'COMPUTER SCIENCE',emp:'EMPRESA MODELO LTDA',...bAddr('e','AVENIDA MODELO 200'),etel:'551530000000',estart:plus(-1100),inc:'6500',duty:'PROVIDE TECHNICAL SUPPORT TO EMPLOYEES AND MAINTAIN COMPUTERS',
 pemp:'NO',edu:'YES',edus:[{n:'FACULDADE MODELO',...bAddr('a','RUA DO CAMPUS 300'),c:'INFORMATION SYSTEMS',d1:'2015-02-01',d2:'2018-12-15'}],clan:'NO',lang:[{l:'PORTUGUESE'},{l:'ENGLISH'}],trv:'NO',org:'NO',skl:'NO',mil:'NO',par:'NO',xnow:'As férias já foram aprovadas para essa data.',xev:'NO',xsau:'NO',ximp:'Vou usar o inglês no trabalho com clientes de fora.',ximpo:'Um colega cobre as minhas tarefas nos dez dias. Vou contar à equipe o que aprendi.',xopp:'Vaga de analista pleno prevista para o próximo ano.',xfic:'YES',xfics:[{n:'HELENA EXEMPLO',r:'Mãe',d:'YES'}],xbem:'YES',xbens:[{t:'VEHICLE',n:'Carro 2019',p:'PAID'}],xob:'YES',xobs:[{t:'WORK',n:'Fim das férias',d:plus(166)}],xpi:plus(150),xpv:plus(165),xpr:'As férias terminam e eu volto ao trabalho.',xfer:'APPROVED',xcob:'Um colega cobre as minhas tarefas e a minha mãe cuida da casa.',xobj:v==='F1'?['course','english']:['parks','city','shopping'],xdes:'Sempre quis conhecer os parques e a passagem cabe no meu orçamento.',xcon:'NO',xhos:[{t:'HOTEL',n:'Example Hotel Orlando',c:'Orlando, Florida',a:plus(150),b:plus(158),r:'BOOKED'},{t:'HOTEL',n:'Example Hotel Miami',c:'Miami, Florida',a:plus(158),b:plus(165),r:'CHOSEN'}],xrot:[{a:plus(150),b:plus(158),c:'Orlando, Florida',m:'PLANE',o:'Parques e compras.'},{a:plus(158),b:plus(165),c:'Miami, Florida',m:'BUS OR TRAIN',o:'Praia, museus e volta.'}],xseg:'WILL',gmo:'USD',gpas:'800',ghos:'1100',gali:'600',gtra:'250',gpsi:'500',gcur:'12000',gseg:'60',gcom:'200',gtem:v==='F1'?'18000':'3800',gpg:['credit','debit'],xkid:'NO',xmar:'NO',xlive:['salary','savings'],xdep:'NO',xusa:['savings','income'],xamt:'R$ 20.000',xphoto:'WILL',xwhy:'Quero conhecer os parques de Orlando e praticar o inglês.',xties:['job','parents'],xfund:'Com o meu salário e uma poupança.',xback:'Voltar ao trabalho na empresa.',xeng:'INTERMEDIATE',xdocs:{0:'HAVE',1:'WILL',2:'WILL',3:'HAVE',4:'HAVE',5:'HAVE',6:'HAVE'}};
 SEC.forEach(p=>p.f.forEach(f=>{if(f.t==='yn')D[f.k]='NO'}));
 if(v!=='B2'){
  const school={sch:'EXAMPLE STATE UNIVERSITY',crs:'COMPUTER SCIENCE',scst1:'1 CAMPUS DRIVE',sccity:'AUSTIN',scstate:'TEXAS',sczip:'78701'};
  Object.assign(D,{stay:'2',stayu:'YEAR(S)',usst1:'500 EXAMPLE STREET',uscity:'AUSTIN',usstate:'TEXAS',uszip:'78701',corg:'EXAMPLE STATE UNIVERSITY',crel:'SCHOOL OFFICIAL',cst1:'1 CAMPUS DRIVE',ccity:'AUSTIN',cstate:'TEXAS',czip:'78701',ctel:'15120000000',cmail:'intl@example.edu',cmail_na:false,sev:'N0000000001',
   ac:[{sur:'MODELO',giv:'PAULA',...bAddr('a','RUA TESTE 10'),tel:'5515911111111',mail:'paula@example.com'},{sur:'FICTICIO',giv:'RAFAEL',...bAddr('a','RUA TESTE 20'),tel:'5515922222222',mail:'rafael@example.com'}]});
  if(v==='F1')Object.assign(D,school);
  else Object.assign(D,{f2rel:'SPOUSE OF AN F1 (F2)',marital:'MARRIED',prsur:'EXEMPLO COSTA',prgiv:'LUCAS',sp_sur:'EXEMPLO COSTA',sp_giv:'LUCAS',sp_dob:'1994-08-09',sp_nat:'BR',sp_bcity:'CAMPINAS',sp_bcountry:'BR',sp_ad:'SAME AS HOME ADDRESS',
   comp:'YES',grp:'NO',comps:[{sur:'EXEMPLO COSTA',giv:'LUCAS',rel:'SPOUSE'}],payer:'OTHER PERSON',pysur:'EXEMPLO COSTA',pygiv:'LUCAS',pytel:'5515933333333',pymail:'lucas@example.com',pyrel:'SPOUSE',pysame:'YES',sev:'N0000000002',sevp:'N0000000001',study:'NO'});
 }
 D.xsup=Object.fromEntries(GUIA.itens(D).map((x,i)=>[x.k,i%4===2?'WILL':'HAVE']));
 return D;
}
function family(D,visa){
 const N={},cp=re=>Object.keys(D).forEach(k=>{if(re.test(k))N[k]=typeof D[k]==='object'?structuredClone(D[k]):D[k]});
 cp(/^(post|plans|arr2?|dep|arrcity|depcity|locs|stayu?|nat|bcountry)$/);cp(/^(us|h|c)(st1|st2|city|state|zip|country)(_na|_doc)?$/);cp(/^(csur|cgiv|corg|crel|ctel|cmail)(_na)?$/);
 if(D._d?.RES)N._d={RES:true};
 if(visa==='F2')Object.assign(N,{prsur:D.sur,prgiv:D.giv,sevp:D.sev});
 return N;
}


/* ───────────── dicas para a equipe: [assunto, o que pedir, por quê] ───────────── */
function staffTips(D){
 if(imig(D))return DICAS.flatMap(g=>g(D)||[]);
 const a=[],add=(g,x,y,lv=0)=>a.push({g,x,y,lv}),T1=x=>(D.xties||[]).includes(x),st=D.plans==='YES'?D.arr:D.arr2;
 // situações sensíveis primeiro
 const s=SEC.flatMap(p=>p.f).filter(f=>f.t==='yn'&&D[f.k]==='YES');
 if(s.length)add('Atenção','Há resposta "Sim" em Segurança e antecedentes. Leia a explicação e encaminhe a um advogado de imigração antes de preencher o DS-160.','Pode envolver inadmissibilidade. Não troque a resposta do cliente.',2);
 if(D.ref==='YES'){const n=D.negs||[];add('Atenção','Peça data, consulado, tipo de visto e a carta da recusa. Pergunte o que mudou desde então.','O consulado tem o histórico. A resposta precisa bater com ele.',2);
  if(/^\s*(nada|nothing|nenhuma|ninguna|no\b|não mudou|no cambi)/i.test(D.xmudou||''))add('Atenção','O cliente disse que nada mudou desde a recusa. Converse sobre esperar antes de pagar uma nova taxa.','O Departamento de Estado orienta a voltar com mudança significativa ou informação nova.',2);
  if(n.some(x=>x.lei==='212(A)'))add('Atenção','Recusa por 212(a): encaminhe a um advogado de imigração antes de preencher o DS-160.','Pode ser um impedimento permanente ou exigir perdão (waiver).',2);
  if(n.some(x=>x.lei==='221(G)'))add('Atenção','Recusa por 221(g): confira se ainda dá para enviar o documento que faltou.','O prazo é de um ano a partir da recusa. Depois disso, é preciso pagar e pedir de novo.',2);
  if(n.some(x=>x.err==='YES'))add('Atenção','O cliente disse que uma resposta saiu errada na outra entrevista. Compare com o formulário antigo antes de seguir.','Contradição sem explicação pode ser lida como informação falsa.',2);
  if(n.some(x=>x.ner==='A LOT'))add('Entrevista','Ficou muito nervoso na última vez. Marque um treino ao vivo com a equipe.','Resposta travada passa insegurança, mesmo quando é verdadeira.',1);
  const ins=n.filter(x=>(x.ofi||[]).includes('insisted'));if(ins.length)add('Entrevista','O oficial insistiu em um assunto. Leia o relato e prepare essa resposta primeiro.','Costuma ser o ponto que gerou a dúvida.',1)}
 if(D.xsau==='YES')add('Saúde','Peça o laudo do médico, a carta do hospital nos EUA e a prova de pagamento.','São os três documentos que o consulado pode pedir em caso de tratamento.',1);
 if(D.xev==='YES')add('Motivo da viagem','Peça o comprovante de inscrição e o programa do evento.','Dá data e motivo concreto para a viagem.');
 if(String(D.xcurf||'').trim())add('Motivo da viagem','O cliente quer fazer um curso ou evento antes da viagem. Ajude a escolher um que tenha ligação real com a história dele.','Só vale se ele for cursar de verdade.');
 if(D.xbem==='YES'&&(D.xbens||[]).some(x=>x.t==='LAND')||T1('land'))add('Vínculos com o país','Terreno: peça escritura ou contrato em nome do cliente e, se houver, projeto da obra.','Mostra plano de futuro no país.');
 {const o=D.xsup||{};for(const x of GUIA.itens(D))if(o[x.k]==='NO')add('Documentos','O cliente marcou que não tem: '+'§'+x.n,'Combine como conseguir ou o que pode substituir.')}
 if(D.pet==='YES')add('Atenção','Peça cópia da petição (I-130, I-140 ou outra) e a situação atual do processo.','Petição de imigrante pesa na análise da intenção de voltar.',2);
 if(D.vis==='YES'&&D.vis5==='YES')add('Atenção','Peça a carta ou o carimbo do cancelamento do visto e o motivo.','Precisa ser explicado no formulário.',2);
 // histórico escolar
 if(D.visa==='F1'){add('Estudo','Peça o I-20 assinado, a carta de aceitação e o comprovante da taxa SEVIS (I-901).','Nome da escola, curso e número SEVIS precisam ser iguais aos do I-20.',1);
  add('Estudo','Peça histórico escolar, diplomas e teste de inglês, se a escola exigiu.','Mostra que o curso faz sentido para a trajetória do cliente.');
  if(D.xeng==='NONE'||D.xeng==='BASIC')add('Estudo','Inglês básico: confirme se o I-20 prevê curso de idioma antes do curso principal.','O oficial pode perguntar como ele vai acompanhar as aulas.')}
 if(D.visa==='F2')add('Estudo','Peça o I-20 próprio do dependente, cópia do I-20 e do visto do titular F1.','Cada dependente tem o próprio número SEVIS.',1);
 if(D.edu==='NO'&&D.dob&&age(D.dob)>15)add('Estudo','Confirme se não fez mesmo o ensino médio, técnico ou faculdade, nem incompletos.','O DS-160 pede qualquer curso de nível secundário ou acima, mesmo sem concluir.');
 (D.edus||[]).some(e=>!e.d1||!e.d2)&&D.edu==='YES'&&add('Estudo','Faltam datas de início ou fim de algum curso.','Diploma ou histórico escolar resolve.');
 // trabalho
 if(NOJOB.includes(D.job))add('Trabalho','Sem emprego informado: peça como se sustenta e provas de renda, aposentadoria ou apoio da família.','Sem emprego, os outros vínculos pesam mais.',1);
 else if(D.job&&D.job!=='STUDENT')add('Trabalho','Peça carta do empregador (cargo, salário, data de entrada, férias aprovadas), três últimos holerites e carteira de trabalho.','Confirma emprego, renda e motivo para voltar.');
 if(T1('business'))add('Trabalho','Empresa própria: peça contrato social, cartão CNPJ ou registro equivalente e declaração de imposto da empresa.','Prova o negócio e a renda.');
 if(D.estart&&D.pemp==='NO'&&days(D.estart,today())<1825&&D.job!=='STUDENT')add('Trabalho','Emprego atual tem menos de cinco anos e nenhum anterior foi informado. Pergunte o que fazia antes.','O DS-160 pede o histórico dos últimos cinco anos.',1);
 // viagens
 if(D.been==='YES'||D.vis==='YES')add('Viagens','Peça cópia do visto anterior, carimbos de entrada e saída e o histórico do I-94.','Datas e tempo de permanência precisam bater com o registro oficial.',1);
 if((D.beens||[]).some(b=>+b.n*({'YEAR(S)':365,'MONTH(S)':30,'WEEK(S)':7}[b.u]||1)>180))add('Viagens','Uma visita anterior passou de seis meses. Confirme a data-limite no I-94 e se houve extensão.','Permanência irregular muda a resposta de segurança e pode gerar barreira de entrada.',2);
 if(D.trv==='YES')add('Viagens','Peça cópia dos passaportes, inclusive vencidos, para conferir os países dos últimos cinco anos.','Viagens com retorno no prazo ajudam a mostrar bom histórico.');
 if(D.trv==='NO'&&D.been!=='YES')add('Viagens','Confirme se não houve viagem nem a países vizinhos nos últimos cinco anos.','Passeio curto na fronteira também conta.');
 // família
 if(D.rel==='YES'||D.rel2==='YES'||D.faus==='YES'||D.mous==='YES')add('Família nos EUA','Peça nome completo, parentesco, cidade e situação imigratória de cada parente nos EUA.','É preciso declarar mesmo que não vá visitar. Omissão é tratada como informação falsa.',1);
 if((D.rels||[]).some(x=>x.s&&x.s.startsWith('OTHER')))add('Família nos EUA','A situação de um parente está como "não sei". Peça ao cliente para confirmar com a família.','O oficial costuma perguntar.',1);
 if(married(D))add('Família','Peça a certidão de casamento ou de união. Pergunte se o cônjuge viaja junto ou fica.','Cônjuge que fica é vínculo. Se viaja, precisa do próprio DS-160.');
 if(D.visa==='F2')add('Família',String(D.f2rel).startsWith('CHILD')?'Peça a certidão de nascimento com o nome do titular F1.':'Peça a certidão de casamento com o titular F1.','Prova o parentesco que dá direito ao F2.',1);
 if(D.dob&&age(D.dob)<18)add('Família','Menor de idade: peça certidão de nascimento, documentos dos pais e autorização de viagem.','Se tiver menos de 16 anos, um dos pais ou responsável pode assinar o DS-160 por ele.',1);
 // vínculos
 const v=(D.xties||[]).filter(x=>x!=='none');
 if((D.xties||[]).length&&v.length<2)add('Vínculos com o país','Poucos vínculos informados. Explore emprego, estudo, imóvel, veículo, filhos, pais dependentes e renda.','Quem decide é o conjunto da história, e não um documento só.',1);
 if(T1('property'))add('Vínculos com o país','Imóvel: peça matrícula ou escritura e IPTU ou imposto equivalente.','Mostra patrimônio que fica no país.');
 if(T1('vehicle'))add('Vínculos com o país','Veículo: peça o documento em nome do cliente.','Vínculo complementar.');
 if(T1('children')||T1('spouse')||T1('parents'))add('Vínculos com o país','Família que fica: peça certidões e comprovante de dependência.','Mostra motivo concreto para voltar.');
 if(T1('study'))add('Vínculos com o país','Estudo em andamento: peça declaração de matrícula e trancamento ou férias previstas.','Mostra compromisso com data para voltar.');
 if(T1('income'))add('Vínculos com o país','Aluguel ou outra renda: peça contrato e comprovantes de recebimento.','Mostra renda que continua no país.');
 // dinheiro
 add('Dinheiro','Peça extratos dos últimos três a seis meses e a última declaração de imposto de renda.','Precisa cobrir a viagem ou o valor anual que aparece no I-20.');
 if(D.payer==='OTHER PERSON'||D.payer==='OTHER COMPANY/ORGANIZATION')add('Dinheiro','Outra pessoa ou empresa paga: peça carta de apoio, renda, extratos e prova da relação com o cliente.','O oficial avalia se quem paga tem condições e por que está pagando.',1);
 if((D.xusa||[]).includes('work'))add('Atenção','O cliente marcou que pretende trabalhar nos EUA. Converse com ele e encaminhe a um advogado de imigração antes de preencher o DS-160.','B2 e F2 não permitem trabalho, e F1 só em situações autorizadas.',2);
 if((D.xusa||[]).includes('host'))add('Dinheiro','Vai ficar na casa de alguém: peça nome, endereço, telefone e situação imigratória de quem recebe.','Precisa combinar com o endereço e o contato nos EUA.',1);
 if(D.xmar==='YES')add('Família','Casamento anterior: peça a certidão com averbação do divórcio ou a certidão de óbito.','Confirma datas e o estado civil atual.');
 if(D.xphoto!=='SENT')add('Foto','Peça a foto no padrão do visto: 5 x 5 cm, fundo branco, sem óculos, tirada há menos de 6 meses.','É enviada junto com o DS-160. O sistema tem um guia e um recorte para o cliente.',1);
 // passaporte, redes, regras
 if(D.pexp&&st&&D.pexp<plus(180,st))add('Passaporte','Passaporte perto do vencimento. Avalie renovar antes de preencher o DS-160.','Se renovar depois, o número muda e o formulário precisa ser corrigido.',1);
 if(D.lost==='YES')add('Passaporte','Peça o boletim de ocorrência do passaporte perdido ou roubado.','O número antigo entra no formulário, se for conhecido.');
 if(isF(D))add('Redes sociais','Confira a lista de contas dos últimos cinco anos e oriente a deixar os perfis públicos.','É exigência atual para vistos F, M e J.',1);else add('Redes sociais','Confira a lista de contas dos últimos cinco anos, inclusive as que não usa mais.','O DS-160 pede o nome de usuário, nunca a senha.');
 add('Assinatura','Informe a Saes como quem ajudou, na página Sign and Submit. O próprio cliente revisa e clica em Sign Application.','Regra do Departamento de Estado para formulários preenchidos com ajuda de terceiros.',1);
 for(const k of Object.keys(porDoc(D)))add('Copiar dos documentos',(k==='PASS'||k==='I20'?'Peça uma foto nítida do documento: ':'Peça a cópia do documento: ')+'§'+DOC[k],'O cliente marcou respostas como iguais a esse documento.',1);
 const o=D.xdocs||{};VISA[D.visa].docs.forEach((d,i)=>{if(o[i]==='NO')add('Documentos','O cliente marcou que não tem: '+'§'+d,'Combine como conseguir ou o que pode substituir.',1)});
 return a.sort((x,y)=>y.lv-x.lv);
}

return{MOD,LISTA,CALC,COER,DICAS,imig,k:{L,addr,SEC,JOB,NAME,PHONE,MAIL,past,yes,no,when,DNA,DNK,EXPL,SOCIAL},DOCX,papeis,cobre,promete,viagem,prep,DOC,doDoc,porDoc,docl,VISA,PAGES,PAIS,UNIT,STATE,SEC,pages,shown,vivas,fixa,age,rows,check,walk,errors,stats,official,coherence,staffTips,sample,family,paisEN,usDate,today,plus,digits,isF,isF2};
})();
