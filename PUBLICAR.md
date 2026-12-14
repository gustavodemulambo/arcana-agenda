# Como publicar no Cloudflare Pages (grátis)
1. https://dash.cloudflare.com/sign-up → crie a conta (plano Free).
2. Menu: Workers & Pages → Create → aba Pages → Connect to Git → autorize o GitHub → escolha arcana-agenda.
3. Configuração: Framework preset = None; Build command = sh build.sh; Build output directory = dist. Save and Deploy.
4. Endereço final: https://arcana-agenda.pages.dev (ou parecido).
5. Supabase → Authentication → URL Configuration: Site URL = o endereço acima; em Redirect URLs adicione o endereço acima seguido de /**.
Cada novo envio para o GitHub publica sozinho.
