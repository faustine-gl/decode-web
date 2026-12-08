# Migrations Club Ligne

Prêtes à appliquer. Elles ne sont pas appliquées sur le projet hébergé `decode-vitrine`.

Déjà appliquées sur le projet hébergé :

1. `migrations/20261208180000_club_tables.sql`
2. `migrations/20261208180100_club_fonctions.sql`
3. `seed.sql`

À appliquer ensuite, pas encore sur l'hébergé :

4. `migrations/20261208190000_commande_prive.sql` — `enregistrer_commande` passe dans `prive`, sans droit d'exécution pour `anon` ni `authenticated`.

`prive.reinitialiser_demo()` reconstruit les séances d'aujourd'hui et des 13 jours suivants (heure de Paris) et, si `lea@ligne.club` existe dans Auth, repose sa réservation sur le prochain Tempo 45, tapis 07. L'appel planifié (cron ou n8n) est dans `docs/parking.md`.

`scripts/harnais-auth.sql` ne sert qu'à un Postgres jetable : le projet Supabase a déjà `auth`.

Contrôle : `scripts/check-rls.sql` échoue si une table `public` n'a pas le RLS ou aucune politique, ou si une vue n'est pas `security_invoker`.
