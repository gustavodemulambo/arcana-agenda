// Arcana Agenda · Função "assinatura" (Supabase Edge Function)
// Cria, troca ou cancela a assinatura mensal no Asaas. A chave secreta fica nos Secrets do Supabase.
import { createClient } from 'jsr:@supabase/supabase-js@2';

// Preços conferidos AQUI no servidor (iguais aos PLANOS do app.js). Mude nos dois lugares.
const PRECOS: Record<string, number> = { A: 10, /* TESTE: voltar para 29.9 */  B: 59.9, C: 119.9 };
const NOMES: Record<string, string> = { A: 'Semente', B: 'Caminho', C: 'Reino' };
const URL_ASAAS = Deno.env.get('ASAAS_URL') ?? 'https://api-sandbox.asaas.com/v3';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const resp = (corpo: unknown, status = 200) => new Response(JSON.stringify(corpo), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

async function asaas(caminho: string, metodo = 'GET', corpo?: unknown) {
  const r = await fetch(URL_ASAAS + caminho, { method: metodo, headers: { access_token: Deno.env.get('ASAAS_API_KEY')!, 'Content-Type': 'application/json', 'User-Agent': 'arcana-agenda' }, body: corpo ? JSON.stringify(corpo) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j?.errors?.[0]?.description ?? 'Erro no Asaas (' + r.status + ')');
  return j;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return resp('ok');
  try {
    const adm = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('ARCANA_SECRET_KEY') ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: { user } } = await adm.auth.getUser((req.headers.get('Authorization') ?? '').replace('Bearer ', ''));
    if (!user) return resp({ erro: 'Entre na sua conta de novo.' }, 401);
    const { acao, plano, cpf, nome } = await req.json();
    const { data: p, error: erroPerfil } = await adm.from('perfis').select('*').eq('id', user.id).single();
    if (!p) return resp({ erro: 'Não consegui ler seu perfil no servidor: ' + (erroPerfil?.message ?? 'perfil não encontrado') }, 500);
    if (p.cortesia) return resp({ erro: 'Sua conta é cortesia: não precisa pagar.' }, 400);

    if (acao === 'cancelar') {
      await adm.from('perfis').update({ asaas_assinatura: null }).eq('id', user.id);
      if (p.asaas_assinatura) await asaas('/subscriptions/' + p.asaas_assinatura, 'DELETE');
      await adm.from('perfis').update({ asaas_assinatura: null, assinatura_status: 'cancelada', plano: 'A', plano_pendente: null, assinante_desde: null, desconto_atual: 0 }).eq('id', user.id);
      return resp({ ok: true });
    }
    if (acao !== 'assinar' || !PRECOS[plano]) return resp({ erro: 'Pedido inválido.' }, 400);

    // Cliente no Asaas (criado uma vez só)
    let cliente = p.asaas_cliente;
    if (!cliente) {
      const doc = String(cpf ?? '').replace(/\D/g, '');
      if (doc.length !== 11 && doc.length !== 14) return resp({ erro: 'CPF ou CNPJ inválido.' }, 400);
      cliente = (await asaas('/customers', 'POST', { name: nome || p.nome || user.email, cpfCnpj: doc, email: user.email, externalReference: user.id, notificationDisabled: false })).id;
      await adm.from('perfis').update({ asaas_cliente: cliente }).eq('id', user.id);
    }
    // Troca de plano: desliga a assinatura antiga do perfil ANTES de cancelar (para o aviso de cancelamento não rebaixar a conta) e cria outra
    if (p.asaas_assinatura) await adm.from('perfis').update({ asaas_assinatura: null }).eq('id', user.id);
    if (p.asaas_assinatura) await asaas('/subscriptions/' + p.asaas_assinatura, 'DELETE').catch(() => {});
    // Divisão automática para o influenciador que indicou
    let split;
    if (p.indicado_por) {
      const { data: ind } = await adm.from('indicadores').select('wallet_id, percentual, ativo').eq('id', p.indicado_por).single();
      if (ind?.ativo && ind.wallet_id && Number(ind.percentual) > 0) split = [{ walletId: ind.wallet_id, percentualValue: Number(ind.percentual) }];
    }
    const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
    const ass = await asaas('/subscriptions', 'POST', { customer: cliente, billingType: 'UNDEFINED', value: PRECOS[plano], nextDueDate: hoje, cycle: 'MONTHLY', description: 'Arcana Agenda - plano ' + NOMES[plano], externalReference: user.id, split });
    await adm.from('perfis').update({ asaas_assinatura: ass.id, plano_pendente: plano, assinatura_status: 'aguardando' }).eq('id', user.id);
    const pag = await asaas('/subscriptions/' + ass.id + '/payments');
    return resp({ link: pag.data?.[0]?.invoiceUrl });
  } catch (e) {
    return resp({ erro: (e as Error).message }, 400);
  }
});
