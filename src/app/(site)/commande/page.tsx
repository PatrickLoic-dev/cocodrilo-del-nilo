import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { findEdition } from "@/content/editions";
import { findOrderable } from "@/lib/order";
import { OrderForm } from "@/components/forms/order-form";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "Commande", robots: { index: false } };

type Props = { searchParams: Promise<{ edition?: string | string[]; palier?: string | string[] }> };

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default async function OrderPage({ searchParams }: Props) {
  const { edition, palier } = await searchParams;
  const order = findOrderable(findEdition(first(edition)), first(palier));
  // Lien incomplet ou palier sur devis : on choisit d'abord une édition
  if (!order) redirect("/editions");

  return (
    <Section tone="noir" className="min-h-190" inner="py-section-sm">
      <h1 className="sr-only">Commander l’édition {order.edition.name}</h1>
      <OrderForm edition={order.edition} tier={order.tier} />
    </Section>
  );
}
