"use server";

import { findEdition } from "@/content/editions";
import { findCity } from "@/content/villes";
import { startCheckout } from "@/lib/checkout";
import { briefSchema, fieldErrors, formObject, newsletterSchema, orderSchema, type FormState } from "@/lib/forms";
import { deliverLead, makeReference } from "@/lib/leads";
import { findOrderable, quote } from "@/lib/order";
import { methodsFor } from "@/lib/payments";

export async function submitBrief(_prev: FormState, data: FormData): Promise<FormState> {
  const parsed = briefSchema.safeParse(formObject(data));
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error) };

  const reference = makeReference("BRF");
  await deliverLead({ kind: "brief", reference, data: parsed.data });
  return { status: "ok", reference };
}

export async function submitOrder(_prev: FormState, data: FormData): Promise<FormState> {
  const parsed = orderSchema.safeParse(formObject(data));
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error) };

  const { edition, tier, city: citySlug, payment } = parsed.data;
  const order = findOrderable(findEdition(edition), tier);
  const city = findCity(citySlug);
  const amounts = order && city ? quote(order.tier, city) : null;
  if (!city || !amounts) {
    return { status: "error", errors: { form: "Ce palier n’est pas disponible dans cette devise." } };
  }
  if (!methodsFor(city.currency).some((method) => method.id === payment)) {
    return { status: "error", errors: { payment: `Ce moyen de paiement n’est pas disponible en ${city.currency}.` } };
  }

  const reference = makeReference("CDN");
  const checkout = await startCheckout({ reference, payment, currency: city.currency, amount: amounts.deposit });
  if (!checkout.ok) return { status: "error", errors: { form: checkout.error } };

  await deliverLead({ kind: "commande", reference, data: { ...parsed.data, ...amounts, currency: city.currency } });
  return { status: "ok", reference };
}

export async function subscribeNewsletter(_prev: FormState, data: FormData): Promise<FormState> {
  const parsed = newsletterSchema.safeParse(formObject(data));
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error) };

  const reference = makeReference("NWS");
  await deliverLead({ kind: "newsletter", reference, data: parsed.data });
  return { status: "ok", reference };
}
