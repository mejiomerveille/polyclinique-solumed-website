# Project memory

## Product intent & audience

- Site web de la **Polyclinique Solumed**, Yaoundé (Cameroun) — vitrine d'information d'un établissement de santé ouvert 24h/24, 7j/7.
- Origine : base de code récupérée depuis GitHub (`polyclinique-solumed-website`) puis retravaillée dans Bolt ; le contenu est fourni par l'utilisateur page par page.
- Pages principales travaillées : Nos services (médico-techniques + prestations), Promotions (« Offres et campagnes »), Contact.

## Brand personality & voice

- Ton médical : confiance, professionnalisme, accessibilité ; français comme langue du site.
- Contenu rédigé en phrases rassurantes avec notes de prudence (« selon évaluation », « précisé après l'évaluation ») — ce style est à conserver.

## Visual design & UX direction

- Stack : TanStack Start (SSR), Tailwind CSS 4, shadcn/ui, Framer Motion ; template hôte Vite + React (voir `.bolt/prompt` pour les règles globales design/dépendances).
- Pages services : cartes avec images, tagline courte, dialog par service pour la description détaillée ; deux sections « Nos services médico-techniques » et « Nos prestations de santé ».
- Page promotions : cartes campagnes cliquables (flyers) ouvrant une fenêtre détaillée avec période, contenu (réductions, examens) et CTA « Je souhaite en profiter / Prendre rendez-vous ».
- Page contact : section visible « Horaires, garde et coordonnées » avec bandeau vert 24h/24, planning des spécialités, coordonnées cliquables, adresse (Carrefour TKC, face Hôtel Pascalia).

## Decisions, constraints & rationale

- Conserver la stack existante (TanStack Start + Tailwind 4 + shadcn/ui + Framer Motion) plutôt que de migrer.
- Contenus des pages Services, Promotions et Contact en place avec les textes exacts fournis ; build et tests validés.
- Prix en FCFA (ex. CPN 1 à 35 000 FCFA) ; coordonnées officielles intégrées à la page Contact.
- Vérifier les fichiers de test avant toute modification de données (tests sur les données de services).
- **Hébergement : Netlify** (https://polyclinique-la-solumed.netlify.app). Un bug de déploiement (erreur MIME `text/html` au chargement du module) a été diagnostiqué : l'URL pointait vers le placeholder Netlify, pas l'app — cause : ancienne config de build publiant un mauvais dossier. Corrigé : la compilation produit `dist` avec une fonction Netlify pour le rendu. Republication via Bolt → Publish requise (fallback : déploiement manuel de `dist` + `.netlify` en drag & drop dans l'onglet Deploys).

## Open questions & assumptions

- Contenu de la campagne « Suivi maternel CPN 1 » : provisoire — à faire valider par la clinique.
- Dates des campagnes à confirmer selon le flyer actif (santé bucco-dentaire ; visuel daté 19/11/2026 – 19/02/2027).
- Catalogue réel des analyses du laboratoire et conditions de prélèvement à détailler plus tard.
- Vérifier si la prise de rendez-vous nécessite un backend/authentification et comment elle est gérée actuellement.