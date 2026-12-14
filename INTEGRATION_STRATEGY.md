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
