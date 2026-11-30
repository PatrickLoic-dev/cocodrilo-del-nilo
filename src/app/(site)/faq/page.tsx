import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/closing-cta";
import { FaqExplorer } from "@/components/sections/faq-explorer";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/contact-button";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description: "L’agence, les sites et applications, le marketing, le SEO et GEO, les budgets : toutes les réponses.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <FaqExplorer />
      <ClosingCta title="Votre question n’y est pas ?">
        <WhatsAppButton variant="primary" arrow />
        <ButtonLink href="/brief" variant="outline">
          Votre brief
        </ButtonLink>
      </ClosingCta>
    </>
  );
}
