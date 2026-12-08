import { Formulaire } from "@/components/formulaire";
import { contenu } from "@/lib/content";
import { lireSuite } from "@/lib/validation";
import styles from "./connexion.module.css";

export default async function Connexion({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string; suite?: string }>;
}) {
  const { erreur, suite } = await searchParams;
  const { textes } = contenu();
  return (
    <main className={styles.corps}>
      <h1>{textes.connexion.titre}</h1>
      <p className={styles.lead}>{textes.connexion.sousTitre}</p>
      <Formulaire
        erreur={erreur}
        messages={textes.connexion.erreurs}
        suite={lireSuite(suite)}
        libelles={{
          email: textes.connexion.email,
          motDePasse: textes.connexion.motDePasse,
          entrer: textes.connexion.entrer,
          inscrire: textes.connexion.inscrire,
          retour: textes.connexion.retour,
          demo: textes.connexion.demo,
        }}
      />
    </main>
  );
}
