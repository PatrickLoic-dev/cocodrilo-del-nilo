import type { Metadata } from "next";
import { cases } from "@/content/cas";
import { CaseCard } from "@/components/sections/case-card";
import { CaseList } from "@/components/sections/case-list";
import { ClosingCta } from "@/components/sections/closing-cta";
import { ButtonLink } from "@/components/ui/button";
import { Accent, Lead, PageTitle, Placeholder, Section, SectionTitle } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Cas clients",
  description: "30+ entreprises accompagnées, 45+ projets livrés dans 3 pays : branding, sites, e-commerce et applications.",
  alternates: { canonical: "/cas" },
};

const LOGOS = 6;

export default function CasesPage() {
  return (
    <>
      <Section photo="football" priority className="min-h-155" inner="gap-7 py-section">
        <PageTitle>
          Des résultats,
          <br />
          pas des <Accent>promesses.</Accent>
        </PageTitle>
        <Lead>30+ entreprises accompagnées, 45+ projets livrés dans 3 pays. Voici ceux que nous pouvons vous raconter.</Lead>
      </Section>

      <Section aria-label="Nos cas clients" inner="gap-9 py-section">
        <div className="grid cols-fill-80 gap-4">
          {cases.map((item) => (
            <CaseCard key={item.slug} item={item} {...item.index} titleClass="title text-t3" className="min-h-95 rounded-3xl" />
          ))}
        </div>
        <CaseList />
      </Section>

      <Section tone="gris" inner="gap-7 py-section">
        <SectionTitle>Ils nous font confiance</SectionTitle>
        <div className="grid cols-fill-45 gap-3">
          {Array.from({ length: LOGOS }, (_, i) => (
            <Placeholder key={i} className="h-24 rounded-2xl">
              Logo [À FOURNIR]
            </Placeholder>
          ))}
        </div>
        <p className="text-body text-tone-body">Avis Google et Sortlist : [À FOURNIR] — note moyenne et trois avis récents.</p>
      </Section>

      <ClosingCta title="Votre projet sera le prochain récit.">
        <ButtonLink href="/brief" arrow>
          Votre brief
        </ButtonLink>
      </ClosingCta>
    </>
  );
}
