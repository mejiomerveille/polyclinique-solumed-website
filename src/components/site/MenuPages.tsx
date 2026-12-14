import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Scan, FlaskConical, Pill, Baby, Syringe, Stethoscope, Tag, PlayCircle, MessageCircle, CalendarDays, ArrowRight, X, BadgeCheck, CalendarClock, MapPin, Phone } from "lucide-react";
import { SiteLayout, Breadcrumb } from "./Layout";
import { useT, useLang, pick } from "@/lib/i18n";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import eyCampaign from "@/assets/vue.jpg";
import dentCampaign from "@/assets/dent.jpg";
import prenatalCampaign from "@/assets/cpn1.jpg";

const ADDRESS = "Yaoundé, Carrefour TKC, entrée Prodige, à 100 m du goudron, en face de l’Hôtel Pascalia";
const WHATSAPP_URL = "https://wa.me/237686720678";
const PHONE_DISPLAY = "+237 686 720 678";

function Hero({ title, sub }: { title: string; sub: string }) {
  return (
    <section className="bg-navy-gradient text-background">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-5">
        <Breadcrumb current={title} />
        <div className="mt-8 text-center">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-background/80">{sub}</p>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  const t = useT();
  return (
    <div className="mt-12 flex flex-wrap justify-center gap-3">
      <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-brand-green px-5 py-3 text-sm font-semibold text-white"><CalendarDays className="size-4" />{t("Prendre rendez-vous", "Book an appointment")}</Link>
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-brand-green px-5 py-3 text-sm font-semibold text-brand-green"><MessageCircle className="size-4" />{t("Poser une question sur WhatsApp", "Ask a question on WhatsApp")}</a>
    </div>
  );
}

export function PrestationsPage() {
  const t = useT();
  const items = [
    [<Scan />, t("Radiologie et imagerie médicale", "Radiology and medical imaging"), t("Radiographie conventionnelle et échographie, tous les jours 7j/7, pour l’exploration et le diagnostic médical.", "Conventional X-ray and ultrasound, every day, to support medical exploration and diagnosis.")],
    [<FlaskConical />, t("Laboratoire d’analyses médicales", "Medical laboratory"), t("Bilans, dépistages et suivis. Les conditions de prélèvement et de récupération des résultats sont précisées pour chaque analyse.", "Check-ups, screening and follow-up tests. Sampling and result collection conditions are given for each test.")],
    [<Pill />, t("Pharmacie", "Pharmacy"), t("Délivrance des médicaments prescrits, selon les horaires et conditions du service.", "Dispensing of prescribed medicines, according to the service’s hours and conditions.")],
    [<Baby />, t("Santé maternelle et infantile", "Maternal and child health"), t("CPN, suivi de grossesse, accompagnement de la mère et suivi du nourrisson et de l’enfant.", "Antenatal care, pregnancy follow-up, support for mothers and follow-up of infants and children.")],
    [<Syringe />, t("Vaccinations de routine", "Routine vaccinations"), t("Vaccinations proposées selon les personnes concernées et les programmes en cours.", "Vaccinations offered according to the people concerned and current programmes.")],
    [<Stethoscope />, t("Consultations et suivi médical", "Consultations and medical follow-up"), t("Accueil, consultation, orientation vers une spécialité, examens prescrits et suivi continu.", "Reception, consultation, referral to a specialty, prescribed tests and continuous follow-up.")],
  ] as const;
  return (
    <SiteLayout>
      <Hero title={t("Nos prestations", "Our services")} sub={t("Services médico-techniques et prestations de santé. Accueil et garde 24 h/24, 7 j/7.", "Medical-technical services and healthcare. Reception and on-call care 24/7.")} />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([icon, title, text]) => (
            <div key={title} className="rounded-2xl border bg-background p-6 shadow-sm">
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-green-soft text-brand-green">{icon}</div>
              <h2 className="font-display text-xl font-semibold text-navy">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <Cta />
      </section>
    </SiteLayout>
  );
}


type CampaignSection = {
  title: string;
  items: string[];
};

type Campaign = {
  id: string;
  badge: string;
  category: string;
  highlight: string;
  image: string;
  imageAlt: string;
  period: string;
  availability?: string;
  message: string;
  sections: CampaignSection[];
  bonus?: string[];
  notice?: string;
  howToBook?: string[];
  closing?: string;
};

const campaigns: Campaign[] = [
  // =====================================================
  // 1. CPN 1 - PREMIÈRE CONSULTATION PRÉNATALE
  // =====================================================
  {
    id: "suivi-maternel",
    badge: "SUIVI MATERNEL",
    category: "CPN 1 – Première consultation prénatale",
    highlight: "Pack CPN 1 à 35 000 FCFA",
    image: prenatalCampaign,
    imageAlt: "Campagne CPN 1 – Première consultation prénatale à la Polyclinique La Solumed",
    period: "Du 23 novembre 2026 au 28 février 2027",
    availability: "Disponible tous les jours – 7j/7",

    message:
      "Futures mamans, prenez soin de vous et de votre bébé dès les premiers mois de grossesse ! La POLYCLINIQUE LA SOLUMED lance sa campagne spéciale CPN 1 – PREMIÈRE CONSULTATION PRÉNATALE. Parce que le suivi de votre grossesse commence dès les premiers mois, profitez de notre pack promotionnel.",

    sections: [
      {
        title: "Votre pack comprend",
        items: [
          "Consultation prénatale",
        ],
      },
      {
        title: "Bilan sanguin",
        items: [
          "Groupe sanguin + Rhésus",
          "PCV / Taux d'hémoglobine",
          "Dépistage du VIH",
          "Hépatite B (Ag HBs)",
          "Syphilis (VDRL/TPHA)",
          "Toxoplasmose",
          "Rubéole",
          "Chlamydia",
        ],
      },
      {
        title: "Analyse d'urines",
        items: [
          "Recherche de sucre",
          "Recherche d'albumine",
        ],
      },
      {
        title: "Échographie",
        items: [
          "Échographie pelvienne",
        ],
      },
    ],

    bonus: [
      "Possibilité de régler votre pack en 2 tranches pour plus de facilité !",
    ],

    notice:
      "TARIF PROMOTIONNEL : 35 000 FCFA ! Ne remettez pas votre suivi prénatal à demain. Prenez rendez-vous dès maintenant !",

    howToBook: [
      "Contactez-nous par WhatsApp ou par téléphone pour profiter du pack CPN 1.",
      "Vous pouvez régler votre pack en 2 tranches.",
      "Notre équipe vous renseignera sur les modalités de votre rendez-vous.",
    ],

    closing:
      "POLYCLINIQUE LA SOLUMED – Votre santé et celle de votre bébé sont notre priorité !",
  },

  // =====================================================
  // 2. ODONTOSTOMATOLOGIE
  // =====================================================
  {
    id: "odontostomatologie",
    badge: "SANTÉ BUCCO-DENTAIRE",
    category: "Odontostomatologie",
    highlight: "Jusqu'à 50 % de réduction",
    image: dentCampaign,
    imageAlt: "Campagne de soins dentaires – Polyclinique La Solumed",

    period: "Du 23 novembre 2026 au 31 janvier 2027",

    message:
      "Et si vous vous offriez un nouveau sourire ? Prendre soin de ses dents, ce n’est pas qu’une question d’esthétique : c’est aussi préserver sa santé et son bien-être au quotidien. La Polyclinique La Solumed lance sa campagne spéciale en odontostomatologie (soins dentaires).",

    sections: [
      {
        title: "Les avantages de la campagne",
        items: [
          "CONSULTATION GRATUITE",
          "25 % de réduction sur tous vos soins dentaires",
          "50 % de réduction sur le détartrage",
        ],
      },
      {
        title: "Nos soins",
        items: [
          "Éducation et conseils à l’hygiène bucco-dentaire",
          "Soins conservateurs : obturation (plombage), dévitalisation",
          "Soins chirurgicaux : extractions dentaires",
          "Soins esthétiques : détartrage, surfaçage, blanchiment dentaire",
          "Soins orthodontiques : alignement dentaire",
          "Soins restaurateurs : prothèses dentaires",
        ],
      },
    ],

    notice:
      "Pourquoi attendre d’avoir mal pour consulter ? Un contrôle régulier permet de repérer les problèmes à temps et d’être bien pris en charge. Inscrivez-vous dès maintenant pour réserver votre place avant le début de la campagne.",

    howToBook: [
      "Écrivez-nous sur WhatsApp.",
      "Envoyez votre nom, le soin souhaité et le jour qui vous arrange.",
      "Nous vous confirmons votre rendez-vous.",
    ],

    closing:
      "Prenez soin de vos dents, préservez votre sourire !",
  },

  // =====================================================
  // 3. OPHTALMOLOGIE
  // =====================================================
  {
    id: "ophtalmologie",
    badge: "SANTÉ VISUELLE",
    category: "Ophtalmologie",
    highlight: "Consultation gratuite + 25 % de réduction",
    image: eyCampaign,
    imageAlt: "Campagne de santé visuelle et ophtalmologie – Polyclinique La Solumed",

    period: "Du 19 novembre 2026 au 19 février 2027",

    message:
      "Votre vue mérite toute votre attention ! Bien voir, c’est mieux travailler, mieux conduire, mieux apprendre et mieux profiter de la vie. Pourtant, beaucoup de problèmes de vue avancent sans douleur : on s’en rend compte quand ils sont déjà installés. La Polyclinique La Solumed lance sa campagne spéciale en ophtalmologie (santé des yeux).",

    sections: [
      {
        title: "Les avantages de la campagne",
        items: [
          "Consultation ophtalmologique gratuite",
          "25 % de réduction sur les examens et soins",
        ],
      },
      {
        title: "Nos prestations",
        items: [
          "Consultation et examen de la vue",
          "Dépistage des troubles de la vision (myopie, hypermétropie, astigmatisme...)",
          "Mesure de la tension de l’œil (dépistage du glaucome), dépistage et suivi de la cataracte",
          "Suivi des yeux de l’enfant",
          "Suivi des patients diabétiques et hypertendus",
          "Prise en charge des infections et allergies de l’œil",
        ],
      },
    ],

    notice:
      "Pourquoi attendre que votre vue baisse pour consulter ? Un contrôle régulier permet de repérer les problèmes à temps et d’être bien pris en charge. Consultez vite en cas de baisse brutale de la vue, de douleur à l’œil, d’œil très rouge ou de vision double.",

    howToBook: [
      "Écrivez-nous sur WhatsApp.",
      "Envoyez votre nom, le motif de consultation et le jour qui vous arrange.",
      "Nous vous confirmons votre rendez-vous.",
    ],

    closing:
      "Prenez soin de vos yeux. Votre vision mérite toute votre attention !",
  },
];

// =====================================================
// LIEN WHATSAPP PERSONNALISÉ POUR CHAQUE CAMPAGNE
// =====================================================

function getCampaignWhatsAppUrl(campaign: Campaign) {
  const message = `Bonjour la Polyclinique La Solumed. Je souhaite avoir des renseignements sur votre campagne : ${campaign.category}. ${campaign.highlight}. Merci.`;

  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

// =====================================================
// FENÊTRE DE DÉTAILS D'UNE CAMPAGNE
// =====================================================

function CampaignDialog({
  campaign,
  onClose,
}: {
  campaign: Campaign | null;
  onClose: () => void;
}) {
  const t = useT();

  if (!campaign) return null;

  return (
    <Dialog open={!!campaign} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-h-[90vh] w-[calc(100%-1.5rem)] max-w-2xl gap-0 overflow-hidden p-0"
        aria-label={campaign.category}
      >
        <div className="flex max-h-[90vh] flex-col overflow-y-auto">

          {/* Image de la campagne */}
          <div className="relative shrink-0">
            <img
              src={campaign.image}
              alt={campaign.imageAlt}
              className="h-48 w-full object-cover object-top sm:h-64"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />

            <span className="absolute bottom-4 left-5 rounded-full bg-background/95 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-navy shadow">
              {campaign.badge}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-background/95 text-navy shadow-md transition hover:bg-background"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Contenu */}
          <div className="p-5 sm:p-7">

            <DialogTitle className="font-display text-2xl font-bold leading-tight text-navy sm:text-3xl">
              {campaign.category}
            </DialogTitle>

            {/* Avantage principal */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gold/15 px-4 py-3 text-sm font-extrabold text-navy">
              <Tag className="size-5 shrink-0 text-brand-green" />
              {campaign.highlight}
            </div>

            {/* Période */}
            <div className="mt-5 space-y-2">
              <p className="flex items-start gap-2 text-sm text-muted-foreground">
                <CalendarClock className="mt-0.5 size-4 shrink-0 text-brand-green" />
                <span>
                  <strong className="text-navy">
                    {t("Période de la campagne", "Campaign period")} :
                  </strong>{" "}
                  {campaign.period}
                </span>
              </p>

              {campaign.availability && (
                <p className="flex items-center gap-2 text-sm font-semibold text-brand-green">
                  <BadgeCheck className="size-4 shrink-0" />
                  {campaign.availability}
                </p>
              )}
            </div>

            {/* Présentation */}
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              {campaign.message}
            </p>

            {/* Sections et prestations */}
            <div className="mt-6 space-y-4">
              {campaign.sections.map((section, index) => (
                <div
                  key={section.title}
                  className="rounded-2xl border border-border/70 bg-green-soft/40 p-4 sm:p-5"
                >
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-navy">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-green text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    {section.title}
                  </h3>

                  <ul className="mt-3 space-y-2.5">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                      >
                        <BadgeCheck className="mt-0.5 size-4 shrink-0 text-brand-green" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bonus */}
            {campaign.bonus && campaign.bonus.length > 0 && (
              <div className="mt-5 rounded-2xl border border-gold/40 bg-gold/10 p-4">
                <h3 className="font-bold text-navy">
                  {t("Bonus exceptionnel", "Special bonus")}
                </h3>

                <ul className="mt-2 space-y-2">
                  {campaign.bonus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed">
                      <BadgeCheck className="mt-0.5 size-4 shrink-0 text-brand-green" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Informations complémentaires */}
            {campaign.notice && (
              <div className="mt-5 rounded-xl border-l-4 border-brand-green bg-background p-4">
                <p className="text-sm leading-7 text-muted-foreground">
                  {campaign.notice}
                </p>
              </div>
            )}

            {/* Comment réserver */}
            {campaign.howToBook && (
              <div className="mt-5 rounded-2xl border bg-background p-4 sm:p-5">
                <h3 className="font-display text-lg font-bold text-navy">
                  {t("Comment réserver ?", "How to book?")}
                </h3>

                <ol className="mt-3 space-y-3">
                  {campaign.howToBook.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green-soft text-xs font-bold text-brand-green">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Localisation */}
            <div className="mt-5 flex items-start gap-3 rounded-xl bg-muted/40 p-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-brand-green" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-navy">
                  {t("Où nous trouver ?", "Where to find us?")}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {ADDRESS}
                </p>
              </div>
            </div>

            {/* Téléphone */}
            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`}
              className="mt-3 flex items-center gap-3 text-sm font-semibold text-navy hover:text-brand-green"
            >
              <Phone className="size-4 text-brand-green" />
              {t("Appels et renseignements", "Calls and enquiries")} : {PHONE_DISPLAY}
            </a>

            {/* Conclusion */}
            {campaign.closing && (
              <p className="mt-5 text-center font-display text-lg font-bold text-navy">
                {campaign.closing}
              </p>
            )}

            {/* Boutons d'action */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">

              <a
                href={getCampaignWhatsAppUrl(campaign)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-center text-sm font-bold text-white transition hover:opacity-90"
              >
                <MessageCircle className="size-5" />
                WhatsApp
              </a>

              <Link
                to="/contact"
                onClick={onClose}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-brand-green px-4 py-3 text-center text-sm font-bold text-brand-green transition hover:bg-green-soft"
              >
                <CalendarDays className="size-5" />
                {t("Prendre rendez-vous", "Book an appointment")}
              </Link>

            </div>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              POLYCLINIQUE LA SOLUMED – Votre santé, notre priorité.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// =====================================================
// PAGE PROMOTIONS
// =====================================================

export interface PromotionsSearch {
  campagne?: string | undefined;
}

export function PromotionsPage({
  search,
}: {
  search: PromotionsSearch;
}) {
  const t = useT();
  const navigate = useNavigate();

  const [open, setOpen] = useState<Campaign | null>(null);

  // Ouvrir automatiquement une campagne demandée dans l'URL.
  useEffect(() => {
    if (search.campagne) {
      const found = campaigns.find(
        (campaign) => campaign.id === search.campagne
      );

      if (found) {
        setOpen(found);
      }

      navigate({
        to: "/promotions",
        search: () => ({}),
        replace: true,
      });
    }
  }, [search.campagne, navigate]);

  return (
    <SiteLayout>

      <Hero
        title={t("Offres et campagnes", "Offers and campaigns")}
        sub={t(
          "Profitez de nos campagnes promotionnelles et prenez soin de votre santé à des tarifs avantageux.",
          "Discover our promotional health campaigns and enjoy special offers on healthcare services."
        )}
      />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-16">

        {/* Introduction */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green">
            POLYCLINIQUE LA SOLUMED
          </span>

          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            {t("Nos campagnes en cours", "Our current campaigns")}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {t(
              "Découvrez nos offres spéciales en santé maternelle, soins dentaires et ophtalmologie.",
              "Discover our special offers in maternal health, dental care and ophthalmology."
            )}
          </p>
        </div>

        {/* Cartes des campagnes */}
        <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {campaigns.map((campaign) => (
            <button
              key={campaign.id}
              type="button"
              onClick={() => setOpen(campaign)}
              aria-haspopup="dialog"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-luxe focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
            >

              {/* Image */}
              <div className="relative w-full overflow-hidden">
                <img
                  src={campaign.image}
                  alt={campaign.imageAlt}
                  loading="lazy"
                  className="h-52 w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />

                <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-navy shadow">
                  {campaign.badge}
                </span>

                <span className="absolute bottom-3 right-3 rounded-lg bg-brand-green px-3 py-2 text-xs font-bold text-white shadow-lg">
                  {campaign.highlight}
                </span>
              </div>

              {/* Informations */}
              <div className="flex flex-1 flex-col p-5">

                <h3 className="font-display text-xl font-bold leading-snug text-navy transition group-hover:text-brand-green">
                  {campaign.category}
                </h3>

                <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <CalendarDays className="mt-0.5 size-4 shrink-0 text-brand-green" />
                  <span>{campaign.period}</span>
                </div>

                {campaign.availability && (
                  <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-brand-green">
                    <BadgeCheck className="size-4" />
                    {campaign.availability}
                  </div>
                )}

                <span className="mt-auto inline-flex items-center justify-center gap-2 pt-6 text-sm font-bold text-brand-green">
                  {t("Découvrir cette offre", "Discover this offer")}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>

              </div>
            </button>
          ))}

        </div>

        {/* Appel à l'action général */}
        <Cta />

      </section>

      <CampaignDialog
        campaign={open}
        onClose={() => setOpen(null)}
      />

    </SiteLayout>
  );
}

export function TemoignagesPage() {
  const t = useT();
  return (
    <SiteLayout>
      <Hero title={t("Témoignages", "Testimonials")} sub={t("La parole à nos patients.", "In our patients’ words.")} />
      <section className="mx-auto max-w-3xl px-5 py-16 text-center">
        <PlayCircle className="mx-auto size-14 text-brand-green" />
        <p className="mt-4 text-muted-foreground">{t("Les vidéos de témoignages de nos patients seront bientôt disponibles ici.", "Video testimonials from our patients will be available here soon.")}</p>
        <Cta />
      </section>
    </SiteLayout>
  );
}
