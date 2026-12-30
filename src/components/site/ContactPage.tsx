import { Phone, MessageCircle, CalendarDays, Send, MapPin, Clock, Siren, Plus, CheckCircle2, ShieldCheck, CalendarClock } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { submitContactMessage } from "@/lib/submissions.functions";
import { SiteLayout, Breadcrumb } from "./Layout";
import { MapitalBadge } from "./Mapital";
import { MapIllustration } from "./MapIllustration";
import hero from "@/assets/clinique-hero.jpg";
import { useT } from "@/lib/i18n";
import nurse from "@/assets/infirmiere.png";

const input = "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring";
const label = "mb-1 block text-xs font-semibold text-navy";

const faqs: [string, string][] = [
  ["Comment prendre un rendez-vous ?", "How do I book an appointment?"],
  ["Acceptez-vous les assurances ?", "Do you accept insurance?"],
  ["Quels sont vos horaires ?", "What are your opening hours?"],
  ["Comment connaître les jours de vaccination ?", "How can I find out the vaccination days?"],
  ["Comment s'y rendre depuis le centre-ville ?", "How do I get there from the city centre?"],
];

export function ContactPage() {
  const t = useT();
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const submitContact = useServerFn(submitContactMessage);
  const submission = useMutation({
    mutationFn: submitContact,
    onSuccess: (result) => {
      setSubmitError(!result.ok);
      if (result.ok) setSent(true);
    },
    onError: () => setSubmitError(true),
  });
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Polyclinique La Solumed, Yaoundé" width={1600} height={900}
          className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-28 text-background">
          <Breadcrumb current="Contact" />
          <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">{t("Contactez-nous", "Contact us")}</h1>
          <p className="mt-3 text-lg font-medium">{t("Notre équipe vous répond rapidement.", "Our team replies quickly.")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[[Phone, t("Appeler", "Call")], [MessageCircle, "WhatsApp"], [CalendarDays, t("RDV", "Appointment")]].map(([I, t]: any) => (
              <a key={t} href="#" className="flex min-w-32 items-center justify-center gap-2 rounded-md border border-background/80 px-5 py-2.5 text-sm font-semibold hover:bg-background/10">
                <I className="h-4 w-4" />{t}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="text-xl font-bold text-navy">{t("Envoyez-nous un message", "Send us a message")}</h2>
          {sent ? (
            <div className="mt-5 rounded-lg border bg-card p-8 text-center">
              <CheckCircle2 className="mx-auto size-10 text-brand" />
              <p className="mt-4 font-semibold text-navy">{t("Votre message a bien été envoyé.", "Your message has been sent.")}</p>
              <button type="button" onClick={() => { setSent(false); submission.reset(); }} className="mt-5 rounded-md border border-navy/20 px-5 py-2.5 text-sm font-semibold text-navy">{t("Envoyer un autre message", "Send another message")}</button>
            </div>
          ) : (
          <form className="mt-5 space-y-4" onSubmit={(e) => {
            e.preventDefault();
            setSubmitError(false);
            submission.mutate({ data: new FormData(e.currentTarget) });
          }}>
            <div className="hidden" aria-hidden="true"><label>Site web<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
            <div><label htmlFor="contact-fullName" className={label}>{t("Nom complet *", "Full name *")}</label><input id="contact-fullName" required name="fullName" autoComplete="name" className={input} placeholder={t("Votre nom complet", "Your full name")} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="contact-phone" className={label}>{t("Téléphone *", "Phone *")}</label><input id="contact-phone" required name="phone" autoComplete="tel" type="tel" className={input} placeholder="+237 6XX XXX XXX" /></div>
              <div><label htmlFor="contact-email" className={label}>{t("Email (optionnel)", "Email (optional)")}</label><input id="contact-email" name="email" type="email" autoComplete="email" className={input} placeholder={t("votre@email.com", "your@email.com")} /></div>
            </div>
            <div><label htmlFor="contact-service" className={label}>{t("Service concerné *", "Related service *")}</label>
              <select id="contact-service" required name="service" className={input} defaultValue=""><option value="" disabled>{t("Sélectionnez un service", "Select a service")}</option><option>{t("Médecine générale", "General medicine")}</option><option>{t("Pédiatrie", "Paediatrics")}</option><option>{t("Gynécologie", "Gynaecology")}</option><option>{t("Dentisterie", "Dentistry")}</option></select></div>
            <div><label htmlFor="contact-subject" className={label}>{t("Objet du message *", "Subject *")}</label><input id="contact-subject" required name="subject" className={input} placeholder={t("Ex : Demande de rendez-vous", "E.g. Appointment request")} /></div>
            <div><label htmlFor="contact-message" className={label}>{t("Message *", "Message *")}</label><textarea id="contact-message" required name="message" rows={5} className={input} placeholder={t("Votre message ici...", "Your message here...")} /></div>
            {submitError && <p role="alert" className="text-sm text-destructive">{t("Votre message n’a pas pu être enregistré. Réessayez ou contactez-nous par téléphone.", "Your message could not be saved. Please try again or contact us by phone.")}</p>}
            <button type="submit" disabled={submission.isPending} className="flex w-full items-center justify-center gap-2 rounded-md bg-brand py-3 text-sm font-semibold text-brand-foreground hover:opacity-90 disabled:opacity-60"><Send className="h-4 w-4" />{submission.isPending ? t("Envoi en cours…", "Sending…") : t("Envoyer le message", "Send message")}</button>
          </form>
          )}
          <div className="mt-6 rounded-lg bg-accent/50 p-6 text-center">
            <p className="text-sm font-semibold text-accent-foreground">{t("Ou contactez-nous directement sur WhatsApp", "Or contact us directly on WhatsApp")}</p>
            <a href="#" className="mx-auto mt-3 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground"><MessageCircle className="h-4 w-4" />{t("Discuter sur WhatsApp", "Chat on WhatsApp")}</a>
            <p className="mt-2 text-xs text-muted-foreground">{t("Réponse rapide pendant nos horaires d'ouverture", "Quick reply during our opening hours")}</p>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-lg bg-surface p-6">
            <h3 className="text-lg font-bold text-navy">{t("Nos coordonnées", "Our contact details")}</h3>
            <ul className="mt-5 space-y-5 text-sm">
              <Info icon={MapPin} title={t("Adresse", "Address")}>Carrefour TKC, Entrée Prodige, 100m du pouvoir, Biyem-Assi, Yaoundé</Info>
              <Info icon={Phone} title={t("Téléphone", "Phone")}>+237 652 467 154<br />+237 686 720 678</Info>
              <Info icon={MessageCircle} title="WhatsApp">+237 686 720 678</Info>
              <Info icon={Clock} title={t("Horaires", "Opening hours")}>{t("Urgences 24h/24", "Emergencies 24/7")}<br />{t("Consultations 7h–20h", "Consultations 7am–8pm")}</Info>
              <Info icon={Siren} title={t("Services urgents (24h/24)", "Emergency services (24/7)")}>
                <ul className="mt-1 space-y-1">
                  {([["Urgences médicales", "Medical emergencies"], ["Urgences chirurgicales", "Surgical emergencies"], ["Maternité / Accouchement", "Maternity / Childbirth"], ["Pédiatrie d'urgence", "Paediatric emergencies"], ["Traumatologie", "Traumatology"], ["Réanimation", "Intensive care"]] as const).map(([fr, en]) => (
                    <li key={fr} className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-navy" />{t(fr, en)}</li>
                  ))}
                </ul>
              </Info>
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-lg bg-surface p-6 pr-36">
            <h3 className="font-bold text-navy">{t("Une question ?", "Any questions?")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("Notre équipe est là pour vous aider.", "Our team is here to help.")}</p>
            <div className="mt-6"><MapitalBadge /></div>
            <img src={nurse} alt={t("Infirmière Solumed", "Solumed nurse")} loading="lazy" width={768} height={1024} className="absolute bottom-0 right-2 h-40 w-auto" />
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <h2 className="text-xl font-bold text-navy">{t("Horaires, garde et coordonnées", "Hours, on-call care and contact details")}</h2>
        <div className="mt-4 overflow-hidden rounded-2xl bg-navy text-background shadow-sm">
          <div className="flex flex-wrap items-center justify-center gap-3 bg-brand-green px-6 py-4 text-center">
            <ShieldCheck className="size-5 shrink-0" />
            <p className="text-base font-bold sm:text-lg">{t("Accueil et garde : 24 h/24, 7 j/7", "Reception and on-call care: 24/7, 7 days a week")}</p>
          </div>
          <div className="grid gap-6 px-6 py-6 md:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold"><CalendarClock className="size-5 text-brand-green" />{t("Horaires spécialisés", "Specialty hours")}</h3>
              <ul className="mt-3 space-y-2 text-sm text-background/90">
                {([
                  ["Radiographie / Échographie", "tous les jours, 7 j/7"],
                  ["Pédiatrie – Néonatologie", "tous les jours, 7 j/7"],
                  ["Gynécologie", "tous les jours"],
                  ["Urologie", "mercredi et vendredi"],
                  ["Traumatologie", "lundi, jeudi et samedi"],
                  ["Cardiologie", "vendredi et autres jours sur rendez-vous"],
                  ["Endocrinologie / Diabétologie", "samedi et autres jours sur rendez-vous dès 15 h"],
                ] as const).map(([name, when]) => (
                  <li key={name} className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold">{name} :</span>
                    <span className="text-background/80">{when}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-background/70">
                {t("La disponibilité d’un spécialiste suit son planning : une demande de rendez-vous permet de vérifier le créneau.", "A specialist’s availability follows their own schedule: an appointment request lets us confirm the slot.")}
              </p>
            </div>
            <div className="space-y-4">
              <a href="tel:+237652467154" className="flex items-center gap-3 rounded-xl bg-background/10 px-4 py-3 transition hover:bg-background/20">
                <Phone className="size-5 shrink-0 text-brand-green" />
                <span><span className="block text-xs text-background/70">{t("Téléphone", "Phone")}</span><span className="font-semibold">+237 652 467 154</span></span>
              </a>
              <a href="https://wa.me/237686720678" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl bg-background/10 px-4 py-3 transition hover:bg-background/20">
                <MessageCircle className="size-5 shrink-0 text-brand-green" />
                <span><span className="block text-xs text-background/70">WhatsApp</span><span className="font-semibold">+237 686 720 678</span></span>
              </a>
              <div className="flex items-start gap-3 rounded-xl bg-background/10 px-4 py-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand-green" />
                <span className="text-sm text-background/90">{t("Yaoundé, Carrefour TKC, entrée Prodige, à 100 m du goudron, en face de l’Hôtel Pascalia", "Yaoundé, Carrefour TKC, Prodige entrance, 100 m from the tarmac road, opposite Hôtel Pascalia")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10">
        <h2 className="text-xl font-bold text-navy">{t("Comment nous trouver ?", "How to find us")}</h2>
        <MapIllustration />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14">
        <h2 className="text-xl font-bold text-navy">{t("Questions fréquentes", "Frequently asked questions")}</h2>
        <div className="mt-4 divide-y divide-border border-y border-border">
          {faqs.map(([fr, en], i) => (
            <details key={fr} className="group py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-navy">
                <span><span className="mr-3 font-bold">{i + 1}</span>{t(fr, en)}</span><Plus className="h-4 w-4 transition group-open:rotate-45" />
              </summary>
              <p className="mt-2 pl-6 text-sm text-muted-foreground">{t("Contactez notre accueil au +237 652 467 154 ou par WhatsApp pour plus d'informations.", "Contact our reception on +237 652 467 154 or via WhatsApp for more information.")}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function Info({ icon: I, title, children }: any) {
  return (
    <li className="flex gap-3">
      <I className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
      <div><div className="font-bold text-navy">{title}</div><div className="text-muted-foreground">{children}</div></div>
    </li>
  );
}

