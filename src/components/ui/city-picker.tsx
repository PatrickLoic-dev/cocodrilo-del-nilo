"use client";

import { cities } from "@/content/villes";
import { updateVisitor, useVisitor } from "@/lib/visitor";
import { ChipGroup } from "./chips";

const options = cities.map((c) => ({ id: c.slug, label: `${c.name} · ${c.currency}` }));

/** Change la ville, donc la devise et le contact WhatsApp, sur tout le site. */
export function CityPicker({ label }: { label: string }) {
  const { city } = useVisitor();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="label mr-1.5 tracking-[0.08em] text-brume">{label}</span>
      <ChipGroup label={label} options={options} value={city.slug} onChange={(slug) => updateVisitor({ city: slug })} surface="voile" size="sm" />
    </div>
  );
}
