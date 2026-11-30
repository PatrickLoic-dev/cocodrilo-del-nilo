"use client";

import { useState } from "react";
import clsx from "clsx";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Juste sous l'en-tête : une ancre (scroll-padding de 100 px) active bien sa propre section */
const READING_LINE = 140;

/** Sommaire collant : suit la section lue. Les sections portent l'identifiant `section-1`, `section-2`… */
export function TableOfContents({ titles }: { titles: readonly string[] }) {
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      titles.forEach((_, i) => {
        ScrollTrigger.create({
          trigger: `#section-${i + 1}`,
          start: `top ${READING_LINE}px`,
          end: `bottom ${READING_LINE}px`,
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    },
    { dependencies: [titles], revertOnUpdate: true },
  );

  return (
    <nav aria-label="Sommaire" className="sticky top-24 flex flex-col">
      <span className="label pb-3">Sommaire</span>
      <ol>
        {titles.map((title, i) => (
          <li key={title} className="border-t border-tone-line">
            <a
              href={`#section-${i + 1}`}
              aria-current={i === active ? "location" : undefined}
              className={clsx(
                "flex items-baseline gap-2.5 py-2.5 text-small leading-[1.4] no-underline transition-colors duration-(--d-micro) hover:text-tone-accent",
                i === active ? "font-semibold text-tone-accent" : "text-tone-title",
              )}
            >
              <span className="font-mono text-label font-normal text-tone-label">{String(i + 1).padStart(2, "0")}</span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
