import { FiltresLiens } from "@/blocks/filtres-liens/filtres-liens";
import { GrilleProduits } from "@/blocks/grille-produits/grille-produits";
import { TetePage } from "@/blocks/tete-page/tete-page";
import type { Famille, Usage } from "@/content/club-ligne/catalogue";
import { contenu } from "@/lib/content";
import { lireAgenda } from "@/lib/agenda";
import { heureParis, jourLong } from "@/lib/dates";
import { euros } from "@/lib/commerce/prix";
import { lireTypeFiltre } from "@/lib/validation";
import styles from "./boutique.module.css";

const familles = ["menthe", "rose", "jaune", "orange", "violet", "vert", "bleu", "nuit"] as const satisfies readonly Famille[];

function lireFamille(brut: unknown): "toutes" | Famille {
  if (typeof brut === "string" && (familles as readonly string[]).includes(brut)) return brut as Famille;
  return "toutes";
}

export default async function Boutique({ searchParams }: { searchParams: Promise<{ usage?: string; famille?: string }> }) {
  const query = await searchParams;
  const usage = lireTypeFiltre(query.usage);
  const famille = lireFamille(query.famille);
  const { textes, catalogue } = contenu();
  const agenda = await lireAgenda();
  const prochaine = agenda.etat === "ok" ? agenda.prochaine : null;
  const intro = prochaine
    ? textes.boutique.prochain.replace("{seance}", `${prochaine.titre}, ${jourLong(prochaine.debut)} à ${heureParis(prochaine.debut)}`)
    : textes.boutique.coursIndispo;

  const href = (usageLien: string, familleLien: string) => {
    const params = new URLSearchParams();
    if (usageLien !== "tout") params.set("usage", usageLien);
    if (familleLien !== "toutes") params.set("famille", familleLien);
    const texte = params.toString();
    return texte ? `/boutique?${texte}` : "/boutique";
  };

  const usageChoisi: Usage | null = usage === "tout" ? null : usage;
  const cartes = catalogue.modeles.flatMap((modele) => {
    const usages: readonly Usage[] = modele.usages;
    if (usageChoisi && !usages.includes(usageChoisi)) return [];
    const coloris = famille === "toutes" ? modele.coloris[0] : modele.coloris.find((item) => item.famille === famille);
    if (!coloris) return [];
    return [
      {
        slug: modele.slug,
        nom: modele.nom,
        accroche: modele.accroche,
        prix: euros(modele.prixAchat),
        location: `${textes.boutique.location} ${euros(modele.prixLocation)}`,
        image: { src: `/photos/${coloris.fichier}`, alt: `${modele.nom}, coloris ${coloris.nom}` },
        halo: `${modele.slug}-${coloris.id}`,
        pastilles: modele.coloris.map((item) => ({
          cle: `${modele.slug}-${item.id}`,
          nom: item.nom,
          href: `/boutique/${modele.slug}?coloris=${item.id}`,
        })),
        href: `/boutique/${modele.slug}?coloris=${coloris.id}`,
        louer: textes.boutique.louer,
        acheter: textes.boutique.acheter,
      },
    ];
  });

  return (
    <main>
      <TetePage
        kicker={textes.boutique.kicker}
        titre={textes.boutique.titre}
        texte={intro}
        photo={{ src: "/photos/hero-boutique.jpg", alt: textes.boutique.photoAlt }}
      />
      <div className={styles.corps}>
        <FiltresLiens
          groupes={[
            {
              legende: textes.boutique.usage,
              liens: (["tout", "course", "hybride", "renfo"] as const).map((valeur) => ({
                href: href(valeur, famille),
                label: valeur === "tout" ? textes.boutique.tous : textes.types[valeur],
                courant: usage === valeur,
              })),
            },
            {
              legende: textes.boutique.coloris,
              liens: [
                { href: href(usage, "toutes"), label: textes.boutique.toutes, courant: famille === "toutes" },
                ...familles.map((valeur) => ({
                  href: href(usage, valeur),
                  label: textes.boutique.familles[valeur],
                  courant: famille === valeur,
                })),
              ],
            },
          ]}
        />
        <GrilleProduits cartes={cartes} vide={textes.boutique.vide} />
      </div>
    </main>
  );
}
