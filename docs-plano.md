# Arcana Agenda: Etapa 1, plano e desenho das telas

Status: **aguardando sua aprovação**. Nenhum código foi escrito ainda.

## 1. Como o sistema vai funcionar (em palavras simples)
- **Site** (o que a pessoa vê): publicado de graça no Cloudflare Pages.
- **Login e banco de dados**: Supabase, plano gratuito. Cada profissional só enxerga os próprios dados (Row Level Security), testado com duas contas.
- **Código**: repositório privado no GitHub, criado só para este projeto.
- **WhatsApp**: o sistema só abre o WhatsApp com o texto pronto (link oficial `wa.me`). Nada de robô.
- **Voz**: reconhecimento de voz do próprio navegador (grátis). Se o navegador não tiver, segue por texto.
- Tudo em português, reais (R$) e horário de São Paulo.

Custo previsto: **R$ 0**. Se algo puder gerar custo, aviso antes.

## 2. Mapa das telas
**Públicas (sem login)**
1. Entrada (apresentação curta + botões Entrar / Criar conta)
2. Criar conta
3. Entrar
4. Esqueci minha senha / nova senha
5. Aceite das regras (link individual e secreto, só mostra as regras e "Li e aceito")
6. Termos de Uso e Política de Privacidade (rascunhos)
7. Link de agendamento (opcional, desligado por padrão)

**Área do profissional (com login)**
8. Assistente de configuração (primeiro acesso, uma pergunta por vez)
9. Hoje (tela inicial)
10. Agenda (dia, semana, mês)
11. Novo atendimento / detalhe do atendimento
12. Imprevisto (desativar um dia e remarcar)
13. Clientes (lista) e Ficha do cliente
14. Serviços
15. Mensagens (modelos editáveis)
16. Financeiro
17. Configurações (horários, pagamentos/Pix, tema claro/escuro, exportar dados, excluir conta)

**Administrador (só você)**
18. Painel do administrador: lista de usuários e plano de cada um. Não mostra clientes nem anotações.

## 3. Navegação
- **Computador**: menu lateral fixo à esquerda (Hoje, Agenda, Clientes, Serviços, Mensagens, Financeiro, Configurações).
- **Celular**: barra embaixo com 4 botões (Hoje, Agenda, Clientes, Mais) e um botão grande "+" para marcar atendimento.

## 4. Dados que vamos guardar (tabelas)
| Tabela | O que guarda |
|---|---|
| perfis | nome, telefone, chave Pix, plano, tema |
| servicos | nome, valor, duração, regras, ativo |
| horarios_semanais | dia da semana, início, fim |
| bloqueios | dia ou horário bloqueado, motivo |
| clientes | nome, WhatsApp, anotações privadas |
| atendimentos | cliente, serviço, data/hora, status, pago/pendente, forma de pagamento |
| modelos_mensagem | confirmação, lembrete, remarcação |
| aceites | link secreto, data/hora, texto exato aceito |
| pedidos_agendamento | pedidos do link público (opcional) |

Regras importantes no servidor: impedir dois clientes no mesmo horário e conferir o limite de contatos do plano.

## 5. Planos (valores de teste)
- A, R$ 29,90: até 50 contatos; agenda, serviços e mensagens.
- B, R$ 59,90: até 300 contatos; + link de agendamento e financeiro.
- C, R$ 119,90: ilimitado, tudo.
Você libera o plano manualmente no painel de administrador.

## 6. Visual
Fundo escuro roxo profundo, detalhes em dourado, letras grandes e legíveis, botões grandes. Tema claro opcional (creme com roxo). Veja o arquivo **Etapa 1 - Telas.html** (abra com duplo clique).

## 7. Próximas etapas
2 Visual e navegação → 3 Login, banco e segurança → 4 Serviços e clientes → 5 Agenda e imprevistos → 6 Mensagens, aceite e "Hoje" → 7 Assistente com voz → 8 Financeiro, planos e admin → 9 Link de agendamento → 10 Testes e publicação.

## Como você confere esta etapa
1. Leia este plano.
2. Abra "Etapa 1 - Telas.html" no navegador e passe pelas telas (botões no topo).
3. Me responda "ok" ou diga o que quer mudar.
