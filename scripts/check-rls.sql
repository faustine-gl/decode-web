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

  if exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'enregistrer_commande'
  ) then
    raise exception 'enregistrer_commande encore dans public';
  end if;

  if not exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'prive'
      and p.proname = 'enregistrer_commande'
      and p.prosecdef
      and p.pronargs = 0
      and exists (
        select 1
        from unnest(coalesce(p.proconfig, array[]::text[])) as option
        where option like 'search_path=%'
          and option not like '%public%'
      )
  ) then
    raise exception 'prive.enregistrer_commande mal durcie';
  end if;

  if has_function_privilege('anon', 'prive.enregistrer_commande()', 'execute')
    or has_function_privilege('authenticated', 'prive.enregistrer_commande()', 'execute')
  then
    raise exception 'enregistrer_commande encore exécutable par anon ou authenticated';
  end if;
end
$$;
