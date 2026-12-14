
import { useEffect, useCallback, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";
import { useT } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

import ey_campaign from "@/assets/vue.jpg";
import dentel_campaign from "@/assets/dent.jpg";
import suivie from "@/assets/cpn1.jpg";

const flyers = [
  {
    id: "suivi-maternel",
    image: suivie,
    alt: "Suivi maternel CPN 1 - 35 000 FCFA - Polyclinique La Solumed",
  },
  {
    id: "odontostomatologie",
    image: dentel_campaign,
    alt: "Odontostomatologie - Consultation gratuite - Polyclinique La Solumed",
  },
  {
    id: "ophtalmologie",
    image: ey_campaign,
    alt: "Santé visuelle et ophtalmologie - Consultation gratuite - Polyclinique La Solumed",
  },
];

export function PromotionFlyers() {
  const t = useT();
  const [api, setApi] = useState<CarouselApi | null>(null);

  // Défilement automatique toutes les 5 secondes
  const autoScroll = useCallback(() => {
    if (!api) return;
    api.scrollNext();
  }, [api]);

  useEffect(() => {
    if (!api) return;

    const interval = window.setInterval(autoScroll, 5000);

    return () => window.clearInterval(interval);
  }, [api, autoScroll]);

  return (
    <section
      id="flyers"
      data-no-reveal
      className="relative w-full overflow-hidden bg-white"
    >
      <div className="mx-auto w-full max-w-7xl px-3 py-8 md:px-6 md:py-12">


<div className="mb-8 text-left">
  <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
    {t("Prévention et accompagnement", "Prevention and support")}
  </p>

  <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl">
    {t("Nos campagnes santé", "Our health campaigns")}
  </h2>

  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
    {t(
      "Faites défiler les flyers et ouvrez une campagne pour en découvrir les détails.",
      "Browse the flyers and open a campaign to discover more details."
    )}
  </p>
</div>


        <Carousel
          opts={{
            align: "start",
            loop: true,
            duration: 35,
          }}
          setApi={setApi}
          aria-label={t("Promotions de la Polyclinique La Solumed", "La Solumed Clinic promotions")}
          className="relative"
        >
          <CarouselContent className="-ml-0">
            {flyers.map((flyer) => (
              <CarouselItem
                key={flyer.id}
                className="basis-full pl-0"
              >
                <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                  <img
                    src={flyer.image}
                    alt={flyer.alt}
                    loading="eager"
                    className="block h-auto max-h-[500px] w-full object-contain"
                  />
                  <Link
                    to="/promotions"
                    search={{ campagne: flyer.id }}
                    className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-brand-green px-6 py-2.5 text-sm font-semibold text-white shadow-luxe transition hover:bg-brand-green/90"
                  >
                    {t("Voir les détails", "See details")}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation manuelle */}
          <CarouselPrevious
            className="absolute left-2 top-1/2 z-10 size-9 -translate-y-1/2 border-0 bg-white/90 text-navy shadow-md hover:bg-white md:left-4 md:size-11"
            aria-label={t("Flyer précédent", "Previous flyer")}
          />

          <CarouselNext
            className="absolute right-2 top-1/2 z-10 size-9 -translate-y-1/2 border-0 bg-white/90 text-navy shadow-md hover:bg-white md:right-4 md:size-11"
            aria-label={t("Flyer suivant", "Next flyer")}
          />
        </Carousel>

      </div>
    </section>
  );
}
