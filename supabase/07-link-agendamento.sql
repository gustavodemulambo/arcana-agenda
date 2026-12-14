-- Arcana Agenda · Etapa 9: link público de agendamento (desligado por padrão). Não apaga nada.
alter table perfis add column if not exists link_ativo boolean not null default false;
alter table perfis add column if not exists link_slug text unique default encode(gen_random_bytes(9),'hex');
update perfis set link_slug = encode(gen_random_bytes(9),'hex') where link_slug is null;
grant update (nome, telefone, chave_pix, formas_pagamento, assistente_ok, link_ativo) on perfis to authenticated;

create table if not exists pedidos_agendamento (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null references perfis on delete cascade,
  servico uuid not null references servicos on delete cascade,
  inicio timestamptz not null, fim timestamptz not null,
  nome text not null check (length(nome) between 2 and 80),
  whatsapp text not null check (length(whatsapp) between 10 and 20),
  status text not null default 'pendente' check (status in ('pendente','aprovado','recusado')),
  criado_em timestamptz default now()
);
alter table pedidos_agendamento enable row level security;
drop policy if exists "so o dono" on pedidos_agendamento;
create policy "so o dono" on pedidos_agendamento for all using (dono = auth.uid()) with check (dono = auth.uid());
grant select, update, delete on pedidos_agendamento to authenticated;

-- Dados da página pública: só nome profissional, serviços ativos, horários e intervalos ocupados (sem nomes de ninguém)
create or replace function link_info(p_slug text) returns json language plpgsql security definer set search_path=public as $$
declare p perfis;
begin
  select * into p from perfis where link_slug = p_slug and link_ativo and plano in ('B','C');
  if not found then return null; end if;
  return json_build_object(
    'nome', p.nome,
    'servicos', (select coalesce(json_agg(json_build_object('id',id,'nome',nome,'valor',valor,'duracao_min',duracao_min,'regras',regras) order by nome),'[]') from servicos where dono=p.id and ativo),
    'horarios', (select coalesce(json_agg(json_build_object('dia_semana',dia_semana,'inicio',inicio,'fim',fim)),'[]') from horarios_semanais where dono=p.id),
    'ocupado', (select coalesce(json_agg(json_build_object('inicio',i,'fim',f)),'[]') from (
        select inicio i, fim f from atendimentos where dono=p.id and status<>'cancelado' and fim > now() and inicio < now() + interval '60 days'
        union all select inicio, fim from bloqueios where dono=p.id and fim > now() and inicio < now() + interval '60 days'
        union all select inicio, fim from pedidos_agendamento where dono=p.id and status='pendente' and fim > now()) x));
end $$;

-- Cliente envia o pedido. Tudo é conferido aqui no servidor.
create or replace function link_pedir(p_slug text, p_servico uuid, p_inicio timestamptz, p_nome text, p_whatsapp text) returns text
language plpgsql security definer set search_path=public as $$
declare p perfis; s servicos; v_fim timestamptz; loc timestamp; fone text := regexp_replace(p_whatsapp, '\D', '', 'g');
begin
  select * into p from perfis where link_slug = p_slug and link_ativo and plano in ('B','C');
  if not found then raise exception 'Este link de agendamento não está ativo.'; end if;
  select * into s from servicos where id = p_servico and dono = p.id and ativo;
  if not found then raise exception 'Serviço indisponível.'; end if;
  if p_inicio < now() + interval '1 hour' or p_inicio > now() + interval '60 days' then raise exception 'Escolha um horário entre 1 hora e 60 dias a partir de agora.'; end if;
  if length(fone) < 10 or length(fone) > 13 then raise exception 'WhatsApp inválido. Coloque o DDD.'; end if;
  v_fim := p_inicio + make_interval(mins => s.duracao_min);
  loc := p_inicio at time zone 'America/Sao_Paulo';
  if not exists (select 1 from horarios_semanais h where h.dono = p.id and h.dia_semana = extract(dow from loc)
      and loc::time >= h.inicio and (v_fim at time zone 'America/Sao_Paulo')::time <= h.fim) then raise exception 'Fora do horário de atendimento.'; end if;
  if exists (select 1 from atendimentos where dono=p.id and status<>'cancelado' and tstzrange(inicio,fim) && tstzrange(p_inicio,v_fim))
    or exists (select 1 from bloqueios where dono=p.id and tstzrange(inicio,fim) && tstzrange(p_inicio,v_fim))
    or exists (select 1 from pedidos_agendamento where dono=p.id and status='pendente' and tstzrange(inicio,fim) && tstzrange(p_inicio,v_fim))
    then raise exception 'Este horário acabou de ser ocupado. Escolha outro.'; end if;
  if (select count(*) from pedidos_agendamento where dono=p.id and whatsapp=fone and status='pendente') >= 3 then raise exception 'Você já tem pedidos aguardando resposta.'; end if;
  insert into pedidos_agendamento(dono, servico, inicio, fim, nome, whatsapp) values (p.id, s.id, p_inicio, v_fim, trim(p_nome), fone);
  return 'ok';
end $$;
grant execute on function link_info(text), link_pedir(text, uuid, timestamptz, text, text) to anon, authenticated;
