# Ligar a cobrança automática (Asaas) – modo de teste

Faça na ordem. Nada aqui custa dinheiro: o modo de teste (sandbox) não cobra de verdade.

## 1. Banco
No Supabase, abra **SQL Editor**, cole o arquivo `11-cobranca.sql` e clique em **Run**.

## 2. Guardar os segredos
No Supabase: **Edge Functions → Secrets** (ou "Manage secrets"). Adicione 4 itens:

| Nome | Valor |
|---|---|
| `ASAAS_API_KEY` | a chave de API que você gerou no sandbox do Asaas |
| `ASAAS_URL` | `https://api-sandbox.asaas.com/v3` |
| `ARCANA_SECRET_KEY` | a chave secreta do Supabase: **Project Settings → API Keys → Secret keys** (começa com `sb_secret_`). Nunca coloque no site. |
| `ASAAS_WEBHOOK_TOKEN` | uma senha longa inventada por você (ex.: 30 letras e números misturados). Anote, vai usar no passo 4. |

## 3. Criar as duas funções
No Supabase: **Edge Functions → Deploy a new function → Via Editor**.

1. Nome: `assinatura`. Apague o código de exemplo, cole todo o arquivo `funcoes/assinatura.ts` e clique em **Deploy**. Deixe a verificação de JWT **ligada**.
2. Nome: `asaas-webhook`. Cole o arquivo `funcoes/asaas-webhook.ts` e clique em **Deploy**. Depois, nos detalhes da função, **desligue** "Enforce JWT verification" (o Asaas não tem login; quem protege é o token do passo 2).

## 4. Avisar o Arcana quando alguém pagar (webhook)
No sandbox do Asaas: **Integrações → Webhooks → Adicionar**.
- URL: `https://grktdxismlxcegvwqkdk.supabase.co/functions/v1/asaas-webhook`
- Token de autenticação: a mesma senha do `ASAAS_WEBHOOK_TOKEN`
- Eventos: marque os de **Cobranças** (criada, confirmada, recebida, vencida, estornada e contestação/chargeback) e os de **Assinaturas** (removida e inativada)
- Ative e salve.

## 5. Testar
Na prévia, vá em **Configurações → Plano**, clique em **Assinar Caminho**, digite um CPF de teste e clique em **Pagar agora**. Na página do Asaas, pague com cartão de teste (o sandbox mostra cartões de teste). Em alguns segundos o plano muda sozinho.

## Divisão automática para influenciadores
Cada influenciador cria conta no Asaas e te passa o **walletId** (fica em Integrações / Minha conta). No Admin → Indicações, clique em **Colocar carteira** e cole. As próximas assinaturas de quem ele indicou já dividem sozinhas.
