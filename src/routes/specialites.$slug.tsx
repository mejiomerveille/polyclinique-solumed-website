import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight, BadgeCheck, CalendarDays, CheckCircle2, ChevronDown, Info, Microscope,
  MessageCircle, Phone, Stethoscope, TriangleAlert,
} from "lucide-react";
import { useT, pick, type L } from "@/lib/i18n";
import { SiteLayout } from "@/components/site/Layout";
import { getSpecialty, specialtyCatalog } from "@/lib/specialty-catalog";
import { specialtyDetails } from "@/lib/specialty-details";

export const Route = createFileRoute("/specialites/$slug")({
  loader: ({ params }) => {
    if (!getSpecialty(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const sp = loaderData ? getSpecialty(loaderData.slug) : undefined;
    const title = sp ? `${pick(sp.name, "fr")} — Polyclinique Solumed Yaoundé` : "Spécialité — Polyclinique Solumed";
    const desc = sp ? `${pick(sp.tagline, "fr")}. ${pick(sp.intro, "fr")}` : "Spécialité médicale à la Polyclinique Solumed.";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: NotFoundSpecialty,
  errorComponent: ({ error }) => <div className="p-20 text-center">{error instanceof Error ? error.message : "Erreur"}</div>,
  component: Page,
});

function NotFoundSpecialty() {
  const t = useT();
  return (
    <SiteLayout>
      <div className="p-20 text-center text-navy">{t("Spécialité introuvable.", "Specialty not found.")} <Link to="/specialites" className="text-brand-green underline">{t("Voir nos spécialités", "See our specialties")}</Link></div>
    </SiteLayout>
  );
}

const PHONE = "+237652467154";
const PHONE_DISPLAY = "+237 652 467 154";
const WHATSAPP = "https://wa.me/237686204678";

function ContactButtons() {
  const t = useT();
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-luxe transition hover:bg-brand-green/90">
        <CalendarDays className="h-4 w-4" />{t("Prendre rendez-vous", "Book an appointment")}
      </Link>
      <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-card px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-navy/5">
        <MessageCircle className="h-4 w-4" />{t("Poser une question sur WhatsApp", "Ask a question on WhatsApp")}
      </a>
      <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-card px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-navy/5">
        <Phone className="h-4 w-4" />{t("Appeler la clinique", "Call the clinic")}
      </a>
    </div>
  );
}

function SectionCard({ id, eyebrow, title, children, tone = "light" }: {
  id: string; eyebrow?: string; title: string; children: React.ReactNode; tone?: "light" | "dark" | "accent";
}) {
  const tones = {
    light: "rounded-3xl border bg-card shadow-sm",
    dark: "rounded-3xl bg-navy-deep text-navy-foreground shadow-luxe",
    accent: "rounded-3xl bg-green-soft",
  };
  const eyebrowColor = tone === "dark" ? "text-gold" : "text-brand-green";
  return (
    <section id={id} className={tones[tone] + " p-7 sm:p-9"}>
      {eyebrow && <p className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}>{eyebrow}</p>}
      <h2 className={`mt-2 font-display text-2xl sm:text-3xl ${tone === "dark" ? "" : "text-navy"}`}>{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function CheckList({ items, dark, icon }: { items: L[]; dark?: boolean; icon?: "check" | "scope" }) {
  const t = useT();
  const I = icon === "scope" ? Microscope : CheckCircle2;
  const color = icon === "scope" ? "text-gold" : "text-brand-green";
  return (
    <ul className="space-y-3.5">
      {items.map((x, i) => (
        <li key={i} className="flex gap-3">
          <I className={`mt-0.5 h-5 w-5 shrink-0 ${color}`} />
          <span className={`min-w-0 leading-relaxed ${dark ? "text-navy-foreground/85" : "text-foreground"}`}>{t(x)}</span>
        </li>
      ))}
    </ul>
  );
}

function Page() {
  const t = useT();
  const { slug } = Route.useLoaderData();
  const sp = getSpecialty(slug);
  if (!sp) return <NotFoundSpecialty />;
  const detail = specialtyDetails[slug];
  const others = specialtyCatalog.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
        <img src={sp.img} alt={t(sp.name)} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy-deep/75 lg:bg-transparent lg:bg-linear-to-r lg:from-navy-deep lg:via-navy-deep/80 lg:to-transparent" />
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <Link to="/specialites" className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{t("Nos spécialités", "Our specialties")}</Link>
          <h1 className="mt-4 max-w-2xl font-display text-4xl md:text-6xl">{t(sp.name)}</h1>
          <p className="mt-4 max-w-xl text-xl">{t(sp.tagline)}</p>
          <p className="mt-3 max-w-xl text-navy-foreground/80">{t(sp.intro)}</p>
          {detail && (
            <div className="mt-8 max-w-2xl space-y-4">
              <div className="rounded-2xl border-l-4 border-gold bg-navy-foreground/10 p-5 backdrop-blur-sm">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
                  <Info className="h-4 w-4" />{t("De quoi s'agit-il ?", "What is it?")}
                </h2>
                <p className="mt-2 leading-relaxed text-navy-foreground">{t(detail.definition)}</p>
              </div>
              <div className="rounded-2xl border-l-4 border-brand-green bg-brand-green/15 p-5 backdrop-blur-sm">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-green">
                  <Stethoscope className="h-4 w-4" />{t("Quand consulter ?", "When to consult?")}
                </h2>
                <p className="mt-2 leading-relaxed text-navy-foreground">{t(detail.whenToConsult[0] as L)}</p>
              </div>
            </div>
          )}
          <ContactButtons />
        </div>
      </section>

      {/* RÉSUMÉ EN 3 POINTS (ancrage rapide) */}
      {detail && (
        <div className="relative z-10 mx-auto -mt-10 max-w-6xl px-6">
          <div className="grid gap-px overflow-hidden rounded-3xl bg-border shadow-luxe sm:grid-cols-3">
            {[
              { i: Stethoscope, title: t("Quand consulter ?", "When to consult?"), text: t(detail.whenToConsult[0] as L) },
              { i: BadgeCheck, title: t("Un suivi personnalisé", "Personalised care"), text: t(detail.benefits[0] as L) },
              { i: Microscope, title: t("Un bilan adapté", "A suitable assessment"), text: t(detail.evaluations[0] as L) },
            ].map(({ i: I, title, text }) => (
              <div key={title} className="bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-soft text-brand-green"><I className="h-5 w-5" /></span>
                  <h3 className="font-semibold text-navy">{title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {detail ? (
        <div className="mx-auto max-w-7xl space-y-8 px-6 py-16 lg:py-20">
          {/* Définition */}
          <SectionCard id="definition" eyebrow={t("De quoi s'agit-il ?", "What is it?")} title={t("Définition", "Definition")}>
            <p className="text-lg leading-relaxed text-foreground">{t(detail.definition)}</p>
          </SectionCard>

          {/* Quand consulter + bénéfices */}
          <div className="grid gap-8 lg:grid-cols-2">
            <SectionCard id="quand" eyebrow={t("Les signes qui doivent vous alerter", "The signs to watch for")} title={t("Quand consulter ?", "When to consult?")}>
              <CheckList items={detail.whenToConsult} />
              {detail.urgent && (
                <div className="mt-6 flex gap-3 rounded-2xl border border-destructive/25 bg-destructive/5 p-4">
                  <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                  <p className="text-sm font-medium text-foreground">{t(detail.urgent)}</p>
                </div>
              )}
            </SectionCard>
            <SectionCard id="apports" eyebrow={t("Pourquoi nous consulter", "Why consult us")} title={t("Ce que ce service peut vous apporter", "What this service can do for you")}>
              <CheckList items={detail.benefits} />
            </SectionCard>
          </div>

          {/* Examens */}
          <SectionCard id="examens" tone="dark" eyebrow={t("Bilan et évaluations", "Assessment and tests")} title={t("Examens ou évaluations possibles", "Possible tests and assessments")}>
            <CheckList items={detail.evaluations} dark icon="scope" />
            <p className="mt-6 flex items-start gap-2 rounded-2xl bg-navy-foreground/10 p-4 text-sm text-navy-foreground/75">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {t("Les examens ci-dessus sont des exemples courants d'évaluation médicale : la réalisation effective dépend de l'indication médicale et de la disponibilité.", "The tests above are common examples of medical assessment: whether they are performed depends on medical indication and availability.")}
            </p>
          </SectionCard>

          {/* Prestations + infos pratiques */}
          <div className="grid gap-8 lg:grid-cols-2">
            <SectionCard id="prestations" eyebrow={t("Prestations", "Services")} title={t("Nos prestations en", "Our services in") + " " + t(sp.name)}>
              <CheckList items={sp.prestations.map((p) => ({ fr: pick(p.text, "fr"), en: pick(p.text, "en") }))} />
            </SectionCard>
            <SectionCard id="infos" eyebrow={t("Bon à savoir", "Good to know")} title={t("Informations pratiques", "Practical information")}>
              <CheckList items={detail.practical} />
              <div className="mt-6 rounded-2xl bg-navy p-5 text-navy-foreground">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{t("Tarifs", "Pricing")}</p>
                <p className="mt-2 text-sm">{t("Tarifs validés communiqués à l'accueil — devis après évaluation par le médecin.", "Validated prices given at reception — quote after medical assessment.")}</p>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <a href={`tel:${PHONE}`} className="flex items-center gap-2 font-semibold text-navy"><Phone className="h-4 w-4 text-brand-green" />{PHONE_DISPLAY}</a>
                <p className="flex items-center gap-2 text-muted-foreground"><MessageCircle className="h-4 w-4 text-brand-green" />WhatsApp : +237 686 204 678</p>
              </div>
            </SectionCard>
          </div>

          {/* FAQ */}
          <SectionCard id="faq" tone="accent" eyebrow="FAQ" title={t("Questions fréquentes", "Frequently asked questions")}>
            <div className="space-y-3">
              {detail.faq.map((f, i) => (
                <details key={i} className="group rounded-2xl border bg-card p-5 open:shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                    {t(f.q)}
                    <ChevronDown className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(f.a)}</p>
                </details>
              ))}
            </div>
          </SectionCard>

          {/* Contact final */}
          <section className="rounded-3xl bg-navy p-8 text-center text-navy-foreground sm:p-12">
            <h2 className="font-display text-3xl">{t("Une question sur", "A question about")} {t(sp.name)} ?</h2>
            <p className="mx-auto mt-3 max-w-xl text-navy-foreground/75">{t("Notre équipe vous répond et vous oriente vers le bon spécialiste.", "Our team will answer and refer you to the right specialist.")}</p>
            <div className="flex justify-center"><ContactButtons /></div>
          </section>
        </div>
      ) : (
        /* Repli : fiches encore sans détail → layout simple historique */
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div className="rounded-2xl border bg-card p-6 shadow-luxe sm:p-8">
            <h2 className="font-display text-3xl text-navy">{t("Nos prestations en", "Our services in")} {t(sp.name)}</h2>
            <CheckList items={sp.prestations.map((p) => ({ fr: pick(p.text, "fr"), en: pick(p.text, "en") }))} />
          </div>
          {sp.examens.length > 0 && (
            <div className="rounded-2xl bg-navy-deep p-6 text-navy-foreground sm:p-8">
              <h2 className="font-display text-3xl">{t("Examens réalisables", "Available tests")}</h2>
              <CheckList items={sp.examens.map((e) => ({ fr: pick(e, "fr"), en: pick(e, "en") }))} dark icon="scope" />
            </div>
          )}
        </section>
      )}

      {/* Autres spécialités */}
      <section className="bg-green-soft">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="font-display text-3xl text-navy">{t("Découvrez aussi", "See also")}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to="/specialites/$slug" params={{ slug: o.slug }} className="group overflow-hidden rounded-2xl border bg-card">
                <img src={o.img} alt={t(o.name)} loading="lazy" className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="flex items-center justify-between p-5 font-semibold text-navy">
                  {t(o.name)}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
