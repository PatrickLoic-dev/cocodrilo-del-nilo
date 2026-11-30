"use client";

import { usePathname } from "next/navigation";
import { duration, gsap, motionOk, ScrollTrigger, useGSAP } from "@/lib/gsap";

const isLight = (el: HTMLElement) => el.dataset.tone === "blanc" || el.dataset.tone === "gris";

/**
 * La bascule : à chaque passage noir ↔ blanc, une paupière horizontale s'ouvre sur la section.
 * Un seul îlot pour toute la page : les sections restent des composants serveur et ne
 * déclarent que `data-tone`. Le dessin des paupières est dans globals.css ([data-lid]).
 */
export function SectionLids() {
  const pathname = usePathname();

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const main = document.querySelector("main");
        const sections = gsap.utils.toArray<HTMLElement>("main [data-tone]");

        sections.forEach((section, i) => {
          const previous = sections[i - 1];
          if (!previous || isLight(previous) === isLight(section)) return;
          // Ne jamais recouvrir ce qui est déjà à l'écran ou au-dessus
          if (section.getBoundingClientRect().top < window.innerHeight) return;

          section.dataset.lid = previous.dataset.tone;
          const open = gsap.fromTo(
            section,
            { "--lid": 1 },
            {
              "--lid": 0,
              duration: duration.lid,
              ease: "observe",
              paused: true,
              onComplete: () => void delete section.dataset.lid,
            },
          );
          ScrollTrigger.create({
            trigger: section,
            // Les deux paupières (40svh) couvrent exactement la part visible à cet instant
            start: "top 60%",
            once: true,
            onEnter: () => {
              // Saut d'ancre ou défilement très rapide : la paupière flotterait en plein écran
              const late = section.getBoundingClientRect().top < window.innerHeight * 0.4;
              if (late) open.progress(1);
              else open.play();
            },
          });
        });

        // Filtres et FAQ changent la hauteur de la page : on recale les déclencheurs
        let frame = 0;
        const observer = new ResizeObserver(() => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => ScrollTrigger.refresh());
        });
        if (main) observer.observe(main);

        return () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          sections.forEach((section) => delete section.dataset.lid);
        };
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
