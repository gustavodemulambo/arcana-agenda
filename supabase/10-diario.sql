-- Arcana Agenda · Diário de tiragens
-- Cole tudo no SQL Editor do Supabase e clique em Run.
create table if not exists tiragens (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null default auth.uid() references perfis on delete cascade,
  cliente uuid references clientes on delete set null,
  data date not null default current_date,
  tipo text not null,
  pergunta text,
  cartas text,
  leitura text,
  criado_em timestamptz not null default now()
);
alter table tiragens enable row level security;
drop policy if exists "so o dono" on tiragens;
create policy "so o dono" on tiragens for all using (dono = auth.uid()) with check (dono = auth.uid());
grant select, insert, update, delete on tiragens to authenticated;
create index if not exists tiragens_dono_data on tiragens (dono, data desc);
