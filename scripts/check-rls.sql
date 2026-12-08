-- Échoue si une table public n'a pas le RLS, ou n'a aucune politique.
-- Échoue si une vue public n'est pas security_invoker.

do $$
declare
  manquantes text;
begin
  select string_agg(format('%I.%I', n.nspname, c.relname), ', ')
    into manquantes
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public'
    and c.relkind = 'r'
    and not c.relrowsecurity;

  if manquantes is not null then
    raise exception 'RLS absent : %', manquantes;
  end if;

  select string_agg(format('%I.%I', n.nspname, c.relname), ', ')
    into manquantes
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public'
    and c.relkind = 'r'
    and not exists (
      select 1 from pg_policy p where p.polrelid = c.oid
    );

  if manquantes is not null then
    raise exception 'politique absente : %', manquantes;
  end if;

  select string_agg(c.relname, ', ')
    into manquantes
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public'
    and c.relkind = 'v'
    and not exists (
      select 1
      from unnest(coalesce(c.reloptions, array[]::text[])) as option
      where option = 'security_invoker=true'
    );

  if manquantes is not null then
    raise exception 'vue sans security_invoker : %', manquantes;
  end if;
end
$$;
