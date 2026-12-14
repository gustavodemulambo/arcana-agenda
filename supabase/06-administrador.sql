-- Arcana Agenda · Etapa 8: transforma a SUA conta em administradora.
-- Troque SEU_EMAIL_AQUI pelo e-mail com que você entra no site (mantenha as aspas) e clique em Run.
update perfis set admin = true
where id = (select id from auth.users where email = 'SEU_EMAIL_AQUI');
-- Deve aparecer "1 row affected" (1 linha alterada). Se aparecer 0, o e-mail está diferente do cadastrado.
