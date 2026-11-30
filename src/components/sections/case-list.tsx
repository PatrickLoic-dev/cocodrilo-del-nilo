"use client";

import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { caseHref, cases, caseTags, type CaseTag } from "@/content/cas";
import { Swap } from "@/components/motion/swap";
import { ChipGroup } from "@/components/ui/chips";

const filters = (["Tous", ...caseTags] as const).map((id) => ({ id, label: id }));
const rowClass = "grid cols-fit-60 items-baseline gap-x-8 gap-y-3 border-t border-tone-rule py-9 no-underline";

/** Liste filtrable des cas clients. */
export function CaseList() {
  const [filter, setFilter] = useState<"Tous" | CaseTag>("Tous");
  const visible = filter === "Tous" ? cases : cases.filter((c) => c.tags.includes(filter));

  return (
    <>
      <ChipGroup label="Filtrer les cas" options={filters} value={filter} onChange={setFilter} surface="clair" selected="noir" size="filter" />
      <p role="status" className="sr-only">
        {visible.length} cas affichés
      </p>
      <Swap id={filter} className="flex flex-col border-b border-tone-rule">
        {visible.map((item) => {
          const href = caseHref(item);
          const body = (
            <>
              <span className="flex items-baseline gap-5">
                <span className="font-mono text-crumb text-tone-label">{item.num}</span>
                <span className={clsx("display text-row", href && "transition-colors duration-(--d-ui) group-hover/row:text-tone-accent")}>{item.name}</span>
              </span>
              <span className="label text-crumb">{item.meta}</span>
              <span className="flex flex-col gap-2.5">
                <span className="text-copy leading-[1.55] text-tone-body">{item.text}</span>
                <span className="font-mono text-small text-tone-accent">{item.proof}</span>
                {!href && <span className="label">Récit bientôt disponible</span>}
              </span>
            </>
          );
          return href ? (
            <Link key={item.slug} href={href} className={clsx("group/row", rowClass)}>
              {body}
            </Link>
          ) : (
            <div key={item.slug} className={rowClass}>
              {body}
            </div>
          );
        })}
      </Swap>
    </>
  );
}
