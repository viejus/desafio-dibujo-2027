-- una fila por página (0 a 371 = mes*31+día) o por tablero (b0 a b11). act: hora de la última edición en el dispositivo
create table public.paginas (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  clave text not null check (clave ~ '^(b([0-9]|1[01])|[0-9]|[1-9][0-9]|[12][0-9][0-9]|3[0-6][0-9]|37[01])$'),
  v jsonb not null check (jsonb_typeof(v) = 'object' and octet_length(v::text) < 1000),
  act bigint not null check (act > 0 and act < 4102444800000),
  primary key (user_id, clave)
);
alter table public.paginas enable row level security;
revoke all on public.paginas from anon, authenticated;
grant select, insert, update on public.paginas to authenticated;
grant all on public.paginas to service_role;
create policy "ver lo propio" on public.paginas for select to authenticated using (user_id = (select auth.uid()));
create policy "agregar lo propio" on public.paginas for insert to authenticated with check (user_id = (select auth.uid()));
create policy "cambiar lo propio" on public.paginas for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- guarda varios cambios juntos; si otro dispositivo editó después, gana el más nuevo
create function public.guardar(cambios jsonb) returns void
language plpgsql security invoker set search_path = '' as $$
begin
  if jsonb_typeof(cambios) <> 'array' or jsonb_array_length(cambios) > 400 then
    raise exception 'cambios inválidos';
  end if;
  insert into public.paginas as p (user_id, clave, v, act)
  select (select auth.uid()), c->>'clave', c->'v', least((c->>'act')::bigint, (extract(epoch from now()) * 1000)::bigint + 60000)
  from jsonb_array_elements(cambios) c
  on conflict (user_id, clave) do update set v = excluded.v, act = excluded.act where excluded.act > p.act;
end $$;
revoke execute on function public.guardar(jsonb) from public, anon;
grant execute on function public.guardar(jsonb) to authenticated;

-- tope de cuentas, para que nadie llene el espacio gratis
create function public.alta_permitida() returns boolean
language sql stable security definer set search_path = '' as $$
  select (select count(*) from auth.users) < 150
     and (select count(*) from auth.users where created_at > now() - interval '1 hour') < 40;
$$;
revoke execute on function public.alta_permitida() from public, anon, authenticated;
grant execute on function public.alta_permitida() to service_role;

-- fotos: privadas, solo jpg, una carpeta por persona
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', false, 1572864, array['image/jpeg']);
create schema if not exists privado;
revoke all on schema privado from public, anon;
grant usage on schema privado to authenticated;
create function privado.fotos_propias() returns bigint
language sql stable security definer set search_path = '' as $$
  select count(*) from storage.objects where bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text;
$$;
revoke execute on function privado.fotos_propias() from public, anon;
grant execute on function privado.fotos_propias() to authenticated;
create policy "ver mis fotos" on storage.objects for select to authenticated using (bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "subir mis fotos" on storage.objects for insert to authenticated with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text and name ~ '^[0-9a-f-]{36}/foto-[0-9]{13}-[a-z0-9]{1,8}\.jpg$' and (select privado.fotos_propias()) < 420);
create policy "borrar mis fotos" on storage.objects for delete to authenticated using (bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);
