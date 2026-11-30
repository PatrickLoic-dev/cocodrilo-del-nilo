import clsx from "clsx";
import { caseHref, type Case } from "@/content/cas";
import { PhotoCard } from "@/components/ui/photo";

/** Cas client sur photo. Le texte varie selon la page ; le lien n'existe que si le récit est publié. */
export function CaseCard({
  item,
  kicker,
  text,
  titleClass = "title text-t4",
  className,
}: {
  item: Case;
  kicker?: string;
  text: string;
  titleClass?: string;
  className?: string;
}) {
  return (
    <PhotoCard href={caseHref(item)} photo={item.photo} alt={item.alt} className={className}>
      {kicker && <span className={clsx("label text-vert", !item.hasStory && "pr-20")}>{kicker}</span>}
      <h3 className={titleClass}>{item.name}</h3>
      <p className="text-body text-tone-body">{text}</p>
    </PhotoCard>
  );
}
