# Registro de produtos ARCANA

| Produto | Status | Responsável | Endereço atual | Observações |
|---|---|---|---|---|
| ARCANA (site-mãe) | Prévia | Claude Code | visual.arcana-agenda.pages.dev/marca.html | Domínio definitivo a decidir |
| ARCANA Agenda | Publicado (v15) + prévia (v36) | Claude Code | arcana-agenda.pages.dev · visual.arcana-agenda.pages.dev | Supabase + Cloudflare Pages + Asaas (teste) |
| ARCANA Collectibles | Em desenvolvimento | Codex | — | Next.js/TS/Supabase; sem NFT; MVP sem dinheiro real |
| ARCANA Tarot | Planejado | — | — | 78 cartas autorais, digital e físico |
| ARCANA Oracles | Planejado | — | — | Oráculos autorais |
| ARCANA Library | Planejado | — | — | Enciclopédia; separar história, arte e crença |
| ARCANA Physical | Planejado | — | — | Baralhos, cartas, livros, impressões |
| ARCANA Games | Planejado | — | — | Jogos com universos autorais |
| ARCANA Studio | Planejado | — | — | Produção criativa e tecnológica |

## ARCANA Agenda — responsabilidades
Agenda, clientes, serviços, mensagens, financeiro, ferramentas espirituais e assinatura do profissional. **Não** guarda dados de colecionadores.

## Stack do Agenda e do site-mãe
HTML/CSS/JS sem framework (SPA com rotas `#/`), Supabase (Auth, Postgres com RLS, Edge Functions), Cloudflare Pages (`sh build.sh` → `dist`), Asaas (cobrança). Não migrar só para uniformizar com o Collectibles.
