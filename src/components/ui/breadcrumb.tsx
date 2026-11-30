import Link from "next/link";

type Crumb = { label: string; href?: string };

/** Fil d'Ariane : le dernier maillon est la page courante. */
export function Breadcrumb({ items }: { items: readonly Crumb[] }) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className="flex flex-wrap gap-2.5 font-mono text-crumb text-tone-label">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="flex gap-2.5">
              {item.href && !isLast ? (
                <Link href={item.href} className="underline transition-colors duration-(--d-micro) hover:text-tone-title">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="text-tone-title">
                  {item.label}
                </span>
              )}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
