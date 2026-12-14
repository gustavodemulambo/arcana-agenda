-- Arcana Agenda · Lembrete da véspera
-- Cole no SQL Editor do Supabase e clique em Run.
alter table atendimentos add column if not exists lembrete_vespera boolean not null default false;
-- Permite salvar o novo modelo "Lembrete da véspera" na tela Mensagens
alter table modelos_mensagem drop constraint if exists modelos_mensagem_tipo_check;
alter table modelos_mensagem add constraint modelos_mensagem_tipo_check check (tipo in ('confirmacao','lembrete','vespera','remarcacao'));
