"use client";

import Link from "next/link";
import { useRef } from "react";
import { languages, mobileNav } from "@/content/site";
import { cities } from "@/content/villes";
import { duration, gsap, prefersMotion, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/contact-button";
import { PhotoCard } from "@/components/ui/photo";
import { Logo } from "./logo";

const toggleClass = "min-h-11 rounded-full border border-charbon px-4 font-mono text-crumb text-blanc uppercase";

/**
 * Menu plein écran. <dialog> natif : piège du focus, Échap et inertie du reste
 * de la page fournis par le navigateur.
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { contextSafe } = useGSAP({ scope: dialog });

  const show = contextSafe(() => {
    dialog.current?.showModal();
    if (!prefersMotion()) return;
    gsap.from("[data-entry]", { opacity: 0, y: 16, duration: duration.ui, stagger: 0.03, ease: "sortie", clearProps: "opacity,transform" });
  });

  return (
    <>
      <button type="button" aria-label="Ouvrir le menu" aria-haspopup="dialog" onClick={show} className={toggleClass}>
        Menu
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(event) => {
          // Un lien suivi referme le menu, même vers une ancre de la page courante
          if (event.target instanceof Element && event.target.closest("a")) dialog.current?.close();
        }}
        className="tone-noir m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto px-5 pt-4 pb-6 open:flex open:flex-col"
      >
        <div className="flex min-h-13 items-center justify-between">
          <Link href="/" aria-label="Cocodrilo del Nilo, accueil" className="no-underline">
            <Logo className="text-t6" />
          </Link>
          <button type="button" aria-label="Fermer le menu" onClick={() => dialog.current?.close()} className={toggleClass}>
            Fermer
          </button>
        </div>

        <nav aria-label="Menu mobile" className="mt-6 flex flex-col">
          {mobileNav.map((item) => (
            <Link key={item.label} href={item.href} data-entry="" className="display border-b border-ligne py-2 text-t2 leading-[1.1] text-blanc no-underline">
              {item.label}
            </Link>
          ))}
        </nav>

        <div data-entry="" className="mt-6 grid grid-cols-3 gap-2">
          {cities.map((city) => (
            <PhotoCard key={city.slug} href={`/${city.slug}`} photo={city.photo} alt="" sizes="140px" className="min-h-24 rounded-[0.875rem] p-2.5!">
              <span className="title text-[1.0625rem]">{city.name}</span>
            </PhotoCard>
          ))}
        </div>

        <div data-entry="" className="mt-auto flex flex-col gap-2.5 pt-6">
          <ButtonLink href="/brief" size="lg" arrow>
            Votre brief
          </ButtonLink>
          <WhatsAppButton className="min-h-13">WhatsApp</WhatsAppButton>
          <span className="text-center font-mono text-crumb text-gris">{languages.map((l) => l.code).join(" · ")}</span>
        </div>
      </dialog>
    </>
  );
}
