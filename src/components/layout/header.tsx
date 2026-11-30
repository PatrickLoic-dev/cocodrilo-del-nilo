"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { languages, mainNav, serviceMenu, serviceMenuPhoto, type NavPanel } from "@/content/site";
import { cities } from "@/content/villes";
import { duration, Flip, gsap, prefersMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/button";
import { PhotoBackdrop, PhotoCard } from "@/components/ui/photo";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

type PanelId = NavPanel | "langue";

/** Au-delà de ce défilement, la barre devient une pastille */
const PILL_AT = 80;
const PANEL = "menu-panneau";

const itemClass =
  "inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-body whitespace-nowrap text-blanc no-underline " +
  "transition-colors duration-(--d-micro) hover:bg-blanc/10 aria-expanded:bg-blanc/10 group-data-[pill=true]/nav:px-2.5";

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      className="opacity-70 transition-transform duration-(--d-ui) group-aria-expanded/trigger:rotate-180"
    >
      <path d="M2 3.5 L5 6.5 L8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ServicesPanel() {
  return (
    <div className="glass grid w-[min(60rem,calc(100vw-2.5rem))] grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.1fr)] gap-4 rounded-3xl border p-6">
      {serviceMenu.map((group) => (
        <div key={group.title} className="flex flex-col gap-1">
          <span className="label px-3 pb-2">{group.title}</span>
          {group.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block rounded-xl px-3 py-2.5 text-copy leading-tight text-blanc no-underline transition-colors duration-(--d-micro) hover:bg-blanc/10"
            >
              {link.label}
            </Link>
          ))}
        </div>
      ))}
      <Link
        href="/brief"
        className="relative isolate flex min-h-55 flex-col justify-end gap-2 overflow-hidden rounded-[1.125rem] border border-transparent p-5 text-blanc no-underline transition-colors duration-(--d-micro) hover:border-vert"
      >
        <PhotoBackdrop photo={serviceMenuPhoto} sizes="280px" />
        <span className="display text-t5 leading-[1.05]">Pas sûr de ce qu’il vous faut ?</span>
        <span className="text-small text-vert">Votre brief en 2 minutes →</span>
      </Link>
    </div>
  );
}

function CitiesPanel() {
  return (
    <div className="glass grid w-[min(47.5rem,calc(100vw-2.5rem))] grid-cols-3 gap-3 rounded-3xl border p-4">
      {cities.map((city) => (
        <PhotoCard key={city.slug} href={`/${city.slug}`} photo={city.photo} alt="" sizes="280px" className="min-h-45 gap-1! rounded-[1.125rem] p-5!">
          <span className="display text-t4">{city.name}</span>
          <span className="font-mono text-label text-brume">
            {city.country} · {city.currency}
          </span>
        </PhotoCard>
      ))}
    </div>
  );
}

function LanguagePanel() {
  return (
    <ul className="glass flex w-50 flex-col rounded-[1.125rem] border p-2">
      {languages.map((language) => (
        <li
          key={language.code}
          lang={language.lang}
          aria-current={language.live ? "true" : undefined}
          className={clsx("flex items-center justify-between px-3.5 py-2.5 text-body", language.live ? "text-vert" : "text-gris")}
        >
          {language.label}
          <span lang="fr" className="font-mono text-label text-gris">
            {language.live ? language.code : "Bientôt"}
          </span>
        </li>
      ))}
    </ul>
  );
}

const panels: Record<PanelId, ReactNode> = { services: <ServicesPanel />, villes: <CitiesPanel />, langue: <LanguagePanel /> };

/**
 * Barre pleine largeur transparente en haut de page ; dès 80 px, elle se rétracte en
 * pastille de verre fumé. Une seule navigation dans le DOM : `data-pill` change la mise
 * en page et GSAP Flip anime le passage, sans re-rendu React.
 */
export function Header() {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState<PanelId | null>(null);

  useGSAP(
    () => {
      const setPill = (pill: boolean) => {
        const header = root.current;
        const shell = bar.current;
        if (!header || !shell || header.dataset.pill === String(pill)) return;

        // Barre masquée (mobile) ou mouvement réduit : le CSS suffit
        if (!shell.offsetWidth || !prefersMotion()) {
          header.dataset.pill = String(pill);
          return;
        }
        const targets = [shell, ...shell.querySelectorAll("[data-flip]")];
        const state = Flip.getState(targets, { props: "backgroundColor,borderRadius" });
        Flip.killFlipsOf(targets, true);
        header.dataset.pill = String(pill);
        Flip.from(state, { duration: duration.nav, ease: "sortie", nested: true });
      };

      ScrollTrigger.create({ start: PILL_AT, end: 1e7, onToggle: (self) => setPill(self.isActive) });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!open) return;
      const moving = prefersMotion();
      gsap.from(panel.current, {
        opacity: 0,
        y: moving ? -8 : 0,
        duration: moving ? duration.ui : duration.reduced,
        ease: "sortie",
        clearProps: "opacity,transform",
      });
    },
    { dependencies: [open] },
  );

  // Échap (focus rendu au bouton), clic ou focus hors de l'en-tête : on referme
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      trigger.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  const panelTrigger = (id: PanelId, label: string, className?: string) => (
    <button
      key={id}
      type="button"
      aria-expanded={open === id}
      aria-controls={open === id ? PANEL : undefined}
      onClick={(event) => {
        trigger.current = event.currentTarget;
        setOpen((previous) => (previous === id ? null : id));
      }}
      className={clsx("group/trigger", itemClass, className)}
    >
      {label} <Chevron />
    </button>
  );

  return (
    <header ref={root} data-pill="false" data-print="hide" className="group/nav pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        ref={bar}
        className={clsx(
          "wrap pointer-events-auto hidden items-center justify-between gap-4 border border-transparent py-4.5 lg:flex",
          "group-data-[pill=true]/nav:glass group-data-[pill=true]/nav:mt-3 group-data-[pill=true]/nav:w-fit group-data-[pill=true]/nav:gap-1",
          "group-data-[pill=true]/nav:rounded-[1.25rem] group-data-[pill=true]/nav:p-1.5 group-data-[pill=true]/nav:pl-2",
        )}
      >
        <Link href="/" data-flip="" aria-label="Cocodrilo del Nilo, accueil" className="shrink-0 no-underline">
          <Logo className="hidden text-[1.625rem] xl:inline xl:group-data-[pill=true]/nav:hidden" />
          <span
            aria-hidden="true"
            className="display flex size-10 items-center justify-center rounded-xl bg-vert text-t6 text-noir italic xl:hidden xl:group-data-[pill=true]/nav:flex"
          >
            C.
          </span>
        </Link>

        <nav data-flip="" aria-label="Navigation principale" className="flex shrink-0 items-center gap-0.5 group-data-[pill=true]/nav:gap-0">
          {mainNav.map((item) =>
            "panel" in item ? (
              panelTrigger(item.panel, item.label)
            ) : (
              <Link key={item.href} href={item.href} aria-current={pathname.startsWith(item.href) ? "page" : undefined} className={itemClass}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div data-flip="" className="flex shrink-0 items-center gap-2 group-data-[pill=true]/nav:gap-1">
          {panelTrigger("langue", "FR", "font-mono text-crumb! text-brume!")}
          <ButtonLink href="/brief" size="sm" arrow>
            Votre brief
          </ButtonLink>
        </div>
      </div>

      {open && (
        <div
          id={PANEL}
          ref={panel}
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) setOpen(null);
          }}
          className={clsx("wrap hidden pt-2.5 lg:flex", open === "langue" ? "justify-end" : "justify-center px-5!")}
        >
          <div className="pointer-events-auto">{panels[open]}</div>
        </div>
      )}

      <div
        className={clsx(
          "pointer-events-auto mx-3 mt-2 flex items-center justify-between rounded-[1.125rem] border border-transparent px-4 py-3 lg:hidden",
          "transition-[background-color,border-color] duration-300 ease-sortie group-data-[pill=true]/nav:glass",
        )}
      >
        <Link href="/" aria-label="Cocodrilo del Nilo, accueil" className="no-underline">
          <Logo className="text-[1.3125rem]" />
        </Link>
        <MobileMenu />
      </div>
    </header>
  );
}
