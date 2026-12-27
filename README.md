# Rascunho DS-160 | Saes Professional Services

Sistema para o cliente preencher um rascunho do DS-160 (B2, F1 e F2) e a equipe da Saes acompanhar. Não é o formulário oficial.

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

Roda em tela cheia a cada carregamento: decolagem no Aeroporto Internacional de São Paulo (Guarulhos), volta ao mundo, Nova York, Central Park, pouso. As trocas de cena são fusões entre duas imagens parecidas, sem tela branca. Em celular de pé, a câmera abre e recentraliza para mostrar avião, faixa, barcos e balões por inteiro. No fim, o globo encolhe e vira a janela do login. Clicar no logo mostra a animação de novo, dentro ou fora da conta.

Enquanto carrega, `js/espera.js` mostra a janela do avião com a rota São Paulo > Estados Unidos e dicas. Tudo é preparado antes do voo começar. O sistema mede a placa de vídeo e escolhe a nitidez de cada cena. Em aparelho que não aguenta 3D, a abertura é encerrada sozinha e o login aparece.

## Explicação e foto

A tela inicial do cliente explica para que serve o rascunho. Na página "Sua foto" ele vê as regras oficiais (travel.state.gov, conferidas em 27/12/2026), recorta a imagem no próprio aparelho e baixa um JPEG quadrado de até 240 KB. A foto não fica guardada no sistema: chega por WhatsApp ou e-mail.

As páginas "Recusa anterior", "Filhos e casamentos anteriores", "Como você se mantém", "O motivo da viagem", "Vínculos com o seu país", "Plano de viagem", "Documentos de apoio" e "Sua foto" não fazem parte do DS-160. São informações para a equipe.

## Igual ao documento

O cliente pode marcar "Igual ao documento" em respostas que já estão no passaporte, I-20, diploma, carta do empregador e outros. A pergunta conta como respondida e a equipe vê a lista em *Pendências > Copiar dos documentos*. Ao digitar a resposta, a marca some.

Nome e sobrenome são sempre digitados. O endereço de casa e o endereço nos EUA também, e o cliente precisa confirmar os dois. Se mudar o endereço, confirma de novo. O sistema não recebe arquivos: os documentos chegam por WhatsApp ou e-mail.

Para mudar quais perguntas aceitam a marca, edite o bloco "igual ao documento" em `js/formulario.js`.

## Documentos e treino da entrevista

Na tela inicial, o cliente encontra *Documentos e preparação* (por que levar, lista por caso, como separar, casos difíceis, o que nunca fazer) e *Treino para a entrevista* (perguntas do tipo de visto, em português ou espanhol e em inglês, com gravação que fica só no aparelho). As perguntas são típicas, não oficiais. Textos em `js/guia.js`, conferidos com travel.state.gov em 27/12/2026.

## PDF
*Gerar PDF com as respostas* monta folhas A4 com a marca d'água do projeto de invoices (`img/marca-dagua.jpg`). Na janela de impressão, escolha *Salvar como PDF*. Para trocar o fundo, troque essa imagem.

## Atualizar o sistema
Suba os arquivos novos no GitHub e aumente o número `?v=18` no `index.html` (assim ninguém fica na versão antiga). O botão **Salvo** no topo também sincroniza: grava, busca o que mudou e procura versão nova.

## Arquivos
| Arquivo | Para quê |
|---|---|
| `js/config.js` | chave única, logo, contatos |
| `js/formulario.js` | perguntas, regras, porcentagem e dicas da equipe |
| `js/idiomas.js` | textos em espanhol |
| `js/guia.js` | documentos, orientação e treino, em português e espanhol |
| `js/espera.js` | tela enquanto a animação carrega |
| `js/dados.js` | nuvem e demonstração |
| `js/app.js` | telas |
| `js/terra.js` | imagens da Terra (NASA Blue Marble, domínio público) |
| `src/` | abertura 3D aberta para editar: `saopaulo.js`, `globo.js`, `modelos.js` (carros, pessoas, teco-teco, lancha, casais, maçã), `cidade.js` (voo sobre Nova York), `marcos.js`, `estatua.js`, `novayork.js` e `aeroporto.js` (pouso), `comum.js` e o diretor `intro.src.js` |
| `sql/supabase.sql` | tabelas e regras de acesso |

Para mudar a abertura: `npm i three esbuild` e depois
`npx esbuild src/intro.src.js --bundle --minify --format=iife --global-name=Abertura --outfile=js/abertura.js`

## Cuidados com os dados
- O rascunho guarda passaporte, saúde e antecedentes. Dê acesso de equipe só a quem precisa e retire quando a pessoa sair (`papel = 'cliente'`).
- Exclua rascunhos encerrados. O botão Excluir apaga de vez.
- Peça a um advogado para revisar o texto de autorização e a política de privacidade (LGPD e regras de Massachusetts).
