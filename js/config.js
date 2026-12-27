/* A CHAVE ÚNICA DO SISTEMA
   Todos os clientes usam esta mesma chave, e ela entra sozinha quando a pessoa faz login.
   Ela só identifica o projeto. Quem decide o que cada pessoa vê é o e-mail e a senha dela.
   Copie os dois valores do Supabase: Project Settings > API Keys (chave "publishable") e Project URL.
   NUNCA coloque aqui a chave "secret" ou "service_role", nem um token do GitHub.
   Com os campos vazios, o sistema abre em modo demonstração. */
window.CONFIG = {
  url: '',
  chave: '',
  // logo oficial; para usar uma cópia local, salve em img/logo.png e troque o endereço
  logo: 'https://saesprofessional.com/wp-content/uploads/2023/10/SAES_16-Horiz.-Original-Logo-500h.png',
  whatsapp: '17815209935',
  email: 'saes.professionalservices@gmail.com'
};
