// Arcana Agenda · Função "asaas-webhook" (Supabase Edge Function, SEM verificação de JWT)
// O Asaas avisa aqui quando uma cobrança é criada, paga ou atrasa. O plano e o desconto mudam sozinhos.
import { createClient } from 'jsr:@supabase/supabase-js@2';

// Preços e regras de desconto (iguais ao app.js). Mude nos dois lugares.
const PRECOS: Record<string, number> = { A: 29.9, B: 59.9, C: 119.9 };
const METAS = { atendimentos: 20, descontoMeta: 10, descontoMetaIndicado: 15, mesesFidelidade: 6, descontoFidelidade: 5, maxFidelidade: 15, teto: 25 };
const URL_ASAAS = Deno.env.get('ASAAS_URL') ?? 'https://api-sandbox.asaas.com/v3';

// Quantos meses inteiros entre duas datas (aaaa-mm-dd)
const mesesEntre = (a: string, b: string) => { const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number); return (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0); };

Deno.serve(async (req) => {
  // Só aceita avisos que trazem o token combinado com o Asaas
  if (req.headers.get('asaas-access-token') !== Deno.env.get('ASAAS_WEBHOOK_TOKEN')) return new Response('negado', { status: 401 });
  const { event, payment } = await req.json().catch(() => ({}));
  if (!payment?.subscription) return new Response('ok');
  const adm = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('ARCANA_SECRET_KEY') ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: p } = await adm.from('perfis').select('id, plano, plano_pendente, cortesia, assinante_desde, indicado_por').eq('asaas_assinatura', payment.subscription).maybeSingle();
  if (!p) return new Response('ok');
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
    await adm.from('perfis').update({ plano: p.plano_pendente ?? p.plano, assinatura_status: 'ativa', assinante_desde: p.assinante_desde ?? hoje }).eq('id', p.id);
  } else if (event === 'PAYMENT_OVERDUE' && !p.cortesia) {
    // Pagamento atrasado: volta para o plano Semente até pagar e perde o tempo de casa
    await adm.from('perfis').update({ plano: 'A', assinatura_status: 'atrasada', assinante_desde: null }).eq('id', p.id);
  }
  return new Response('ok');
});
