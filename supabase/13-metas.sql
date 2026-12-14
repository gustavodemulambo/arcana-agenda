-- Arcana Agenda · Metas com desconto
-- Cole no SQL Editor do Supabase e clique em Run.
alter table perfis add column if not exists assinante_desde date;      -- primeiro pagamento confirmado (zera se atrasar ou cancelar)
alter table perfis add column if not exists desconto_atual numeric(5,2) not null default 0; -- desconto aplicado na última cobrança (%)
