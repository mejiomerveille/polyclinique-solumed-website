import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Baby, Eye, HeartPulse, Microscope, Scissors, Siren } from "lucide-react";
import { useT } from "@/lib/i18n";
import { SiteLayout } from "@/components/site/Layout";
import { careFamilies, specialtyCatalog, unitsByFamily, type CareFamilyId } from "@/lib/specialty-catalog";
import hero from "@/assets/clinic.jpg";

export const Route = createFileRoute("/specialites/")({
  head: () => ({
    meta: [
      { title: "29 unités de soins — Polyclinique Solumed Yaoundé" },
      { name: "description", content: "Découvrez les 29 unités de soins de la Polyclinique Solumed à Yaoundé, réunies en six familles : urgences, mère et enfant, médecine, chirurgie, diagnostic et prévention." },
      { property: "og:title", content: "29 unités de soins — Polyclinique Solumed" },
      { property: "og:description", content: "Toutes les unités de soins de la Polyclinique Solumed, en français et en anglais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const familyIcons: Record<CareFamilyId, typeof Siren> = {
  urgences: Siren,
  "mere-enfant": Baby,
  "sante-quotidienne": HeartPulse,
  chirurgie: Scissors,
  sens: Eye,
  diagnostic: Microscope,
};

function Page() {
  const t = useT();
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
        <img src={hero} alt={t("La Polyclinique Solumed à Yaoundé", "La Solumed Polyclinic in Yaoundé")} fetchPriority="high" width={1600} height={900} className="absolute inset-0 -z-10 size-full object-cover object-left" />
        <div className="absolute inset-0 -z-10 bg-navy-deep/80 lg:bg-linear-to-r lg:from-navy-deep lg:via-navy-deep/85 lg:to-navy-deep/30" />
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{t("Un même lieu, tous vos besoins de santé", "One place for all your health needs")}</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight md:text-6xl">{t("29 unités de soins, six familles pour vous guider", "29 care units, six families to guide you")}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-foreground/80">{t("De l’urgence au suivi dans la durée, trouvez rapidement la bonne équipe et découvrez comment elle peut vous accompagner.", "From emergencies to long-term care, quickly find the right team and discover how it can support you.")}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-navy-foreground/25 px-4 py-2">{specialtyCatalog.length} {t("unités de soins", "care units")}</span>
            <span className="rounded-full border border-navy-foreground/25 px-4 py-2">{careFamilies.length} {t("familles", "families")}</span>
            <span className="rounded-full border border-navy-foreground/25 px-4 py-2">{t("Accueil et garde 24 h/24, 7 j/7", "Reception and on-call care 24/7")}</span>
          </div>
        </div>
      </section>

      <nav aria-label={t("Familles de soins", "Care families")} className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border px-px sm:grid-cols-3 lg:grid-cols-6">
          {careFamilies.map((family) => {
            const Icon = familyIcons[family.id];
            return (
              <a key={family.id} href={`#${family.id}`} className="group flex min-h-32 flex-col justify-between gap-5 bg-card p-5 transition hover:bg-green-soft">
                <Icon className="size-6 text-brand-green" />
                <span className="text-sm font-semibold leading-snug text-navy">{t(family.name)}</span>
              </a>
            );
          })}
        </div>
      </nav>

      <div>
        {careFamilies.map((family, familyIndex) => {
          const units = unitsByFamily(family.id);
          const Icon = familyIcons[family.id];
          return (
            <section key={family.id} id={family.id} className={`scroll-mt-24 ${familyIndex % 2 ? "bg-surface" : "bg-background"}`}>
              <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-end">
                  <div>
                    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green"><span>{String(familyIndex + 1).padStart(2, "0")}</span><span className="h-px w-8 bg-brand-green" />{units.length} {t("unités", "units")}</p>
                    <h2 className="mt-4 font-display text-3xl text-navy md:text-5xl">{t(family.name)}</h2>
                  </div>
                  <p className="max-w-2xl leading-relaxed text-muted-foreground lg:justify-self-end">{t(family.description)}</p>
                </div>
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {units.map((unit) => (
                    <Link key={unit.slug} to="/specialites/$slug" params={{ slug: unit.slug }} className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-card transition hover:-translate-y-1 hover:shadow-luxe">
                      <div className="relative aspect-[16/9] overflow-hidden bg-green-soft">
                        <img src={unit.img} alt={t(unit.name)} loading="lazy" width={800} height={450} className="size-full object-cover transition duration-500 group-hover:scale-105" />
                        <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-xl bg-background/95 text-brand-green shadow-sm"><Icon className="size-5" /></span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-2xl leading-snug text-navy">{t(unit.name)}</h3>
                        <p className="mt-2 text-sm font-medium text-brand-green">{t(unit.tagline)}</p>
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{t(unit.intro)}</p>
                        <span className="mt-5 inline-flex items-center gap-2 pt-1 text-sm font-semibold text-navy">{t("Découvrir cette unité", "Explore this unit")}<ArrowRight className="site-arrow size-4 text-brand-green" /></span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-navy-deep text-navy-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{t("Besoin d’être orienté ?", "Need guidance?")}</p><h2 className="mt-3 font-display text-3xl md:text-4xl">{t("Notre accueil vous aide à choisir la bonne unité.", "Our reception team helps you choose the right unit.")}</h2></div>
          <Link to="/" hash="rdv" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-green px-7 py-4 text-sm font-semibold text-brand-foreground">{t("Demander un rendez-vous", "Request an appointment")}<ArrowRight className="site-arrow size-4" /></Link>
        </div>
      </section>
    </SiteLayout>
  );
}
