-- Wygasanie holdów przy odczycie w adminie (D063). expire_stale_reservations() jest tylko dla service_role,
-- a panel działa na sesji admina (anon key), więc wywołanie było odrzucane. Ta funkcja robi to samo, ale tylko dla is_admin().
create or replace function admin_expire_stale_reservations() returns integer
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return expire_stale_reservations();
end;
$$;
revoke all on function admin_expire_stale_reservations() from public, anon;
grant execute on function admin_expire_stale_reservations() to authenticated, service_role;
