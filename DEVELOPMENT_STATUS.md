# Status de desenvolvimento (atualizado 14/12/2026)

## ARCANA Agenda
- **Oficial:** v15 em `arcana-agenda.pages.dev` (branch `main`, publica sozinho).
- **Prévia:** v36 na branch `visual` (`visual.arcana-agenda.pages.dev`). Aguardando ok do fundador para publicar.
- SQL do Supabase: `supabase/01` a `15` (o fundador roda manualmente no SQL Editor).
- Edge Functions: `assinatura` e `asaas-webhook` (Asaas em **sandbox**). Segredos ficam só nos Secrets do Supabase.

### Pendências e riscos
- Termos e Privacidade são rascunho: precisam de revisão jurídica, CNPJ e contato.
- Ficha espiritual e anotações podem conter dados sensíveis (LGPD): manter RLS, avaliar consentimento explícito.
- Asaas em produção: conta real; subcontas (gateway) provavelmente exigem CNPJ. MEI não cobre atividade de software.
- Preços dos planos estão duplicados em `app.js` e nas Edge Functions (mudar nos dois).
- Visual do Agenda é ornamentado (vídeo, constelações): conferir com a diretriz de "ferramenta profissional e acessível".

## Site-mãe ARCANA
- `marca.html` (prévia). Seções: abertura, essência, Projeto 1 (Agenda), roadmap com os produtos do ecossistema.
- Falta: páginas Sobre/Novidades/Contato, versão em inglês, SEO, domínio.

## ARCANA Collectibles
- Responsabilidade do Codex. Claude Code não altera. Status conforme ECOSYSTEM_ROADMAP.md.
