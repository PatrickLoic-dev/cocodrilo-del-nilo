import { z } from "zod";
import { budgetIds, goals, profiles } from "@/content/brief";
import { cities } from "@/content/villes";
import { paymentMethods } from "./payments";

/** Schémas partagés client / serveur : une seule source de vérité pour la validation. */

const ids = <T extends string>(list: readonly { id: T }[]) => list.map((item) => item.id) as [T, ...T[]];
const slugs = <T extends string>(list: readonly { slug: T }[]) => list.map((item) => item.slug) as [T, ...T[]];

const contact = {
  name: z.string({ required_error: "Indiquez votre prénom et votre nom." }).trim().min(2, "Indiquez votre prénom et votre nom.").max(120),
  company: z.string().trim().max(120, "120 caractères au maximum.").optional(),
  phone: z
    .string({ required_error: "Indiquez un numéro WhatsApp ou de téléphone." })
    .trim()
    .regex(/^\+?[\d\s().-]{8,20}$/, "Numéro WhatsApp incomplet : ajoutez l’indicatif, ex. +221 78 000 00 00."),
  message: z.string().trim().max(1000, "1 000 caractères au maximum.").optional(),
};

const email = z
  .string({ required_error: "Indiquez votre e-mail." })
  .trim()
  .email("Adresse incomplète, ex. vous@exemple.com.")
  .max(200);

const city = z.enum(slugs(cities));

export const briefSchema = z.object({
  profile: z.enum(ids(profiles)),
  goal: z.enum(ids(goals)),
  city,
  budget: z.enum(budgetIds),
  ...contact,
  email: email.optional(),
});

export const orderSchema = z.object({
  edition: z.string(),
  tier: z.string(),
  city,
  payment: z.enum(ids(paymentMethods), { message: "Choisissez un moyen de paiement." }),
  ...contact,
  email,
});

export const newsletterSchema = z.object({ email });

export type FormState =
  | { status: "idle" }
  | { status: "error"; errors: Record<string, string> }
  | { status: "ok"; reference: string };

export const idle: FormState = { status: "idle" };

/** Première erreur par champ, au format attendu par les formulaires */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return errors;
}

/** FormData → objet, en ignorant les champs vides facultatifs */
export const formObject = (data: FormData) =>
  Object.fromEntries([...data.entries()].filter(([, v]) => !(typeof v === "string" && v.trim() === "")));
