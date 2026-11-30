import type { Metadata } from "next";
import { articleHref, featured } from "@/content/journal";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { JournalBrowser } from "@/components/sections/journal-browser";
import { PhotoCard } from "@/components/ui/photo";
import { Lead, Section, SectionTitle } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Journal",
  description: "Conseils concrets de branding, de web et de marketing, écrits pour les marques africaines.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const href = articleHref(featured);
  return (
    <>
      <JournalBrowser>
        <Section aria-label="À la une" inner="pt-section-sm">
          <PhotoCard
            href={href}
            photo={featured.photo ?? "travail"}
            alt={featured.alt ?? ""}
            sizes="(min-width: 85rem) 1200px, 100vw"
            className="min-h-140 rounded-[1.75rem]"
          >
            <span className="label text-vert">
              À la une · {featured.kicker} · {featured.minutes} min
            </span>
            <h2 className="display max-w-215 text-h2 leading-[1.02]">{featured.title}</h2>
            <Lead>{featured.excerpt}</Lead>
            {href && <span className="font-semibold text-vert">Lire l’article →</span>}
          </PhotoCard>
        </Section>
      </JournalBrowser>

      <Section tone="noir">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex min-w-0 flex-col gap-3">
            <SectionTitle className="max-w-175!">Un conseil par semaine, pas plus.</SectionTitle>
            <Lead>Recevez nos nouveaux articles par e-mail.</Lead>
          </div>
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}
