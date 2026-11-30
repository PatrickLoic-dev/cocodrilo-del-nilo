import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases } from "@/content/cas";
import { serviceHref, services } from "@/content/services";
import { cities, findCity } from "@/content/villes";
import { CaseCard } from "@/components/sections/case-card";
import { ClosingCta } from "@/components/sections/closing-cta";
import { EditionMiniGrid } from "@/components/sections/edition-cards";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { CityContactButton } from "@/components/ui/contact-button";
import { FaqSection } from "@/components/ui/faq";
import { Lead, PageTitle, Section, SectionHead, SectionTitle, TextLink } from "@/components/ui/section";

type Props = { params: Promise<{ ville: string }> };

// Segment racine : toute autre adresse renvoie une 404 statique
export const dynamicParams = false;
export const generateStaticParams = () => cities.map(({ slug }) => ({ ville: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = findCity((await params).ville);
  if (!city) return {};
  return { title: `Agence digitale à ${city.name}`, description: city.intro, alternates: { canonical: `/${city.slug}` } };
}

export default async function CityPage({ params }: Props) {
  const city = findCity((await params).ville);
  if (!city) notFound();

  return (
    <>
      <Section photo={city.photo} priority className="min-h-190" inner="gap-6 py-section">
        <Breadcrumb items={[{ label: "Villes", href: "/#villes" }, { label: city.name }]} />
        <PageTitle>
          {city.name}
          <span className="text-vert">.</span>
        </PageTitle>
        <div className="flex flex-wrap items-start gap-12">
          <div className="min-w-0 flex-[2_1_32.5rem]">
            <Lead>{city.intro}</Lead>
          </div>
          <div className="flex min-w-0 flex-[1_1_20rem] flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/brief" arrow>
                Votre brief
              </ButtonLink>
              <CityContactButton city={city} />
            </div>
            <p className="text-body text-tone-body">
              {city.shortAddress} · {city.phone}
            </p>
            {city.english && (
              <p className="text-body text-tone-body">
                Services en français et en anglais · <span lang="en">{city.english}</span>
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section id="services" inner="gap-6 py-section">
        <SectionTitle>Ce qu’on fait à {city.name}</SectionTitle>
        <ul className="grid cols-fill-70 gap-x-8">
          {services.map((service) => (
            <li key={service.label} className="border-t border-tone-rule">
              <Link
                href={serviceHref(service, city.slug)}
                className="group/service title flex items-center justify-between gap-3 py-5 text-t6 text-tone-title no-underline transition-colors duration-(--d-ui) hover:text-tone-accent"
              >
                {service.label}
                <span
                  aria-hidden="true"
                  className="text-[1.125rem] text-tone-accent transition-transform duration-(--d-ui) ease-sortie group-hover/service:translate-x-1"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="noir" inner="gap-7 py-section">
        <SectionHead title={`Les éditions, en ${city.currencyName}`} aside={<TextLink href="/editions#comparer">Comparer les éditions →</TextLink>} />
        <EditionMiniGrid city={city} />
      </Section>

      <Section photo={city.teamPhoto} className="min-h-120" inner="gap-4 py-section">
        <SectionTitle>Une équipe sur place à {city.name}</SectionTitle>
        <Lead>Rendez-vous à l’agence, sur WhatsApp ou en visio : on avance au rythme de votre marché.</Lead>
      </Section>

      <Section tone="gris" inner="gap-8 py-section">
        <SectionTitle>{city.casesTitle}</SectionTitle>
        <div className="grid cols-fill-80 gap-4">
          {cases.map((item) => (
            <CaseCard key={item.slug} item={item} text={item.city} className="min-h-95 rounded-[1.25rem]" />
          ))}
        </div>
        <p className="text-body text-tone-body">Avis Google de l’agence de {city.name} : [À FOURNIR]</p>
      </Section>

      <FaqSection title={`Questions fréquentes à ${city.name}`} items={city.faq} />

      <ClosingCta title={`On se parle à ${city.name} ?`}>
        <ButtonLink href="/brief" arrow>
          Votre brief
        </ButtonLink>
        <CityContactButton city={city} />
      </ClosingCta>
    </>
  );
}
