# Status de desenvolvimento (atualizado 14/12/2026)

## ARCANA Agenda
- **Oficial:** v15 em `arcana-agenda.pages.dev` (branch `main`, publica sozinho).
- **Prévia:** v42 na branch `visual` (`visual.arcana-agenda.pages.dev`). Aguardando ok do fundador para publicar.
- SQL do Supabase: `supabase/01` a `16` (o fundador roda manualmente no SQL Editor).
- Edge Functions: `assinatura` e `asaas-webhook` **Asaas em produção ativo** desde 14/12/2026 (teste real com Pix de R$ 10: pagamento, webhook, histórico e cancelamento ok; estorno parcial por falta de saldo). Segredos ficam só nos Secrets do Supabase.

### Pendências e riscos
- Termos e Privacidade são rascunho: precisam de revisão jurídica, CNPJ e contato.
- Ficha espiritual e anotações podem conter dados sensíveis (LGPD): manter RLS, avaliar consentimento explícito.
- Asaas em produção: conta real e decisão do tipo de conta.
- Asaas (v38): histórico de pagamentos com proteção contra aviso repetido, estorno/contestação e cancelamento direto no Asaas tratados, 7 dias de prazo no atraso (16-pagamentos.sql). Testado em produção.
- Não presumir que é preciso CNPJ: confirmar com o Asaas.
- Preços dos planos estão duplicados em `app.js` e nas Edge Functions (mudar nos dois).
- Visual: v37 adotou Cormorant + IBM Plex Sans e telas de trabalho sóbrias.

## Site-mãe ARCANA
- `marca.html` (prévia). Seções: abertura, essência, Projeto 1 (Agenda), roadmap com os produtos do ecossistema.
- Falta: páginas Sobre/Novidades/Contato, versão em inglês, SEO, domínio.

## ARCANA Collectibles
- Responsabilidade do Codex. Claude Code não altera. MVP sem dinheiro real; a visão comercial de longo prazo (venda, pacotes, marketplace, comissões, revenda/recompra condicionada) está preservada no PRODUCT_REGISTRY.md. Status conforme ECOSYSTEM_ROADMAP.md.
