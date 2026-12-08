-- Fonctions. search_path vide. Les déclencheurs et la dispo sont security definer
-- parce qu'ils doivent compter les réservations des autres sans les montrer.

create schema if not exists prive;

revoke all on schema prive from public;
grant usage on schema prive to anon, authenticated;

create or replace function prive.verifier_reservation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_capacite integer;
  v_avec boolean;
  v_prises integer;
begin
  if new.statut <> 'confirmee' then
    if tg_op = 'UPDATE' and old.statut = 'confirmee' and new.statut = 'annulee' and new.annule_le is null then
      new.annule_le := now();
    end if;
    return new;
  end if;

  select capacite, avec_tapis
    into v_capacite, v_avec
  from public.seances
  where id = new.seance_id
  for update;

  if not found then
    raise exception 'seance inconnue';
  end if;
  if v_avec and new.tapis is null then
    raise exception 'tapis requis';
  end if;
  if not v_avec and new.tapis is not null then
    raise exception 'pas de tapis pour cette seance';
  end if;

  select count(*)
    into v_prises
  from public.reservations
  where seance_id = new.seance_id
    and statut = 'confirmee'
    and id is distinct from new.id;

  if v_prises >= v_capacite then
    raise exception 'seance complete';
  end if;

  return new;
end;
$$;

create or replace function prive.journaliser_reservation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' and new.statut = 'confirmee' then
    insert into public.evenements (type, payload)
    values (
      'reservation_creee',
      jsonb_build_object('reservation_id', new.id, 'seance_id', new.seance_id, 'user_id', new.user_id, 'tapis', new.tapis)
    );
  elsif tg_op = 'UPDATE' and old.statut = 'confirmee' and new.statut = 'annulee' then
    insert into public.evenements (type, payload)
    values (
      'reservation_annulee',
      jsonb_build_object('reservation_id', new.id, 'seance_id', new.seance_id, 'user_id', new.user_id, 'tapis', new.tapis)
    );
  end if;
  return new;
end;
$$;

drop trigger if exists reservations_verifier on public.reservations;
create trigger reservations_verifier
  before insert or update on public.reservations
  for each row execute function prive.verifier_reservation();

drop trigger if exists reservations_journal on public.reservations;
create trigger reservations_journal
  after insert or update on public.reservations
  for each row execute function prive.journaliser_reservation();

create or replace function prive.lire_disponibilites()
returns table (seance_id uuid, prises integer, libres integer, tapis_pris smallint[])
language sql
stable
security definer
set search_path = ''
as $$
  select
    s.id,
    coalesce(r.prises, 0)::integer,
    (s.capacite - coalesce(r.prises, 0))::integer,
    coalesce(r.tapis_pris, array[]::smallint[])
  from public.seances s
  left join lateral (
    select
      count(*)::integer as prises,
      array_remove(array_agg(res.tapis), null) as tapis_pris
    from public.reservations res
    where res.seance_id = s.id
      and res.statut = 'confirmee'
  ) r on true;
$$;

create or replace view public.disponibilites
with (security_invoker = true) as
select * from prive.lire_disponibilites();

grant select on public.disponibilites to anon, authenticated;
grant execute on function prive.lire_disponibilites() to anon, authenticated;
grant execute on function prive.verifier_reservation() to authenticated;
grant execute on function prive.journaliser_reservation() to authenticated;

create or replace function public.enregistrer_commande()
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

revoke all on function public.enregistrer_commande() from public;
grant execute on function public.enregistrer_commande() to authenticated;

create or replace function prive.reinitialiser_demo()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_jour date;
  v_i integer;
  v_date date;
  v_dow integer;
  v_lea uuid;
  v_salle uuid;
  v_tempo uuid;
begin
  insert into public.coachs (prenom, ligne) values
    ('Inès', 'Donne l’allure et la tient. Pour progresser sans se griller.'),
    ('Rafik', 'Des séances qui piquent, découpées pour que chacun les finisse.'),
    ('Maëlle', 'Corrige le geste avant d’ajouter la charge.')
  on conflict (prenom) do update set ligne = excluded.ligne;

  v_jour := (now() at time zone 'Europe/Paris')::date;

  for v_i in 0..13 loop
    v_date := v_jour + v_i;
    v_dow := extract(dow from v_date);

    insert into public.seances (titre, type, coach_id, debut, duree_min, niveau, capacite, avec_tapis)
    select g.titre, g.type, c.id,
      (v_date::timestamp + g.heure) at time zone 'Europe/Paris',
      g.duree, g.niveau, 12, g.avec_tapis
    from (
      values
        (1, time '07:30', 'Footing en salle', 'course', 'Inès', 30, 1, true),
        (1, time '12:30', 'Hybride 40', 'hybride', 'Rafik', 40, 2, false),
        (1, time '18:30', 'Tempo 45', 'course', 'Inès', 45, 2, true),
        (2, time '18:30', 'Tempo 45', 'course', 'Inès', 45, 2, true),
        (2, time '19:15', 'Renfo bas du corps', 'renfo', 'Maëlle', 45, 1, false),
        (2, time '20:00', 'Fractionné court', 'course', 'Rafik', 40, 3, true),
        (3, time '07:30', 'Footing en salle', 'course', 'Inès', 30, 1, true),
        (3, time '12:30', 'Hybride 40', 'hybride', 'Rafik', 40, 2, false),
        (3, time '19:00', 'Côtes', 'course', 'Maëlle', 40, 3, true),
        (4, time '12:15', 'Fractionné court', 'course', 'Rafik', 40, 3, true),
        (4, time '18:30', 'Tempo 45', 'course', 'Inès', 45, 2, true),
        (4, time '19:30', 'Renfo bas du corps', 'renfo', 'Maëlle', 45, 1, false),
        (5, time '07:30', 'Footing en salle', 'course', 'Inès', 30, 1, true),
        (5, time '18:30', 'Hybride 40', 'hybride', 'Rafik', 40, 2, false),
        (5, time '19:15', 'Côtes', 'course', 'Maëlle', 40, 3, true),
        (6, time '10:00', 'Tempo 45', 'course', 'Inès', 45, 2, true),
        (6, time '11:00', 'Hybride 40', 'hybride', 'Rafik', 40, 2, false),
        (0, time '10:30', 'Footing en salle', 'course', 'Maëlle', 30, 1, true),
        (0, time '11:30', 'Renfo bas du corps', 'renfo', 'Maëlle', 45, 1, false)
    ) as g(jour, heure, titre, type, coach, duree, niveau, avec_tapis)
    join public.coachs c on c.prenom = g.coach
    where g.jour = v_dow
    on conflict (debut, titre) do nothing;
  end loop;

  select id into v_lea from auth.users where email = 'lea@ligne.club';
  if v_lea is not null then
    insert into public.profils (id, prenom) values (v_lea, 'Léa')
    on conflict (id) do update set prenom = excluded.prenom;

    delete from public.reservations r
    using public.seances s
    where r.seance_id = s.id
      and r.user_id = v_lea
      and s.debut >= (v_jour::timestamp) at time zone 'Europe/Paris';

    select s.id into v_tempo
    from public.seances s
    where s.titre = 'Tempo 45'
      and s.debut >= now()
      and not exists (
        select 1 from public.reservations r
        where r.seance_id = s.id and r.statut = 'confirmee' and r.tapis = 7
      )
    order by s.debut
    limit 1;

    if v_tempo is not null then
      insert into public.reservations (user_id, seance_id, tapis, paire_essai, statut)
      values (v_lea, v_tempo, 7, false, 'confirmee');
    end if;
  end if;

  select id into v_salle from auth.users where email = 'salle@ligne.club';
  if v_salle is not null then
    insert into public.staff (user_id) values (v_salle)
    on conflict (user_id) do nothing;
  end if;
end;
$$;

revoke all on function prive.reinitialiser_demo() from public;
revoke all on function prive.reinitialiser_demo() from anon, authenticated;
