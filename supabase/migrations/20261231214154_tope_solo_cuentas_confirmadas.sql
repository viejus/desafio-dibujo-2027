create or replace function public.alta_permitida() returns boolean
language sql stable security definer set search_path = '' as $$
  select (select count(*) from auth.users where email_confirmed_at is not null) < 150
     and (select count(*) from auth.users where email_confirmed_at is not null and created_at > now() - interval '1 hour') < 40;
$$;
