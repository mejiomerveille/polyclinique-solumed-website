import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, CheckCircle2, ChevronDown,
  Clock3, HeartHandshake, Info, ListChecks, MessageCircle, Microscope, Phone,
  ShieldCheck, Siren, Stethoscope, TriangleAlert, Users,
} from "lucide-react";
import { useT, pick, type L } from "@/lib/i18n";
import { SiteLayout } from "@/components/site/Layout";
import { getCareFamily, getSpecialty, specialtyCatalog } from "@/lib/specialty-catalog";
import { specialtyDetails } from "@/lib/specialty-details";

export const Route = createFileRoute("/specialites/$slug")({
  loader: ({ params }) => {
    if (!getSpecialty(params.slug) || !specialtyDetails[params.slug]) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const sp = loaderData ? getSpecialty(loaderData.slug) : undefined;
    const title = sp ? `${pick(sp.name, "fr")} — Polyclinique Solumed Yaoundé` : "Unité de soins — Polyclinique Solumed";
    const desc = sp ? `${pick(sp.tagline, "fr")} ${pick(sp.intro, "fr")}` : "Unité de soins à la Polyclinique Solumed.";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: NotFoundSpecialty,
  errorComponent: ({ error }) => <div className="p-20 text-center">{error instanceof Error ? error.message : "Erreur"}</div>,
  component: Page,
});

const PHONE = "+237652467154";
const PHONE_DISPLAY = "+237 652 467 154";
const WHATSAPP = "https://wa.me/237686720678";

function NotFoundSpecialty() {
  const t = useT();
  return <SiteLayout><div className="p-20 text-center text-navy">{t("Unité de soins introuvable.", "Care unit not found.")} <Link to="/specialites" className="text-brand-green underline">{t("Voir les 29 unités", "See the 29 units")}</Link></div></SiteLayout>;
}

function ContactButtons({ onDark = false }: { onDark?: boolean }) {
  const t = useT();
  const secondary = onDark ? "border-navy-foreground/25 bg-navy-foreground/10 text-navy-foreground hover:bg-navy-foreground/20" : "border-navy/25 bg-card text-navy hover:bg-navy/5";
  return (
    <div className="flex flex-wrap gap-3">
      <Link to="/" hash="rdv" className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-luxe transition hover:bg-brand-green/90"><CalendarDays className="size-4" />{t("Prendre rendez-vous", "Book an appointment")}</Link>
      <a href={WHATSAPP} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition ${secondary}`}><MessageCircle className="size-4" />WhatsApp</a>
      <a href={`tel:${PHONE}`} className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition ${secondary}`}><Phone className="size-4" />{t("Appeler", "Call")}</a>
    </div>
  );
}

function SectionCard({ id, eyebrow, title, children, tone = "light" }: {
  id: string; eyebrow: string; title: string; children: React.ReactNode; tone?: "light" | "dark" | "accent";
}) {
  const tones = { light: "border bg-card shadow-sm", dark: "bg-navy-deep text-navy-foreground shadow-luxe", accent: "bg-green-soft" };
  return (
    <section id={id} className={`scroll-mt-24 rounded-3xl p-6 sm:p-8 ${tones[tone]}`}>
      <p className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${tone === "dark" ? "text-gold" : "text-brand-green"}`}>{eyebrow}</p>
      <h2 className={`mt-2 font-display text-2xl sm:text-3xl ${tone === "dark" ? "" : "text-navy"}`}>{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function CheckList({ items, dark = false, icon = "check" }: { items: L[]; dark?: boolean; icon?: "check" | "scope" }) {
  const t = useT();
  const Icon = icon === "scope" ? Microscope : CheckCircle2;
  return (
    <ul className="space-y-3.5">
      {items.map((item, index) => <li key={index} className="flex gap-3"><Icon className={`mt-0.5 size-5 shrink-0 ${icon === "scope" ? "text-gold" : "text-brand-green"}`} /><span className={`min-w-0 leading-relaxed ${dark ? "text-navy-foreground/85" : "text-foreground"}`}>{t(item)}</span></li>)}
    </ul>
  );
}

function Page() {
  const t = useT();
  const { slug } = Route.useLoaderData();
  const sp = getSpecialty(slug);
  const detail = specialtyDetails[slug];
  const family = sp ? getCareFamily(sp.family) : undefined;
  if (!sp || !detail || !family) return <NotFoundSpecialty />;
  const related = specialtyCatalog.filter((unit) => unit.family === sp.family && unit.slug !== slug).slice(0, 3);

  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
        <img src={sp.img} alt={t(sp.name)} fetchPriority="high" width={1600} height={900} className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy-deep/80 lg:bg-linear-to-r lg:from-navy-deep lg:via-navy-deep/90 lg:to-navy-deep/35" />
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <Link to="/specialites" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold"><ArrowLeft className="size-4" />{t("Les 29 unités de soins", "The 29 care units")}</Link>
          <p className="mt-8 text-sm font-semibold text-brand-green">{t(family.name)}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight md:text-6xl">{t(sp.name)}</h1>
          <p className="mt-5 max-w-2xl text-xl font-medium">{t(sp.tagline)}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-navy-foreground/80">{t(sp.intro)}</p>
          <div className="mt-8"><ContactButtons onDark /></div>
        </div>
      </section>

      <nav aria-label={t("Sur cette page", "On this page")} className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-3 px-6 py-4 text-xs font-semibold text-navy">
          {detail.definition && <a href="#definition" className="hover:text-brand-green">{t("Comprendre", "Overview")}</a>}
          {detail.whenToConsult.length > 0 && <a href="#quand" className="hover:text-brand-green">{t("Quand consulter", "When to come")}</a>}
          {detail.highlights.length > 0 && <a href="#points-forts" className="hover:text-brand-green">{t("Nos points forts", "Key strengths")}</a>}
          {detail.carePath && <a href="#parcours" className="hover:text-brand-green">{t("Votre parcours", "Your care journey")}</a>}
          <a href="#infos" className="hover:text-brand-green">{t("Informations pratiques", "Practical information")}</a>
          {detail.faq.length > 0 && <a href="#faq" className="hover:text-brand-green">FAQ</a>}
        </div>
      </nav>

      <div className="mx-auto grid max-w-7xl items-start gap-8 px-6 py-14 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)] lg:py-20">
        <div className="min-w-0 space-y-7">
          {detail.definition && <SectionCard id="definition" eyebrow={t("De quoi s’agit-il ?", "What is it?")} title={t("Comprendre cette unité", "Understanding this unit")}>
            <p className="text-lg leading-relaxed text-foreground">{t(detail.definition)}</p>
            {detail.commitment && <p className="mt-5 flex items-start gap-3 rounded-2xl bg-green-soft p-4 text-sm font-semibold text-navy"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand-green" />{t(detail.commitment)}</p>}
          </SectionCard>}

          {(detail.whenToConsult.length > 0 || detail.urgent) && <SectionCard id="quand" eyebrow={t("Les signes à surveiller", "Signs to watch for")} title={t("Quand consulter ?", "When should you come?")}>
            {detail.whenToConsult.length > 0 && <CheckList items={detail.whenToConsult} />}
            {detail.urgent && <div className="mt-6 flex gap-3 rounded-2xl border border-destructive/25 bg-destructive/5 p-5"><TriangleAlert className="mt-0.5 size-5 shrink-0 text-destructive" /><div><h3 className="flex items-center gap-2 text-sm font-bold text-destructive"><Siren className="size-4" />{t("Ne tardez pas", "Do not delay")}</h3><p className="mt-1 text-sm leading-relaxed text-foreground">{t(detail.urgent)}</p></div></div>}
          </SectionCard>}

          {(detail.conditions.length > 0 || detail.benefits.length > 0) && <div className="grid gap-7 xl:grid-cols-2">
            {detail.conditions.length > 0 && <SectionCard id="prestations" eyebrow={t("Motifs et prestations", "Conditions and services")} title={t("Ce que nous prenons en charge", "What we care for")}><CheckList items={detail.conditions} /></SectionCard>}
            {detail.benefits.length > 0 && <SectionCard id="apports" eyebrow={t("Pourquoi nous consulter", "Why consult us")} title={t("Ce que cela peut vous apporter", "How this can help you")}><CheckList items={detail.benefits} /></SectionCard>}
          </div>}

          {detail.highlights.length > 0 && <SectionCard id="points-forts" eyebrow={t("À la Polyclinique Solumed", "At La Solumed Polyclinic")} title={t("Services et points forts", "Services and key strengths")} tone="accent">
            <div className="grid gap-5 sm:grid-cols-2">{detail.highlights.map((group, index) => <div key={index} className="rounded-2xl border bg-card p-5"><h3 className="flex items-center gap-2 font-semibold text-navy"><BadgeCheck className="size-5 text-brand-green" />{t(group.title)}</h3><div className="mt-4"><CheckList items={group.items} /></div></div>)}</div>
          </SectionCard>}

          {detail.evaluations.length > 0 && <SectionCard id="examens" eyebrow={t("Bilan et évaluations", "Assessment and tests")} title={t("Examens ou évaluations possibles", "Possible tests and assessments")} tone="dark">
            <CheckList items={detail.evaluations} dark icon="scope" />
            <p className="mt-6 flex items-start gap-2 rounded-2xl bg-navy-foreground/10 p-4 text-sm text-navy-foreground/75"><Info className="mt-0.5 size-4 shrink-0 text-gold" />{t("Ces exemples dépendent de l’indication médicale et de la disponibilité.", "These examples depend on medical indication and availability.")}</p>
          </SectionCard>}

          {detail.carePath && <SectionCard id="parcours" eyebrow={t("De l’accueil au suivi", "From arrival to follow-up")} title={t("Comment se déroule votre prise en charge ?", "How your care unfolds")}>
            <div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-soft text-navy"><HeartHandshake className="size-6" /></span><p className="text-lg leading-relaxed text-foreground">{t(detail.carePath)}</p></div>
          </SectionCard>}

          {detail.note && <div className="flex gap-4 rounded-3xl border border-gold/30 bg-card p-6"><Info className="mt-1 size-6 shrink-0 text-gold" /><div><h2 className="font-display text-2xl text-navy">{t("Bon à savoir", "Good to know")}</h2><p className="mt-2 leading-relaxed text-muted-foreground">{t(detail.note)}</p></div></div>}

          {detail.faq.length > 0 && <SectionCard id="faq" eyebrow="FAQ" title={t("Questions fréquentes", "Frequently asked questions")} tone="accent">
            <div className="space-y-3">{detail.faq.map((entry, index) => <details key={index} className="group rounded-2xl border bg-card p-5 open:shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">{t(entry.q)}<ChevronDown className="size-4 shrink-0 transition group-open:rotate-180" /></summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(entry.a)}</p></details>)}</div>
          </SectionCard>}
        </div>

        <aside className="min-w-0 space-y-6 lg:sticky lg:top-24">
          {detail.audience && <section className="rounded-3xl bg-blue-soft p-6"><Users className="size-6 text-navy" /><h2 className="mt-4 font-display text-2xl text-navy">{t("Pour qui ?", "Who is it for?")}</h2><p className="mt-3 text-sm leading-relaxed text-foreground">{t(detail.audience)}</p></section>}
          <section id="infos" className="scroll-mt-24 rounded-3xl border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-3"><Clock3 className="size-6 text-brand-green" /><h2 className="font-display text-2xl text-navy">{t("Informations pratiques", "Practical information")}</h2></div>
            {detail.practical.length > 0 ? <div className="mt-5"><CheckList items={detail.practical} /></div> : <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("Contactez l’accueil pour confirmer les horaires et les modalités de votre visite.", "Contact reception to confirm the hours and arrangements for your visit.")}</p>}
            <div className="mt-6 border-t pt-5 text-sm"><p className="font-semibold text-navy">{t("Accueil et garde", "Reception and on-call care")}</p><p className="mt-1 text-muted-foreground">{t("24 h/24, 7 j/7", "24 hours a day, 7 days a week")}</p></div>
            <div className="mt-5 space-y-3"><a href={`tel:${PHONE}`} className="flex items-center gap-3 font-semibold text-navy"><Phone className="size-4 text-brand-green" />{PHONE_DISPLAY}</a><a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-muted-foreground"><MessageCircle className="size-4 text-brand-green" />+237 686 720 678</a></div>
          </section>
          <section className="rounded-3xl bg-navy p-6 text-navy-foreground"><Stethoscope className="size-7 text-gold" /><h2 className="mt-4 font-display text-2xl">{t("Parler à notre équipe", "Talk to our team")}</h2><p className="mt-2 text-sm leading-relaxed text-navy-foreground/75">{t("Nous vous orientons vers le bon spécialiste et confirmons votre créneau.", "We will guide you to the right specialist and confirm your appointment.")}</p><div className="mt-5"><ContactButtons onDark /></div></section>
        </aside>
      </div>

      {related.length > 0 && <section className="bg-green-soft"><div className="mx-auto max-w-7xl px-6 py-16"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">{t(family.name)}</p><h2 className="mt-3 font-display text-3xl text-navy">{t("Découvrez aussi", "You may also need")}</h2><div className="mt-8 grid gap-5 sm:grid-cols-3">{related.map((unit) => <Link key={unit.slug} to="/specialites/$slug" params={{ slug: unit.slug }} className="group overflow-hidden rounded-2xl border bg-card"><img src={unit.img} alt={t(unit.name)} loading="lazy" width={600} height={340} className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105" /><div className="flex items-center justify-between gap-3 p-5 font-semibold text-navy"><span>{t(unit.name)}</span><ArrowRight className="site-arrow size-4 shrink-0 text-brand-green" /></div></Link>)}</div></div></section>}
    </SiteLayout>
  );
}
