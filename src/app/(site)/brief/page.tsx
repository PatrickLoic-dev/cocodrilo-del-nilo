import type { Metadata } from "next";
import { BriefForm } from "@/components/forms/brief-form";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Votre brief",
  description: "Cinq étapes, deux minutes : dites-nous qui vous êtes et ce que vous voulez, on vous recommande une édition.",
  alternates: { canonical: "/brief" },
};

export default function BriefPage() {
  return (
    <Section tone="noir" className="min-h-180" inner="py-section-sm">
      <h1 className="sr-only">Votre brief</h1>
      <BriefForm />
    </Section>
  );
}
