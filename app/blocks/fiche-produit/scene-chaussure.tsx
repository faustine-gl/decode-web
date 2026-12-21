"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./scene-chaussure.module.css";

export type SceneColoris = {
  cle: string;
  nom: string;
  src: string;
  alt: string;
};

type EtatVisuel = "actif" | "sort" | "attente";

function etatDe(cle: string, courant: string, sortie: string | null): EtatVisuel {
  if (cle === courant) return "actif";
  if (cle === sortie) return "sort";
  return "attente";
}

export function SceneChaussure({ initial, coloris }: { initial: string; coloris: readonly SceneColoris[] }) {
  const scene = useRef<HTMLDivElement>(null);
  const courantRef = useRef(initial);
  const [courant, setCourant] = useState(initial);
  const [sortie, setSortie] = useState<string | null>(null);
  const [reduit, setReduit] = useState(false);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const appliquer = () => setReduit(media.matches);
    appliquer();
    media.addEventListener("change", appliquer);
    return () => media.removeEventListener("change", appliquer);
  }, []);

  useEffect(() => {
    document.body.dataset.sceneJs = "1";
    return () => {
      delete document.body.dataset.sceneJs;
    };
  }, []);

  useEffect(() => {
    const form = scene.current?.closest("form");
    if (!form) return;
    const lire = (event: Event) => {
      const cible = event.target;
      if (!(cible instanceof HTMLInputElement) || cible.name !== "coloris" || !cible.checked) return;
      const cle = cible.id.replace(/^coloris-/, "");
      if (!cle || courantRef.current === cle) return;
      setSortie(courantRef.current);
      courantRef.current = cle;
      setCourant(cle);
    };
    form.addEventListener("change", lire);
    return () => form.removeEventListener("change", lire);
  }, []);

  useEffect(() => {
    if (!sortie) return;
    const id = window.setTimeout(() => setSortie(null), reduit ? 0 : 420);
    return () => window.clearTimeout(id);
  }, [sortie, reduit]);

  return (
    <div
      ref={scene}
      className={styles.scene}
      data-testid="scene-chaussure"
      data-coloris={courant}
      data-mouvement={sortie && !reduit ? "change" : "repos"}
    >
      {coloris.map((item) => {
        const etat = etatDe(item.cle, courant, sortie);
        return (
          <div key={item.cle} className={styles.paire} data-vue={item.cle} data-etat={etat} aria-hidden={etat !== "actif"}>
            <div className={styles.cadre}>
              <Image
                src={item.src}
                alt={etat === "actif" ? item.alt : ""}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                priority={item.cle === initial}
                loading={item.cle === initial ? undefined : "eager"}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
