import type { ReactNode } from "react";

/**
 * Grande option exclusive : vraie case radio (flèches du clavier comprises),
 * la carte entière passe au vert une fois cochée.
 */
export function RadioCard({
  name,
  value,
  checked,
  onChange,
  title,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <label className="tone-graphite flex cursor-pointer flex-col gap-2 rounded-[1.25rem] border border-ligne p-5.5 transition-colors duration-(--d-micro) hover:border-gris has-checked:tone-vert has-checked:border-vert has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-vert">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span className="display text-t4 leading-none">{title}</span>
      {children}
    </label>
  );
}
