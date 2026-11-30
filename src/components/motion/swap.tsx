"use client";

import { useRef, type ReactNode } from "react";
import { duration, gsap, prefersMotion, useGSAP } from "@/lib/gsap";

/**
 * Arrivée nette d'un contenu remplacé (étape, filtre, recommandation).
 * Rien au premier affichage ; un simple fondu de 150 ms en mouvement réduit.
 */
export function Swap({ id, className, children }: { id: string | number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRef(id);

  useGSAP(
    () => {
      if (shown.current === id) return;
      shown.current = id;
      const moving = prefersMotion();
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: moving ? 12 : 0 },
        { opacity: 1, y: 0, duration: moving ? duration.ui : duration.reduced, ease: "sortie", clearProps: "opacity,transform" },
      );
    },
    { dependencies: [id] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
