"use client";

import { useSyncExternalStore } from "react";
import { budgetIds, goals, profiles, type BudgetId, type GoalId, type ProfileId } from "@/content/brief";
import { cities, defaultCity, findCity, type CitySlug } from "@/content/villes";

/**
 * Choix du visiteur (ville, profil, objectif, budget), partagés par l'accueil,
 * les éditions, le brief et la commande, puis mémorisés dans ce navigateur.
 */
export type Visitor = { city: CitySlug; profile: ProfileId; goal: GoalId; budget: BudgetId };

const KEY = "cdn:visiteur";
const initial: Visitor = { city: defaultCity.slug, profile: "pme", goal: "visibilite", budget: "moyen" };

let current: Visitor | null = null;
const listeners = new Set<() => void>();

const pick = <T extends string>(value: unknown, allowed: readonly T[], fallback: T) =>
  allowed.find((candidate) => candidate === value) ?? fallback;

/** Ne garde que des valeurs connues : le stockage peut dater d'une ancienne version */
function sanitize(raw: Partial<Record<keyof Visitor, unknown>>): Visitor {
  return {
    city: pick(raw.city, cities.map((c) => c.slug), initial.city),
    profile: pick(raw.profile, profiles.map((p) => p.id), initial.profile),
    goal: pick(raw.goal, goals.map((g) => g.id), initial.goal),
    budget: pick(raw.budget, budgetIds, initial.budget),
  };
}

function read(): Visitor {
  if (!current) {
    try {
      current = sanitize(JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {});
    } catch {
      current = initial;
    }
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function updateVisitor(patch: Partial<Visitor>) {
  current = { ...read(), ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Navigation privée ou stockage plein : le choix vaut pour la session
  }
  listeners.forEach((listener) => listener());
}

export function useVisitor() {
  const visitor = useSyncExternalStore(subscribe, read, () => initial);
  return { ...visitor, city: findCity(visitor.city) ?? defaultCity };
}
