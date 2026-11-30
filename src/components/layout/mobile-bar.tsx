"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/contact-button";

// Ces parcours ont déjà leur propre action principale
const HIDDEN_ON = ["/brief", "/commande"];

/** Barre d'actions collée en bas de l'écran sur mobile. */
export function MobileBar() {
  if (HIDDEN_ON.includes(usePathname())) return null;
  return (
    <div data-print="hide" className="sticky bottom-0 z-40 flex gap-2.5 border-t border-ligne bg-noir px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
      <ButtonLink href="/brief" arrow className="flex-1">
        Votre brief
      </ButtonLink>
      <WhatsAppButton>WhatsApp</WhatsAppButton>
    </div>
  );
}
