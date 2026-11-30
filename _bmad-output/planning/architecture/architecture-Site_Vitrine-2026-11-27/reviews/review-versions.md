# Revue — versions et réalité du dépôt

**Verdict : pass**

Spine relu après correction : `ARCHITECTURE-SPINE.md` (2026-11-27). Le spine n’a pas été modifié par cette revue. Contrôle limité au texte du spine, contre les cinq écarts de la revue précédente. Aucun numéro nouveau.

## Ce qui est fermé

1. TypeScript porte le déclaratif et le lock : « déclaré ^5, lock 5.9.3 ». La phrase au-dessus de la table dit que `node_modules` n’a pas été relu.

2. La table du moteur des pages contient React DOM **19.3.0** et Tailwind CSS **4.3.3**. Elle se dit moteur des pages, pas outillage de test. Elle dit que deux `@types/node` coexistent, 20 dans `web` et 22 à la racine, et qu’aucune version de Node n’est épinglée.

3. La convention Compte sépare la cible et le geste d’aujourd’hui : mot de passe dans Supabase, et le code ouvre le tarif membre par un e-mail déjà connu, sans mot de passe.

4. La convention Noms sépare la cible et le dépôt : le code dit encore séance, paire et Ligne.

5. AD-4 dit que le commentaire actuel de `orders.ts`, qui confie aussi les séances à Medusa, est l’ancienne lecture, et que cette règle la remplace.

## Inchangé, et juste

Next.js **16.4.6** et React **19.3.0** restent. Medusa, Supabase, Sanity, n8n, Resend, Docker et Vercel n’ont toujours pas de numéro. Leur version s’épingle le jour de l’installation. Aucune version inventée.

## À corriger

Aucun.
