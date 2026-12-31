# Rascunho DS-160 | Saes Professional Services

Sistema para o cliente preencher um rascunho e a equipe da Saes acompanhar: DS-160 (B2, F1 e F2), DS-260, green card por casamento nos EUA, remoção de condições (I-751) e cidadania (N-400). Em português, espanhol e inglês. Não é o formulário oficial.

## Testar agora
Descompacte a pasta e abra `index.html`. Sem configuração, ele roda em **modo demonstração**: dados fictícios, só naquele navegador.
- Cliente: `cliente@exemplo.com` / Equipe: `equipe@exemplo.com` / senha `saes-demo`

## Colocar no ar

Pense em um prédio: o **GitHub** é a fachada (as telas, públicas). O **Supabase** é o cofre (os dados, privados). A **chave única** é o endereço do prédio: igual para todos. O **e-mail e a senha** abrem só a gaveta de cada um.

1. **Criar o cofre.** Em supabase.com, crie um projeto. Anote a senha do banco.
2. **Criar as regras.** SQL Editor > New query > cole `sql/supabase.sql` inteiro > Run.
3. **Pegar a chave única.** Copie a *Project URL* e a chave *publishable*. Cole as duas em `js/config.js`. Nunca use a chave *secret*.
4. **Configurar o e-mail.** O envio padrão do Supabase só chega a endereços da própria equipe do projeto. Em Authentication > SMTP Settings, ligue um provedor (Resend, Brevo, SendGrid ou outro). Sem isso, clientes não recebem a confirmação da conta.
5. **Publicar.** Crie um repositório no GitHub, suba todos os arquivos e ligue Settings > Pages.
6. **Informar o endereço.** No Supabase, em Authentication > URL Configuration, coloque o endereço do GitHub Pages em *Site URL* e em *Redirect URLs*.
7. **Endurecer as senhas.** Em Authentication, deixe a confirmação de e-mail ligada e a senha mínima em 10 caracteres.
8. **Liberar a equipe.** Cada colaborador cria a conta como cliente e confirma o e-mail. Depois rode no SQL Editor:
   `update public.perfis set papel = 'equipe' where email = 'pessoa@exemplo.com';`
9. **Testar com duas contas** de cliente antes de convidar alguém: uma não pode ver a outra.

## Por que o token do GitHub não vai para o cliente
Um token entregue ao navegador pode ser copiado por qualquer cliente. Como seria o mesmo para todos, quem o copiasse leria e apagaria os dados de todos. Esconder na tela não impede. A chave *publishable* cumpre o mesmo papel (única, automática) sem esse risco, porque o banco confere o login a cada leitura e gravação.

## Salvamento
1. **Navegador:** cada resposta é guardada na hora.
2. **Nuvem:** com o Supabase ligado, sobe sozinha em cerca de um segundo.
3. **Arquivo JSON:** no formulário, clique em *Arquivo JSON* > *Conectar arquivo*. No Chrome e no Edge do computador, o arquivo é regravado a cada alteração. No celular, no Firefox e no Safari, use *Baixar cópia* e *Abrir uma cópia*.

O JSON tem dados pessoais e não tem senha. Não deixe em computador compartilhado.

## Abertura

Roda em tela cheia a cada carregamento. A saída alterna a cada abertura, e cada cidade tem o seu destino:

- **São Paulo (Guarulhos) → Boston.** Um dia inteiro em Massachusetts: manhã em Nantucket, Martha's Vineyard e Cape Cod, tarde de outono nos Berkshires com o museu regional, noite de lua cheia em Salem Witch Village. A câmera entra na Lost Library, com livros voando, e sai no pátio de Harvard ao amanhecer. Depois vêm o rio Charles, o Boston Common com a cúpula dourada e os barcos-cisne, Faneuil Hall, Quincy Market e o pouso no aeroporto Logan. O nome de cada lugar aparece na tela.
- **Rio de Janeiro (Santos Dumont) → Nova York.** Pão de Açúcar com o bondinho, Arcos da Lapa e Maracanã na decolagem. Depois o voo vai até o Cristo Redentor, em uma curva só, sempre para o mesmo lado, cruza na frente da estátua, com asas-delta, helicóptero, drone e flashes no mirante, sai para o mar aberto e atravessa as nuvens. O nome de cada lugar aparece na tela, no Rio e em Nova York. Estátua da Liberdade, ponte, avenida e Central Park na chegada.

A sombra do avião corre pelo chão, pela água e pelas copas, da decolagem ao pouso. As trocas de cena são fusões entre duas imagens parecidas, sem tela branca. No fim, o globo encolhe e vira a janela do login. Clicar no logo mostra a animação de novo.

Enquanto carrega, `js/espera.js` mostra a janela do avião com a rota da cidade de saída até os Estados Unidos e dicas. Tudo é preparado antes do voo começar. O sistema mede a placa de vídeo e escolhe a nitidez de cada cena. Em aparelho que não aguenta 3D, a abertura é encerrada sozinha e o login aparece.

**Light e Full.** Toda visita abre na *Light*, com cerca de 6,5 segundos e só o globo, na mesma rota: São Paulo pousa em Boston, Rio pousa em Nova York. A *Full*, descrita acima, tem cerca de 55 segundos na rota de Boston e 53 na de Nova York, e só toca pelo botão *Versão full da animação*. O código dela fica em `js/completa.js` e só é baixado nesse clique. Em internet lenta, a Light começa com uma imagem menor da Terra. Os tempos ficam em `CURTA`, em `src/globo.js`, e em `K`, em `src/massachusetts.js`.

## Explicação e foto

A tela inicial do cliente explica para que serve o rascunho. Na página "Sua foto" ele vê as regras oficiais (travel.state.gov, conferidas em 27/12/2026), recorta a imagem no próprio aparelho e baixa um JPEG quadrado de até 240 KB. A foto não fica guardada no sistema: chega por WhatsApp ou e-mail.

As páginas "Recusa anterior", "Filhos e casamentos anteriores", "Como você se mantém", "O motivo da viagem", "Vínculos com o seu país", "Plano de viagem", "Documentos de apoio" e "Sua foto" não fazem parte do DS-160. São informações para a equipe.

## Green card e cidadania

| Pedido | Para quem | Formulários |
|---|---|---|
| DS-260 | quem está no país de origem e vai pelo consulado | DS-260 |
| I-485 | casal que já está nos EUA | I-130, I-130A, I-864, I-765, I-485 |
| I-751 | quem tem o green card de dois anos | I-751 |
| N-400 | residente que quer a cidadania | N-400 |

No I-485 e no I-751, a pessoa diz se é o **peticionário** ou o **beneficiário** e identifica o cônjuge. O sistema separa dois formulários, cada um com a sua porcentagem e o seu PDF. Os dois ficam na mesma conta, então um pode ler o que o outro escreveu. Para assuntos delicados, a orientação na tela é escrever "falar por telefone".

O foco são as respostas que documento não traz: quantas vezes se casou, quando e onde conheceu cada pessoa, quando e por que terminou, a história do casal contada por cada um, endereços, empregos e estudos dos últimos cinco anos, renda dos últimos quatro, multas de trânsito e perguntas de elegibilidade. Os documentos comuns já começam marcados em *Documentos que vou enviar*, e o que está neles não precisa ser respondido.

O sistema calcula sozinho: buracos entre datas de endereço e de trabalho, tamanho da família no I-864, janela de 90 dias do I-751, data mínima do N-400 e dias fora dos EUA.

Edições usadas: I-485 de 18/09/2026, I-130 e I-130A de 01/04/2024, I-864 de 24/08/2026, I-765 de 21/08/2025, I-751 de 01/04/2024 e N-400 de 30/01/2026, lidas dos PDFs oficiais. Só o DS-260, que não tem PDF, foi montado com fontes públicas: confira no CEAC antes do primeiro caso real. No I-485, no I-751 e no N-400, a equipe vê o número da pergunta no formulário.

No I-751, quem assina como *petitioner* é o **residente condicional**, e o cônjuge americano ou residente vai na Parte 4. Por isso os dois formulários se chamam *Residente condicional* e *Cônjuge*. Em separação, divórcio, viuvez ou outro caso sem o cônjuge, o sistema mostra um formulário só. Tudo fica em `js/imigracao.js`.

Uma resposta "Sim" nas perguntas de elegibilidade gera alerta para encaminhar a um advogado de imigração. O sistema não dá orientação jurídica.

Já usa o Supabase? Rode `sql/supabase.sql` de novo: ele libera os novos pedidos e o inglês sem apagar dados.

Na tela inicial, os cartões mostram primeiro o objetivo (turismo, estudante, green card dentro ou fora dos EUA, remoção, cidadania) e depois o código. *Documentos e preparação* e *Treino para a entrevista* têm um seletor de serviço. Os textos de cada serviço ficam em `GUIA.SERV` e `GUIA.PEDE`, em `js/imigracao.js`.

## Página de cada serviço

Depois do login, o cliente vê uma aba por serviço. As dele vêm primeiro, em negrito. Cada página tem a explicação, para quem é, as etapas, os cuidados, o andamento do formulário e:

- **Prazos:** *Enviar documentos até* e *Previsão de conclusão*. O quadro fica amarelo a sete dias do prazo e vermelho depois dele.
- **Documentos:** o checklist do serviço, separado em *Pendentes*, *Aprovados*, *Cancelados* e *Opcionais e adicionais*. Em cada item o cliente marca *Não tenho*, *Aguardando* ou *Enviado*. *Aguardando revisão* e *Aprovado* só a equipe marca.

A equipe controla tudo no painel, em *Serviço e documentos*: define as datas, escreve um recado, marca o documento conferido (vai para Aprovados), cancela com ou sem motivo, restaura e adiciona documentos. A lista começa pronta, vinda do checklist do serviço e das respostas. O sistema continua sem receber arquivos: os documentos chegam por WhatsApp ou e-mail.

### Checklists por serviço

No painel, *Checklists por serviço* (ou Ctrl + K) abre o modelo de cada pedido. Dá para adicionar, renomear, apagar, arrastar para mudar a ordem, marcar como obrigatório e escrever instrução e nome em espanhol e inglês. *Voltar à lista padrão* desfaz tudo. Ao salvar, o sistema oferece aplicar aos clientes em andamento, e o que já foi enviado ou aprovado é mantido.

Para um caso só, abra o cliente e use *Editar a lista deste cliente*. *Recusado, pedir de novo* devolve o documento com o motivo, e o cliente recebe um aviso.

Já usa o Supabase? Rode `sql/supabase.sql` de novo antes de usar os checklists e os Tiers.

No painel, a coluna *Prazo* e o filtro *Com prazo perto* mostram quem precisa de atenção. Textos em `js/servicos.js`.

### Documentos oficiais

As listas padrão seguem as páginas do USCIS (I-485, I-130, I-864, I-751 e N-400) e do Department of State (visitante, estudante, documentos civis e consulado do Rio), conferidas em 30/12/2026. Cada documento tem grupo, orientação e tradução para espanhol e inglês. Muitos só aparecem conforme as respostas: divórcio, corte, J-1, segundo sponsor, viagem longa, multas, filhos. Os links das fontes ficam no fim de cada checklist: confira de novo antes de cada envio. Para mudar o padrão, edite `js/checklists.js`.

### Aprovado e recusado

Quando a equipe aprova ou recusa um documento, o cliente vê um cartão na tela e ouve um som próprio, com menos de um segundo: carimbo com brilho para aprovado, duas batidas que descem para recusado. Com o sistema fechado, ele vê e ouve na próxima vez que entrar.

## Cartão do cliente e Tier

O painel abre em *Cartões* (ou *Lista*). Cada cartão mostra o prazo do cliente, a janela para aplicar, se já aplicou, negativa, corte, divórcio e sponsor. A aba *Resumo*, dentro do cliente, traz também polícia, entrada, status, impostos, viagens e passaporte.

Há dois Tiers, e só a equipe vê os dois:
- **Complexidade do caso:** calculada pelas respostas, com o motivo ao lado. A equipe pode mudar.
- **Plano contratado:** a equipe escolhe.

Em *Configurações*, mude nome, emoji e cor, e crie ou apague planos. As regras do cálculo ficam em `js/caso.js`. Não é avaliação jurídica: casos com alerta vão para um advogado de imigração.

## Busca rápida (Ctrl + K)

Funciona para cliente e equipe. Abra com **Ctrl + K**, **/** ou a lupa no topo. Setas escolhem, Enter abre ou copia.

- **Buscar:** a equipe encontra clientes e filtros; o cliente encontra serviços, documentos e perguntas do próprio formulário.
- **Datas:** `hoje + 90 dias`, `10 dias úteis`, `10/01/2027 até 05/04/2027`, `45 dias antes de 15/03/2027`, `idade 12/05/1990`.
- **Imigração:** `n-400` + data do green card, `i-751` + vencimento do green card, `i-94` + data, `f-1 início` ou `f-1 fim` + data, `passaporte` + validade, `casamento` + data, `viagem` + duas datas (dias fora dos EUA).
- **Outros:** contas, `15% de 535`, `1,75 m` em pés, `70 kg` em libras, `10h boston` no horário de Brasília.
- **Equipe:** com um cliente aberto, uma data calculada pode virar o prazo dos documentos ou a previsão de conclusão.

Em inglês, as datas são lidas como mês/dia. Dias úteis descontam os feriados federais dos EUA. Os prazos seguem a regra geral e a equipe confirma cada caso. As regras ficam em `js/busca.js`, conferidas em 29/12/2026. A carência de 60 dias do F-1 está em disputa judicial: reveja se houver decisão nova. Nada do que é digitado na busca é guardado.

## Avisos

O sino no topo junta o que pede atenção. Para o cliente: prazo perto, pedido da equipe, documento aprovado ou cancelado, formulário devolvido, pedido concluído. Para a equipe: formulário enviado, documento para conferir, prazos vencendo. Cada aviso tem *Entendi* e *Lembrar em* 1 h, 3 h ou amanhã, com um som próprio da Saes, curto, inspirado no aviso de cabine: sino para o cliente, marimba para a equipe. O final muda conforme o tipo, e avisos seguidos tocam uma nota só. O botão *Ouvir* toca uma amostra. *Ativar avisos neste aparelho* liga a notificação do sistema, que não mostra nome nem detalhe. Os avisos chegam **com o sistema aberto**, mesmo em outra aba. Com ele fechado, não: isso pede um servidor de envio.

## Documentos no lugar das respostas

A segunda página, *Documentos que vou enviar*, lista o que pode substituir respostas: passaporte, comprovante de endereço, certidões de casamento, divórcio, óbito e nascimento, carta do empregador, diploma, I-20, reserva e outros. A lista muda conforme as respostas. Ao marcar um documento, as perguntas ligadas a ele ficam resolvidas em todas as páginas e recolhidas em uma linha. O que o cliente já digitou continua valendo, e ele pode responder qualquer uma se quiser.

A equipe vê tudo em *Pendências > Copiar dos documentos*. Ao digitar a resposta, a marca some.

Nome e sobrenome do cliente são sempre digitados. O endereço de casa e o dos EUA podem vir do documento, mas o cliente confirma os dois. O sistema não recebe arquivos: os documentos chegam por WhatsApp ou e-mail.

Para mudar nomes, instruções ou perguntas ligadas, edite `DOC`, `DOCX` e `M` em `js/formulario.js`.

## Plano e custos da viagem

*Plano de viagem* reúne datas, folga no trabalho, objetivos, hospedagem e roteiro. *Custos da viagem* soma os gastos e mostra média por dia e quanto sobra ou falta. As duas páginas avisam o que não fecha, como noites sem hospedagem, e montam um resumo falado que aparece também no treino da entrevista. As datas vêm de *Dados da viagem* quando já foram respondidas.

## Documentos e treino da entrevista

Na tela inicial, o cliente encontra *Documentos e preparação* (por que levar, lista por caso, como separar, casos difíceis, o que nunca fazer) e *Treino para a entrevista* (perguntas do tipo de visto, em português, espanhol ou inglês, com gravação que fica só no aparelho). As perguntas são típicas, não oficiais. Textos em `js/guia.js`, conferidos com travel.state.gov em 27/12/2026.

## PDF
*Gerar PDF com as respostas* monta folhas A4 com a marca d'água do projeto de invoices (`img/marca-dagua.jpg`). Na janela de impressão, escolha *Salvar como PDF*. Para trocar o fundo, troque essa imagem.

## Atualizar o sistema
Quando sai uma versão, quem está com o sistema aberto, inclusive na tela de entrada, vê o cartão *Nova versão pronta*, com *Atualizar agora* ou lembrar em 1 h, 4 h ou amanhã. O botão ↻ do topo fica marcado, e no celular dá para puxar a tela para baixo. As respostas são salvas antes. Se você mudar arquivos por conta própria, coloque o mesmo número novo em `versao.json` e em `js/versao.js`, no formato `AAAAMMDD.HHMM`: é ele que dispara o aviso.

## Arquivos
| Arquivo | Para quê |
|---|---|
| `js/imigracao.js` | DS-260, I-485, I-751 e N-400 |
| `js/ingles.js` | textos em inglês |
| `js/busca.js` | busca rápida: contas, datas e prazos de imigração |
| `js/cristo.js` | escultura do Cristo, gerada por `src/cristo.py` |
| `src/curva.py` | calcula a curva do voo no Rio |
| `js/checklists.js` | documentos oficiais de cada serviço e fontes |
| `js/caso.js` | resumo do caso e cálculo do Tier |
| `js/guias.js` | guias do green card, modelos de carta e tabela I-864P |
| `js/etapas.js` | etapas do caso, regras recentes, dicas de 2026 e calendário |
| `js/servicos.js` | página de cada serviço, etapas, lista inicial de documentos |
| `versao.json`, `js/versao.js` | número da versão, usado no aviso de atualização |
| `js/config.js` | chave única, logo, contatos |
| `js/formulario.js` | perguntas, regras, porcentagem e dicas da equipe |
| `js/idiomas.js` | textos em espanhol |
| `js/guia.js` | documentos, orientação e treino, em português e espanhol |
| `js/espera.js` | tela enquanto a animação carrega |
| `js/dados.js` | nuvem e demonstração |
| `js/app.js` | telas |
| `js/abertura.js`, `js/completa.js` | abertura Light e abertura Full, geradas a partir de `src/` |
| `img/terra/` | imagens da Terra (NASA Blue Marble, domínio público) |
| `js/terra.js` | as mesmas imagens embutidas, usadas só ao abrir a pasta sem internet |
| `src/` | abertura 3D aberta para editar: `saopaulo.js`, `rio.js`, `globo.js`, `modelos.js` (carros, pessoas, teco-teco, lancha, casais, maçã), `estados.js` e `costa.js` (contornos dos estados e do litoral), `cidade.js` (voo sobre Nova York), `massachusetts.js` e `bostonia.js` (voo sobre Massachusetts e seus marcos), `marcos.js`, `estatua.js`, `novayork.js` e `aeroporto.js` (pouso), `comum.js`, o diretor `diretor.js` e as entradas `leve.src.js` e `completa.src.js` |
| `sql/supabase.sql` | tabelas e regras de acesso |

Para mudar a abertura: `npm i three esbuild` e depois
`npx esbuild src/leve.src.js --bundle --minify --format=iife --global-name=Abertura --outfile=js/abertura.js` e
`npx esbuild src/completa.src.js --bundle --minify --format=iife --global-name=Completa --outfile=js/completa.js`

## Segurança e criptografia

| Onde | Proteção |
|---|---|
| No caminho | HTTPS em tudo. O sistema recusa um endereço de banco sem `https://` |
| No banco | Respostas e notas internas gravadas em AES-256. A chave nasce sozinha e fica no Vault do Supabase, nunca no site |
| Entre clientes | O banco só entrega a cada pessoa o que é dela. Trocar o endereço ou o código da página não muda isso |
| Equipe | Senha e segundo fator (código no celular). Só com a senha, o banco não entrega nenhum cliente |
| No aparelho | O que ainda não subiu fica cifrado (AES-256-GCM) e a chave é destruída ao sair |
| Sessão | Equipe sai sozinha após 15 minutos sem uso. Cliente, após 30, se não marcou para continuar conectado |
| Prazos e documentos | Só a equipe altera. O cliente lê os dele e só marca *Não tenho*, *Aguardando* ou *Enviado*; o banco recusa aprovação e mudança de checklist |
| Tier e plano | Só a equipe lê e altera. O cliente não tem acesso |
| Registro | A tabela `acessos` guarda quem da equipe abriu, alterou ou excluiu cada rascunho, e quando |

Faça uma vez, ao ligar o Supabase:
1. Copie a chave de criptografia (o comando está no fim de `sql/supabase.sql`) para o cofre de senhas da empresa. Sem ela, um backup restaurado em outro projeto não abre.
2. Ligue o segundo fator também nas contas do **Supabase** e do **GitHub** da empresa. Quem administra o projeto consegue abrir tudo.
3. Contrate um plano do Supabase com backup diário antes do primeiro cliente real.

O que **não** é cifrado por nós: nome e e-mail da conta, e os pedidos que a equipe escreve ao cliente. Não escreva número de documento nos pedidos. PDF e JSON baixados saem legíveis: guarde em lugar protegido e apague depois de usar. Se alguém trocar de celular, remova o fator em Authentication > Users.

## Cuidados com os dados
- O rascunho guarda passaporte, saúde e antecedentes. Dê acesso de equipe só a quem precisa e retire quando a pessoa sair (`papel = 'cliente'`).
- Exclua rascunhos encerrados. O botão Excluir apaga de vez.
- Peça a um advogado para revisar o texto de autorização e a política de privacidade (LGPD e regras de Massachusetts).

## Andamento do caso, fila do dia e regras de 2026

- **Para fazer hoje** abre o painel com um item por cliente, do mais urgente ao menos urgente. Clicar leva direto à aba certa.
- **Andamento do caso** fica em Serviço e documentos. A equipe marca cada etapa (enviado, recebimento, biometria, pedido de provas, entrevista, decisão) com a data. O cliente vê a linha do tempo e recebe um aviso. Pedido de provas exige data final.
- Não há campo para número de recibo. Não escreva números de documento no recado.
- **Próximo passo** mostra ao cliente uma coisa de cada vez.
- **Calendário:** o botão baixa um arquivo .ics com as datas. O arquivo da equipe leva o nome do cliente e pode ser lido por quem o abrir.
- **Histórico** mostra quem da equipe abriu ou mudou o caso. Na nuvem, o próprio banco grava, e só a equipe lê.
- **O que mudou nas regras** está em `js/etapas.js` (`GUIA.NOVO`), conferido em 30/12/2026. Revise antes de cada envio.
- O banco não mudou nesta versão: não é preciso rodar o SQL de novo.

## Guias e modelos de carta

- Dez guias curtos para o green card: provas do casamento, certidões, renda e I-864, exame médico, permissão de trabalho, viagem, taxas, depois do envio, entrevista e Social Security. Cada um tem PDF e links oficiais, conferidos em 30/12/2026.
- Oito cartas: quem conhece o casal, empregador, patrocinador autônomo, empresa contratante, referência profissional, contato de emergência, dono do imóvel e declaração do tradutor. A pessoa preenche e a carta sai em inglês, para imprimir, copiar ou abrir no Word.
- O que se escreve na carta não é salvo nem enviado. A carta não leva o logo da Saes, porque quem assina é outra pessoa ou empresa.
- **Taxas** (`GUIA.GUIAS`, item `taxas`) e **tabela de renda** (`GUIA.min864`) ficam em `js/guias.js`. A tabela muda todo ano, em geral em março: atualize os dois valores.
- O questionário compara a renda do patrocinador com a tabela e avisa a equipe quando falta.

### Checklist do green card nos EUA (I-485)

- Um item por documento dos arquivos da Saes, separado em peticionário, beneficiário, casal, co-sponsor, formulários e histórico. A lista fica em `AOS`, em `js/checklists.js`: cada linha é `grupo;tipo;pasta;condição~nome~orientação`.
- Os que dependem das respostas ficam em `QUANDO`, com o motivo. A equipe vê todos em *Checklists por serviço* > *Documentos que entram conforme as respostas*.
- Cliente e equipe veem a pasta do Drive de cada documento.

### Green card pelo consulado (DS-260) e remoção de condições (I-751)

- As duas listas também têm um item por documento, com a pasta do Drive: `IVT` e `ROCT`, em `js/checklists.js`. No I-751 as pastas são BENEFICIARY, PARTNER e DOCUMENTS TOGETHER, como a equipe já usa.
- **Consular:** o formulário começa perguntando em que ponto está o I-130. Se ainda não foi enviado, aparecem os dados do peticionário e a história contada por ele. Todo casal responde sobre visitas, ligações e ajuda financeira.
- **I-751:** entraram viagens desde o green card, o que o casal não tem em conjunto, melhor horário de contato e perguntas para a equipe saber antes do oficial.
- **Guias novos:** oito do consular e três do I-751, em `js/guias.js`. Treino próprio para a entrevista no consulado em `CONSUL`, em `js/imigracao.js`.
- **Segurança da pessoa:** em caso de violência, o sistema orienta a não escrever detalhes em conta ou pasta que o cônjuge abre. Não peça boletim nem laudo por ali.

### Cartas, pastas e perguntas novas

- **Carta pessoal:** cada cônjuge conta a história do casal. Ao lado de cada pergunta aparece o que ele respondeu no questionário.
- **Autônomo:** a projeção é calculada (já ganhou no ano + valor por semana x semanas que faltam) e comparada com a tabela I-864P.
- **Pastas do cliente:** em *Serviço e documentos*, cada documento do green card nos EUA mostra a pasta do Drive. *Baixar pastas do cliente* gera um zip com a estrutura pronta. As pastas ficam ao lado de cada documento, em `js/checklists.js`.
- **Drive:** compartilhe só com o e-mail do cliente, nunca com "Qualquer pessoa com o link".

## Cidadania, vistos e DS-260 (30/12/2026)
- N-400: checklist por pasta (BENEFICIARY, PETITIONER (HUSBAND-WIFE), DOCUMENTS TOGETHER), quatro guias, quatro cartas próprias. Edição 01/30/26 obrigatória a partir de 19/01/2027.
- B2, F1 e F2: vínculos documento por documento, pastas por assunto, cartas (convite, férias, licença, custeio, banco, plano de estudos).
- F1 e F2 têm página de estratégia própria, com conta do custo do I-20, treino e alertas para a equipe.
- DS-260 conferido com o exemplar oficial de outubro de 2019. O formulário pode ter mudado: confira no CEAC.
- O sistema nunca orienta a esconder parente, renda, ajuda no preenchimento ou visto negado.


## Manual da equipe

Botão *Manual da equipe*, no painel. São 43 capítulos em 10 partes, em português, espanhol e inglês, com busca, progresso de leitura e mensagens prontas. Só a equipe vê. No cliente, *Como usar esta aba* abre o capítulo certo.

- O conteúdo fica em `js/manual.js`, uma linha por item, no formato `português|espanhol|inglês`. O topo do arquivo explica as marcas.
- `{{Texto}}` é o nome exato de um botão do sistema e sai traduzido sozinho.
- Mudou uma tela? Mude o capítulo dela.

## Carregamento da abertura

`js/partida.js` começa o voo assim que os arquivos dele chegam, e o resto do sistema carrega durante o voo. Da segunda visita em diante, os arquivos abrem do próprio aparelho (`sw.js`), até sair uma versão nova. Quem já está conectado não vê a abertura.

## Opções que a equipe edita

*Configurações* tem seis abas: Tiers, Planos, Situações, Etapas do caso (por serviço), Painel e abas, Grupos de documentos. Em todas dá para renomear e mudar a ordem, arrastando ou com as setas. Tiers, planos, etapas e grupos também podem ser criados. *Detalhes* guarda o nome nos outros idiomas.

- Situações não podem ser criadas nem apagadas: cada uma decide se o cliente pode editar o formulário.
- Etapa ou grupo em uso só pode ser oculto, para não perder o que já foi registrado.
- Tiers, planos, painel e abas ficam em `ajustes`, que só a equipe lê. Situações, etapas e grupos ficam em `modelos`, na linha `OP`, que o cliente também lê.
- Já usa o Supabase? Rode `sql/supabase.sql` de novo antes de usar esta versão. Ele não apaga dados.
