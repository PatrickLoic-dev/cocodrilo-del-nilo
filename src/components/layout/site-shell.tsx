import type { ReactNode } from "react";
import { SectionLids } from "@/components/motion/section-lids";
import { Header } from "./header";
import { MobileBar } from "./mobile-bar";

/** Gabarit commun. L'espace de 84 px sous l'en-tête fixe reste noir, comme chaque héros. */
export function SiteShell({ footer, children }: { footer?: ReactNode; children: ReactNode }) {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-60 rounded-full bg-vert px-5 py-3 font-semibold text-noir focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" className="pt-(--header-h)">
        {children}
      </main>
      {footer}
      <MobileBar />
      <SectionLids />
    </>
  );
}
