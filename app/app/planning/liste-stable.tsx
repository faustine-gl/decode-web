"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

let minimum = 0;

export function ListeStable({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (minimum > 0) el.style.minHeight = `${minimum}px`;
    const hauteur = el.offsetHeight;
    if (hauteur > minimum) {
      minimum = hauteur;
      el.style.minHeight = `${hauteur}px`;
    }
  });

  return <div ref={ref}>{children}</div>;
}
