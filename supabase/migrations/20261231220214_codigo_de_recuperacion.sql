-- huella del código de recuperación: solo la lee la función "cuenta"
create table public.recuperacion (
  user_id uuid primary key references auth.users(id) on delete cascade,
  huella text not null,
  creado timestamptz not null default now()
);
alter table public.recuperacion enable row level security;
revoke all on public.recuperacion from anon, authenticated;
grant all on public.recuperacion to service_role;

create function public.cuenta_de(correo text) returns uuid
language sql stable security definer set search_path = '' as $$
  select id from auth.users where email = correo limit 1;
$$;
create function public.cerrar_sesiones(quien uuid, menos uuid default null) returns void
language sql security definer set search_path = '' as $$
  delete from auth.sessions where user_id = quien and (menos is null or id <> menos);
$$;
revoke execute on function public.cuenta_de(text) from public, anon, authenticated;
revoke execute on function public.cerrar_sesiones(uuid, uuid) from public, anon, authenticated;
grant execute on function public.cuenta_de(text) to service_role;
grant execute on function public.cerrar_sesiones(uuid, uuid) to service_role;
