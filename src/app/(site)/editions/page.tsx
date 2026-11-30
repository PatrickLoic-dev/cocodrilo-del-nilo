import type { Metadata } from "next";
import { addOns, comparison, editions, editionsFaq } from "@/content/editions";
import { ClosingCta } from "@/components/sections/closing-cta";
import { EditionGrid } from "@/components/sections/edition-cards";
import { ButtonLink } from "@/components/ui/button";
import { CityPicker } from "@/components/ui/city-picker";
import { WhatsAppButton } from "@/components/ui/contact-button";
import { FaqSection } from "@/components/ui/faq";
import { Figure } from "@/components/ui/photo";
import { Accent, Lead, PageTitle, Section, SectionTitle } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Éditions",
  description: "Six éditions, du logo à l’accompagnement 360° : un livrable, un délai, un prix en XOF, XAF ou CAD.",
  alternates: { canonical: "/editions" },
};

const cellClass = "border-b border-tone-line px-4 py-3.5 text-left";

export default function EditionsPage() {
  return (
    <>
      <Section tone="noir">
        <div className="flex flex-wrap items-start gap-12">
          <div className="flex min-w-0 flex-[2_1_37.5rem] flex-col gap-7">
            <PageTitle>
              Six éditions.
              <br />
              De l’œuf au <Accent>territoire.</Accent>
            </PageTitle>
            <Lead>
              Chaque édition est un point de départ clair : un livrable, un délai, un prix. On l’ajuste ensuite à votre terrain, à votre marché et à
              vos ambitions.
            </Lead>
            <CityPicker label="Prix pour" />
          </div>
          <div className="min-w-0 flex-[1_1_20rem]">
            <Figure
              photo="telephone"
              alt="Une femme sourit, téléphone en main"
              sizes="(min-width: 64rem) 400px, 100vw"
              className="aspect-4/5 rounded-[1.75rem]"
            />
          </div>
        </div>
      </Section>

      <Section aria-label="Les six éditions" inner="py-section-sm">
        <EditionGrid />
      </Section>

      <Section tone="gris" inner="gap-3 py-section">
        <SectionTitle>Ajoutez ce qu’il vous faut.</SectionTitle>
        <ul className="grid cols-fill-65 gap-4">
          {addOns.map((item) => (
            <li key={item.title} className="tone-blanc flex flex-col gap-3 rounded-3xl border border-filet p-7">
              <h3 className="title text-[1.5rem] leading-[1.15]">{item.title}</h3>
              <p className="text-body text-tone-body">{item.text}</p>
              <span className="label mt-2 text-tone-accent">{item.price}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="comparer" inner="gap-7 py-section">
        <SectionTitle id="comparer-titre">Comparer les éditions</SectionTitle>
        {/* Défilement horizontal sur mobile ; focalisable pour défiler au clavier */}
        <div role="region" aria-labelledby="comparer-titre" tabIndex={0} className="overflow-x-auto rounded-2xl">
          <table className="w-full min-w-215 border-collapse">
            <thead>
              <tr>
                <td className="border-b border-tone-rule" />
                {editions.map((edition) => (
                  <th key={edition.slug} scope="col" className="title border-b border-tone-rule px-4 py-3.5 text-left text-[1.25rem]">
                    {edition.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className={`label font-normal whitespace-nowrap ${cellClass}`}>
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={editions[i]?.slug} className={`text-body ${cellClass}`}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-body text-tone-body">Publicité payante facturée à part pour l’édition Territoire.</p>
      </Section>

      <FaqSection
        tone="gris"
        title="Questions avant de choisir"
        lead="Paiements locaux, délais, hébergement : l’essentiel avant de vous lancer."
        items={editionsFaq}
      />

      <ClosingCta title="Pas sûr de votre édition ?">
        <ButtonLink href="/brief" arrow>
          Votre brief en 2 minutes
        </ButtonLink>
        <WhatsAppButton />
      </ClosingCta>
    </>
  );
}
