-- Arcana Agenda · Permissões para as funções do servidor (cobrança Asaas)
-- Cole no SQL Editor do Supabase e clique em Run.
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
alter default privileges in schema public grant all on tables to service_role;
