-- Schéma Club Ligne. RLS activé dans cette même migration.
-- Ne pas appliquer sur le projet hébergé depuis cet agent : migrations prêtes à appliquer.

create table public.coachs (
  id uuid primary key default gen_random_uuid(),
  prenom text not null unique,
  ligne text not null
);

create table public.seances (
  id uuid primary key default gen_random_uuid(),
  titre text not null,
  type text not null check (type in ('course', 'hybride', 'renfo')),
  coach_id uuid not null references public.coachs (id),
  debut timestamptz not null,
  duree_min integer not null check (duree_min in (30, 40, 45)),
  niveau integer not null check (niveau between 1 and 3),
  capacite integer not null check (capacite > 0),
  avec_tapis boolean not null,
  unique (debut, titre)
);

create table public.reservations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  seance_id uuid not null references public.seances (id) on delete cascade,
  tapis smallint check (tapis between 1 and 12),
  paire_essai boolean not null default false,
  pointure smallint check (pointure between 37 and 44),
  statut text not null check (statut in ('confirmee', 'annulee')),
  cree_le timestamptz not null default now(),
  annule_le timestamptz
);

create unique index reservations_tapis_actif
  on public.reservations (seance_id, tapis)
  where tapis is not null and statut = 'confirmee';

create unique index reservations_membre_actif
  on public.reservations (seance_id, user_id)
  where statut = 'confirmee';

create table public.profils (
  id uuid primary key references auth.users (id) on delete cascade,
  prenom text not null
);

create table public.staff (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table public.paniers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  cree_le timestamptz not null default now()
);

create table public.lignes_panier (
  id uuid primary key default gen_random_uuid(),
  panier_id uuid not null references public.paniers (id) on delete cascade,
  modele text not null,
  coloris text not null,
  pointure smallint check (pointure between 37 and 44),
  mode text not null check (mode in ('achat', 'location')),
  seance_id uuid references public.seances (id),
  initiales text check (initiales ~ '^[A-Z]{0,3}$'),
  semelle text,
  lacets text,
  cree_le timestamptz not null default now()
);

create table public.commandes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  statut text not null check (statut = 'enregistree'),
  cree_le timestamptz not null default now()
);

create table public.lignes_commande (
  id uuid primary key default gen_random_uuid(),
  commande_id uuid not null references public.commandes (id) on delete cascade,
  modele text not null,
  coloris text not null,
  pointure smallint check (pointure between 37 and 44),
  mode text not null check (mode in ('achat', 'location')),
  seance_id uuid references public.seances (id),
  initiales text check (initiales ~ '^[A-Z]{0,3}$'),
  semelle text,
  lacets text,
  prix_centimes integer check (prix_centimes is null or prix_centimes >= 0)
);

create table public.evenements (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('reservation_creee', 'reservation_annulee', 'commande_creee')),
  payload jsonb not null,
  cree_le timestamptz not null default now(),
  traite_le timestamptz
);

alter table public.coachs enable row level security;
alter table public.seances enable row level security;
alter table public.reservations enable row level security;
alter table public.profils enable row level security;
alter table public.staff enable row level security;
alter table public.paniers enable row level security;
alter table public.lignes_panier enable row level security;
alter table public.commandes enable row level security;
alter table public.lignes_commande enable row level security;
alter table public.evenements enable row level security;

create policy "lecture" on public.coachs for select to anon, authenticated using (true);
create policy "lecture" on public.seances for select to anon, authenticated using (true);

create policy "les siennes" on public.reservations for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1
      from public.staff s
      join public.seances se on se.id = reservations.seance_id
      where s.user_id = (select auth.uid())
        and (se.debut at time zone 'Europe/Paris')::date = (now() at time zone 'Europe/Paris')::date
    )
  );

create policy "creer la sienne" on public.reservations for insert to authenticated
  with check (user_id = (select auth.uid()) and statut = 'confirmee');

create policy "modifier la sienne" on public.reservations for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and statut in ('confirmee', 'annulee'));

create policy "le sien" on public.profils for select to authenticated
  using (id = (select auth.uid()));
create policy "creer le sien" on public.profils for insert to authenticated
  with check (id = (select auth.uid()));
create policy "modifier le sien" on public.profils for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "sa ligne" on public.staff for select to authenticated
  using (user_id = (select auth.uid()));

create policy "le sien" on public.paniers for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "les siennes" on public.lignes_panier for all to authenticated
  using (
    exists (
      select 1 from public.paniers p
      where p.id = lignes_panier.panier_id and p.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.paniers p
      where p.id = lignes_panier.panier_id and p.user_id = (select auth.uid())
    )
  );

create policy "les siennes" on public.commandes for select to authenticated
  using (user_id = (select auth.uid()));

create policy "les siennes" on public.lignes_commande for select to authenticated
  using (
    exists (
      select 1 from public.commandes c
      where c.id = lignes_commande.commande_id and c.user_id = (select auth.uid())
    )
  );

create policy "rien pour le client" on public.evenements for select to anon, authenticated
  using (false);

grant select on public.coachs, public.seances to anon, authenticated;
grant select, insert, update on public.reservations to authenticated;
grant select, insert, update on public.profils to authenticated;
grant select on public.staff to authenticated;
grant select, insert, update, delete on public.paniers, public.lignes_panier to authenticated;
grant select on public.commandes, public.lignes_commande to authenticated;
