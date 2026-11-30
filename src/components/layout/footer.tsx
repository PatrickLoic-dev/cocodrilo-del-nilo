import Link from "next/link";
import { footerNav, languages, site, telHref, whatsAppHref } from "@/content/site";
import { cities } from "@/content/villes";
import { Logo } from "./logo";

/** Dernière ligne du pied de page, seule sur l'accueil où les villes ont leur propre section. */
export function FooterBar({ thanks }: { thanks?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ligne pt-6 text-small text-gris">
      <Logo className="text-t6" />
      <span>{site.payments}</span>
      <span>{languages.map((l) => l.code).join(" · ")}</span>
      <span>© 2026 {site.name}</span>
      {thanks && (
        <span>
          <span lang="wo">Jërëjëf</span> de nous avoir lus.
        </span>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer data-print="hide" className="tone-noir border-t-6 border-vert">
      <div className="wrap flex flex-col gap-10 pt-16 pb-9">
        <div className="grid cols-fit-60 gap-7">
          {cities.map((city) => (
            <div key={city.slug} className="flex flex-col items-start gap-2 border-t border-ligne pt-4.5">
              <Link href={`/${city.slug}`} className="title text-[1.5rem] text-blanc no-underline hover:text-vert">
                {city.name}
              </Link>
              <span className="text-small text-gris">{city.address}</span>
              {/* Seule l'agence de Dakar affiche WhatsApp en pied de page */}
              {city.slug === "dakar" ? (
                <a href={whatsAppHref(city)} target="_blank" rel="noopener noreferrer" className="text-small leading-tight text-vert underline hover:text-blanc">
                  {city.phone} · WhatsApp
                </a>
              ) : (
                <a href={telHref(city)} className="text-small leading-tight text-vert underline hover:text-blanc">
                  {city.phone}
                </a>
              )}
            </div>
          ))}
        </div>
        <nav aria-label="Pied de page">
          <ul className="flex flex-wrap gap-x-8 gap-y-5 text-small leading-tight">
            {footerNav.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link href={item.href} className="text-blanc underline transition-colors duration-(--d-micro) hover:text-vert">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-gris">{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <FooterBar />
      </div>
    </footer>
  );
}
