-- Arcana Agenda · Despesas do mês (velas, ervas, materiais...). Não apaga nada.
create table if not exists despesas (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  data date not null default (now() at time zone 'America/Sao_Paulo')::date,
  descricao text not null check (length(descricao) between 1 and 120),
  categoria text not null default 'Materiais',
  valor numeric(10,2) not null check (valor >= 0)
);
alter table despesas enable row level security;
drop policy if exists "so o dono" on despesas;
create policy "so o dono" on despesas for all using (dono = auth.uid()) with check (dono = auth.uid());
grant select, insert, update, delete on despesas to authenticated;
