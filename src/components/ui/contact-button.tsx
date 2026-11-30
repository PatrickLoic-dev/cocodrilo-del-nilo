"use client";

import type { ReactNode } from "react";
import { telHref, whatsAppHref } from "@/content/site";
import { defaultCity, type City } from "@/content/villes";
import { useVisitor } from "@/lib/visitor";
import { Arrow, buttonClass } from "./button";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Numéro WhatsApp de la ville active, ou celui de Dakar si elle n'en a pas */
export const useWhatsApp = (text?: string) => {
  const { city } = useVisitor();
  return whatsAppHref(city.hasWhatsApp ? city : defaultCity, text);
};

type Props = { children?: ReactNode; text?: string; variant?: "primary" | "solid" | "outline"; arrow?: boolean; className?: string };

export function WhatsAppButton({ children = "Écrire sur WhatsApp", text, variant = "outline", arrow, className }: Props) {
  return (
    <a href={useWhatsApp(text)} {...external} className={buttonClass({ variant, className })}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}

/** Contact direct d'une ville précise : WhatsApp quand elle en a un, appel sinon */
export function CityContactButton({ city }: { city: City }) {
  return city.hasWhatsApp ? (
    <a href={whatsAppHref(city)} {...external} className={buttonClass({ variant: "outline" })}>
      WhatsApp {city.name}
    </a>
  ) : (
    <a href={telHref(city)} className={buttonClass({ variant: "outline" })}>
      Nous appeler
    </a>
  );
}

export function WhatsAppTextLink({ children }: { children: ReactNode }) {
  return (
    <a href={useWhatsApp()} {...external} className="text-tone-accent underline hover:text-tone-title">
      {children}
    </a>
  );
}
