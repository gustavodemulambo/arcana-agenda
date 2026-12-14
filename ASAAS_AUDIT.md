# Auditoria da integração Asaas (sandbox)

Arquivos: `supabase/funcoes/assinatura.ts` e `supabase/funcoes/asaas-webhook.ts`.

## O que está bom
- Chave secreta só nos Secrets do Supabase. Nada no site nem no GitHub.
- O webhook exige o token `asaas-access-token`.
- O webhook sempre responde 200, então a fila do Asaas não trava.
- Split para o influenciador só acontece quando ele está ativo, com carteira e com percentual.
- A cortesia não é rebaixada por atraso.
- Teste ponta a ponta no sandbox: pago → plano Reino.

## Feito na v38 (prévia, falta testar no sandbox)
- Itens 1, 2, 3, 4 e 5: tabela `asaas_eventos` (histórico + aviso repetido ignorado), estorno/contestação e cancelamento pelo Asaas voltam ao plano Semente, **7 dias de prazo** no atraso (rotina diária no banco), aba **Pagamentos** no Admin.
- Item 6 parcial: na troca de plano, o perfil é desligado da assinatura antiga antes de cancelar, para o aviso de cancelamento não rebaixar a conta.

## Riscos e correções antes de cobrar de verdade
| # | Ponto | Risco | Correção proposta |
|---|---|---|---|
| 1 | Idempotência | O Asaas pode reenviar o mesmo evento. Hoje os updates são quase todos repetíveis, mas não há registro. | Tabela `asaas_eventos` (id do evento único). Ignorar repetidos. |
| 2 | Conciliação | Não existe histórico de pagamentos no banco. | Gravar cada evento (valor, status, data) na mesma tabela. Relatório no Admin. |
| 3 | Estorno/chargeback | `PAYMENT_REFUNDED` e `PAYMENT_CHARGEBACK_*` são ignorados. Quem estorna continua no plano pago. | Tratar e voltar ao plano Semente. |
| 4 | Cancelamento pelo Asaas | `SUBSCRIPTION_DELETED` e `PAYMENT_DELETED` são ignorados. | Tratar e sincronizar o status. |
| 5 | Inadimplência | Um dia de atraso já rebaixa o plano e zera o tempo de casa. | Carência (ex.: 5 dias) antes de rebaixar, a decidir. |
| 6 | Troca de plano | Cancela a assinatura antiga antes de a nova ser paga. | Manter o plano atual até a nova ser confirmada (já é parcial via `plano_pendente`). |
| 7 | Desconto | Se o PUT do desconto falhar, nada avisa. | Registrar a falha no log e mostrar no Admin. |
| 8 | Preços duplicados | Preços estão em app.js e nas 2 funções. | Tabela única `precos` no banco. |
| 9 | Token | Comparação simples de texto. | Comparação em tempo constante (baixo risco). |
| 10 | Contrato | Termos ainda não falam de renovação, cancelamento e reembolso. | Incluir nos Termos antes do lançamento. |

## Separação de cobranças
A assinatura da ARCANA (profissional paga a ARCANA) fica totalmente separada de qualquer cobrança futura dos atendimentos (cliente paga o profissional). São contas, tabelas e funções diferentes.

## Tipo de conta
Não presumir que é preciso CNPJ: confirmar com o Asaas as regras para conta PF, split e subcontas antes de decidir.
