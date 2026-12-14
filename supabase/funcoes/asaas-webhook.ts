// Arcana Agenda · Função "asaas-webhook" (Supabase Edge Function, SEM verificação de JWT)
// O Asaas avisa aqui quando uma cobrança é criada, paga ou atrasa. O plano e o desconto mudam sozinhos.
import { createClient } from 'jsr:@supabase/supabase-js@2';

// Preços e regras de desconto (iguais ao app.js). Mude nos dois lugares.
const PRECOS: Record<string, number> = { A: 10, /* TESTE: voltar para 29.9 */  B: 59.9, C: 119.9 };
const METAS = { atendimentos: 20, descontoMeta: 10, descontoMetaIndicado: 15, mesesFidelidade: 6, descontoFidelidade: 5, maxFidelidade: 15, teto: 25 };
const URL_ASAAS = Deno.env.get('ASAAS_URL') ?? 'https://api-sandbox.asaas.com/v3';

// Quantos meses inteiros entre duas datas (aaaa-mm-dd)
const mesesEntre = (a: string, b: string) => { const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number); return (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0); };

Deno.serve(async (req) => {
  // Só aceita avisos que trazem o token combinado com o Asaas
  if (req.headers.get('asaas-access-token') !== Deno.env.get('ASAAS_WEBHOOK_TOKEN')) return new Response('negado', { status: 401 });
  const corpo = await req.json().catch(() => ({}));
  const { event, payment } = corpo;
  const assinatura: string | undefined = payment?.subscription ?? corpo.subscription?.id;
  if (!assinatura) return new Response('ok');
  const adm = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('ARCANA_SECRET_KEY') ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: p } = await adm.from('perfis').select('id, plano, plano_pendente, cortesia, assinante_desde, indicado_por').eq('asaas_assinatura', assinatura).maybeSingle();
  if (!p) return new Response('ok');

  // Histórico + proteção contra aviso repetido: o mesmo aviso só é processado uma vez
  const idAviso = corpo.id ?? `${event}:${payment?.id ?? assinatura}:${payment?.status ?? ''}`;
  const { error: repetido } = await adm.from('asaas_eventos').insert({ id: idAviso, evento: event, pagamento: payment?.id ?? null, assinatura, dono: p.id, valor: payment?.value ?? null, vencimento: payment?.dueDate ?? null, forma: payment?.billingType ?? null });
  if (repetido?.code === '23505') return new Response('ok');
  const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);

  if (event === 'PAYMENT_CREATED') {
    // Nova mensalidade: calcula o desconto (meta do mês anterior + tempo de casa)
    const venc = payment.dueDate as string, [y, m] = venc.split('-').map(Number);
    const ini = new Date(Date.UTC(y, m - 2, 1, 3)).toISOString(), fim = new Date(Date.UTC(y, m - 1, 1, 3)).toISOString();
    // Contra fraude: só vale atendimento que já aconteceu, marcado como pago, de cliente com WhatsApp, e no máximo 1 por cliente por dia
    const { data: ats } = await adm.from('atendimentos').select('cliente, inicio, clientes(whatsapp)').eq('dono', p.id).eq('pago', true).neq('status', 'cancelado').gte('inicio', ini).lt('inicio', fim).lt('inicio', new Date().toISOString());
    const validos = new Set((ats ?? []).filter((a: any) => a.clientes?.whatsapp).map((a: any) => a.cliente + new Date(new Date(a.inicio).getTime() - 3 * 3600e3).toISOString().slice(0, 10)));
    const meta = validos.size >= METAS.atendimentos ? (p.indicado_por ? METAS.descontoMetaIndicado : METAS.descontoMeta) : 0;
    const fidel = p.assinante_desde ? Math.min(METAS.maxFidelidade, Math.floor(mesesEntre(p.assinante_desde, venc) / METAS.mesesFidelidade) * METAS.descontoFidelidade) : 0;
    const desc = Math.min(METAS.teto, meta + fidel), preco = PRECOS[p.plano_pendente ?? p.plano] ?? payment.value;
    const valor = Math.round(preco * (100 - desc)) / 100;
    if (Math.abs(valor - payment.value) >= 0.01) {
      await fetch(`${URL_ASAAS}/payments/${payment.id}`, { method: 'PUT', headers: { access_token: Deno.env.get('ASAAS_API_KEY')!, 'Content-Type': 'application/json', 'User-Agent': 'arcana-agenda' },
        body: JSON.stringify({ value: valor, billingType: payment.billingType, dueDate: venc, description: (payment.description ?? 'Arcana Agenda') + (desc ? ` (desconto de ${desc}%)` : '') }) });
    }
    await adm.from('perfis').update({ desconto_atual: desc }).eq('id', p.id);
  } else if (event === 'PAYMENT_CONFIRMED' || event === 'PAYMENT_RECEIVED') {
    await adm.from('perfis').update({ plano: p.plano_pendente ?? p.plano, plano_pendente: null, assinatura_status: 'ativa', atrasado_desde: null, assinante_desde: p.assinante_desde ?? hoje }).eq('id', p.id);
  } else if (event === 'PAYMENT_OVERDUE' && !p.cortesia) {
    // Pagamento atrasado: a pessoa tem 7 dias. Depois disso, o banco volta a conta para o plano Semente (16-pagamentos.sql)
    await adm.from('perfis').update({ assinatura_status: 'atrasada', atrasado_desde: payment.dueDate ?? hoje }).eq('id', p.id);
  } else if (['PAYMENT_REFUNDED', 'PAYMENT_CHARGEBACK_REQUESTED', 'PAYMENT_CHARGEBACK_DISPUTE'].includes(event) && !p.cortesia) {
    // Estorno ou contestação no cartão: volta para o plano Semente na hora
    await adm.from('perfis').update({ plano: 'A', assinatura_status: 'estornada', assinante_desde: null, desconto_atual: 0 }).eq('id', p.id);
  } else if (['SUBSCRIPTION_DELETED', 'SUBSCRIPTION_INACTIVATED'].includes(event) && !p.cortesia) {
    // Assinatura cancelada direto no Asaas
    await adm.from('perfis').update({ plano: 'A', asaas_assinatura: null, plano_pendente: null, assinatura_status: 'cancelada', assinante_desde: null, desconto_atual: 0 }).eq('id', p.id);
  }
  return new Response('ok');
});
