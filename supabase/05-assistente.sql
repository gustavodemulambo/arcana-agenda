-- Arcana Agenda · Etapa 7: guarda as formas de pagamento e se o assistente já foi feito.
alter table perfis add column if not exists formas_pagamento text;
alter table perfis add column if not exists assistente_ok boolean not null default false;
grant update (nome, telefone, chave_pix, formas_pagamento, assistente_ok) on perfis to authenticated;
