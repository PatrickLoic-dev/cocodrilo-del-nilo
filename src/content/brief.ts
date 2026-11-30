import { formatAmount, group, type Currency } from "@/lib/money";
import { editions, type EditionSlug } from "./editions";

/** Réponses du brief : une seule source pour l'accueil, la page /brief et la validation serveur. */

export const profiles = [
  { id: "pme", label: "une PME" },
  { id: "startup", label: "une startup" },
  { id: "marque", label: "une marque" },
  { id: "artisan", label: "un·e artisan·e" },
  { id: "institution", label: "une institution" },
] as const;

export const goals = [
  { id: "marque", label: "une marque forte", edition: "oeuf" },
  { id: "visibilite", label: "être visible en ligne", edition: "eclosion" },
  { id: "vente", label: "vendre en ligne", edition: "rive" },
  { id: "application", label: "une application", edition: "fleuve" },
  { id: "reseaux", label: "animer mes réseaux", edition: "maree" },
  { id: "deleguer", label: "tout déléguer", edition: "territoire" },
] as const satisfies readonly { id: string; label: string; edition: EditionSlug }[];

export const budgetIds = ["petit", "moyen", "grand", "tres-grand", "inconnu"] as const;

export type ProfileId = (typeof profiles)[number]["id"];
export type GoalId = (typeof goals)[number]["id"];
export type BudgetId = (typeof budgetIds)[number];

export function budgetLabel(id: BudgetId, currency: Currency): string {
  const cad = currency === "CAD";
  const low = cad ? 500 : 200_000;
  const mid = cad ? 2000 : 800_000;
  const high = cad ? formatAmount(5000, "CAD") : `2 M ${currency}`;
  const labels: Record<BudgetId, string> = {
    petit: `moins de ${formatAmount(low, currency)}`,
    moyen: `${group(low)} à ${formatAmount(mid, currency)}`,
    grand: `${group(mid)} à ${high}`,
    "tres-grand": `plus de ${high}`,
    inconnu: "je ne sais pas encore",
  };
  return labels[id];
}

export const profileLabel = (id: ProfileId) => profiles.find((p) => p.id === id)!.label;
export const goalLabel = (id: GoalId) => goals.find((g) => g.id === id)!.label;

/** L'objectif choisi désigne l'édition recommandée */
export function recommend(goal: GoalId) {
  const slug = goals.find((g) => g.id === goal)!.edition;
  return editions.find((e) => e.slug === slug)!;
}
