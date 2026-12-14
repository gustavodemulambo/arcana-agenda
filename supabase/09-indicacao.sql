-- Arcana Agenda · Indicação para influenciadores e cortesia
-- Cole tudo no SQL Editor do Supabase e clique em Run. Pode rodar mais de uma vez sem problema.

-- Quem é administrador (usado nas regras abaixo)
create or replace function sou_admin() returns boolean language sql stable security definer set search_path=public as $$
  select coalesce((select admin from perfis where id = auth.uid()), false) $$;

-- Influenciadores (só o administrador vê e altera)
create table if not exists indicadores (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  codigo text not null unique check (codigo ~ '^[A-Z0-9]{3,20}$'),
  pix text,
  percentual numeric(5,2) not null default 20 check (percentual between 0 and 100),
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);
-- Comissões já pagas (uma por influenciador por mês)
create table if not exists comissoes_pagas (
  indicador uuid not null references indicadores on delete cascade,
  mes text not null check (mes ~ '^\d{4}-\d{2}$'),
  valor numeric(10,2) not null,
  pago_em timestamptz not null default now(),
  primary key (indicador, mes)
);
alter table indicadores enable row level security;
alter table comissoes_pagas enable row level security;
drop policy if exists "so admin" on indicadores;
create policy "so admin" on indicadores for all using (sou_admin()) with check (sou_admin());
drop policy if exists "so admin" on comissoes_pagas;
create policy "so admin" on comissoes_pagas for all using (sou_admin()) with check (sou_admin());
grant select, insert, update, delete on indicadores, comissoes_pagas to authenticated;

-- No perfil: quem indicou e se a conta é cortesia (grátis). O usuário NÃO pode mudar isso sozinho.
alter table perfis add column if not exists indicado_por uuid references indicadores on delete set null;
alter table perfis add column if not exists cortesia boolean not null default false;

-- O usuário informa o código uma única vez
create or replace function usar_codigo(p_codigo text) returns text language plpgsql security definer set search_path=public as $$
declare ind indicadores;
begin
  select * into ind from indicadores where codigo = upper(trim(p_codigo)) and ativo;
  if ind.id is null then return null; end if;
  update perfis set indicado_por = ind.id where id = auth.uid() and indicado_por is null;
  return ind.nome;
end $$;
revoke execute on function usar_codigo(text) from anon;

-- Painel do administrador: agora mostra também cortesia e quem indicou
drop function if exists admin_usuarios();
create function admin_usuarios() returns table(id uuid, email text, desde timestamptz, plano text, contatos bigint, cortesia boolean, indicado_por uuid)
language plpgsql security definer set search_path=public as $$
begin
  if not sou_admin() then raise exception 'Acesso negado'; end if;
  return query select p.id, u.email::text, p.criado_em, p.plano, (select count(*) from clientes c where c.dono = p.id), p.cortesia, p.indicado_por
    from perfis p join auth.users u on u.id = p.id order by p.criado_em;
end $$;
create or replace function admin_cortesia(p_id uuid, p_valor boolean) returns void language plpgsql security definer set search_path=public as $$
begin
  if not sou_admin() then raise exception 'Acesso negado'; end if;
  update perfis set cortesia = p_valor where id = p_id;
end $$;
revoke execute on function admin_usuarios(), admin_cortesia(uuid, boolean) from anon;
