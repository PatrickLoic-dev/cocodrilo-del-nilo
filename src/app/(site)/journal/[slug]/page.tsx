import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articleHref, articles, findArticle } from "@/content/journal";
import { site } from "@/content/site";
import { ShareButtons } from "@/components/sections/share-buttons";
import { TableOfContents } from "@/components/sections/table-of-contents";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { FaqSection } from "@/components/ui/faq";
import { PageTitle, Section, SectionTitle } from "@/components/ui/section";

type Props = { params: Promise<{ slug: string }> };

// Seuls les articles dont le contenu existe ont une page
export const dynamicParams = false;
export const generateStaticParams = () => articles.filter((a) => a.detail).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article?.detail) return {};
  return {
    title: article.detail.heading,
    description: `${article.detail.intro.strong} ${article.detail.intro.text}`,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: { type: "article" },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article?.detail) notFound();
  const { detail } = article;

  return (
    <>
      <Section photo={article.photo ?? "equipe"} priority className="min-h-155" inner="gap-6 py-section">
        <Breadcrumb items={[{ label: "Journal", href: "/journal" }, { label: article.rubric }]} />
        <PageTitle size="sm">{detail.heading}</PageTitle>
        <p className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-crumb text-tone-label">
          <span>{site.name}</span>
          <span>{detail.published}</span>
          <span>mis à jour le {detail.updated}</span>
          <span>{article.minutes} min de lecture</span>
        </p>
      </Section>

      <Section>
        {/* Sommaire collant à côté du texte ; il passe au-dessus sous 1024 px */}
        <div className="grid gap-16 lg:grid-cols-[18.75rem_minmax(0,1fr)]">
          <div>
            <TableOfContents titles={detail.sections.map((s) => s.title)} />
          </div>
          <article className="flex max-w-[68ch] flex-col gap-6 text-[1.1875rem] leading-[1.7] text-graphite">
            <p>
              <strong className="font-bold">{detail.intro.strong}</strong> {detail.intro.text}
            </p>
            {detail.sections.map((section, i) => (
              <section key={section.title} id={`section-${i + 1}`} className="flex flex-col gap-6">
                <h2 className="display mt-6 text-[2.25rem] leading-[1.1] text-tone-title">
                  {i + 1}. {section.title}
                </h2>
                <p>{section.body}</p>
                {i === 0 && (
                  <aside aria-label="Édition liée" className="tone-gris flex flex-col items-start gap-3 rounded-r-[1.25rem] border-l-4 border-vert px-6.5 py-6">
                    <span className="label">Édition liée</span>
                    <span className="display text-[1.875rem] leading-none">{detail.edition.title}</span>
                    <p className="text-copy leading-[1.55] text-tone-body">{detail.edition.text}</p>
                    <ButtonLink href={`/editions/${detail.edition.slug}`} variant="solid" arrow>
                      {detail.edition.cta}
                    </ButtonLink>
                  </aside>
                )}
              </section>
            ))}
          </article>
        </div>
      </Section>

      <FaqSection tone="gris" title="FAQ" items={detail.faq} />

      <Section inner="gap-7 py-section">
        <SectionTitle>À lire ensuite</SectionTitle>
        <ul className="grid cols-fill-75 gap-8">
          {detail.next.map((next) => {
            const href = articleHref(findArticle(next.slug));
            return (
              <li key={next.slug} className="flex flex-col gap-3 border-t border-tone-rule pt-4.5">
                <span className="label">
                  {next.kicker}
                  {!href && " · Bientôt"}
                </span>
                {href ? (
                  <Link href={href} className="title text-[1.5rem] leading-[1.15] text-tone-title no-underline hover:text-tone-accent">
                    {next.title}
                  </Link>
                ) : (
                  <span className="title text-[1.5rem] leading-[1.15]">{next.title}</span>
                )}
              </li>
            );
          })}
        </ul>
        <ShareButtons url={`${site.url}/journal/${article.slug}`} title={detail.heading} />
      </Section>
    </>
  );
}
