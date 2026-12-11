import Image from "next/image";
import { CartesFormules } from "@/blocks/cartes-formules/cartes-formules";
import { Faq } from "@/blocks/faq/faq";
import { TetePage } from "@/blocks/tete-page/tete-page";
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
      <TetePage
        kicker={textes.formules.kicker}
        titre={textes.formules.titre}
        texte={textes.formules.intro}
        photo={{ src: "/photos/hero-formules.jpg", alt: textes.formules.photoAlt }}
      />
      <div className={styles.corps}>
        <CartesFormules
          formules={formules.map((formule, index) => ({
            id: formule.id,
            kicker: formule.kicker,
            nom: formule.nom,
            prix: euros(formule.prix),
            unite: formule.unite,
            texte: formule.texte,
            points: formule.points,
            href: formule.href,
            action: formule.action,
            principal: index === 0,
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
