import { Footer } from "@/components/layout/footer";
import { SiteShell } from "@/components/layout/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { Accent, Lead, PageTitle, Section } from "@/components/ui/section";

export default function NotFound() {
  return (
    <SiteShell footer={<Footer />}>
      <Section tone="noir" inner="gap-7 py-section">
        <PageTitle>
          Cette page a <Accent>plongé.</Accent>
        </PageTitle>
        <Lead>L’adresse a changé ou n’existe plus. Reprenez depuis l’accueil ou dites-nous ce que vous cherchez.</Lead>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/" arrow>
            Retour à l’accueil
          </ButtonLink>
          <ButtonLink href="/brief" variant="outline">
            Votre brief
          </ButtonLink>
        </div>
      </Section>
    </SiteShell>
  );
}
