-- Arcana Agenda · Ficha espiritual do cliente
-- Cole no SQL Editor do Supabase e clique em Run.
alter table clientes add column if not exists nascimento date;
alter table clientes add column if not exists hora_nascimento text;
alter table clientes add column if not exists cidade_nascimento text;
