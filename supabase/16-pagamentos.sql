-- Arcana Agenda · 16 · Histórico de pagamentos do Asaas + prazo de 7 dias no atraso
-- Pode rodar mais de uma vez.

-- 1) Histórico: cada aviso do Asaas fica guardado uma vez só (evita repetir e permite conferir o que entrou)
create table if not exists public.asaas_eventos (
  id text primary key,                 -- id do aviso enviado pelo Asaas
  evento text not null,
  pagamento text,
  assinatura text,
  dono uuid references auth.users(id) on delete set null,
  valor numeric(10,2),
  vencimento date,
  forma text,
  criado_em timestamptz not null default now()
);
alter table public.asaas_eventos enable row level security;
drop policy if exists "admin le pagamentos" on public.asaas_eventos;
create policy "admin le pagamentos" on public.asaas_eventos for select using (public.sou_admin());
grant select on public.asaas_eventos to authenticated;
grant all on public.asaas_eventos to service_role;
create index if not exists asaas_eventos_dono on public.asaas_eventos (dono, criado_em desc);

-- 2) Data em que o pagamento atrasou
alter table public.perfis add column if not exists atrasado_desde date;

-- 3) Todo dia às 9h (Brasília): quem está atrasado há mais de 7 dias volta para o plano Semente
create or replace function public.rebaixar_atrasados() returns void language sql security definer set search_path = public as $$
  update public.perfis set plano = 'A', assinante_desde = null, desconto_atual = 0
  where assinatura_status = 'atrasada' and atrasado_desde is not null
    and atrasado_desde <= (now() at time zone 'America/Sao_Paulo')::date - 7
    and coalesce(cortesia, false) = false and plano <> 'A';
$$;
revoke all on function public.rebaixar_atrasados() from public, anon, authenticated;

create extension if not exists pg_cron;
select cron.unschedule('rebaixar-atrasados') where exists (select 1 from cron.job where jobname = 'rebaixar-atrasados');
select cron.schedule('rebaixar-atrasados', '0 12 * * *', 'select public.rebaixar_atrasados()');
