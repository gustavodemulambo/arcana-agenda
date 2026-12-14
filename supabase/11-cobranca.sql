-- Arcana Agenda · Cobrança automática pelo Asaas
-- Cole tudo no SQL Editor do Supabase e clique em Run.
alter table perfis add column if not exists asaas_cliente text;
alter table perfis add column if not exists asaas_assinatura text;
alter table perfis add column if not exists plano_pendente text;
alter table perfis add column if not exists assinatura_status text; -- aguardando, ativa, atrasada, cancelada
alter table indicadores add column if not exists wallet_id text;    -- carteira Asaas do influenciador (para a divisão automática)
-- O usuário continua sem poder alterar plano e cobrança: só a função do servidor (com a chave secreta) altera.
