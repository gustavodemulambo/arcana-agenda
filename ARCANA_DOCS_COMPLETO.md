# ARCANA · documentação completa

Gerado automaticamente por gerar-docs.sh a partir dos arquivos oficiais. Não edite aqui.

---

<!-- arquivo: ARCANA_MASTER_CONTEXT.md -->

# ARCANA — Contexto mestre do ecossistema

> Documento de referência para todos os agentes (ChatGPT, Codex, Claude Code). Resumo fiel do documento-mestre enviado pelo fundador em 14/12/2026. Em caso de dúvida, o fundador decide.

## Visão
ARCANA é uma marca de **tecnologia, arte, cultura e espiritualidade**. Objetivo: um ecossistema de produtos digitais e físicos para quem se interessa por espiritualidade, ocultismo, mitologia, simbolismo, colecionismo e experiências culturais. A ARCANA **não** deve ser apresentada só como plataforma de tarot, loja de cartas ou sistema de agendamento: esses são produtos de uma marca maior.

## Produtos (detalhes em PRODUCT_REGISTRY.md)
- **ARCANA** (site-mãe institucional)
- **ARCANA Agenda**: SaaS para profissionais da espiritualidade (Claude Code)
- **ARCANA Collectibles**: cartas colecionáveis digitais (Codex)
- **ARCANA Tarot, Oracles, Library, Physical, Games, Studio**: planejados

## Regras que valem para todos
- Não inventar informações, não prometer resultados espirituais, não fazer diagnósticos.
- Dados de crença religiosa e saúde podem ser **dados sensíveis (LGPD)**: proteger e isolar.
- Dados de clientes do Agenda **não** se misturam com dados de colecionadores.
- Colecionáveis: MVP sem NFT/blockchain/cripto e sem promessa de valorização. Operações financeiras ficam fora do MVP, mas **continuam no planejamento comercial** (ver abaixo).
- Produtos futuros aparecem como **planejados, sem datas**; nada simulado como se estivesse à venda.

## Visão comercial (decisão do fundador, 14/12/2026)
A ARCANA é um ecossistema **empresarial e comercial**. Todos os produtos podem ter modelos próprios de receita; a receita não fica restrita à Agenda. Gratuidade em fases de desenvolvimento ou teste **não** é obrigação permanente, e nenhum produto é "permanentemente gratuito" sem autorização expressa do fundador. Possibilidades comerciais não são excluídas dos documentos só por estarem fora do MVP. Esta visão **não autoriza** ativar operações financeiras ainda não validadas.

Toda funcionalidade é classificada em uma destas categorias (ver PRODUCT_REGISTRY.md):
- **Gratuita** · **Paga** · **No MVP** · **Comercial futura** · **Condicionada à validação jurídica/regulatória**
- Não comprar domínios, contratar serviços ou publicar sem autorização do fundador.
- Claude Code **não mexe** no projeto de colecionáveis sem autorização explícita.
- Nunca registrar senhas, tokens, chaves ou dados pessoais de clientes em documentos.

## Papéis dos agentes
| Agente | Responsabilidade |
|---|---|
| ChatGPT | Estratégia, roadmap, arquitetura conceitual, revisão |
| Codex | ARCANA Collectibles |
| Claude Code | Site-mãe e ARCANA Agenda |

## Documentos
- [ECOSYSTEM_ROADMAP.md](ECOSYSTEM_ROADMAP.md) · [PRODUCT_REGISTRY.md](PRODUCT_REGISTRY.md) · [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md)
- [INTEGRATION_STRATEGY.md](INTEGRATION_STRATEGY.md) · [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md) · [CLAUDE.md](CLAUDE.md) · [AGENTS.md](AGENTS.md)

---

<!-- arquivo: DECISION_LOG.md -->

# DECISION_LOG · decisões estratégicas e de arquitetura

Formato: data · decisão · quem decidiu.

- 14/12/2026 · ARCANA é a marca-mãe. A Agenda é o Projeto 1 · Fundador
- 14/12/2026 · Fontes institucionais: Cormorant Garamond (títulos) e IBM Plex Sans (texto), com variações por produto · Fundador/ChatGPT
- 14/12/2026 · Agenda mais sóbria nas telas de trabalho · Fundador/ChatGPT
- 14/12/2026 · Agenda é a candidata ao primeiro produto de receita recorrente · Fundador/ChatGPT
- 14/12/2026 · Cobrança da assinatura ARCANA separada da cobrança dos atendimentos · Fundador/ChatGPT
- 14/12/2026 · Asaas como provedor. Validar a auditoria antes de pagamentos reais. Não presumir CNPJ · Fundador/ChatGPT
- 14/12/2026 · Não criar infraestrutura financeira própria; usar provedores autorizados · Fundador/ChatGPT
- 14/12/2026 · Sem servidor MCP próprio por agora. A documentação compartilhada é a fonte central · Fundador/ChatGPT
- 14/12/2026 · **Visão comercial:** ARCANA é ecossistema empresarial e comercial; todos os produtos podem ter receita própria (Collectibles: venda, pacotes, edições, marketplace, comissões, revenda/recompra condicionada; Games: jogos, expansões, itens, passes). Gratuidade em teste não é permanente; nada é gratuito para sempre sem autorização. Classificar funções em grátis/pago/MVP/futuro/condicionado à validação. Não autoriza ativar operações financeiras não validadas · Fundador
- 14/12/2026 · Atraso no pagamento da Agenda: 7 dias de prazo antes de voltar ao plano Semente · Fundador
- 14/12/2026 · Collectibles segue o roadmap próprio de 27 fases (Codex). Claude não altera · Fundador
- 14/12/2026 · Dados da Agenda isolados dos outros produtos · Fundador/ChatGPT
- 14/12/2026 · Lembrete WhatsApp: versão grátis (wa.me) agora, API oficial no futuro · Fundador
- 14/12/2026 · Metas: 20 atendimentos/mês = 10% (15% para indicados) + 5% a cada 6 meses até 15%, teto 25% · Fundador

---

<!-- arquivo: AGENT_HANDOFF.md -->

# AGENT_HANDOFF · passagem entre Claude Code, Codex e ChatGPT

Cada agente adiciona uma entrada no topo ao terminar uma entrega.

## 14/12/2026 · Claude Code (v38)
**Entregue:** ajustes da auditoria Asaas (histórico, aviso repetido, estorno, cancelamento, 7 dias de prazo, aba Pagamentos) e a visão comercial do fundador nos documentos (tabela de receitas por produto).
**Pendente (fundador):** rodar 16-pagamentos.sql, atualizar as 2 funções no Supabase, marcar eventos de assinatura e estorno no webhook do Asaas, testar no sandbox.
**Para o Codex:** a visão comercial do Collectibles foi registrada só nos documentos; nenhum código alterado.

## 14/12/2026 · Claude Code (Agenda + site-mãe)
**Entregue:** documentação mestre, roadmap da Agenda, status real, auditoria Asaas, checklists de segurança e de lançamento, estrutura do site-mãe, custos, este arquivo e DECISION_LOG. `ARCANA_DOCS_COMPLETO.md` agora é gerado por `sh gerar-docs.sh`. Fontes Cormorant Garamond + IBM Plex Sans e telas de trabalho mais sóbrias na prévia.
**Pendente (precisa do fundador):** ok para publicar a prévia; decisões da auditoria Asaas (carência no atraso); revisão jurídica; plano Supabase.
**Para o Codex:** nada alterado no Collectibles. A paleta e as fontes da marca são as mesmas do DESIGN_SYSTEM.md dele.
**Para o ChatGPT:** ver LAUNCH_CHECKLIST.md e ASAAS_AUDIT.md para priorizar.

---

<!-- arquivo: ECOSYSTEM_ROADMAP.md -->

# Roadmap do ecossistema ARCANA

Proposta sujeita à aprovação do fundador. **Sem datas e sem promessas comerciais públicas.** Todos os produtos podem ter receita própria (ver modelos em PRODUCT_REGISTRY.md); nada é gratuito para sempre sem autorização do fundador.

| Etapa | Foco | Estado |
|---|---|---|
| A · Fundação institucional | Identidade, site-mãe, apresentação dos produtos, documentação compartilhada | Em andamento (site-mãe em prévia, docs criados) |
| B · Primeiros produtos | ARCANA Agenda, continuar Collectibles, testes fechados | Em andamento |
| C · Consolidação comercial | Validar planos do Agenda, suporte, documentação jurídica, monitoramento, segurança | Parcial (cobrança Asaas em modo teste) |
| D · Expansão de conteúdo | Library, Tarot, Oracles (cada um com modelo de receita próprio) | Planejado |
| E · Expansão criativa e física | Physical, Games, Studio (venda de produtos, jogos, itens digitais, serviços) | Planejado |
| F · Integração do ecossistema | Identidade unificada, integrações, i18n | Planejado |
| G · Operações financeiras avançadas | Marketplace, comissões entre produtos, revenda/recompra no Collectibles | Condicionado à validação jurídica, financeira e operacional |

## Roadmap proposto para o ARCANA Agenda
**Já feito (prévia):** agenda sem conflito, clientes, serviços, mensagens WhatsApp (wa.me), aceite de regras, link de agendamento, financeiro + despesas, relatórios, mapa astral, diário de tiragens, calendário lunar, ficha espiritual, indicação/comissões, cobrança recorrente Asaas (teste), metas com desconto, lembretes (fila + véspera).

**Próximo (proposta):**
1. Publicar a prévia no oficial (após ok do fundador) e testes fechados com profissionais reais.
2. Revisão jurídica de Termos/Privacidade (CNPJ, contato, dados sensíveis).
3. Asaas em produção (conta real; confirmar com o Asaas o tipo de conta necessário).
4. Lista de espera; cancelamento/reagendamento pelo próprio cliente via link.
5. Integração com calendário externo (Google Agenda) — avaliar.
6. Secretária virtual com IA (somente com regras: não inventar, não prometer, pedir confirmação).
7. WhatsApp oficial (API Meta, pago) como extra do plano Reino, quando houver CNPJ.
8. "Gateway do Arcana": profissional cobra os próprios clientes com taxa da ARCANA (subcontas Asaas) — condicionado à validação jurídica e às regras do provedor.
9. Versão em inglês.

## Collectibles (Codex) — referência
27 fases. Visão comercial de longo prazo preservada: venda de cartas, pacotes pagos, edições especiais, marketplace, troca entre colecionadores, comissões; revenda e recompra condicionadas à validação. Último estado informado: fases 01–07 implementadas (segundo o Codex), fase 08 autorizada; nenhuma carta oficial publicada; integração Supabase e auditoria pendentes.

---

<!-- arquivo: PRODUCT_REGISTRY.md -->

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

---

<!-- arquivo: BRAND_GUIDELINES.md -->

# Identidade visual ARCANA

**Tom:** premium, sofisticado, misterioso e contemporâneo. Empresa de tecnologia e espiritualidade, **não** template de loja esotérica.

## Cores
| Nome | Uso | Referência |
|---|---|---|
| Preto obsidiana | Fundo | `#0B0814` / `#0E0A18` |
| Ouro envelhecido | Destaques, títulos | `#D9B45B` (claro `#F3E3B5`, escuro `#8A6A24`) |
| Roxo imperial | Ações, destaques | `#6A45E0` |
| Vinho profundo | Acento (a introduzir) | sugestão `#5A1730` |
| Marfim | Texto e modo claro | `#F4EEE2` |
| Prata metálica | Acento (a introduzir) | sugestão `#C9CCD6` |

## Tipografia
- Títulos: **Cormorant Garamond** (usar números alinhados: `font-variant-numeric: lining-nums`).
- Texto: **IBM Plex Sans** (institucional, decidido em 14/12/2026). Produtos podem ter variações próprias.

## Elementos
Simbologia celestial, geometria orbital (mandalas, órbitas), iluminação cinematográfica, céu em vídeo, ornamentos discretos.

## Regras por produto
- **Site-mãe:** pode ser cinematográfico e animado.
- **Agenda (ferramenta de trabalho):** estética da marca com **interface clara, organizada e acessível**. Evitar excesso de ornamento; respeitar `prefers-reduced-motion`; contraste legível.
- Cada produto pode ter identidade própria, mantendo a assinatura ARCANA (estrela de 4 pontas, ouro, Cormorant).

---

<!-- arquivo: BRAND_SITE_STRUCTURE.md -->

# Estrutura atual do site-mãe (marca.html)

Arquivo único (HTML + CSS + JS inline), publicado junto com a Agenda na prévia: `visual.arcana-agenda.pages.dev/marca.html`.

## Seções atuais
1. **Topo:** vídeo do céu, mandala girando, título ARCANA letra por letra, frase "Tecnologia · arte · cultura · espiritualidade".
2. **Manifesto:** ARCANA como empresa de tecnologia, arte e inovação voltada à espiritualidade.
3. **Produtos/Roadmap** (array `ROADMAP` no script): Agenda (disponível), Collectibles (em desenvolvimento), Library, Tarot, Oracles, Physical, Games, Studio (futuros, sem datas).
4. **Chamada para a Agenda** e rodapé.

## Estrutura proposta (aprovada como direção)
Sobre · Ecossistema · Produtos · Novidades · Contato · versão EN. Futuro: domínio próprio com subdomínios por produto (só com autorização).

## Regras
- Agenda só ganha destaque comercial quando estiver no ar para venda.
- Demais produtos: "futuro", sem datas e sem promessas.

---

<!-- arquivo: INTEGRATION_STRATEGY.md -->

# Estratégia de integração

## Endereços (proposta, domínio a decidir pelo fundador)
- `dominio` → site-mãe · `agenda.dominio` → ARCANA Agenda · `colecao.dominio` → Collectibles · `tarot.` / `library.` no futuro.
- Hoje: Agenda em `arcana-agenda.pages.dev`; site-mãe em `/marca.html` da prévia. Mudar quando houver domínio.

## Princípios
1. **Aplicações separadas**, sem acoplamento: cada uma com seu repositório, deploy e banco (ou schema) próprio.
2. **Dados isolados:** clientes do Agenda (dados possivelmente sensíveis) nunca se misturam com colecionadores.
3. **Login unificado só depois de avaliação** de segurança, privacidade e compatibilidade (Agenda usa Supabase Auth; Collectibles também — facilita no futuro, mas não implementar agora).
4. **Navegação integrada:** links do site-mãe para cada produto; cada produto com link de volta para a marca.
5. **Pagamentos:** Agenda usa Asaas (assinatura + split para influenciadores). Collectibles sem dinheiro real no MVP.

## Oportunidades futuras
- Conta ARCANA única (SSO) para quem usa mais de um produto.
- Library alimentando conteúdo do Tarot, Oracles e do diário de tiragens do Agenda (somente conteúdo público, nunca dados de clientes).
- Benefício cruzado: assinantes do Agenda ganham pacotes gratuitos no Collectibles (sem valor financeiro).
- Newsletter/novidades no site-mãe.

---

<!-- arquivo: DEVELOPMENT_STATUS.md -->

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

---

<!-- arquivo: AGENDA_ROADMAP.md -->

# ARCANA Agenda · Roadmap detalhado

Sem datas. Cada etapa só começa depois do ok do fundador.

## Fase A · Prévia aprovada → oficial
1. Revisão final da prévia (visual sóbrio, fontes institucionais).
2. Publicar a branch `visual` na `main`, mas só com o ok explícito.

## Fase B · Pronto para cobrar (ver LAUNCH_CHECKLIST.md)
1. Corrigir os pontos da auditoria Asaas (ASAAS_AUDIT.md): registro de eventos, idempotência, estorno, cancelamento e carência no atraso.
2. Termos de Uso e Política de Privacidade revisados por profissional, com CNPJ/contato.
3. Confirmar com o Asaas as condições de conta (PF x PJ), sem presumir.
4. Plano Supabase adequado (o gratuito pausa por inatividade e não tem backup diário).
5. Ativar Asaas em produção, com nova chave e novo webhook.

## Fase C · Lançamento
1. Influenciadores com cortesia + código de indicação.
2. Página pública como porta de entrada; destaque no site-mãe.
3. Acompanhar métricas: cadastros, conversão para pago, cancelamentos.

## Fase D · Depois do lançamento (a confirmar)
- Lembrete por WhatsApp via API oficial (plano Reino, custo por mensagem, exige empresa).
- Cobrança dos atendimentos dos profissionais por provedor autorizado (subcontas), **separada** da assinatura ARCANA.
- Versão em inglês.
- Integrações com outros produtos ARCANA (conta única), mantendo os dados da Agenda isolados.

---

<!-- arquivo: AGENDA_STATUS.md -->

# ARCANA Agenda · Status real das funcionalidades

Legenda: ✅ funcionando e aprovado pelo fundador · 🧪 só no sandbox/prévia · ⏳ não feito

| Funcionalidade | Status | Onde |
|---|---|---|
| Cadastro, login, recuperação de senha | ✅ oficial | Supabase Auth |
| Clientes, serviços, agenda, horários, bloqueios | ✅ oficial | app.js |
| Atendimentos e financeiro | ✅ oficial | planos Caminho/Reino |
| Link público de agendamento | ✅ oficial | #/agendar/SLUG |
| Painel do administrador | ✅ oficial | sou_admin() |
| Despesas mensais | ✅ prévia | 08-despesas.sql |
| Mapa astral | ✅ prévia | mapa.js |
| Indicação e comissões | ✅ prévia | 09-indicacao.sql |
| Diário de tiragens | ✅ prévia | diario.js |
| Calendário lunar | ✅ prévia | calendario.js |
| Relatórios | ✅ prévia | relatorios.js |
| Ficha espiritual | ✅ prévia | ficha.js |
| Lembrete WhatsApp grátis (wa.me) | ✅ prévia | tela Hoje |
| Metas com desconto | 🧪 prévia + sandbox | 13-metas.sql |
| Assinatura Asaas | ✅ produção (testada com Pix real) | funções assinatura / asaas-webhook |
| Página pública e site-mãe | ✅ prévia | landing.js, marca.html |
| Split influenciador em produção | ⏳ falta carteira real de cada influenciador | |
| Termos revisados juridicamente | ⏳ rascunho | |
| WhatsApp API oficial | ⏳ futuro | |
| Cobrança dos atendimentos (gateway) | ⏳ futuro | provedor autorizado |

Oficial = https://arcana-agenda.pages.dev (v42). Prévia = https://visual.arcana-agenda.pages.dev.

---

<!-- arquivo: LAUNCH_CHECKLIST.md -->

# Checklist de lançamento comercial da Agenda

## Obrigatório (bloqueia o lançamento)
- [ ] Ok do fundador para publicar a prévia no oficial.
- [ ] Correções da auditoria Asaas (ASAAS_AUDIT.md, itens 1 a 7).
- [ ] Termos e Privacidade revisados por profissional.
- [ ] Exportar/apagar dados (LGPD).
- [ ] Confirmar tipo de conta no Asaas e ativar produção (chave nova, `ASAAS_URL=https://api.asaas.com/v3`, webhook novo).
- [ ] Teste real com valor baixo: assinar, pagar, cancelar, estornar.
- [ ] Plano Supabase decidido (o gratuito pausa e não tem backup).
- [ ] E-mail de contato/suporte oficial.

## Recomendado
- [ ] Domínio próprio (só com autorização, gera custo).
- [ ] E-mails de autenticação com remetente próprio (o gratuito do Supabase tem limite baixo de envios por hora).
- [ ] Página de preços clara e FAQ.
- [ ] Lista dos primeiros influenciadores com cortesia + código.
- [ ] Monitorar erros das funções no painel do Supabase.

## Depois
- [ ] Versão em inglês.
- [ ] WhatsApp API oficial.
- [ ] Cobrança dos atendimentos via provedor autorizado.

---

<!-- arquivo: ASAAS_AUDIT.md -->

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

---

<!-- arquivo: SECURITY_PRIVACY_CHECKLIST.md -->

# Checklist de segurança e privacidade (LGPD)

## Já feito
- [x] RLS ligado em todas as tabelas. Cada profissional só vê os próprios dados.
- [x] Chaves secretas só em Secrets do Supabase. Só a chave publicável está no site.
- [x] Cabeçalhos de segurança (`_headers`): CSP, HSTS, X-Frame-Options, nosniff.
- [x] Admin protegido por `sou_admin()` no banco, não só na tela.
- [x] Webhook com token.
- [x] Aceite de Termos e Privacidade no cadastro.
- [x] Dados da Agenda isolados dos outros produtos ARCANA.

## Falta antes do lançamento
- [ ] Revisão jurídica dos Termos e da Privacidade (controlador, CNPJ/contato, encarregado/DPO).
- [ ] Botão "baixar meus dados" e "apagar minha conta" (direitos do titular).
- [ ] Prazo de guarda e exclusão dos dados de clientes finais.
- [ ] Ficha espiritual = dado sensível (religião): consentimento claro do cliente final e aviso ao profissional.
- [ ] Backup diário (plano pago do Supabase ou exportação agendada).
- [ ] Senha mínima mais forte e proteção contra senhas vazadas (opção no Supabase Auth).
- [ ] Limite de tentativas no link público de agendamento (anti-spam).
- [ ] Itens 1 a 9 do ASAAS_AUDIT.md.
- [ ] Revisar quem tem acesso ao painel do Supabase, Cloudflare, GitHub e Asaas (verificação em 2 etapas em todos).

---

<!-- arquivo: OPERATING_COSTS.md -->

# Estimativa de custos operacionais

Valores aproximados. Conferir sempre nas páginas oficiais antes de decidir. Nada é contratado sem autorização.

| Serviço | Hoje | Quando cresce |
|---|---|---|
| Cloudflare Pages (site) | R$ 0 | Continua grátis para site estático |
| GitHub (código) | R$ 0 | R$ 0 |
| Supabase (banco, login, funções) | R$ 0 (plano Free: pausa após ~7 dias sem uso, sem backup diário, limite de 500 MB) | Plano Pro ≈ US$ 25/mês (~R$ 150), recomendado no lançamento |
| Asaas (cobrança) | R$ 0 de mensalidade | Taxa por cobrança paga (cartão: % + valor fixo; Pix/boleto: valor fixo). Tabela: asaas.com/precos-e-taxas |
| Domínio .com.br | — | ≈ R$ 40/ano (opcional) |
| E-mail transacional (Resend/Brevo) | — | Grátis até um limite mensal |
| WhatsApp API oficial | — | Cobrança por conversa (futuro, Reino) |
| Revisão jurídica e contador | — | Pontual, a orçar |

## Conta de exemplo
100 assinantes no Caminho (R$ 59,90) ≈ R$ 5.990/mês. Custos fixos ≈ R$ 150 (Supabase Pro) + taxas do Asaas por cobrança + comissão de influenciadores (quando houver).

---

<!-- arquivo: AGENTS.md -->

# AGENTS.md — contexto para agentes de IA

Este repositório contém o **ARCANA Agenda** e, por enquanto, o **site-mãe ARCANA** (`marca.html`).

Leia primeiro: [ARCANA_MASTER_CONTEXT.md](ARCANA_MASTER_CONTEXT.md), depois [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md).

Regras rápidas:
- Fundador não é programador: explicações em português simples.
- Uma entrega por vez; mostrar na prévia (branch `visual`) e esperar o "ok" antes de publicar na `main`.
- Só serviços gratuitos; avisar antes de qualquer custo.
- Nunca colocar chaves secretas no site ou no GitHub. A chave publishable do Supabase em `config.js` é pública por natureza.
- Não alterar o projeto Collectibles (Codex).

---

<!-- arquivo: CLAUDE.md -->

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
