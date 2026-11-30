import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases } from "@/content/cas";
import { findEdition } from "@/content/editions";
import { serviceDetails, serviceHref, services } from "@/content/services";
import { findCity } from "@/content/villes";
import { amountIn, formatAmount } from "@/lib/money";
import { orderHref } from "@/lib/order";
import { CaseCard } from "@/components/sections/case-card";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/contact-button";
import { FaqSection } from "@/components/ui/faq";
import { Accent, Lead, PageTitle, RuleColumns, Section, SectionHead, SectionTitle, TextLink } from "@/components/ui/section";

type Params = { ville: string; service: string };
type Props = { params: Promise<Params> };

export const dynamicParams = false;
export const generateStaticParams = (): Params[] => serviceDetails.map((s) => ({ ville: s.city, service: s.slug }));

function load({ ville, service }: Params) {
  const detail = serviceDetails.find((s) => s.city === ville && s.slug === service);
  const city = findCity(ville);
  const edition = findEdition(detail?.edition);
  return detail && city && edition ? { detail, city, edition } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = load(await params);
  if (!data) return {};
  const { detail, city } = data;
  return {
    title: `${detail.title} à ${city.name}`,
    description: detail.intro,
    alternates: { canonical: `/${city.slug}/${detail.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const data = load(await params);
  if (!data) notFound();
  const { detail, city, edition } = data;
  const price = amountIn(edition.price, city.currency) ?? edition.price.cad;
  const proofs = detail.cases.flatMap((slug) => cases.find((c) => c.slug === slug) ?? []);

  return (
    <>
      <Section photo={city.teamPhoto} priority className="min-h-180" inner="gap-7 py-section">
        <Breadcrumb items={[{ label: city.name, href: `/${city.slug}` }, { label: "Services", href: `/${city.slug}#services` }, { label: detail.title }]} />
        <PageTitle>
          {detail.title}
          <br />à <Accent>{city.name}.</Accent>
        </PageTitle>
        <Lead>{detail.intro}</Lead>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/brief" arrow>
            {detail.cta}
          </ButtonLink>
          <ButtonLink href={`/editions/${edition.slug}`} variant="outline">
            Voir l’édition {edition.name}
          </ButtonLink>
        </div>
      </Section>

      <Section inner="gap-8 py-section">
        <SectionTitle>Pour qui ?</SectionTitle>
        <RuleColumns items={detail.audiences} />
      </Section>

      <Section tone="gris">
        <div className="flex flex-wrap items-start gap-12">
          <div className="flex min-w-0 flex-[1_1_35rem] flex-col items-start gap-3">
            <SectionTitle>Ce que vous obtenez</SectionTitle>
            <Lead>{detail.deliverables}</Lead>
            <TextLink href={`/editions/${edition.slug}`}>Tout le détail de l’édition {edition.name} →</TextLink>
          </div>
          <div className="tone-noir flex min-h-60 min-w-0 flex-[1_1_21.25rem] flex-col items-start gap-3 rounded-3xl p-7">
            <span className="label">
              Édition {edition.code} · {edition.name}
            </span>
            <span className="display text-[clamp(2.25rem,1.6rem+1.8vw,3.25rem)] leading-none">{formatAmount(price, city.currency)}</span>
            <span className="text-body text-tone-body">à partir de · livraison en {edition.delay}</span>
            <ButtonLink href={orderHref(edition, edition.tiers[0])} arrow>
              Commander
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="noir" inner="gap-8 py-section">
        <SectionTitle>Notre process</SectionTitle>
        <RuleColumns items={detail.process} numbered />
      </Section>

      <Section inner="gap-8 py-section">
        <SectionHead title={`Réalisations à ${city.name}`} aside={<TextLink href="/cas">Tous les cas →</TextLink>} />
        <div className="grid cols-fill-105 gap-4">
          {proofs.map((item) => (
            <CaseCard key={item.slug} item={item} {...item.service} titleClass="title text-[2rem] leading-[1.15]" className="min-h-105 rounded-3xl" />
          ))}
        </div>
      </Section>

      <FaqSection tone="gris" items={detail.faq} />

      <Section inner="gap-7 py-section">
        <SectionTitle>Nos autres services à {city.name}</SectionTitle>
        <ul className="flex flex-wrap gap-2.5">
          {services
            .filter((service) => !detail.exclude.includes(service.label))
            .map((service) => (
              <li key={service.label}>
                <Link
                  href={serviceHref(service, city.slug)}
                  className="inline-flex min-h-11 items-center rounded-full border border-tone-title px-4.5 py-3 text-body leading-tight text-tone-title no-underline transition-colors duration-(--d-micro) hover:bg-tone-title hover:text-tone-bg"
                >
                  {service.label}
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <ClosingCta title={detail.closing}>
        <ButtonLink href="/brief" arrow>
          Votre brief
        </ButtonLink>
        <WhatsAppButton />
      </ClosingCta>
    </>
  );
}
