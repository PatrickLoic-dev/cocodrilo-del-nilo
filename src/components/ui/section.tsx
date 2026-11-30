import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";
import type { PhotoKey } from "@/content/photos";
import { Counter } from "@/components/motion/counter";
import { PhotoBackdrop } from "./photo";

export type Tone = "noir" | "blanc" | "gris" | "photo";

const tones: Record<Tone, string> = { noir: "tone-noir", blanc: "tone-blanc", gris: "tone-gris", photo: "tone-photo" };

type SectionProps = Omit<ComponentProps<"section">, "children"> & {
  /** Classes du conteneur interne : rythme vertical, écart entre blocs */
  inner?: string;
  children: ReactNode;
} & ({ tone?: Exclude<Tone, "photo">; photo?: undefined; priority?: undefined } | { tone?: "photo"; photo: PhotoKey; priority?: boolean });

/**
 * Section pleine largeur. Son ton donne leurs couleurs à tous ses enfants, et `data-tone`
 * déclenche la bascule (motion/section-lids). Avec une photo, le contenu s'aligne en bas.
 */
export function Section({ tone = "blanc", photo, priority, inner = "gap-10 py-section", className, children, ...props }: SectionProps) {
  const surface: Tone = photo ? "photo" : tone;
  return (
    <section data-tone={surface} className={clsx("relative", tones[surface], photo && "isolate flex items-end overflow-hidden", className)} {...props}>
      {photo && <PhotoBackdrop photo={photo} sizes="100vw" priority={priority} />}
      <div className={clsx("wrap flex flex-col", inner)}>{children}</div>
    </section>
  );
}

const pageTitleSizes = { lg: "text-h1", md: "text-h1-md", sm: "text-h1-sm" } as const;

export function PageTitle({ size = "lg", className, ...props }: ComponentProps<"h1"> & { size?: keyof typeof pageTitleSizes }) {
  return <h1 className={clsx("display max-w-275 tracking-[-0.03em] wrap-break-word", pageTitleSizes[size], className)} {...props} />;
}

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={clsx("display max-w-220 text-h2 tracking-[-0.02em] wrap-break-word", className)} {...props} />;
}

/** Titre à gauche, lien ou note à droite, alignés sur la même base */
export function SectionHead({ title, aside, className }: { title: ReactNode; aside?: ReactNode; className?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <SectionTitle className={className}>{title}</SectionTitle>
      {aside}
    </div>
  );
}

export function Lead({ className, ...props }: ComponentProps<"p">) {
  return <p className={clsx("max-w-155 text-lead text-tone-lead", className)} {...props} />;
}

/** Le mot qui frappe : italique vert, un par titre */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-tone-accent italic">{children}</span>;
}

export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={clsx("font-semibold text-tone-accent underline transition-colors duration-(--d-ui) hover:text-tone-title", className)}
      {...props}
    />
  );
}

const tagTones = {
  sombre: "border-ligne bg-graphite text-blanc",
  clair: "border-filet bg-blanc text-noir",
} as const;

export function Tags({ items, tone = "clair" }: { items: readonly string[]; tone?: keyof typeof tagTones }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className={clsx("inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-small", tagTones[tone])}>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Colonnes sous filet : arguments, ou étapes si `marks` est fourni */
export function RuleColumns({
  items,
  numbered,
  titleClass = "text-t5",
}: {
  items: readonly { mark?: string; title: string; text: string }[];
  numbered?: boolean;
  titleClass?: string;
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="grid cols-fit-55 gap-x-8 gap-y-8">
      {items.map((item, i) => (
        <li key={item.title} className="flex flex-col gap-2.5 border-t border-tone-rule pt-5.5">
          {numbered && <span className="font-mono text-small text-tone-accent">{item.mark ?? String(i + 1).padStart(2, "0")}</span>}
          <h3 className={clsx("title", titleClass)}>{item.title}</h3>
          <p className="text-body text-tone-body">{item.text}</p>
        </li>
      ))}
    </List>
  );
}

const statSizes = { lg: "text-stat-lg", md: "text-stat-md", sm: "text-stat-sm" } as const;
const statColumns = { wide: "cols-fit-55", narrow: "cols-fit-45" } as const;

/** Preuves chiffrées. Un seul chiffre en vert : le plus fort (`highlight`, par son rang). */
export function Stats({
  items,
  size = "lg",
  columns = "wide",
  highlight = 0,
}: {
  items: readonly { value: string; label: string }[];
  size?: keyof typeof statSizes;
  columns?: keyof typeof statColumns;
  highlight?: number;
}) {
  return (
    <dl className={clsx("grid gap-x-8 gap-y-4", statColumns[columns])}>
      {items.map((item, i) => (
        <div key={item.label} className="flex flex-col-reverse justify-end gap-2.5 border-t border-tone-rule pt-5.5 pb-2">
          <dt className="text-body text-tone-body">{item.label}</dt>
          <dd className={clsx("display", statSizes[size], i === highlight && "text-tone-accent")}>
            <Counter value={item.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Contenu à fournir par le client, dessiné comme dans la maquette */
export function Placeholder({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={clsx("flex items-center justify-center border border-dashed border-gris text-center text-small text-ardoise", className)}>
      {children}
    </div>
  );
}
