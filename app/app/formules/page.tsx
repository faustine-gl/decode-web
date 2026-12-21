import Image from "next/image";
import { CartesFormules } from "@/blocks/cartes-formules/cartes-formules";
import { Faq } from "@/blocks/faq/faq";
import { contenu } from "@/lib/content";
import { euros } from "@/lib/commerce/prix";
import styles from "./formules.module.css";

export default function Formules() {
  const { textes, formules, catalogue } = contenu();
  const locations = catalogue.modeles.map((modele) => modele.prixLocation);
  const min = Math.min(...locations);
  const max = Math.max(...locations);

  return (
    <main>
      <header className={styles.entete}>
        <h1>{textes.formules.titre}</h1>
        <p>{textes.formules.intro}</p>
      </header>
      <div className={styles.corps}>
        <CartesFormules
          formules={formules.map((formule) => ({
            id: formule.id,
            nom: formule.nom,
            prix: euros(formule.prix),
            unite: formule.unite,
            texte: formule.texte,
            href: formule.href,
            action: formule.action,
          }))}
        />
        <section className={styles.option}>
          <div className={styles.photo}>
            <Image src="/photos/photo-paire-ambiance.jpg" alt={textes.formules.optionPhotoAlt} fill sizes="(max-width: 768px) 100vw, 360px" />
          </div>
          <div>
            <div className={styles.kicker}>{textes.formules.optionKicker}</div>
            <h2>{textes.formules.optionTitre}</h2>
            <p>{textes.formules.optionTexte}</p>
            <p>{textes.formules.location.replace("{min}", euros(min)).replace("{max}", euros(max))}</p>
          </div>
        </section>
        <Faq titre={textes.formules.faqTitre} questions={textes.formules.questions} />
      </div>
    </main>
  );
}
