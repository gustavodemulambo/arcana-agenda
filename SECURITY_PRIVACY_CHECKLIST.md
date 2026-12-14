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
