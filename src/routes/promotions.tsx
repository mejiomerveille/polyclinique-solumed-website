import { createFileRoute } from "@tanstack/react-router";
import {
  PromotionsPage,
  type PromotionsSearch,
} from "@/components/site/MenuPages";

const TITLE = "Offres et campagnes – Polyclinique Solumed";
const DESCRIPTION =
  "Consultez les campagnes santé du moment de la Polyclinique Solumed à Yaoundé.";

function PromotionsRoute() {
  const search: PromotionsSearch = Route.useSearch();

  return <PromotionsPage search={search} />;
}

export const Route = createFileRoute("/promotions")({
  validateSearch: (search: Record<string, unknown>): PromotionsSearch => {
    const raw = search["campagne"];
    const campagne =
      typeof raw === "string" && raw.trim() ? raw.trim() : undefined;

    return { campagne };
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PromotionsRoute,
});