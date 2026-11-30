"use client";

import Link from "next/link";
import clsx from "clsx";
import { recommend } from "@/content/brief";
import { editions, type Edition } from "@/content/editions";
import type { City } from "@/content/villes";
import { priceLabel } from "@/lib/money";
import { useVisitor } from "@/lib/visitor";

const cardClass =
  "flex flex-col border no-underline transition-[background-color,border-color,color] duration-(--d-ui) ease-sortie hover:border-vert";

/** Catalogue : prix dans la devise de la ville active */
export function EditionGrid() {
  const { city } = useVisitor();
  return (
    <div className="grid cols-fill-85 gap-4">
      {editions.map((edition) => (
        <Link key={edition.slug} href={`/editions/${edition.slug}`} className={clsx(cardClass, "tone-noir min-h-80 gap-3 rounded-3xl border-transparent p-7")}>
          <span className="label flex justify-between gap-3">
            <span>
              {edition.code} · {edition.what}
            </span>
            <span>{edition.delay}</span>
          </span>
          <h2 className="display text-[2.75rem] leading-none">{edition.name}</h2>
          <p className="text-copy leading-[1.55] text-tone-lead">{edition.description}</p>
          <span className="mt-auto flex items-center justify-between gap-3 border-t border-tone-line pt-4">
            <span className="font-mono text-body font-medium text-tone-accent">{priceLabel(edition.price, city.currency)}</span>
            <span className="text-small font-semibold">Voir →</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Accueil : l'édition recommandée par le brief passe en vert, le délai descend près du prix */
export function HomeEditionGrid() {
  const { city, goal } = useVisitor();
  const recommended = recommend(goal);
  return (
    <div className="grid cols-fill-85 gap-4">
      {editions.map((edition) => {
        const active = edition.slug === recommended.slug;
        return (
          <Link
            key={edition.slug}
            href={`/editions/${edition.slug}`}
            className={clsx(cardClass, "min-h-65 gap-2.5 rounded-3xl p-7", active ? "tone-vert border-vert" : "tone-noir border-transparent")}
          >
            <span className="label flex justify-between gap-3 tracking-[0.08em]">
              <span>Édition {edition.code}</span>
              <span>{active ? "Recommandée" : edition.delay}</span>
            </span>
            <h3 className="display text-t2">{edition.name}</h3>
            <p className="text-copy leading-normal text-tone-lead">{edition.pitch}</p>
            <span className="mt-auto flex items-baseline justify-between gap-3 border-t border-tone-line pt-3.5">
              <span className="font-mono text-body font-medium text-tone-accent">{priceLabel(edition.price, city.currency)}</span>
              {active && <span className="text-crumb">{edition.delay}</span>}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/** Version compacte des pages ville, dans la devise locale */
export function EditionMiniGrid({ city }: { city: City }) {
  return (
    <div className="grid cols-fill-75 gap-3">
      {editions.map((edition: Edition) => (
        <Link
          key={edition.slug}
          href={`/editions/${edition.slug}`}
          className={clsx(cardClass, "tone-graphite gap-2 rounded-[1.25rem] border-transparent p-5.5")}
        >
          <span className="font-mono text-label leading-tight text-tone-label">
            {edition.code} · {edition.what}
          </span>
          <span className="display text-[1.875rem] leading-[1.23]">{edition.name}</span>
          <span className="font-mono text-small leading-tight text-tone-accent">{priceLabel(edition.price, city.currency)}</span>
        </Link>
      ))}
    </div>
  );
}
