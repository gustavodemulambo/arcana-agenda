-- Arcana Agenda · Etapa 3 · banco de dados e segurança
-- Cole tudo no Supabase > SQL Editor > New query > Run. Pode rodar de novo sem problema.
create extension if not exists btree_gist;

-- PERFIS (1 por profissional)
create table if not exists perfis (
  id uuid primary key references auth.users on delete cascade,
  nome text, telefone text, chave_pix text,
  plano text not null default 'A' check (plano in ('A','B','C')),
  admin boolean not null default false,
  criado_em timestamptz default now()
);
-- cria o perfil sozinho quando alguém se cadastra
create or replace function novo_perfil() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into perfis(id,nome) values (new.id, new.raw_user_meta_data->>'nome') on conflict do nothing; return new; end $$;
drop trigger if exists ao_cadastrar on auth.users;
create trigger ao_cadastrar after insert on auth.users for each row execute function novo_perfil();

create table if not exists servicos (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  nome text not null, valor numeric(10,2) not null default 0, duracao_min int not null default 60,
  regras text, ativo boolean not null default true
);
create table if not exists horarios_semanais (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  dia_semana int not null check (dia_semana between 0 and 6), inicio time not null, fim time not null
);
create table if not exists bloqueios (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  inicio timestamptz not null, fim timestamptz not null, motivo text
);
create table if not exists clientes (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  nome text not null, whatsapp text, anotacoes text, criado_em timestamptz default now()
);
create table if not exists atendimentos (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  cliente uuid not null references clientes on delete cascade,
  servico uuid references servicos on delete set null,
  inicio timestamptz not null, fim timestamptz not null,
  valor numeric(10,2), forma_pagamento text,
  pago boolean not null default false, status text not null default 'marcado' check (status in ('marcado','cancelado','feito')),
  lembrete_enviado boolean not null default false,
  -- impede dois clientes no mesmo horário (para o mesmo profissional)
  constraint sem_conflito exclude using gist (dono with =, tstzrange(inicio,fim) with &&) where (status <> 'cancelado')
);
create table if not exists modelos_mensagem (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  tipo text not null check (tipo in ('confirmacao','lembrete','remarcacao')), texto text not null,
  unique (dono, tipo)
);
create table if not exists aceites (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  cliente uuid not null references clientes on delete cascade,
  token text not null unique default encode(gen_random_bytes(24),'hex'), -- link difícil de adivinhar
  texto_regras text not null, aceito_em timestamptz, texto_aceito text
);

-- ROW LEVEL SECURITY: cada profissional vê somente os próprios dados
alter table perfis enable row level security;
drop policy if exists "meu perfil" on perfis;
create policy "meu perfil" on perfis for select using (id = auth.uid());
drop policy if exists "editar meu perfil" on perfis;
create policy "editar meu perfil" on perfis for update using (id = auth.uid());
-- o profissional NÃO pode trocar o próprio plano nem virar admin
revoke update on perfis from authenticated;
grant update (nome, telefone, chave_pix) on perfis to authenticated;

do $$ declare t text; begin
  foreach t in array array['servicos','horarios_semanais','bloqueios','clientes','atendimentos','modelos_mensagem','aceites'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "so o dono" on %I', t);
    execute format('create policy "so o dono" on %I for all using (dono = auth.uid()) with check (dono = auth.uid())', t);
  end loop; end $$;

-- LIMITE DE CONTATOS DO PLANO, conferido no servidor
create or replace function conferir_limite() returns trigger language plpgsql security definer set search_path=public as $$
declare lim int; qtd int;
begin
  select case plano when 'A' then 50 when 'B' then 300 else null end into lim from perfis where id = new.dono;
  if lim is not null then
    select count(*) into qtd from clientes where dono = new.dono;
    if qtd >= lim then raise exception 'Limite de % contatos do seu plano atingido.', lim; end if;
  end if;
  return new;
end $$;
drop trigger if exists limite_clientes on clientes;
create trigger limite_clientes before insert on clientes for each row execute function conferir_limite();

-- PÁGINA PÚBLICA DE ACEITE: só lê/grava pelo token, sem mostrar mais nada
create or replace function ver_regras(p_token text) returns text language sql security definer set search_path=public as $$
  select texto_regras from aceites where token = p_token $$;
create or replace function aceitar_regras(p_token text) returns boolean language plpgsql security definer set search_path=public as $$
begin update aceites set aceito_em = now(), texto_aceito = texto_regras where token = p_token and aceito_em is null; return found; end $$;
grant execute on function ver_regras(text), aceitar_regras(text) to anon, authenticated;

-- ADMINISTRADOR: vê só e-mail, data, plano e quantidade de contatos (nunca clientes nem anotações)
create or replace function admin_usuarios() returns table(id uuid, email text, desde timestamptz, plano text, contatos bigint)
language plpgsql security definer set search_path=public as $$
begin
  if not exists (select 1 from perfis where perfis.id = auth.uid() and admin) then raise exception 'Acesso negado'; end if;
  return query select p.id, u.email::text, p.criado_em, p.plano, (select count(*) from clientes c where c.dono = p.id)
    from perfis p join auth.users u on u.id = p.id order by p.criado_em;
end $$;
create or replace function admin_mudar_plano(p_id uuid, p_plano text) returns void language plpgsql security definer set search_path=public as $$
begin
  if not exists (select 1 from perfis where id = auth.uid() and admin) then raise exception 'Acesso negado'; end if;
  update perfis set plano = p_plano where id = p_id;
end $$;

-- EXCLUIR A PRÓPRIA CONTA (apaga tudo em cascata)
create or replace function excluir_minha_conta() returns void language plpgsql security definer set search_path=public as $$
begin delete from auth.users where id = auth.uid(); end $$;
revoke execute on function admin_usuarios(), admin_mudar_plano(uuid,text), excluir_minha_conta() from anon;
