/*
 * Source unique des services de la Polyclinique Solumed.
 *
 * Structure calquée sur celle d'un futur dashboard administrateur
 * (modules Spécialités / Services / Tarifs / Promotions) : ajouter ou
 * modifier une entrée ici met la page /nos-services à jour sans toucher au code.
 *
 * Toutes les descriptions sont À VALIDER par la clinique.
 * Aucun prix, horaire, chiffre, nom de médecin ou témoignage n'est inventé :
 * un champ laissé à null / [] n'est pas affiché.
 */

export type CategoryId =
  | "medico-techniques"
  | "prestations-sante";

export type BadgeTone = "promo" | "gratuit" | "nouveau";

export interface ServiceBadge {
  label: string;
  tone: BadgeTone;
}

export interface Service {
  slug: string;
  name: string;
  category: CategoryId;
  /** Nom de l'icône dans ICONS (src/components/site/ServicesPage.tsx). */
  icon: string;
  description: string;
  image: string;
  imageAlt: string;
  badges: ServiceBadge[];
  /** Prix « à partir de » en FCFA. null = non renseigné, donc non affiché. */
  priceFrom: number | null;
  /** Points clés affichés sur la fiche de la spécialité. */
  details: string[];
  /** Sections descriptives détaillées affichées dans la fiche du service. */
  sections?: { title: string; text: string }[];
  /** Informations pratiques (horaires, préparation, résultats…). */
  practical?: string[];
  /** Précision affichée à côté d'une mention de gratuité (programme, bénéficiaires, conditions). */
  freeNotice?: string;
}

export interface ServiceCategory {
  id: CategoryId;
  label: string;
}

export interface Promotion {
  id: string;
  serviceSlug: string;
  label: string;
  percent: number;
  /** Date de fin ISO. null = date à renseigner par la clinique. */
  expiresAt: string | null;
}

export const clinic = {
  name: "Polyclinique Solumed",
  slogan: "Your health, our priority",
  phone1: "+237 652 487 154",
  phone2: "+237 686 204 678",
  whatsappUrl: "https://wa.me/237686204678",
  addressShort: "Carrefour TKC, Entrée Prodige, Biyem-Assi, Yaoundé",
  addressSteps: "Carrefour TKC, Entrée Prodige (100 m du goudron), Biyem-Assi",
};

export const categories: ServiceCategory[] = [
  { id: "medico-techniques", label: "Nos services médico-techniques" },
  { id: "prestations-sante", label: "Nos prestations de santé" },
];

export const services: Service[] = [
  {
    "slug": "radiologie",
    "name": "Radiologie et imagerie médicale",
    "category": "medico-techniques",
    "icon": "ScanLine",
    "description": "La radiographie conventionnelle et l’échographie contribuent à l’exploration et au diagnostic médical : elles aident le médecin à établir un diagnostic et à suivre votre état de santé.",
    "image": "radiologie",
    "imageAlt": "Médecin consultant des images médicales",
    "badges": [
      {
        "label": "-10 %",
        "tone": "promo"
      }
    ],
    "priceFrom": null,
    "details": [
      "Radiographie conventionnelle",
      "Échographie",
      "Aide au diagnostic et au suivi médical"
    ],
    "sections": [
      {
        "title": "Le rôle de l’imagerie",
        "text": "La radiographie conventionnelle et l’échographie permettent d’explorer l’intérieur du corps sans intervention : elles aident le médecin à confirmer un diagnostic, à préciser une lésion et à suivre l’évolution d’un traitement."
      },
      {
        "title": "Comment se déroule l’examen ?",
        "text": "Certains examens nécessitent une préparation ou une ordonnance médicale. Le personnel vous explique les consignes adaptées à votre examen (position, zone à explorer, durée)."
      }
    ],
    "practical": [
      "Radiographie et échographie annoncées tous les jours, 7j/7",
      "Ordonnance médicale éventuellement nécessaire selon l’examen",
      "Conditions de préparation précisées à la prise du rendez-vous",
      "Délais de résultats validés communiqués à l’accueil"
    ]
  },
  {
    "slug": "laboratoire-analyses-medicales",
    "name": "Laboratoire d’analyses médicales",
    "category": "medico-techniques",
    "icon": "Microscope",
    "description": "Des analyses biologiques pour accompagner le diagnostic, les bilans de santé et le suivi des traitements, réalisées au laboratoire de la clinique.",
    "image": "laboratoire",
    "imageAlt": "Technicien de laboratoire devant un microscope",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Analyses biologiques",
      "Bilans de santé",
      "Suivi des traitements"
    ],
    "sections": [
      {
        "title": "Le rôle du laboratoire",
        "text": "Le laboratoire participe aux bilans de santé, aux dépistages et au suivi des traitements : les résultats aident le médecin à confirmer un diagnostic et à adapter votre prise en charge."
      },
      {
        "title": "Les analyses proposées",
        "text": "Les analyses sont organisées par catégories — hématologie, biochimie, sérologie, analyses urinaires… — selon le catalogue réel du laboratoire. La liste complète est disponible à l’accueil."
      },
      {
        "title": "Avant votre prélèvement",
        "text": "Certaines analyses nécessitent d’être à jeun ou demandent des conditions de prélèvement particulières : le laboratoire vous indique les consignes à respecter."
      }
    ],
    "practical": [
      "Conditions de prélèvement expliquées avant chaque analyse",
      "Être à jeun éventuellement nécessaire selon l’analyse",
      "Modalités de récupération des résultats précisées au prélèvement"
    ]
  },
  {
    "slug": "pharmacie",
    "name": "Pharmacie",
    "category": "medico-techniques",
    "icon": "Pill",
    "description": "La délivrance de médicaments sur ordonnance, accompagnée de conseils pour leur bonne utilisation.",
    "image": "pharmacie",
    "imageAlt": "Pharmacien vérifiant des médicaments",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Médicaments sur ordonnance",
      "Conseils de prise"
    ],
    "sections": [
      {
        "title": "Le service pharmaceutique",
        "text": "La pharmacie délivre vos médicaments sur ordonnance et vous accompagne avec des conseils pour leur bonne utilisation (dose, horaires, durée, conservation)."
      },
      {
        "title": "Délivrance et disponibilité",
        "text": "La disponibilité de certains médicaments peut varier : n’hésitez pas à contacter la pharmacie avant votre déplacement pour vérifier la disponibilité de votre traitement."
      }
    ],
    "practical": [
      "Délivrance sur ordonnance, avec conseils du pharmacien",
      "Horaires de la pharmacie communiqués à l’accueil",
      "Disponibilité des médicaments à vérifier avant votre déplacement"
    ]
  },
  {
    "slug": "orl",
    "name": "ORL",
    "category": "medico-techniques",
    "icon": "Stethoscope",
    "description": "Des consultations pour les troubles de l’oreille, du nez et de la gorge, ainsi que les difficultés d’audition.",
    "image": "orl",
    "imageAlt": "Spécialiste ORL examinant une oreille avec un otoscope",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Oreille, nez et gorge",
      "Troubles de l’audition"
    ]
  },
  {
    "slug": "endocrinologie",
    "name": "Endocrinologie",
    "category": "medico-techniques",
    "icon": "Activity",
    "description": "Une prise en charge des troubles hormonaux, notamment le diabète et les affections de la thyroïde.",
    "image": "endocrinologie",
    "imageAlt": "Consultation en endocrinologie avec un lecteur de glycémie",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Troubles hormonaux",
      "Diabète",
      "Affections de la thyroïde"
    ]
  },
  {
    "slug": "neurologie",
    "name": "Neurologie",
    "category": "medico-techniques",
    "icon": "Brain",
    "description": "Des consultations et un suivi pour les affections du cerveau, de la moelle épinière et des nerfs.",
    "image": "neurologie",
    "imageAlt": "Neurologue expliquant une image du cerveau à un patient",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Consultation neurologique",
      "Suivi des affections du système nerveux"
    ]
  },
  {
    "slug": "neurochirurgie",
    "name": "Neurochirurgie",
    "category": "medico-techniques",
    "icon": "Brain",
    "description": "Un avis spécialisé pour les affections du cerveau, de la colonne vertébrale et des nerfs pouvant nécessiter un traitement chirurgical.",
    "image": "neurochirurgie",
    "imageAlt": "Neurochirurgien étudiant une imagerie du cerveau",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Avis neurochirurgical",
      "Évaluation des options de traitement"
    ]
  },
  {
    "slug": "sante-maternelle-et-infantile",
    "name": "Santé maternelle et infantile",
    "category": "prestations-sante",
    "icon": "HandHeart",
    "description": "Un accompagnement complet de la mère et de l’enfant : consultations prénatales (CPN), suivi de grossesse, accompagnement de la mère et suivi du nourrisson et de l’enfant.",
    "image": "maternel",
    "imageAlt": "Professionnelle de santé accueillant une mère et son bébé",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Consultations prénatales (CPN)",
      "Suivi de grossesse",
      "Suivi du nourrisson et de l’enfant"
    ],
    "sections": [
      {
        "title": "Le parcours CPN",
        "text": "La première consultation prénatale a lieu avec le gynécologue, puis le suivi de grossesse se poursuit régulièrement avec la sage-femme selon l’organisation de la clinique."
      },
      {
        "title": "Accompagnement de la mère",
        "text": "Au-delà de la grossesse, l’équipe accompagne la mère : conseils d’allaitement et de nutrition, surveillance après l’accouchement et soutien dans les premiers soins."
      },
      {
        "title": "Suivi du nourrisson et de l’enfant",
        "text": "Le suivi du nourrisson et de l’enfant est assuré avec la pédiatrie : croissance, vaccination et conseils adaptés à chaque âge."
      }
    ],
    "practical": [
      "CPN : première consultation avec le gynécologue, puis suivi avec la sage-femme",
      "Les prestations proposées vous sont précisées lors du premier rendez-vous"
    ]
  },
  {
    "slug": "vaccinations-de-routine",
    "name": "Vaccinations de routine",
    "category": "prestations-sante",
    "icon": "Syringe",
    "description": "Les vaccinations du calendrier vaccinal pour protéger les enfants et les femmes enceintes, avec un suivi des rappels.",
    "image": "vaccination",
    "imageAlt": "Professionnelle de santé vaccinant un enfant",
    "badges": [
      {
        "label": "Gratuit",
        "tone": "gratuit"
      }
    ],
    "priceFrom": null,
    "details": [
      "Calendrier vaccinal",
      "Enfants et femmes enceintes",
      "Suivi des rappels"
    ],
    "sections": [
      {
        "title": "Les vaccinations proposées",
        "text": "Les vaccinations de routine suivent le calendrier vaccinal : elles concernent principalement les enfants et les femmes enceintes, avec un suivi organisé des rappels."
      },
      {
        "title": "Modalités pratiques",
        "text": "Présentez-vous avec le carnet de vaccination si vous en avez un : l’équipe vérifie les vaccins déjà effectués et planifie les rappels suivants."
      }
    ],
    "practical": [
      "Personnes concernées : enfants et femmes enceintes",
      "Carnet de vaccination à présenter si disponible",
      "Suivi des rappels organisé par l’équipe"
    ],
    "freeNotice": "Gratuité : vaccins gratuits pour les enfants de 0 à 5 ans, dans le cadre du programme de vaccination en cours à la clinique. Les bénéficiaires et conditions exactes sont précisés à l’accueil."
  },
  {
    "slug": "consultations-et-suivi-medical",
    "name": "Consultations et suivi médical",
    "category": "prestations-sante",
    "icon": "Stethoscope",
    "description": "Un accompagnement continu : accueil, consultation, orientation vers la spécialité adaptée, examens prescrits et suivi médical dans la durée.",
    "image": "consultation",
    "imageAlt": "Médecin réalisant une consultation avec un stéthoscope",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Accueil et consultation",
      "Orientation vers une spécialité",
      "Examens prescrits et suivi"
    ],
    "sections": [
      {
        "title": "Votre parcours de soins",
        "text": "L’accueil vous reçoit, la consultation évalue votre état de santé, puis le médecin vous oriente vers la spécialité adaptée si votre situation le nécessite."
      },
      {
        "title": "Examens et prescriptions",
        "text": "Les examens nécessaires (analyses, imagerie) sont prescrits par le médecin et réalisés au sein de la clinique selon disponibilité."
      },
      {
        "title": "Une continuité d’accompagnement",
        "text": "Le suivi ne s’arrête pas à la première consultation : l’équipe assure un accompagnement continu, de la consultation au contrôle des résultats et aux visites de suivi."
      }
    ],
    "practical": [
      "L’accueil général de la clinique est assuré 24h/24, 7j/7",
      "Consultations de 7h00 à 20h00"
    ]
  }
];

export const promotions: Promotion[] = [
  {
    id: "radiologie-10",
    serviceSlug: "radiologie",
    label: "Radiologie conventionnelle",
    percent: 10,
    expiresAt: null, // À RENSEIGNER par la clinique.
  },
];

/** Une promotion est active si aucune date de fin n'est encore dépassée. */
export function activePromotions(now: Date = new Date(), list: Promotion[] = promotions): Promotion[] {
  return list.filter((p) => !p.expiresAt || new Date(p.expiresAt).getTime() >= now.getTime());
}

export const steps = [
  {
    icon: "ListChecks",
    title: "Choisissez votre service",
    text: "Parcourez la liste ou cherchez le soin dont vous avez besoin.",
  },
  {
    icon: "CalendarCheck",
    title: "Demandez un rendez-vous",
    text: "En ligne depuis la page Contact, ou par WhatsApp au +237 686 204 678.",
  },
  {
    icon: "MapPin",
    title: "Venez à la clinique",
    text: "Carrefour TKC, Entrée Prodige (100 m du goudron), Biyem-Assi.",
  },
];

export function categoryLabel(id?: string): string {
  return categories.find((c) => c.id === id)?.label ?? "";
}
