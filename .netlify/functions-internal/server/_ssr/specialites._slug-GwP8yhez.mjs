import { i as pick } from "./button-BUSi-eu9.mjs";
import { Gt as notFound, _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as getSpecialty } from "./specialty-catalog-DE8o2aSr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/specialites._slug-GwP8yhez.js
var $$splitComponentImporter = () => import("./specialites._slug-81YhUNlA.mjs");
var $$splitErrorComponentImporter = () => import("./specialites._slug-DfOilDEe.mjs");
var $$splitNotFoundComponentImporter = () => import("./specialites._slug-mAzn3czE.mjs");
var Route = createFileRoute("/specialites/$slug")({
	loader: ({ params }) => {
		if (!getSpecialty(params.slug)) throw notFound();
		return { slug: params.slug };
	},
	head: ({ loaderData }) => {
		const sp = loaderData ? getSpecialty(loaderData.slug) : void 0;
		const title = sp ? `${pick(sp.name, "fr")} — Polyclinique Solumed Yaoundé` : "Spécialité — Polyclinique Solumed";
		const desc = sp ? `${pick(sp.tagline, "fr")}. ${pick(sp.intro, "fr")}` : "Spécialité médicale à la Polyclinique Solumed.";
		return { meta: [
			{ title },
			{
				name: "description",
				content: desc
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: desc
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
