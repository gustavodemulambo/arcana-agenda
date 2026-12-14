-- Arcana Agenda · correção: libera o acesso do site às tabelas.
-- A segurança continua garantida pelo Row Level Security (cada um vê só o seu).
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on servicos, horarios_semanais, bloqueios, clientes,
  atendimentos, modelos_mensagem, aceites to authenticated;
grant select on perfis to authenticated;
grant update (nome, telefone, chave_pix) on perfis to authenticated;
grant execute on function admin_usuarios(), admin_mudar_plano(uuid,text), excluir_minha_conta() to authenticated;
grant execute on function ver_regras(text), aceitar_regras(text) to anon, authenticated;
