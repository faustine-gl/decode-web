"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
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
  const [sheen, setSheen] = useState(0);
  const [reduit, setReduit] = useState(false);

  useEffect(() => {
    document.body.dataset.sceneJs = "1";
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const appliquer = () => setReduit(media.matches);
    appliquer();
    media.addEventListener("change", appliquer);
    return () => {
      delete document.body.dataset.sceneJs;
      media.removeEventListener("change", appliquer);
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
      setSheen((valeur) => valeur + 1);
    };
    form.addEventListener("change", lire);
    return () => form.removeEventListener("change", lire);
  }, []);

  useEffect(() => {
    if (!sortie) return;
    const id = window.setTimeout(() => setSortie(null), reduit ? 0 : 700);
    return () => window.clearTimeout(id);
  }, [sortie, reduit]);

  function incliner(event: PointerEvent<HTMLDivElement>) {
    if (reduit || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const rx = Math.max(-8, Math.min(8, -py * 16));
    const ry = Math.max(-8, Math.min(8, px * 16));
    const el = event.currentTarget;
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--rx-n", rx.toFixed(2));
    el.style.setProperty("--ry-n", ry.toFixed(2));
  }

  function reposer(event: PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx-n", "0");
    el.style.setProperty("--ry-n", "0");
  }

  return (
    <div
      ref={scene}
      className={styles.scene}
      data-testid="scene-chaussure"
      data-coloris={courant}
      data-mouvement={sortie ? "change" : "repos"}
      onPointerMove={incliner}
      onPointerLeave={reposer}
    >
      {coloris.map((item) => (
        <div key={`fond-${item.cle}`} className={styles.fond} data-fond={item.cle} data-etat={etatDe(item.cle, courant, sortie)} />
      ))}
      <div className={styles.mot} aria-hidden="true">
        {coloris.map((item) => (
          <span key={`nom-${item.cle}`} className={styles.nom} data-nom={item.cle} data-etat={etatDe(item.cle, courant, sortie)}>
            {item.nom}
          </span>
        ))}
      </div>
      <div className={styles.volume}>
        <div className={styles.flotte}>
          {coloris.map((item) => {
            const etat = etatDe(item.cle, courant, sortie);
            return (
              <div key={item.cle} className={styles.paire} data-vue={item.cle} data-etat={etat} aria-hidden={etat !== "actif"}>
                <Image src={item.src} alt={etat === "actif" ? item.alt : ""} fill sizes="(max-width: 768px) 100vw, 50vw" priority={item.cle === initial} />
              </div>
            );
          })}
          {sheen > 0 && !reduit ? <span key={sheen} className={styles.sheen} data-testid="sheen" /> : null}
        </div>
        {coloris.map((item) => (
          <div key={`reflet-${item.cle}`} className={styles.reflet} data-etat={etatDe(item.cle, courant, sortie)} aria-hidden="true">
            <Image src={item.src} alt="" fill sizes="40vw" />
          </div>
        ))}
        <div className={styles.ombre} aria-hidden="true" />
      </div>
    </div>
  );
}
