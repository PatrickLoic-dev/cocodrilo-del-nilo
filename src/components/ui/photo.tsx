import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import { photos, type PhotoKey } from "@/content/photos";

/** Photo plein cadre sous son voile noir. Le parent doit être `relative isolate overflow-hidden`. */
export function PhotoBackdrop({ photo, alt = "", sizes, priority }: { photo: PhotoKey; alt?: string; sizes: string; priority?: boolean }) {
  return (
    <>
      <Image src={photos[photo]} alt={alt} fill sizes={sizes} priority={priority} placeholder="blur" className="-z-20 object-cover" />
      <div aria-hidden="true" className="photo-veil absolute inset-0 -z-10" />
    </>
  );
}

/** Vignette arrondie (Éditions, Brief, Affiliation) */
export function Figure({ photo, alt, sizes, className }: { photo: PhotoKey; alt: string; sizes: string; className?: string }) {
  return (
    <figure className={clsx("relative m-0 overflow-hidden bg-graphite", className)}>
      <Image src={photos[photo]} alt={alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
    </figure>
  );
}

const cardSizes = "(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw";

/**
 * Carte photo : texte posé en bas, contour vert au survol.
 * Sans `href`, la page n'existe pas encore et la carte affiche « Bientôt ».
 */
export function PhotoCard({
  href,
  photo,
  alt,
  sizes = cardSizes,
  className,
  children,
}: {
  href?: string;
  photo: PhotoKey;
  alt: string;
  sizes?: string;
  className?: string;
  children: ReactNode;
}) {
  const shared = clsx(
    "tone-photo relative isolate flex flex-col justify-end gap-2.5 overflow-hidden p-7 no-underline",
    className,
  );
  const body = (
    <>
      <PhotoBackdrop photo={photo} alt={alt} sizes={sizes} />
      {children}
    </>
  );

  if (!href) {
    return (
      <div className={shared}>
        {body}
        <span className="label absolute top-7 right-7">Bientôt</span>
      </div>
    );
  }
  // Les liens tel: et https: ne passent pas par le routeur
  // Contour de survol posé par-dessus : une vraie bordure laisserait voir le fond noir autour de la photo
  const link = clsx(
    shared,
    "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-transparent",
    "after:transition-colors after:duration-(--d-micro) hover:after:border-vert active:after:border-blanc",
  );
  return href.startsWith("/") ? (
    <Link href={href} className={link}>
      {body}
    </Link>
  ) : (
    <a href={href} className={link}>
      {body}
    </a>
  );
}
