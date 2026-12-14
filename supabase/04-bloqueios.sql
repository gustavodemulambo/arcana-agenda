-- Arcana Agenda · Etapa 5: o banco recusa atendimento marcado em horário bloqueado.
create or replace function conferir_bloqueio() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if new.status <> 'cancelado' and exists (select 1 from bloqueios b where b.dono = new.dono
       and tstzrange(b.inicio, b.fim) && tstzrange(new.inicio, new.fim)) then
    raise exception 'Este horário está bloqueado na sua agenda.';
  end if;
  return new;
end $$;
drop trigger if exists sem_bloqueio on atendimentos;
create trigger sem_bloqueio before insert or update of inicio, fim, status on atendimentos
  for each row execute function conferir_bloqueio();
