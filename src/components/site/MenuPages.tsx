import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Scan, FlaskConical, Pill, Baby, Syringe, Stethoscope, Tag, PlayCircle, MessageCircle, CalendarDays, ArrowRight, X, BadgeCheck, CalendarClock } from "lucide-react";
import { SiteLayout, Breadcrumb } from "./Layout";
import { useT, pick, useLang } from "@/lib/i18n";
import { promotions } from "@/lib/promotions";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import eyCampaign from "@/assets/campagne_oeil.png";
import dentCampaign from "@/assets/campagne_dent.png";
import prenatalCampaign from "@/assets/suivie_prenatal.png";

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
      <a href="https://wa.me/237686204678" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-brand-green px-5 py-3 text-sm font-semibold text-brand-green"><MessageCircle className="size-4" />{t("Poser une question sur WhatsApp", "Ask a question on WhatsApp")}</a>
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

type Campaign = {
  id: string;
  badge: string;
  category: string;
  highlight: string;
  image: string;
  imageAlt: string;
  period: string;
  message: string;
  contentTitle: string;
  points: string[];
  notice: string;
};

const campaigns: Campaign[] = [
  {
    id: "suivi-maternel",
    badge: "SUIVI MATERNEL",
    category: "CPN 1",
    highlight: "35 000 FCFA",
    image: prenatalCampaign,
    imageAlt: "Suivi maternel – CPN 1 à 35 000 FCFA",
    period: "Dates à confirmer selon le flyer actif",
    message: "Une campagne dédiée à la santé de la mère et au bon suivi de la grossesse.",
    contentTitle: "Contenu de la campagne",
    points: [
      "Première consultation prénatale (CPN 1)",
      "Bilan et conseils pour le suivi de la grossesse",
    ],
    notice: "Le contenu détaillé et les modalités sont précisés à l’accueil selon le flyer actif.",
  },
  {
    id: "odontostomatologie",
    badge: "SANTÉ BUCCO-DENTAIRE",
    category: "Odontostomatologie",
    highlight: "Consultation gratuite",
    image: dentCampaign,
    imageAlt: "Santé bucco-dentaire – consultation gratuite",
    period: "Dates à confirmer selon le flyer actif",
    message: "Une campagne dédiée à la santé bucco-dentaire et à l’amélioration du sourire.",
    contentTitle: "Contenu de la campagne",
    points: [
      "Consultation gratuite",
      "-25 % sur les soins dentaires",
      "-50 % sur le détartrage",
      "Soins conservateurs, extraction et blanchiment selon évaluation",
    ],
    notice: "Le plan de traitement et les tarifs applicables sont précisés après l’évaluation bucco-dentaire.",
  },
  {
    id: "ophtalmologie",
    badge: "SANTÉ VISUELLE",
    category: "Ophtalmologie",
    highlight: "Consultation gratuite",
    image: eyCampaign,
    imageAlt: "Santé visuelle – consultation ophtalmologique gratuite",
    period: "19 novembre 2026 – 19 février 2027",
    message: "Une campagne pour faire évaluer votre santé oculaire et prendre soin de votre vue.",
    contentTitle: "Contenu de la campagne",
    points: [
      "Consultation ophtalmologique gratuite",
      "-25 % sur les examens et soins",
      "Réfractométrie",
      "Tonométrie",
      "Examen du fond d’œil",
      "Gonioscopie",
    ],
    notice: "Les examens sont proposés selon l’indication médicale et leur disponibilité.",
  },
];

function CampaignDialog({ campaign, onClose }: { campaign: Campaign | null; onClose: () => void }) {
  if (!campaign) return null;
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[88vh] w-[calc(100%-2rem)] max-w-lg gap-0 overflow-y-auto p-0" aria-label={campaign.badge}>
        <div className="relative">
          <img src={campaign.image} alt={campaign.imageAlt} className="h-48 w-full object-cover object-top sm:h-56" />
          <button onClick={onClose} aria-label="Fermer" className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-background/90 text-navy shadow-md hover:bg-background">
            <X className="size-4" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-green">{campaign.badge}</p>
          <DialogTitle className="mt-1 text-2xl font-extrabold text-navy">{campaign.category}</DialogTitle>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-gold/20 px-3 py-1 text-sm font-bold text-navy">
            <BadgeCheck className="size-4 text-brand-green" /> {campaign.highlight}
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
            <CalendarClock className="mt-0.5 size-4 shrink-0 text-brand-green" />
            <span><span className="font-semibold text-navy">Période :</span> {campaign.period}</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{campaign.message}</p>

          <div className="mt-5 rounded-xl bg-green-soft/60 p-4">
            <h4 className="text-sm font-bold text-navy">{campaign.contentTitle}</h4>
            <ul className="mt-2 space-y-1.5">
              {campaign.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-foreground">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-brand-green" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{campaign.notice}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" onClick={onClose} className="inline-flex items-center gap-2 rounded-lg bg-brand-green px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90">
              <CalendarDays className="size-4" /> Je souhaite en profiter / Prendre rendez-vous
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function PromotionsPage() {
  const t = useT();
  const { lang } = useLang();
  const [open, setOpen] = useState<Campaign | null>(null);
  return (
    <SiteLayout>
      <Hero title={t("Offres et campagnes", "Offers and campaigns")} sub={t("Nos campagnes santé du moment. Cliquez sur une campagne pour découvrir son contenu et ses modalités.", "Our current health campaigns. Click a campaign to see its content and terms.")} />
      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setOpen(c)}
              aria-haspopup="dialog"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-background text-left shadow-sm transition hover:shadow-luxe"
            >
              <div className="relative">
                <img src={c.image} alt={c.imageAlt} loading="lazy" className="h-44 w-full object-cover object-top" />
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy shadow-sm">{c.badge}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-lg font-semibold text-navy">{c.category}</h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-brand-green"><Tag className="size-3.5" />{c.highlight}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-green">
                  Ouvrir la campagne
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
        <Cta />
      </section>
      <CampaignDialog campaign={open} onClose={() => setOpen(null)} />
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
