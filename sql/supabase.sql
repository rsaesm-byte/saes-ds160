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
  visto text not null check (visto in ('B2','F1','F2','IV','AOS','ROC','NAT')), dados jsonb not null default '{}',
  situacao text not null default 'editando' check (situacao in ('editando','enviado','analise','devolvido','concluido')),
  rev integer not null default 1, criado_em timestamptz not null default now(), atualizado_em timestamptz not null default now(),
  constraint tamanho check (pg_column_size(dados) < 400000));
-- Quem já tinha rodado uma versão antiga ganha os novos tipos de pedido e o inglês
alter table public.rascunhos drop constraint if exists rascunhos_visto_check;
alter table public.rascunhos add constraint rascunhos_visto_check check (visto in ('B2','F1','F2','IV','AOS','ROC','NAT'));
alter table public.perfis drop constraint if exists perfis_idioma_check;
alter table public.perfis add constraint perfis_idioma_check check (idioma in ('pt','es','en'));
create index if not exists rascunhos_dono on public.rascunhos(dono);

-- Pedidos da equipe que o cliente vê ("precisamos do seu histórico escolar")
create table if not exists public.pedidos (
  id uuid primary key default gen_random_uuid(), rascunho uuid not null references public.rascunhos(id) on delete cascade,
  texto text not null check (length(texto) between 1 and 1000), feito boolean not null default false, criado_em timestamptz not null default now());

-- Notas internas: só a equipe vê
create table if not exists public.notas (
  rascunho uuid primary key references public.rascunhos(id) on delete cascade, texto text not null default '', atualizado_em timestamptz not null default now());

create or replace function public.eh_equipe() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.perfis where id = (select auth.uid()) and papel = 'equipe') $$;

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
  if auth.uid() is not null and not public.eh_equipe() then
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

create or replace function public.guarda_pedido() returns trigger language plpgsql set search_path = '' as $$
begin
  if auth.uid() is not null and not public.eh_equipe() then
    new.id := old.id; new.rascunho := old.rascunho; new.texto := old.texto; new.criado_em := old.criado_em;
  end if; return new;
end $$;
drop trigger if exists guarda on public.pedidos;
create trigger guarda before update on public.pedidos for each row execute function public.guarda_pedido();

alter table public.perfis enable row level security;
alter table public.rascunhos enable row level security;
alter table public.pedidos enable row level security;
alter table public.notas enable row level security;

revoke all on public.perfis, public.rascunhos, public.pedidos, public.notas from anon, authenticated;
grant select on public.perfis to authenticated;
grant update (nome, idioma) on public.perfis to authenticated;   -- "papel" fica de fora de propósito
grant select, insert, update, delete on public.rascunhos to authenticated;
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
drop policy if exists apagar on public.rascunhos;  create policy apagar on public.rascunhos for delete to authenticated using ((select public.eh_equipe()) or (dono = (select auth.uid()) and situacao = 'editando'));
drop policy if exists ver on public.pedidos;       create policy ver on public.pedidos for select to authenticated using ((select public.eh_equipe()) or exists (select 1 from public.rascunhos r where r.id = rascunho and r.dono = (select auth.uid())));
drop policy if exists criar on public.pedidos;     create policy criar on public.pedidos for insert to authenticated with check ((select public.eh_equipe()));
drop policy if exists mudar on public.pedidos;     create policy mudar on public.pedidos for update to authenticated using ((select public.eh_equipe()) or exists (select 1 from public.rascunhos r where r.id = rascunho and r.dono = (select auth.uid())));
drop policy if exists apagar on public.pedidos;    create policy apagar on public.pedidos for delete to authenticated using ((select public.eh_equipe()));
drop policy if exists equipe on public.notas;      create policy equipe on public.notas for all to authenticated using ((select public.eh_equipe())) with check ((select public.eh_equipe()));

-- PARA LIBERAR ALGUÉM DA EQUIPE: a pessoa cria a conta e confirma o e-mail. Depois rode, com o e-mail dela:
-- update public.perfis set papel = 'equipe' where email = 'pessoa@exemplo.com';
