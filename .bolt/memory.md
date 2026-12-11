# Project memory

## Product intent & audience

- Website for **Polyclinique Solumed** (private medical clinic, Cameroon — "237" in the live domain), imported from GitHub (`mejiomerveille/polyclinique-solumed-website`), historically deployed on Netlify (`polyclinique-solumed-237.netlify.app`).
- Target audience: patients and prospective patients seeking info on services, specialties, equipment, news, promotions, and contact.
- Authoritative spec: "Cahier des charges V2" — defines 16 specialty detail sheets (definition, quand consulter, bénéfices, examens, infos pratiques, boutons) plus a detailed "Nos services" content spec.

## Brand personality & voice

- Healthcare/medical institution: trustworthy, professional, caring, patient-oriented.
- Content in French (site pages and user communications are French).
- Copy must avoid medical overstatement: examens/actes presented as « selon indication médicale et disponibilité »; tariffs shown as « devis après évaluation par le médecin », never invented; no guaranteed drug availability at pharmacy.

## Visual design & UX direction

- Multi-page informational site: accueil, à propos, spécialités, prestations/services, équipements, actualités, promotions, témoignages, contact.
- Home page: hero → **6 specialties** with prominent **« Voir tout »** button to specialties page.
- Promotions: auto-advancing carousel of promotional flyers (every 5s, looped) with manual navigation arrows retained.
- Section headings: « Une prise en charge adaptée » / « Nos spécialités médicales ».
- Specialty detail pages: rounded cards with alternating light/dark sections; 3-point summary overlapping the header banner; red alert boxes for emergency signs (e.g. douleur thoracique, AVC); FAQ as expandable accordions; contact CTAs (« Prendre rendez-vous » • « Poser une question sur WhatsApp » • « Appeler la clinique ») at top and bottom of each page.
- Services page: 6 service cards; clicking « Voir le descriptif » opens a detail dialog with descriptive sections plus a highlighted « Informations pratiques » box.

## Decisions, constraints & rationale

- Stack (as imported): **TanStack Start** (React 19) + **TanStack Router** + **Tailwind CSS 4** — not the original Vite-React template; respect this structure.
- Canonical specialty catalog: **16 specialties per Cahier des charges V2** — includes **Dermatologie** (not Neurochirurgie, which was removed after a prior erroneous addition) and **« Endocrinologie et diabétologie »** (renamed from Endocrinologie). Detail sheets implemented in a dedicated data file with full structured content.
- Per-spec content rules from spec: Ophtalmologie campaign (consultation gratuite, -25 % examens/soins, 19 nov 2026 – 19 fév 2027); Odontostomatologie (-25 % soins, -50 % détartrage — dates to harmonize); Endocrinologie scheduling (samedi et sur RDV dès 15 h); Dermatologie/ORL — do **not** advertise laser, biopsie, cryothérapie, audiométrie, fibroscopie, chirurgie without confirmed equipment.
- **Services page (Cahier des charges)**: 6 services — Radiologie/imagerie (radiographie + échographie, annoncés 7j/7, ordonnance éventuelle, délais de résultats), Laboratoire (catégories d'analyses uniquement selon le catalogue réel : hématologie, biochimie, sérologie, analyses urinaires ; jeûne éventuel, modalités de résultats), Pharmacie (horaires/délivrance, disponibilité des médicaments non garantie), Santé maternelle et infantile (CPN, suivi de grossesse, accompagnement mère, suivi nourrisson/enfant), Vaccinations de routine (gratuité mentionnée uniquement avec programme, période, bénéficiaires 0–5 ans et conditions), Consultations et suivi médical (parcours accueil → consultation → orientation → examens → suivi). Implemented in a dedicated data file with detail dialogs; build/tests passing.
- Broken images (flyers, logo, Services page) from dead Lovable links replaced with royalty-free stock placeholders; obsolete asset files removed; build and tests verified passing.
- FAQ: 3 Q/R per specialty, sourced from the spec sheets.

## Open questions & assumptions

- Assumed French is the primary/only language (no i18n observed).
- User still owes real flyer images to replace the placeholder stock photos.
- Assumed GitHub repo is the source of truth; unclear who maintains the Netlify deploy.
- Content/data sources (CMS vs. hardcoded) not yet confirmed.
- Confirm availability of specific exams/actes (dermatologie, ORL, ophtalmologie, dentaire) before publishing; odontostomatologie campaign dates need harmonizing with the latest Facebook post.
- **Services page**: exact horaires/délais for radiologie, laboratoire, and pharmacie still need confirmation from service managers; lab analysis catalogue and vaccination program details to be validated.
- User's global design instructions live in `.bolt/prompt` and apply to new work.