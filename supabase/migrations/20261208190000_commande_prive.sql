-- public.enregistrer_commande() est security definer et appelable par authenticated.
-- Le navigateur et une action serveur partagent ce rôle : exposer la fonction
-- la rend appelable depuis les deux. On la déplace dans prive, hors de l'API,
-- et on retire l'exécution à public, anon et authenticated.
-- Aucun paramètre : l'utilisateur est auth.uid(). Le prix est recalculé ici.

drop function if exists public.enregistrer_commande();

create or replace function prive.enregistrer_commande()
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_panier uuid;
  v_commande uuid;
begin
  if v_user is null then
    raise exception 'connexion requise';
  end if;

  select id into v_panier from public.paniers where user_id = v_user;
  if v_panier is null then
    raise exception 'panier vide';
  end if;

  if exists (
    select 1
    from public.lignes_panier l
    where l.panier_id = v_panier
      and (
        l.mode not in ('achat', 'location')
        or (l.pointure is not null and (l.pointure < 37 or l.pointure > 44))
        or coalesce(l.initiales, '') !~ '^[A-Z]{0,3}$'
        or (l.modele, l.coloris) not in (
          ('rase', 'menthe'), ('rase', 'braise'), ('rase', 'nuit'), ('rase', 'fluo'),
          ('rase', 'rose'), ('rase', 'orange'), ('rase', 'violet'), ('rase', 'cobalt'),
          ('cadence', 'rose-acide'), ('cadence', 'vert-cyan'), ('cadence', 'bleu-rose'), ('cadence', 'violet-orange'),
          ('relance', 'jaune-violet'), ('relance', 'vert-magenta'), ('relance', 'cyan-orange'), ('relance', 'rose-vert'),
          ('appui', 'orange-bleu'), ('appui', 'jaune-violet'), ('appui', 'vert-rose'), ('appui', 'rose-vert'),
          ('virage', 'vert-rose'), ('virage', 'violet-vert'), ('virage', 'rose-bleu'), ('virage', 'orange-violet'),
          ('socle', 'violet-orange'), ('socle', 'magenta-jaune'), ('socle', 'jaune-turquoise'), ('socle', 'bleu-rose')
        )
      )
  ) then
    raise exception 'ligne invalide';
  end if;

  insert into public.commandes (user_id, statut)
  values (v_user, 'enregistree')
  returning id into v_commande;

  insert into public.lignes_commande (
    commande_id, modele, coloris, pointure, mode, seance_id, initiales, semelle, lacets, prix_centimes
  )
  select
    v_commande,
    l.modele,
    l.coloris,
    l.pointure,
    l.mode,
    l.seance_id,
    l.initiales,
    l.semelle,
    l.lacets,
    case
      when l.mode = 'location' then null
      when l.modele = 'rase' then 12900 + case when coalesce(l.initiales, '') <> '' then 1500 else 0 end
      else null
    end
  from public.lignes_panier l
  where l.panier_id = v_panier;

  if not exists (select 1 from public.lignes_commande where commande_id = v_commande) then
    raise exception 'panier vide';
  end if;

  if exists (
    select 1 from public.lignes_commande
    where commande_id = v_commande and mode = 'achat' and prix_centimes is null
  ) then
    raise exception 'prix non decide';
  end if;

  insert into public.evenements (type, payload)
  values ('commande_creee', jsonb_build_object('commande_id', v_commande, 'user_id', v_user));

  delete from public.lignes_panier where panier_id = v_panier;
  return v_commande;
end;
$$;

revoke all on function prive.enregistrer_commande() from public;
revoke all on function prive.enregistrer_commande() from anon, authenticated;
