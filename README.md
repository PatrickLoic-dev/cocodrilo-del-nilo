# Cocodrilo del Nilo — site de l'agence

Implémentation de la refonte **cocodrilodelnilo.com** (canvas « Cocodrilo del Nilo — Refonte immersive », phases 05 et 05 bis) avec le design system v2 **Noir, blanc, vert doux**.

Next.js 15 (App Router) · React 19 · Tailwind CSS 4 · GSAP 3 · TypeScript strict · zod.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3600
npm run build      # tout est pré-rendu en statique, sauf /commande (lit l'URL)
npm run lint && npm run typecheck
```

## Organisation

```
src/
  app/
    (accueil)/         accueil ; sa section « Trois rives » tient lieu de pied de page
    (site)/            toutes les autres pages, avec le pied de page commun
    actions.ts         Server Actions (brief, commande, newsletter)
    globals.css        tokens (@theme), tons (tone-*), utilitaires, états initiaux des animations
  components/
    motion/            animations GSAP du catalogue 03.4
    ui/                primitives : boutons, puces, champs, cartes photo, sections, FAQ
    layout/            en-tête barre → pastille, menu mobile (<dialog>), barre mobile, pied de page
    sections/          blocs de page (cartes, filtres, sommaire, choix du palier…)
    forms/             brief en 5 étapes, commande en 3 temps, newsletter
  content/             toutes les données éditoriales, typées
  lib/                 GSAP, profil visiteur, prix, commande, validation, livraison des demandes
  assets/photos/       photos de la maquette (import statique → aperçu flou au build)
```

## Conventions

- **Tokens, pas de couleurs en dur** : la palette Tailwind par défaut est désactivée (`--color-*: initial`).
- **Tons** : une surface déclare son ton (`tone-noir`, `tone-blanc`, `tone-gris`, `tone-vert`, `tone-graphite`, `tone-photo`) ; ses enfants lisent `text-tone-title`, `text-tone-body`, `text-tone-accent`… Le même composant fonctionne sur tous les fonds.
- **Contenu dans `src/content`** : ajouter une édition, une ville, un article ou un service × ville = ajouter une entrée.
- **Pages à venir** : sans page derrière, une carte ou un lien s'affiche « Bientôt » et n'est pas cliquable. Aucun lien mort.
- **Placeholders visibles** : ce que le client doit fournir reste entre crochets (`[À FOURNIR]`, `[PRIX À CONFIRMER]`…).

## Mouvement

Toujours importer GSAP depuis `lib/gsap.ts` : plugins, durées et courbes (`observe`, `strike`, `sortie`) y sont déclarés une seule fois.

| Animation | Fichier | Geste |
| --- | --- | --- |
| L'affût | `motion/strike.tsx` | Accueil : 1,5 s de calme, puis le titre frappe en 300 ms |
| La bascule | `motion/section-lids.tsx` | Paupière horizontale à chaque passage noir ↔ blanc, 700 ms |
| L'œil qui guette | `motion/eye-dot.tsx` | Le point vert du logo suit le curseur |
| Chiffre qui compte | `motion/counter.tsx` | 0 → valeur en 1,2 s |
| Le trait prend corps | `motion/croc-line.tsx` | Niveau T3 : le croc se dessine au trait (récits) |
| Barre → pastille | `layout/header.tsx` | GSAP Flip à 80 px de défilement, 300 ms |
| Étapes, filtres, recommandation | `motion/swap.tsx` | Arrivée nette du nouveau contenu, 220 ms |

`prefers-reduced-motion` : ni affût, ni bascule, ni compteur ; fondus de 150 ms. Le titre de l'accueil reste visible sans JavaScript, et une animation CSS de secours le révèle à 4 s si GSAP ne démarre pas.

## Profil visiteur

`lib/visitor.ts` garde la ville, le profil, l'objectif et le budget dans `localStorage`. La ville pilote la devise (XOF / XAF / CAD) et le contact WhatsApp sur tout le site ; l'objectif désigne l'édition recommandée, sur l'accueil comme dans le brief.

## À brancher avant la mise en ligne

- **Paiement** — `lib/checkout.ts` : aucun prestataire n'est relié. Le paiement est simulé en développement (ou avec `PAYMENT_SIMULATION=1`, à ne jamais définir en production). En production, la commande est refusée avec un renvoi vers WhatsApp, plutôt que confirmée sans paiement.
- **Demandes** — `lib/leads.ts` → `deliverLead()` journalise les briefs, commandes et inscriptions, coordonnées comprises. À relier au canal retenu (e-mail, CRM Studio, WhatsApp Business) en retirant le journal. Aucun e-mail ni reçu n'est envoyé ; « Télécharger le reçu » ouvre l'impression du navigateur.
- **Scènes 3D** (S1 à S3) : en attente des modèles glTF.
- **Versions EN et WO**, pages Confidentialité et Conditions, récits Football et Immobilier, corps des articles, autres pages service × ville.

## À trancher avec le client

Incohérences déjà présentes dans la maquette, reprises telles quelles :

- Rive : « jusqu'à 20 produits » (catalogue) ou « jusqu'à 50 » (palier Lancement) ?
- Support : Rive 2 mois et Fleuve 3 mois (comparatif et catalogue), mais 1 mois sur les deux fiches.
- Moyens de paiement : la FAQ Éditions cite le virement et Montréal ne cite pas la carte ; le tunnel propose la carte partout et jamais le virement.
- Éclosion Économique et Affaire n'ont de prix qu'en CAD, comme Territoire : leur commande se fait donc en CAD.
- Marée et Territoire sont mensuels : l'acompte de 50 % ne s'y applique pas, les modalités restent `[À CONFIRMER]`.
- La FAQ de Montréal dit que le site existe en anglais : ce n'est pas encore le cas.

Une correction : sur Territoire, « +400 clients en ligne » est devenu « +400 visiteurs uniques par mois », seule donnée sourcée (récit Gazelle d'Or).
