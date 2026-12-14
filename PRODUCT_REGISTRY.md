# Registro de produtos ARCANA

| Produto | Status | Responsável | Endereço atual | Observações |
|---|---|---|---|---|
| ARCANA (site-mãe) | Prévia | Claude Code | visual.arcana-agenda.pages.dev/marca.html | Domínio definitivo a decidir |
| ARCANA Agenda | Publicado (v15) + prévia (v38) | Claude Code | arcana-agenda.pages.dev · visual.arcana-agenda.pages.dev | Supabase + Cloudflare Pages + Asaas (teste) |
| ARCANA Collectibles | Em desenvolvimento | Codex | — | Next.js/TS/Supabase; MVP sem NFT e sem dinheiro real; visão comercial de longo prazo preservada |
| ARCANA Tarot | Planejado | — | — | 78 cartas autorais, digital e físico |
| ARCANA Oracles | Planejado | — | — | Oráculos autorais |
| ARCANA Library | Planejado | — | — | Enciclopédia; separar história, arte e crença |
| ARCANA Physical | Planejado | — | — | Baralhos, cartas, livros, impressões |
| ARCANA Games | Planejado | — | — | Jogos com universos autorais |
| ARCANA Studio | Planejado | — | — | Produção criativa e tecnológica |

## Modelos de receita por produto
Legenda: **Grátis** · **Pago** · **MVP** (já no primeiro lançamento) · **Futuro** (comercial planejado) · **Validar** (depende de análise jurídica, financeira e regulatória). Nenhum item é gratuito para sempre sem autorização do fundador.

| Produto | Grátis | Pago | MVP | Futuro | Validar |
|---|---|---|---|---|---|
| Agenda | Plano Semente (fase atual) | Planos Caminho e Reino (assinatura mensal) | Assinatura via Asaas, indicação com comissão, metas com desconto | WhatsApp API no Reino, extras pagos | Cobrança dos atendimentos dos profissionais com taxa ARCANA (subcontas) |
| Collectibles | Exploração do catálogo (fase de testes) | — | Catálogo e conta, sem dinheiro real | Venda de cartas digitais, pacotes pagos, edições especiais, marketplace, troca entre colecionadores, comissão sobre transações | Revenda por dinheiro real e recompra pela plataforma; pacotes aleatórios pagos |
| Games | — | — | — | Venda de jogos, expansões, itens digitais, passes, conteúdos exclusivos | Itens com valor real ou aleatórios pagos |
| Tarot | — | — | — | Baralhos digitais, leituras e conteúdos premium | — |
| Oracles | — | — | — | Oráculos digitais e conteúdos premium | — |
| Library | Parte do acervo (a definir) | — | — | Assinatura de conteúdo, cursos, e-books | — |
| Physical | — | — | — | Venda de baralhos, cartas, livros e impressões | Logística, impostos e garantias |
| Studio | — | — | — | Serviços criativos e licenciamento | Contratos e direitos autorais |

## ARCANA Agenda — responsabilidades
Agenda, clientes, serviços, mensagens, financeiro, ferramentas espirituais e assinatura do profissional. **Não** guarda dados de colecionadores.

## Stack do Agenda e do site-mãe
HTML/CSS/JS sem framework (SPA com rotas `#/`), Supabase (Auth, Postgres com RLS, Edge Functions), Cloudflare Pages (`sh build.sh` → `dist`), Asaas (cobrança). Não migrar só para uniformizar com o Collectibles.
