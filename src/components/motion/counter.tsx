"use client";

import { useRef } from "react";
import { duration, gsap, motionOk, useGSAP } from "@/lib/gsap";

// « +245 % », « 30+ », « 360° » comptent ; « n°1 », « — » ou « iOS + Android » restent fixes
const COUNTABLE = /^(\+?)(\d+)(\D*)$/;

/** Chiffre qui compte : 0 → valeur en 1,2 s. La valeur finale est dans le HTML et lue telle quelle. */
export function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const match = COUNTABLE.exec(value);
      const el = ref.current;
      if (!match || !el) return;
      const [, prefix = "", digits = "0", suffix = ""] = match;

      gsap.matchMedia().add(motionOk, () => {
        const state = { n: 0 };
        const render = () => void (el.textContent = `${prefix}${Math.round(state.n)}${suffix}`);
        gsap.to(state, {
          n: Number(digits),
          duration: duration.count,
          ease: "sortie",
          onUpdate: render,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
        return () => void (el.textContent = value);
      });
    },
    { dependencies: [value], revertOnUpdate: true },
  );

  return (
    <span className="whitespace-nowrap">
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
