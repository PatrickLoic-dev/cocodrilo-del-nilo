import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps } from "react";

type Variant = "primary" | "solid" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full border font-semibold no-underline select-none " +
  "transition-[background-color,color,border-color] duration-(--d-ui) ease-sortie";

const variants: Record<Variant, string> = {
  // L'action à faire : vert, blanc au survol
  primary:
    "border-transparent bg-vert text-noir hover:bg-blanc active:bg-vert-actif disabled:bg-ligne disabled:text-gris",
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

export function Arrow() {
  return <span aria-hidden="true">→</span>;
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
