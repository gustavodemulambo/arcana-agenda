# CLAUDE.md — instruções de desenvolvimento

Veja [AGENTS.md](AGENTS.md) e [ARCANA_MASTER_CONTEXT.md](ARCANA_MASTER_CONTEXT.md).

## Como o projeto funciona
- SPA sem framework: `index.html` + `app.js` (núcleo, rotas `#/rota/extra`) + módulos (`mapa.js`, `diario.js`, `calendario.js`, `relatorios.js`, `ficha.js`, `painel.js`, `cosmos.js`, `landing.js`). Site-mãe: `marca.html`.
- A cada entrega: subir `VERSAO` no topo do `app.js` **e** o `?v=` no `index.html`.
- Novo arquivo do site → incluir em `build.sh` (o Cloudflare só publica o que está lá).
- Banco: novo arquivo numerado em `supabase/NN-nome.sql`, idempotente, com RLS. O fundador roda no SQL Editor.
- Recursos por plano: flags em `PLANOS` (topo do `app.js`).
- Não usar `alert/confirm/prompt` nem `input type=date/time`: usar `aviso()`, `confirmar()`, `pedirTexto()`, `campoDia()`, `normDia()`, `normHora()`.
- Testar com puppeteer-core e um cliente Supabase falso antes de entregar (desktop e celular).
- Branch `visual` = prévia. `main` = oficial (só com ok explícito do fundador).
