// Arcana Agenda · Função "asaas-webhook" (Supabase Edge Function, SEM verificação de JWT)
// O Asaas avisa aqui quando um pagamento é confirmado ou atrasa, e o plano muda sozinho.
import { createClient } from 'jsr:@supabase/supabase-js@2';

Deno.serve(async (req) => {
  // Só aceita avisos que trazem o token combinado com o Asaas
  if (req.headers.get('asaas-access-token') !== Deno.env.get('ASAAS_WEBHOOK_TOKEN')) return new Response('negado', { status: 401 });
  const { event, payment } = await req.json().catch(() => ({}));
  if (!payment?.subscription) return new Response('ok');
  const adm = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('ARCANA_SECRET_KEY') ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: p } = await adm.from('perfis').select('id, plano, plano_pendente, cortesia').eq('asaas_assinatura', payment.subscription).maybeSingle();
  if (!p) return new Response('ok');
  if (event === 'PAYMENT_CONFIRMED' || event === 'PAYMENT_RECEIVED') {
    await adm.from('perfis').update({ plano: p.plano_pendente ?? p.plano, assinatura_status: 'ativa' }).eq('id', p.id);
  } else if (event === 'PAYMENT_OVERDUE' && !p.cortesia) {
    // Pagamento atrasado: volta para o plano Semente até pagar
    await adm.from('perfis').update({ plano: 'A', assinatura_status: 'atrasada' }).eq('id', p.id);
  }
  return new Response('ok');
});
