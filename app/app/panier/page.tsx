import Link from "next/link";
import { PanierLignes, PanierVide } from "@/blocks/panier-lignes/panier-lignes";
import { personnaliser } from "@/content/club-ligne/catalogue";
import { changerQuantite, commander, retirerLigne } from "@/lib/commerce/panier-actions";
import { lirePanier } from "@/lib/commerce/panier";
import { euros, montantLigne, totalPanier } from "@/lib/commerce/prix";
import { contenu } from "@/lib/content";
import styles from "./panier.module.css";

export default async function Panier({ searchParams }: { searchParams: Promise<{ commande?: string }> }) {
  const query = await searchParams;
  const { textes, catalogue } = contenu();
  const lignes = await lirePanier();
  const achats = lignes.filter((ligne) => ligne.mode === "achat").reduce((somme, ligne) => somme + ligne.quantite, 0);
  const locations = lignes.filter((ligne) => ligne.mode === "location").reduce((somme, ligne) => somme + ligne.quantite, 0);
  const titreCompte = lignes.reduce((somme, ligne) => somme + ligne.quantite, 0) === 1 ? textes.panier.unArticle : textes.panier.articles.replace("{n}", String(lignes.reduce((somme, ligne) => somme + ligne.quantite, 0)));

  return (
    <main className={styles.page}>
      <p>
        <Link className={styles.retour} href="/boutique">
          {textes.panier.retour}
        </Link>
      </p>
      <h1>{textes.panier.titre}</h1>
      {query.commande === "ok" ? <p data-testid="commande">{textes.panier.commande}</p> : null}
      {lignes.length === 0 ? (
        <PanierVide titre={textes.panier.videTitre} texte={textes.panier.videTexte} href="/boutique" action={textes.panier.voir} />
      ) : (
        <div className={styles.duo}>
          <section>
            <h2>{titreCompte}</h2>
            <PanierLignes
              changer={changerQuantite}
              retirer={retirerLigne}
              lignes={lignes.map((ligne) => {
                const modele = catalogue.modeles.find((item) => item.slug === ligne.slug);
                const coloris = modele?.coloris.find((item) => item.id === ligne.coloris);
                const detail = (ligne.mode === "achat" ? textes.panier.achatLigne : textes.panier.locationLigne)
                  .replace("{pointure}", String(ligne.pointure))
                  .replace("{coloris}", coloris?.nom ?? ligne.coloris);
                const bouts = [
                  ligne.lacets ? personnaliser.lacets.find((item) => item.id === ligne.lacets)?.nom : null,
                  ligne.semelle ? personnaliser.semelles.find((item) => item.id === ligne.semelle)?.nom : null,
                  ligne.initiales ? ligne.initiales : null,
                ].filter((bout): bout is string => Boolean(bout));
                return {
                  id: ligne.id,
                  nom: modele?.nom ?? ligne.slug,
                  detail,
                  perso: bouts.length ? bouts.join(" · ") : null,
                  prix: euros(montantLigne(ligne) ?? 0),
                  quantite: ligne.quantite,
                  image: {
                    src: `/photos/${coloris?.fichier ?? "rase-menthe.webp"}`,
                    alt: modele ? `${modele.nom}, coloris ${coloris?.nom ?? ""}` : ligne.slug,
                  },
                  plus: textes.panier.plus,
                  moins: textes.panier.moins,
                  quantiteLibelle: textes.panier.quantite,
                  retirer: textes.panier.retirer,
                  maximum: ligne.quantite >= catalogue.quantiteMax,
                };
              })}
            />
          </section>
          <aside className={styles.ticket}>
            <div className={styles.kicker}>{textes.panier.recap}</div>
            <h2>{titreCompte}</h2>
            <dl>
              <div>
                <dt>{textes.panier.achat}</dt>
                <dd>{achats}</dd>
              </div>
              <div>
                <dt>{textes.panier.location}</dt>
                <dd>{locations}</dd>
              </div>
              <div>
                <dt>{textes.panier.retrait}</dt>
                <dd>{textes.panier.aLaSalle}</dd>
              </div>
              <div>
                <dt>{textes.panier.paiement}</dt>
                <dd>{textes.panier.fictif}</dd>
              </div>
              <div>
                <dt>{textes.panier.total}</dt>
                <dd data-testid="total">{euros(totalPanier(lignes))}</dd>
              </div>
            </dl>
            <form action={commander}>
              <button type="submit">{textes.panier.commander}</button>
            </form>
            <p>{textes.panier.note}</p>
          </aside>
        </div>
      )}
    </main>
  );
}
