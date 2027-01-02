-- Rascunho DS-160 · Saes Professional Services
-- Cole tudo no Supabase: SQL Editor > New query > Run. Pode rodar de novo sem perder dados.
-- A regra principal: cada cliente só enxerga e altera o que é dele. Quem garante isso é o banco, não a tela.

create table if not exists public.perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null, nome text not null default '', papel text not null default 'cliente' check (papel in ('cliente','equipe')),
  idioma text not null default 'pt' check (idioma in ('pt','es','en')), consentiu_em timestamptz, criado_em timestamptz not null default now());

create table if not exists public.rascunhos (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references public.perfis(id) on delete cascade,
  visto text not null check (visto in ('B2','F1','F2','IV','AOS','ROC','NAT','COS','EOS')), dados jsonb not null default '{}',
  situacao text not null default 'editando' check (situacao in ('editando','enviado','analise','devolvido','concluido')),
  rev integer not null default 1, criado_em timestamptz not null default now(), atualizado_em timestamptz not null default now(),
  constraint tamanho check (pg_column_size(dados) < 400000));
-- Quem já tinha rodado uma versão antiga ganha os novos tipos de pedido e o inglês
alter table public.rascunhos drop constraint if exists rascunhos_visto_check;
alter table public.rascunhos add constraint rascunhos_visto_check check (visto in ('B2','F1','F2','IV','AOS','ROC','NAT','COS','EOS'));
alter table public.perfis drop constraint if exists perfis_idioma_check;
alter table public.perfis add constraint perfis_idioma_check check (idioma in ('pt','es','en'));
-- "not valid": vale para o que for gravado daqui em diante, sem barrar a instalação por um nome antigo
alter table public.perfis drop constraint if exists nome_curto;
alter table public.perfis add constraint nome_curto check (length(nome) <= 120) not valid;
create index if not exists rascunhos_dono on public.rascunhos(dono);

-- Pedidos da equipe que o cliente vê ("precisamos do seu histórico escolar")
create table if not exists public.pedidos (
  id uuid primary key default gen_random_uuid(), rascunho uuid not null references public.rascunhos(id) on delete cascade,
  texto text not null check (length(texto) between 1 and 1000), feito boolean not null default false, criado_em timestamptz not null default now());

-- Quando o cliente marcou como respondido, e quando a equipe conferiu
alter table public.pedidos add column if not exists feito_em timestamptz, add column if not exists visto_em timestamptz;

-- Notas internas: só a equipe vê
create table if not exists public.notas (
  rascunho uuid primary key references public.rascunhos(id) on delete cascade, texto text not null default '', atualizado_em timestamptz not null default now());

-- Equipe só vale com o segundo fator (código do celular) conferido. Só a senha não abre os dados dos clientes.
create or replace function public.eh_equipe() returns boolean language sql stable security definer set search_path = '' as
$$ select coalesce((select auth.jwt()->>'aal') = 'aal2', false) and exists (select 1 from public.perfis where id = (select auth.uid()) and papel = 'equipe') $$;

-- ───────── CRIPTOGRAFIA ─────────
-- As respostas ficam gravadas em AES-256. A chave nasce aqui, sozinha, e mora no Vault do Supabase, que a guarda cifrada.
-- Quem copiar a tabela ou um backup dela vê só bytes. O navegador nunca recebe a chave.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
create extension if not exists supabase_vault cascade;
create schema if not exists privado;                       -- fora da API: ninguém chama daqui pelo site
revoke all on schema privado from public;
grant usage on schema privado to authenticated;
do $$ begin
  if not exists (select 1 from vault.secrets where name = 'saes_dados') then
    perform vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'saes_dados', 'Chave AES-256 dos rascunhos. Nao apague: sem ela, os dados nao abrem.');
  end if;
end $$;
create or replace function privado.chave() returns text language plpgsql stable security definer set search_path = '' as $$
declare k text; begin
  select decrypted_secret into k from vault.decrypted_secrets where name = 'saes_dados';
  if k is null then raise exception 'chave de criptografia ausente'; end if;   -- nunca grava sem cifrar
  return k;
end $$;
-- O número do registro vai junto do conteúdo: trocar o texto cifrado de um cliente pelo de outro não funciona.
create or replace function privado.fecha(p_id uuid, p jsonb) returns bytea language sql volatile security definer set search_path = '' as
$$ select extensions.pgp_sym_encrypt(jsonb_build_object('i', p_id, 'd', p)::text, privado.chave(), 'cipher-algo=aes256, s2k-mode=1') $$;
create or replace function privado.abre(p_id uuid, b bytea) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare j jsonb; begin
  if b is null then return null; end if;
  j := extensions.pgp_sym_decrypt(b, privado.chave())::jsonb;
  if (j->>'i') is distinct from p_id::text then raise exception 'conteudo nao pertence a este registro'; end if;
  return j->'d';
end $$;
revoke execute on all functions in schema privado from public, anon, authenticated;
grant execute on function privado.fecha(uuid, jsonb), privado.abre(uuid, bytea) to authenticated;
alter table public.rascunhos add column if not exists cifra bytea;
alter table public.rascunhos alter column dados drop not null, alter column dados drop default;
alter table public.notas add column if not exists cifra bytea;
alter table public.notas add column if not exists rev integer not null default 0;   -- versão: quem salva por cima de outro colaborador é avisado
alter table public.notas alter column texto drop not null, alter column texto drop default;

-- Registro de acessos da equipe: quem abriu, alterou ou excluiu, e quando
create table if not exists public.acessos (
  id bigint generated always as identity primary key, quem uuid not null, email text not null default '',
  rascunho uuid not null, acao text not null, em timestamptz not null default now());
create index if not exists acessos_rascunho on public.acessos(rascunho, em desc);
create or replace function privado.registra(p_id uuid, p_acao text) returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.eh_equipe() and p_acao <> 'cliente excluiu' then return; end if;
  if exists (select 1 from public.acessos where quem = auth.uid() and rascunho = p_id and acao = p_acao and em > now() - interval '10 minutes') then return; end if;
  insert into public.acessos (quem, email, rascunho, acao) select id, email, p_id, p_acao from public.perfis where id = auth.uid();
end $$;
revoke execute on function privado.registra(uuid, text) from public, anon;
grant execute on function privado.registra(uuid, text) to authenticated;

-- Toda conta nova nasce como cliente. O papel nunca vem do navegador.
create or replace function public.novo_usuario() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (id, email, nome, idioma, consentiu_em)
  values (new.id, coalesce(new.email,''), left(coalesce(new.raw_user_meta_data->>'nome',''),120),
          case when new.raw_user_meta_data->>'idioma' in ('es','en') then new.raw_user_meta_data->>'idioma' else 'pt' end,
          case when new.raw_user_meta_data->>'consentiu' = 'sim' then now() end)
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario after insert on auth.users for each row execute function public.novo_usuario();

-- O cliente só pode salvar ou enviar. Depois de enviado, só a equipe mexe, até devolver.
create or replace function public.guarda_rascunho() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' then
    new.id := old.id; new.dono := old.dono; new.criado_em := old.criado_em; new.rev := old.rev + 1;
  end if;
  new.atualizado_em := now();
  -- o que chega legível sai cifrado; a coluna "dados" nunca guarda nada
  if new.dados is not null then
    if octet_length(new.dados::text) > 900000 then raise exception 'rascunho grande demais'; end if;
    -- formato básico: um objeto, e nas listas só linhas (objetos) ou opções marcadas (textos). Sem isso, um rascunho malfeito travaria o painel.
    if auth.uid() is not null and jsonb_typeof(new.dados) <> 'object' then raise exception 'dados invalidos'; end if;
    if auth.uid() is not null and exists (select 1 from jsonb_each(new.dados) e cross join lateral jsonb_array_elements(case when jsonb_typeof(e.value) = 'array' then e.value else '[]'::jsonb end) x
               where jsonb_typeof(x) not in ('object','string')) then raise exception 'dados invalidos'; end if;
    new.cifra := privado.fecha(new.id, new.dados); new.dados := null;
  elsif tg_op = 'UPDATE' then new.cifra := old.cifra; end if;
  if auth.uid() is not null and not public.eh_equipe() then
    if tg_op = 'INSERT' and (select count(*) from public.rascunhos where dono = auth.uid()) >= 12 then raise exception 'limite de rascunhos'; end if;
    if tg_op = 'INSERT' then new.situacao := 'editando'; new.dono := auth.uid(); new.rev := 1;
    else
      new.visto := old.visto;
      if new.situacao not in (old.situacao, 'enviado') then raise exception 'situacao nao permitida'; end if;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists guarda on public.rascunhos;
create trigger guarda before insert or update on public.rascunhos for each row execute function public.guarda_rascunho();

create or replace function public.anota_acesso() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'DELETE' then perform privado.registra(old.id, case when public.eh_equipe() then 'excluiu' else 'cliente excluiu' end); return old; end if;
  perform privado.registra(new.id, case when new.situacao <> old.situacao then 'situacao: ' || new.situacao else 'alterou' end); return new;
end $$;
drop trigger if exists acesso on public.rascunhos;
create trigger acesso after update or delete on public.rascunhos for each row execute function public.anota_acesso();

-- Página de cada serviço: prazos e lista de documentos. A equipe escreve; o cliente lê e só pode dizer a situação do documento.
create table if not exists public.acompanha (
  rascunho uuid primary key references public.rascunhos(id) on delete cascade, cifra bytea, envio bytea,
  rev integer not null default 0, atualizado_em timestamptz not null default now());
create or replace function public.acompanhar(p_id uuid, p_rev integer, p_dados jsonb) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare a public.acompanha; begin
  if not public.eh_equipe() then raise exception 'somente a equipe' using errcode = '42501'; end if;
  if jsonb_typeof(p_dados) <> 'object' or octet_length(p_dados::text) > 200000 then raise exception 'dados invalidos'; end if;
  insert into public.acompanha (rascunho) values (p_id) on conflict do nothing;
  update public.acompanha set cifra = privado.fecha(p_id, p_dados), rev = rev + 1, atualizado_em = now() where rascunho = p_id and rev = p_rev returning * into a;
  if a.rascunho is null then return null; end if;                 -- outro colaborador salvou antes
  perform privado.registra(p_id, 'documentos e prazos');
  return jsonb_build_object('eq', p_dados, 'env', coalesce(privado.abre(p_id, a.envio), '{}'::jsonb), 'rev', a.rev);
end $$;
-- O cliente diz a situação de cada documento: nt = não tenho, ag = aguardando, env = enviado. Aprovar é só da equipe.
drop function if exists public.avisar_envio(uuid, text, boolean);
create or replace function public.marcar_doc(p_id uuid, p_doc text, p_st text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare e jsonb; v jsonb; begin
  if not exists (select 1 from public.rascunhos where id = p_id and dono = (select auth.uid())) then raise exception 'nao permitido' using errcode = '42501'; end if;
  if p_doc is null or length(p_doc) not between 1 and 60 or p_st is null or p_st not in ('nt','ag','env') then raise exception 'dados invalidos'; end if;
  insert into public.acompanha (rascunho) values (p_id) on conflict do nothing;
  select coalesce(privado.abre(p_id, envio), '{}'::jsonb) into e from public.acompanha where rascunho = p_id for update;
  -- a resposta do cliente ao feedback (r, rem) fica, mesmo quando a situação muda
  v := case when jsonb_typeof(e->p_doc) = 'object' then jsonb_strip_nulls(jsonb_build_object('r', e->p_doc->'r', 'rem', e->p_doc->'rem')) else '{}'::jsonb end;
  if p_st <> 'ag' then v := v || jsonb_build_object('s', p_st, 'em', now()); end if;
  e := case when v = '{}'::jsonb then e - p_doc else e || jsonb_build_object(p_doc, v) end;
  if octet_length(e::text) > 60000 then raise exception 'dados invalidos'; end if;
  update public.acompanha set envio = privado.fecha(p_id, e), atualizado_em = now() where rascunho = p_id;
  return e;
end $$;
-- O cliente responde ao feedback de um documento ou ao orçamento de tradução ('_orc'). Só o dono do rascunho escreve; fica cifrado junto da situação.
create or replace function public.responder_doc(p_id uuid, p_doc text, p_tx text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare e jsonb; v jsonb; begin
  if not exists (select 1 from public.rascunhos where id = p_id and dono = (select auth.uid())) then raise exception 'nao permitido' using errcode = '42501'; end if;
  p_tx := btrim(coalesce(p_tx, ''));
  if p_doc is null or length(p_doc) not between 1 and 60 or length(p_tx) not between 1 and 600 then raise exception 'dados invalidos'; end if;
  insert into public.acompanha (rascunho) values (p_id) on conflict do nothing;
  select coalesce(privado.abre(p_id, envio), '{}'::jsonb) into e from public.acompanha where rascunho = p_id for update;
  v := case jsonb_typeof(e->p_doc) when 'object' then e->p_doc when 'string' then jsonb_build_object('s', 'env', 'em', e->p_doc) else '{}'::jsonb end;
  e := e || jsonb_build_object(p_doc, v || jsonb_build_object('r', p_tx, 'rem', now()));
  if octet_length(e::text) > 60000 then raise exception 'dados invalidos'; end if;
  update public.acompanha set envio = privado.fecha(p_id, e), atualizado_em = now() where rascunho = p_id;
  return e;
end $$;
-- Checklist de documentos de cada serviço. Não tem dado de cliente. Todos leem; só a equipe grava.
create table if not exists public.modelos (
  visto text primary key check (visto in ('B2','F1','F2','IV','AOS','ROC','NAT','COS','EOS','OP')), dados jsonb,
  rev integer not null default 0, por uuid references auth.users(id) on delete set null, atualizado_em timestamptz not null default now());
-- OP guarda os nomes de situações, etapas e grupos que a equipe mudou. O cliente lê, por isso não há dado de ninguém aqui.
alter table public.modelos drop constraint if exists modelos_visto_check;
alter table public.modelos add constraint modelos_visto_check check (visto in ('B2','F1','F2','IV','AOS','ROC','NAT','COS','EOS','OP'));
create or replace function public.gravar_modelo(p_visto text, p_rev integer, p_dados jsonb) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare m public.modelos; begin
  if not public.eh_equipe() then raise exception 'somente a equipe' using errcode = '42501'; end if;
  if p_dados is not null and (jsonb_typeof(p_dados) <> 'object' or octet_length(p_dados::text) > 200000) then raise exception 'dados invalidos'; end if;
  insert into public.modelos (visto) values (p_visto) on conflict do nothing;
  update public.modelos set dados = p_dados, rev = rev + 1, por = (select auth.uid()), atualizado_em = now() where visto = p_visto and rev = p_rev returning * into m;
  if m.visto is null then return null; end if;                    -- outro colaborador salvou antes
  return jsonb_build_object('visto', m.visto, 'dados', m.dados, 'rev', m.rev);
end $$;
-- Só a equipe vê e altera: plano contratado e nível do caso (Tier). O cliente não tem acesso a estas tabelas.
create table if not exists public.fichas (
  rascunho uuid primary key references public.rascunhos(id) on delete cascade, plano text check (length(plano) <= 40), nivel smallint check (nivel between 1 and 9),
  por uuid default auth.uid() references auth.users(id) on delete set null, atualizado_em timestamptz not null default now());
alter table public.fichas drop constraint if exists fichas_nivel_check;
alter table public.fichas add constraint fichas_nivel_check check (nivel between 1 and 9);
create table if not exists public.ajustes (
  chave text primary key check (chave in ('tiers')), dados jsonb, rev integer not null default 0,
  por uuid references auth.users(id) on delete set null, atualizado_em timestamptz not null default now());
create or replace function public.gravar_ajuste(p_chave text, p_rev integer, p_dados jsonb) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare m public.ajustes; begin
  if not public.eh_equipe() then raise exception 'somente a equipe' using errcode = '42501'; end if;
  if p_dados is not null and (jsonb_typeof(p_dados) <> 'object' or octet_length(p_dados::text) > 60000) then raise exception 'dados invalidos'; end if;
  insert into public.ajustes (chave) values (p_chave) on conflict do nothing;
  update public.ajustes set dados = p_dados, rev = rev + 1, por = (select auth.uid()), atualizado_em = now() where chave = p_chave and rev = p_rev returning * into m;
  if m.chave is null then return null; end if;
  return jsonb_build_object('dados', m.dados, 'rev', m.rev);
end $$;
revoke execute on function public.gravar_ajuste(text, integer, jsonb) from public, anon;
grant execute on function public.gravar_ajuste(text, integer, jsonb) to authenticated;
revoke execute on function public.acompanhar(uuid, integer, jsonb), public.marcar_doc(uuid, text, text), public.responder_doc(uuid, text, text), public.gravar_modelo(text, integer, jsonb) from public, anon;
grant execute on function public.acompanhar(uuid, integer, jsonb), public.marcar_doc(uuid, text, text), public.responder_doc(uuid, text, text), public.gravar_modelo(text, integer, jsonb) to authenticated;

-- Só da equipe e criptografado: dados de pagamento da Saes (chave 'pagamento'), a lista de tradutores (chave 'tradutores') e o tradutor de cada invoice (chave = número do rascunho).
-- Ninguém lê a tabela direto. O cliente recebe só a cópia dos dados de pagamento que a equipe envia na invoice dele.
create table if not exists public.reservado (
  chave text primary key check (chave in ('pagamento', 'tradutores') or rascunho is not null), rascunho uuid references public.rascunhos(id) on delete cascade,
  cifra bytea, rev integer not null default 0, por uuid references auth.users(id) on delete set null, atualizado_em timestamptz not null default now());
alter table public.reservado drop constraint if exists reservado_check;
alter table public.reservado drop constraint if exists reservado_chave_check;
alter table public.reservado add constraint reservado_chave_check check (chave in ('pagamento', 'tradutores') or rascunho is not null);
alter table public.reservado enable row level security;
revoke all on public.reservado from anon, authenticated;
create or replace function public.ler_reservado() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.eh_equipe() then raise exception 'somente a equipe' using errcode = '42501'; end if;
  return (select coalesce(jsonb_object_agg(x.chave, jsonb_build_object('d', privado.abre(coalesce(x.rascunho, '00000000-0000-0000-0000-000000000000'), x.cifra), 'rev', x.rev)), '{}'::jsonb) from public.reservado x where x.cifra is not null);
end $$;
create or replace function public.gravar_reservado(p_chave text, p_rev integer, p_dados jsonb) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare m public.reservado; u uuid; begin
  if not public.eh_equipe() then raise exception 'somente a equipe' using errcode = '42501'; end if;
  if p_chave is null or p_rev is null or p_dados is null or jsonb_typeof(p_dados) <> 'object' or octet_length(p_dados::text) > 60000 then raise exception 'dados invalidos'; end if;
  if p_chave not in ('pagamento', 'tradutores') then u := p_chave::uuid; p_chave := u::text; end if;
  insert into public.reservado (chave, rascunho) values (p_chave, u) on conflict do nothing;
  update public.reservado set cifra = privado.fecha(coalesce(u, '00000000-0000-0000-0000-000000000000'), p_dados), rev = rev + 1, por = (select auth.uid()), atualizado_em = now()
    where chave = p_chave and rev = p_rev returning * into m;
  if m.chave is null then return null; end if;                    -- outro colaborador salvou antes
  perform privado.registra(coalesce(u, '00000000-0000-0000-0000-000000000000'), case when p_chave = 'pagamento' then 'dados de pagamento' when u is null then 'lista de tradutores' else 'tradutor da invoice' end);
  return jsonb_build_object('d', p_dados, 'rev', m.rev);
end $$;
revoke execute on function public.ler_reservado(), public.gravar_reservado(text, integer, jsonb) from public, anon;
grant execute on function public.ler_reservado(), public.gravar_reservado(text, integer, jsonb) to authenticated;

-- Leitura: as regras de acesso (RLS) escolhem as linhas; só então o conteúdo é aberto.
create or replace function public.ler_rascunhos(p_id uuid default null, p_meus boolean default false) returns jsonb language plpgsql volatile security invoker set search_path = '' as $$
declare j jsonb; begin
  select coalesce(jsonb_agg(l.x order by l.em desc), '[]'::jsonb) into j from (
    select r.atualizado_em as em, jsonb_build_object('id', r.id, 'dono', r.dono, 'visto', r.visto, 'situacao', r.situacao, 'rev', r.rev,
      'criado_em', r.criado_em, 'atualizado_em', r.atualizado_em, 'dados', coalesce(privado.abre(r.id, r.cifra), r.dados, '{}'::jsonb),
      'acomp', jsonb_build_object('eq', privado.abre(a.rascunho, a.cifra), 'env', coalesce(privado.abre(a.rascunho, a.envio), '{}'::jsonb), 'rev', coalesce(a.rev, 0)),
      'perfis', jsonb_build_object('nome', p.nome, 'email', p.email, 'idioma', p.idioma)) as x
    from public.rascunhos r join public.perfis p on p.id = r.dono left join public.acompanha a on a.rascunho = r.id
    where (p_id is null or r.id = p_id) and (not p_meus or r.dono = (select auth.uid()))
    order by r.atualizado_em desc limit 1000) l;
  if p_id is not null and jsonb_array_length(j) = 1 then perform privado.registra(p_id, 'abriu'); end if;
  -- a lista do painel traz as respostas de todos: fica registrada também, sem rascunho definido (zeros)
  if p_id is null and not p_meus then perform privado.registra('00000000-0000-0000-0000-000000000000', 'abriu o painel'); end if;
  return j;
end $$;
create or replace function public.ler_nota(p_id uuid) returns text language sql stable security invoker set search_path = '' as
$$ select coalesce(privado.abre(n.rascunho, n.cifra)->>'t', n.texto) from public.notas n where n.rascunho = p_id $$;
create or replace function public.gravar_nota(p_id uuid, p_texto text) returns void language sql volatile security invoker set search_path = '' as $$
  insert into public.notas (rascunho, texto, cifra, atualizado_em) values (p_id, null, privado.fecha(p_id, jsonb_build_object('t', left(p_texto, 20000))), now())
  on conflict (rascunho) do update set texto = null, cifra = excluded.cifra, rev = public.notas.rev + 1, atualizado_em = now() $$;
-- Notas com versão. salvar_nota só grava se ninguém salvou depois da leitura; senão devolve o texto atual com "outro" e nada é apagado.
-- As duas funções antigas acima ficam: quem ainda está com a página aberta na versão anterior continua trabalhando.
create or replace function public.abrir_nota(p_id uuid) returns jsonb language sql stable security invoker set search_path = '' as
$$ select jsonb_build_object('t', coalesce(privado.abre(n.rascunho, n.cifra)->>'t', n.texto, ''), 'rev', n.rev) from public.notas n where n.rascunho = p_id $$;
create or replace function public.salvar_nota(p_id uuid, p_texto text, p_rev integer) returns jsonb language plpgsql volatile security invoker set search_path = '' as $$
declare v integer; begin
  if not public.eh_equipe() then raise exception 'somente a equipe' using errcode = '42501'; end if;
  if p_texto is null or p_rev is null or length(p_texto) > 20000 then raise exception 'dados invalidos'; end if;
  update public.notas set texto = null, cifra = privado.fecha(p_id, jsonb_build_object('t', p_texto)), rev = rev + 1, atualizado_em = now()
    where rascunho = p_id and rev = p_rev returning rev into v;
  if v is null and p_rev = 0 then
    insert into public.notas (rascunho, texto, cifra, rev) values (p_id, null, privado.fecha(p_id, jsonb_build_object('t', p_texto)), 1) on conflict (rascunho) do nothing returning rev into v;
  end if;
  if v is null then return coalesce(public.abrir_nota(p_id), jsonb_build_object('t', '', 'rev', 0)) || jsonb_build_object('outro', true); end if;
  return jsonb_build_object('rev', v);
end $$;
revoke execute on function public.ler_rascunhos(uuid, boolean), public.ler_nota(uuid), public.gravar_nota(uuid, text), public.abrir_nota(uuid), public.salvar_nota(uuid, text, integer) from public, anon;
grant execute on function public.ler_rascunhos(uuid, boolean), public.ler_nota(uuid), public.gravar_nota(uuid, text), public.abrir_nota(uuid), public.salvar_nota(uuid, text, integer) to authenticated;
-- A equipe já trabalhou neste rascunho (prazos, documentos ou notas)? Então o cliente não apaga sozinho. Responde só sim ou não.
create or replace function privado.tem_trabalho(p_id uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.acompanha where rascunho = p_id and cifra is not null)
   or exists (select 1 from public.notas n where n.rascunho = p_id and coalesce(privado.abre(n.rascunho, n.cifra)->>'t', n.texto, '') <> '') $$;
revoke execute on function privado.tem_trabalho(uuid) from public, anon;
grant execute on function privado.tem_trabalho(uuid) to authenticated;
-- Cifra o que uma versão antiga deixou legível
update public.rascunhos set dados = dados where dados is not null;
update public.notas set cifra = privado.fecha(rascunho, jsonb_build_object('t', texto)), texto = null where texto is not null;

create or replace function public.guarda_pedido() returns trigger language plpgsql set search_path = '' as $$
begin
  if auth.uid() is not null and not public.eh_equipe() then
    new.id := old.id; new.rascunho := old.rascunho; new.texto := old.texto; new.criado_em := old.criado_em; new.visto_em := old.visto_em;
  end if;
  if new.feito is distinct from old.feito then new.feito_em := case when new.feito then now() end; new.visto_em := null; else new.feito_em := old.feito_em; end if;
  return new;
end $$;
drop trigger if exists guarda on public.pedidos;
create trigger guarda before update on public.pedidos for each row execute function public.guarda_pedido();

alter table public.perfis enable row level security;
alter table public.rascunhos enable row level security;
alter table public.pedidos enable row level security;
alter table public.notas enable row level security;
alter table public.acessos enable row level security;
alter table public.acompanha enable row level security;
alter table public.modelos enable row level security;
alter table public.fichas enable row level security;
alter table public.ajustes enable row level security;

revoke all on public.perfis, public.rascunhos, public.pedidos, public.notas, public.acessos, public.acompanha, public.modelos, public.fichas, public.ajustes from anon, authenticated;
grant select on public.perfis to authenticated;
grant update (nome, idioma) on public.perfis to authenticated;   -- "papel" fica de fora de propósito
grant select, delete, insert (visto, dados), update (dados, situacao) on public.rascunhos to authenticated;
grant select on public.acessos, public.acompanha, public.modelos to authenticated;
grant select, insert, update, delete on public.pedidos to authenticated;
grant select, insert, update, delete on public.notas to authenticated;
revoke execute on function public.eh_equipe() from public, anon;
grant execute on function public.eh_equipe() to authenticated;
revoke execute on function public.novo_usuario() from public, anon, authenticated;

drop policy if exists ver on public.perfis;        create policy ver on public.perfis for select to authenticated using (id = (select auth.uid()) or (select public.eh_equipe()));
drop policy if exists mudar on public.perfis;      create policy mudar on public.perfis for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
drop policy if exists ver on public.rascunhos;     create policy ver on public.rascunhos for select to authenticated using (dono = (select auth.uid()) or (select public.eh_equipe()));
drop policy if exists criar on public.rascunhos;   create policy criar on public.rascunhos for insert to authenticated with check (dono = (select auth.uid()));
drop policy if exists mudar on public.rascunhos;   create policy mudar on public.rascunhos for update to authenticated
  using ((dono = (select auth.uid()) and situacao in ('editando','devolvido')) or (select public.eh_equipe()))
  with check (dono = (select auth.uid()) or (select public.eh_equipe()));
drop policy if exists apagar on public.rascunhos;  create policy apagar on public.rascunhos for delete to authenticated using ((select public.eh_equipe()) or (dono = (select auth.uid()) and situacao = 'editando' and not privado.tem_trabalho(id)));
drop policy if exists ver on public.pedidos;       create policy ver on public.pedidos for select to authenticated using ((select public.eh_equipe()) or exists (select 1 from public.rascunhos r where r.id = rascunho and r.dono = (select auth.uid())));
drop policy if exists criar on public.pedidos;     create policy criar on public.pedidos for insert to authenticated with check ((select public.eh_equipe()));
drop policy if exists mudar on public.pedidos;     create policy mudar on public.pedidos for update to authenticated using ((select public.eh_equipe()) or exists (select 1 from public.rascunhos r where r.id = rascunho and r.dono = (select auth.uid())));
drop policy if exists apagar on public.pedidos;    create policy apagar on public.pedidos for delete to authenticated using ((select public.eh_equipe()));
drop policy if exists ver on public.acompanha;     create policy ver on public.acompanha for select to authenticated using ((select public.eh_equipe()) or exists (select 1 from public.rascunhos r where r.id = rascunho and r.dono = (select auth.uid())));
grant select on public.fichas, public.ajustes to authenticated;
-- "rascunho" também no update: o upsert do Supabase regrava a própria chave. Quem pode gravar continua sendo só a equipe (política "equipe").
grant insert (rascunho, plano, nivel, por, atualizado_em), update (rascunho, plano, nivel, por, atualizado_em) on public.fichas to authenticated;
drop policy if exists equipe on public.fichas;    create policy equipe on public.fichas for all to authenticated using ((select public.eh_equipe())) with check ((select public.eh_equipe()) and por = (select auth.uid()));
drop policy if exists ver on public.ajustes;      create policy ver on public.ajustes for select to authenticated using ((select public.eh_equipe()));
drop policy if exists ver on public.modelos;       create policy ver on public.modelos for select to authenticated using (true);
drop policy if exists ver on public.acessos;       create policy ver on public.acessos for select to authenticated using ((select public.eh_equipe()));
drop policy if exists equipe on public.notas;      create policy equipe on public.notas for all to authenticated using ((select public.eh_equipe())) with check ((select public.eh_equipe()));

-- PARA LIBERAR ALGUÉM DA EQUIPE: a pessoa cria a conta e confirma o e-mail. Depois rode, com o e-mail dela:
-- update public.perfis set papel = 'equipe' where email = 'pessoa@exemplo.com';
-- No primeiro acesso dela ao painel, o sistema pede para ligar um app autenticador no celular (segundo fator).
-- Se ela trocar de celular: Authentication > Users > a pessoa > remova o fator (MFA). No próximo acesso ela liga o novo.

-- CÓPIA DA CHAVE: rode uma vez, guarde o resultado em um cofre de senhas da empresa e em nenhum outro lugar.
-- Ela só é necessária se um backup for restaurado em OUTRO projeto. Sem ela, esse backup não abre.
-- select decrypted_secret from vault.decrypted_secrets where name = 'saes_dados';
