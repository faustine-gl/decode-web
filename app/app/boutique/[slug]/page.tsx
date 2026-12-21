import { notFound } from "next/navigation";
import { FicheProduit } from "@/blocks/fiche-produit/fiche-produit";
import { personnaliser, stockDe } from "@/content/club-ligne/catalogue";
import { ajouterAuPanier } from "@/lib/commerce/panier-actions";
import { euros } from "@/lib/commerce/prix";
import { contenu } from "@/lib/content";

export default async function Fiche({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ coloris?: string; erreur?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const { textes, catalogue } = contenu();
  const modele = catalogue.modeles.find((item) => item.slug === slug);
  if (!modele) notFound();
  const choisi = modele.coloris.some((coloris) => coloris.id === query.coloris) ? query.coloris : modele.coloris[0].id;
  const perso = modele.slug === personnaliser.slug;

  return (
    <main>
      <FicheProduit
        action={ajouterAuPanier}
        content={{
          slug: modele.slug,
          nom: modele.nom,
          accroche: modele.accroche,
          texte: modele.texte,
          prixBase: euros(modele.prixAchat),
          prixPerso: euros(modele.prixAchat + modele.prixInitiales),
          location: `${textes.fiche.location} ${euros(modele.prixLocation)}`,
          retour: { href: "/boutique", label: textes.fiche.retour },
          colorisLegende: textes.fiche.coloris,
          pointureLegende: textes.fiche.pointure,
          coloris: modele.coloris.map((coloris) => ({
            id: coloris.id,
            nom: coloris.nom,
            cle: `${modele.slug}-${coloris.id}`,
            src: `/photos/${coloris.fichier}`,
            alt: `${modele.nom}, coloris ${coloris.nom}`,
            choisi: coloris.id === choisi,
          })),
          pointures: catalogue.pointures.map((valeur) => {
            const stock = stockDe(valeur);
            return {
              valeur,
              stock: stock > 0 ? textes.fiche.stock.replace("{n}", String(stock)) : textes.fiche.epuisee,
              epuisee: stock <= 0,
              choisie: valeur === catalogue.pointureDefaut,
            };
          }),
          perso: perso
            ? {
                titre: textes.fiche.persoTitre,
                texte: textes.fiche.persoTexte,
                lacetsLegende: textes.fiche.lacets,
                semelleLegende: textes.fiche.semelle,
                initiales: textes.fiche.initiales,
                detail: textes.fiche.initialesDetail,
                champ: textes.fiche.initialesChamp,
                plus: textes.fiche.plus.replace("{montant}", euros(modele.prixInitiales)),
                base: personnaliser.base,
                baseAlt: `${modele.nom}, coloris ${modele.coloris[0].nom}`,
                talonSans: personnaliser.talonSans,
                talonAvec: personnaliser.talonAvec,
                lacets: personnaliser.lacets.map((lacet) => ({ id: lacet.id, nom: lacet.nom, src: lacet.fichier })),
                semelles: personnaliser.semelles.map((semelle) => ({ id: semelle.id, nom: semelle.nom, src: semelle.fichier })),
              }
            : null,
          essayer: textes.fiche.essayer,
          rendre: textes.fiche.rendre,
          garder: textes.fiche.garder,
          paiement: textes.fiche.paiement,
          louer: `${textes.fiche.louer}, ${euros(modele.prixLocation)}`,
          acheter: textes.fiche.acheter,
          erreur:
            query.erreur === "stock"
              ? textes.fiche.erreurStock
              : query.erreur === "saisie"
                ? textes.fiche.erreurSaisie
                : query.erreur === "pointure"
                  ? textes.fiche.erreurPointure
                  : null,
        }}
      />
    </main>
  );
}
