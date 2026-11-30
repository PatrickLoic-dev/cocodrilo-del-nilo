"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import clsx from "clsx";
import { articleHref, articles, rubrics, type Rubric } from "@/content/journal";
import { Swap } from "@/components/motion/swap";
import { ChipGroup } from "@/components/ui/chips";
import { Lead, PageTitle, Section } from "@/components/ui/section";

const filters = (["Tous", ...rubrics] as const).map((id) => ({ id, label: id }));
const postClass = "flex flex-col gap-3.5 border-t border-tone-rule pt-5 no-underline";

/** Les rubriques du héros filtrent la liste ; l'article à la une (`children`) reste entre les deux. */
export function JournalBrowser({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<"Tous" | Rubric>("Tous");
  const visible = filter === "Tous" ? articles : articles.filter((a) => a.rubric === filter);

  return (
    <>
      <Section tone="noir" inner="gap-7 py-section">
        <PageTitle>Le journal.</PageTitle>
        <Lead>Conseils concrets de branding, de web et de marketing, écrits pour les marques africaines.</Lead>
        <ChipGroup label="Filtrer les articles" options={filters} value={filter} onChange={setFilter} surface="voile" size="filter" />
      </Section>

      {children}

      <Section>
        <h2 className="sr-only">Tous les articles</h2>
        <p role="status" className="sr-only">
          {visible.length} articles affichés
        </p>
        <Swap id={filter} className="grid cols-fill-85 gap-x-8 gap-y-12">
          {visible.map((article) => {
            const href = articleHref(article);
            const body = (
              <>
                <span className="label flex justify-between gap-3">
                  <span>{article.rubric}</span>
                  <span>{href ? `${article.date} · ${article.minutes} min` : `${article.date} · Bientôt`}</span>
                </span>
                <h3 className={clsx("title text-t5", href && "transition-colors duration-(--d-ui) group-hover/post:text-tone-accent")}>{article.title}</h3>
              </>
            );
            return href ? (
              <Link key={article.slug} href={href} className={clsx("group/post", postClass)}>
                {body}
              </Link>
            ) : (
              <div key={article.slug} className={postClass}>
                {body}
              </div>
            );
          })}
        </Swap>
      </Section>
    </>
  );
}
