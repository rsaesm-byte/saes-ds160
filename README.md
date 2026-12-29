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

Roda em tela cheia a cada carregamento: decolagem, volta ao mundo, Nova York, Central Park, pouso. A saída alterna a cada abertura: uma vez o Aeroporto Internacional de São Paulo (Guarulhos), na outra o Rio de Janeiro. Em Nova York, o jato passa ao lado da Estátua da Liberdade e a câmera segue a mesma rota, em aceleração contínua. Ela se aproxima por trás, o avião fica translúcido até sumir e a vista segue em primeira pessoa até a ponte. A sombra do jato segue o sol da cena, no tamanho e na velocidade dele, do lago até a pista. As trocas de cena são fusões entre duas imagens parecidas, sem tela branca. Em celular de pé, a câmera abre e recentraliza para mostrar avião, faixa, barcos e balões por inteiro. No fim, o globo encolhe e vira a janela do login. Clicar no logo mostra a animação de novo, dentro ou fora da conta.

Enquanto carrega, `js/espera.js` mostra a janela do avião com a rota da cidade de saída até os Estados Unidos e dicas. Tudo é preparado antes do voo começar. O sistema mede a placa de vídeo e escolhe a nitidez de cada cena. Em aparelho que não aguenta 3D, a abertura é encerrada sozinha e o login aparece.

**Light e Full.** Toda visita abre na *Light*, com cerca de 7,5 segundos e só o globo: o avião sai de São Paulo ou do Rio e pousa em Massachusetts. Ao clicar em *Rever abertura* ou no logo, ele pousa em Nova York. A *Full*, descrita acima, tem cerca de 45 segundos e só toca pelo botão *Versão full da animação*. O código dela fica em `js/completa.js` e só é baixado nesse clique. Em internet lenta, a Light começa com uma imagem menor da Terra e troca pela grande assim que ela chega. No login, o globo em repouso roda a 30 quadros por segundo para poupar bateria. Os tempos ficam em `CURTA`, em `src/globo.js`.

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
Suba os arquivos novos no GitHub e aumente o número `?v=30` no `index.html` (assim ninguém fica na versão antiga). O botão **Salvo** no topo também sincroniza: grava, busca o que mudou e procura versão nova.

## Arquivos
| Arquivo | Para quê |
|---|---|
| `js/imigracao.js` | DS-260, I-485, I-751 e N-400 |
| `js/ingles.js` | textos em inglês |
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
| `src/` | abertura 3D aberta para editar: `saopaulo.js`, `rio.js`, `globo.js`, `modelos.js` (carros, pessoas, teco-teco, lancha, casais, maçã), `estados.js` e `costa.js` (contornos dos estados e do litoral), `cidade.js` (voo sobre Nova York), `marcos.js`, `estatua.js`, `novayork.js` e `aeroporto.js` (pouso), `comum.js`, o diretor `diretor.js` e as entradas `leve.src.js` e `completa.src.js` |
| `sql/supabase.sql` | tabelas e regras de acesso |

Para mudar a abertura: `npm i three esbuild` e depois
`npx esbuild src/leve.src.js --bundle --minify --format=iife --global-name=Abertura --outfile=js/abertura.js` e
`npx esbuild src/completa.src.js --bundle --minify --format=iife --global-name=Completa --outfile=js/completa.js`

## Cuidados com os dados
- O rascunho guarda passaporte, saúde e antecedentes. Dê acesso de equipe só a quem precisa e retire quando a pessoa sair (`papel = 'cliente'`).
- Exclua rascunhos encerrados. O botão Excluir apaga de vez.
- Peça a um advogado para revisar o texto de autorização e a política de privacidade (LGPD e regras de Massachusetts).
