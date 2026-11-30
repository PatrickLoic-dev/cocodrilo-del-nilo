"use client";

import { useRef } from "react";
import { gsap, motionOk, useGSAP } from "@/lib/gsap";

const REACH = 3;

/** L'œil qui guette : le point vert du logo suit le curseur, 3 px au plus. */
export function EyeDot() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(`${motionOk} and (pointer: fine)`, () => {
      const eye = ref.current;
      if (!eye) return;
      const toX = gsap.quickTo(eye, "x", { duration: 0.4, ease: "sortie" });
      const toY = gsap.quickTo(eye, "y", { duration: 0.4, ease: "sortie" });

      const follow = (event: PointerEvent) => {
        const box = eye.getBoundingClientRect();
        if (!box.width) return; // logo masqué à cette largeur
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(REACH, distance / 40);
        toX((dx / distance) * reach);
        toY((dy / distance) * reach);
      };

      window.addEventListener("pointermove", follow, { passive: true });
      return () => window.removeEventListener("pointermove", follow);
    });
  });

  return (
    <span ref={ref} aria-hidden="true" className="inline-block text-vert">
      .
    </span>
  );
}
