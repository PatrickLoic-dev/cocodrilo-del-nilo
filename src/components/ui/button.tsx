import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps } from "react";

type Variant = "primary" | "solid" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full border font-semibold no-underline select-none " +
  "transition-[background-color,color,border-color,scale] duration-(--d-ui) ease-sortie active:scale-97 active:duration-(--d-micro)";

const variants: Record<Variant, string> = {
  // L'action à faire : vert, blanc au survol
  primary:
    "border-transparent bg-vert text-noir hover:bg-blanc active:bg-vert-actif disabled:bg-ligne disabled:text-gris disabled:active:scale-100",
  // Encre pleine du ton courant, pour les fonds blancs et verts
  solid: "border-transparent bg-tone-title text-tone-bg hover:bg-vert-profond hover:text-blanc",
  // Contour qui se remplit au survol
  outline: "border-tone-title text-tone-title hover:bg-tone-title hover:text-tone-bg active:border-tone-accent",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10.5 px-4.5 text-body whitespace-nowrap",
  md: "min-h-12.5 px-5.5 py-3 text-copy leading-tight",
  lg: "min-h-13 px-6 py-3 text-copy leading-tight",
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return clsx(base, variants[variant], sizes[size], className);
}

/** Flèche qui glisse de 4 px au survol du bouton */
export function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform duration-(--d-ui) ease-sortie group-hover/btn:translate-x-1">
      →
    </span>
  );
}

type Shared = { variant?: Variant; size?: Size; arrow?: boolean };

export function ButtonLink({ variant, size, arrow, className, children, ...props }: ComponentProps<typeof Link> & Shared) {
  return (
    <Link className={buttonClass({ variant, size, className })} {...props}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({ variant, size, arrow, className, children, type = "button", ...props }: ComponentProps<"button"> & Shared) {
  return (
    <button type={type} className={buttonClass({ variant, size, className })} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
