import Image from "next/image";
import Link from "next/link";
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
    <main className={styles.porte}>
      <div className={styles.photo}>
        <Image src="/photos/hero-accueil.jpg" alt={textes.connexion.photoAlt} fill sizes="(max-width: 768px) 100vw, 50vw" />
        <span className={styles.gen}>{textes.commun.imageFictive}</span>
      </div>
      <div className={styles.form}>
        <Link href="/salle" className={styles.retour} data-testid="retour-salle">
          {textes.connexion.retour}
        </Link>
        <h1>
          <span className={styles.titreEntrer}>{textes.connexion.titre}</span>
          <span className={styles.titreCompte}>{textes.connexion.titreCompte}</span>
        </h1>
        <div className={styles.onglets}>
          <input type="radio" name="mode" id="mode-entrer" defaultChecked />
          <label htmlFor="mode-entrer">{textes.connexion.ongletEntrer}</label>
          <input type="radio" name="mode" id="mode-creer" />
          <label htmlFor="mode-creer">{textes.connexion.ongletCompte}</label>
        </div>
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
        <p className={styles.note}>{textes.connexion.demoDetail}</p>
      </div>
    </main>
  );
}
