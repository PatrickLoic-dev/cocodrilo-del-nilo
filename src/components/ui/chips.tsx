"use client";

import clsx from "clsx";

const surfaces = {
  plein: "border-ligne bg-graphite text-blanc hover:border-gris hover:bg-graphite-clair",
  voile: "border-ardoise bg-noir/70 text-blanc hover:border-gris hover:bg-graphite-clair",
  clair: "border-filet bg-blanc text-noir hover:border-noir",
} as const;

const selections = {
  blanc: "border-blanc bg-blanc font-semibold text-noir",
  vert: "border-vert bg-vert font-semibold text-noir",
  noir: "border-noir bg-noir font-semibold text-blanc",
} as const;

const sizes = {
  xs: "min-h-11 px-3.5 font-mono text-label",
  sm: "min-h-11 px-4 text-small",
  filter: "min-h-11 px-4.5 text-body",
  md: "min-h-12 px-4.5 text-body",
  lg: "min-h-13 px-5.5 text-[1.0625rem]",
} as const;

/** Groupe de boutons à bascule (aria-pressed) : villes, filtres, réponses du brief. */
export function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  surface = "plein",
  selected = "blanc",
  size = "md",
  className,
}: {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  surface?: keyof typeof surfaces;
  selected?: keyof typeof selections;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={clsx("flex flex-wrap", size === "md" || size === "lg" ? "gap-2.5" : "gap-2", className)}>
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={clsx(
              "inline-flex items-center rounded-full border transition-colors duration-(--d-micro)",
              sizes[size],
              active ? selections[selected] : surfaces[surface],
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
