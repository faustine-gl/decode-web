export function actionLigne(
  seance: { id: string; avecTapis: boolean },
  textes: { reserver: string; bientot: string },
) {
  if (seance.avecTapis) {
    return { href: `/reserver/${seance.id}`, reserver: textes.reserver, bientot: null as string | null };
  }
  return { href: null as string | null, reserver: textes.reserver, bientot: textes.bientot };
}
