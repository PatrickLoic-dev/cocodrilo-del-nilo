import type { Metadata } from "next";
import { getImageProps } from "next/image";
import { cases, homeProofs } from "@/content/cas";
import { articleHref, homeArticles } from "@/content/journal";
import { photos } from "@/content/photos";
import { telHref, whatsAppHref } from "@/content/site";
import { cities } from "@/content/villes";
import { FooterBar } from "@/components/layout/footer";
import { StrikeTitle } from "@/components/motion/strike";
import { CaseCard } from "@/components/sections/case-card";
import { HomeEditionGrid } from "@/components/sections/edition-cards";
import { HomeBrief } from "@/components/sections/home-brief";
import { ButtonLink } from "@/components/ui/button";
import { CityPicker } from "@/components/ui/city-picker";
import { PhotoCard } from "@/components/ui/photo";
import { Accent, RuleColumns, Section, SectionHead, SectionTitle, Stats, TextLink } from "@/components/ui/section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const method = [
  { mark: "A", title: "Observer", text: "Audit, marché, concurrence, personas et objectifs SMART." },
  { mark: "B", title: "Se positionner", text: "Plateforme de marque, identité, site et parcours de conversion." },
  { mark: "C", title: "Publier", text: "Calendrier éditorial, contenus, communauté et publicité." },
  { mark: "D", title: "Frapper juste", text: "Suivi, KPIs, optimisation continue du retour sur investissement." },
];

/** Deux cadrages du croc : un seul est téléchargé, selon la largeur d'écran. */
function Crocodile() {
  const common = { alt: "Crocodile du Nil, à l'affût", sizes: "100vw" };
  const desktop = getImageProps({ ...common, src: photos.crocodile }).props;
  const { srcSet: mobileSet, ...img } = getImageProps({ ...common, src: photos.crocodileMobile, priority: true }).props;
  return (
    <picture>
      <source media="(min-width: 48rem)" srcSet={desktop.srcSet} sizes="100vw" width={desktop.width} height={desktop.height} />
      <img {...img} alt={common.alt} srcSet={mobileSet} fetchPriority="high" className="relative z-1 mt-6 block h-auto w-full md:-mt-12" />
    </picture>
  );
}

export default function HomePage() {
  return (
    <>
      <section data-tone="noir" aria-labelledby="hero-titre" className="tone-noir relative overflow-hidden">
        <div className="wrap relative z-2 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 pt-section-sm">
          <div className="min-w-0 flex-[999_1_40rem]">
            <StrikeTitle id="hero-titre" className="display text-hero tracking-[-0.035em]">
              On observe.
              <br />
              Puis on frappe <Accent>juste.</Accent>
            </StrikeTitle>
          </div>
          <div className="flex max-w-110 min-w-0 flex-[1_1_21.25rem] flex-col gap-6 pb-3">
            <p className="text-lead text-tone-lead">
              Branding, sites, e-commerce, applications et marketing pour les marques qui veulent prendre position en Afrique et au-delà. On étudie
              votre terrain avant d'agir — puis on mesure ce que ça rapporte.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#brief" size="lg" arrow>
                Votre brief en 2 minutes
              </ButtonLink>
              <ButtonLink href="#cas" size="lg" variant="outline">
                Voir les résultats
              </ButtonLink>
            </div>
          </div>
        </div>
        <Crocodile />
        <div className="wrap relative flex flex-wrap items-center justify-between gap-3 pb-8">
          <CityPicker label="Votre ville" />
          <span lang="wo" className="font-display text-[1.25rem] text-tone-lead italic">
            Dalal ak jàmm
          </span>
        </div>
      </section>

      <div aria-hidden="true" className="h-1.5 bg-vert" />

      <Section id="cas" aria-labelledby="preuves-titre" inner="gap-12 py-section-lg">
        <SectionHead
          title={<span id="preuves-titre">Du nom de marque à la première place sur Google au Sénégal.</span>}
          className="max-w-190!"
          aside={<TextLink href="/cas/gazelle-dor">Lire le récit complet →</TextLink>}
        />
        <Stats items={homeProofs} />
        <p className="font-mono text-label text-tone-label">
          Gazelle d'Or, bijouterie à Dakar · source : outils analytiques du projet · 1ᵉʳ sept. 2025 → 31 août 2026
        </p>
      </Section>

      <HomeBrief />

      <Section id="editions" aria-labelledby="editions-titre" inner="gap-10 py-section-lg">
        <SectionHead
          title={<span id="editions-titre">Six éditions. De l'œuf au territoire.</span>}
          className="max-w-190!"
          aside={
            <p className="max-w-105 text-copy text-tone-body">
              Chaque édition est un point de départ clair : un livrable, un délai, un prix. On l'ajuste ensuite à votre terrain.
            </p>
          }
        />
        <HomeEditionGrid />
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/editions#comparer" variant="outline">
            Comparer les éditions
          </ButtonLink>
          <span className="text-small text-tone-label">Paiement Wave, Orange Money, PayPal ou virement.</span>
        </div>
      </Section>

      <Section tone="gris" aria-labelledby="projets-titre" inner="gap-10 py-section-lg">
        <SectionHead
          title={<span id="projets-titre">Des projets réels, à Dakar d'abord.</span>}
          className="max-w-190!"
          aside={<span className="font-mono text-crumb text-tone-label">30+ entreprises · 45+ projets · 3 pays</span>}
        />
        <div className="grid cols-fit-80 gap-4">
          {cases.map((item) => (
            <CaseCard key={item.slug} item={item} {...item.home} titleClass="display text-card" className="min-h-115 rounded-3xl" />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-body text-tone-body">Avis Google : [À FOURNIR] note moyenne et 3 avis récents.</span>
          <TextLink href="/cas">Tous les cas clients →</TextLink>
        </div>
      </Section>

      <Section tone="noir" aria-labelledby="methode-titre" inner="gap-12 py-section-lg">
        <SectionHead
          title={<span id="methode-titre">Observer, patienter, frapper au bon moment.</span>}
          className="max-w-205!"
          aside={<TextLink href="/methode">Découvrir la méthode · dès 636 $ CA / mois →</TextLink>}
        />
        <RuleColumns items={method} numbered />
      </Section>

      <Section aria-labelledby="journal-titre" inner="gap-10 py-section-lg">
        <SectionHead title={<span id="journal-titre">Le journal</span>} aside={<TextLink href="/journal">Tous les articles →</TextLink>} />
        <div className="grid cols-fit-70 gap-4">
          {homeArticles.map((article) => (
            <PhotoCard
              key={article.slug}
              href={articleHref(article)}
              photo={article.photo ?? "travail"}
              alt={article.alt ?? ""}
              className="min-h-110 rounded-[1.25rem]"
            >
              <span className="label text-vert">
                {article.kicker} · {article.minutes} min
              </span>
              <h3 className="title text-t5">{article.title}</h3>
            </PhotoCard>
          ))}
        </div>
      </Section>

      <Section id="villes" tone="noir" aria-labelledby="villes-titre" className="border-t-6 border-vert" inner="gap-12 pt-section pb-10">
        <SectionTitle id="villes-titre">Trois rives. Une seule stratégie.</SectionTitle>
        <div className="grid cols-fit-65 gap-4">
          {cities.map((city) => (
            <div key={city.slug} className="group/city relative">
              <PhotoCard href={`/${city.slug}`} photo={city.photo} alt={city.alt} className="min-h-105 rounded-3xl pb-16!">
                <h3 className="display text-t2">
                  {city.name}
                  <span className="text-vert">.</span>
                </h3>
                <span className="text-body text-tone-body">{city.address}</span>
              </PhotoCard>
              {/* Lien frère de la carte : un lien ne peut pas en contenir un autre */}
              <a
                href={city.slug === "dakar" ? whatsAppHref(city) : telHref(city)}
                className="absolute bottom-5 left-7 z-1 py-2 text-body font-semibold text-vert no-underline hover:text-blanc"
              >
                {city.phone}
                {city.slug === "dakar" && " · WhatsApp"} →
              </a>
            </div>
          ))}
        </div>
        <footer>
          <FooterBar thanks />
        </footer>
      </Section>
    </>
  );
}
