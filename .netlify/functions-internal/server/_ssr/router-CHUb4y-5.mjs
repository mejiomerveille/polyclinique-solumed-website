import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as LangProvider, o as useT } from "./button-BUSi-eu9.mjs";
import { Ht as redirect, S as useRouter, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useLocation, v as createFileRoute, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$10 } from "./nos-equipements-NcPNdbnq.mjs";
import { t as Route$11 } from "./nos-services-DZ-T-HCj.mjs";
import { n as SiteControls, r as usePageMotion } from "./SiteMotion-CEVuh8To.mjs";
import { t as Route$12 } from "./specialites._slug-GwP8yhez.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CHUb4y-5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CWCB0cBv.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: t("Page introuvable", "Page not found")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("La page que vous recherchez n’existe pas ou a été déplacée.", "The page you're looking for doesn't exist or has been moved.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: t("Retour à l’accueil", "Go home")
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	const t = useT();
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: t("Cette page n’a pas pu être chargée", "This page didn't load")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("Une erreur est survenue de notre côté. Vous pouvez réessayer ou revenir à l’accueil.", "Something went wrong on our end. You can try refreshing or head back home.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: t("Réessayer", "Try again")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: t("Retour à l’accueil", "Go home")
					})]
				})
			]
		})
	});
}
var Route$9 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Polyclinique Solumed Yaoundé" },
			{
				name: "description",
				content: "Polyclinique Solumed, Biyem-Assi, Yaoundé."
			},
			{
				property: "og:title",
				content: "Polyclinique Solumed Yaoundé"
			},
			{
				property: "og:description",
				content: "Polyclinique Solumed, Biyem-Assi, Yaoundé."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "fr",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$9.useRouteContext();
	const pathname = useLocation({ select: (location) => location.pathname });
	usePageMotion(pathname);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LangProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-page",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		}, pathname), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteControls, {})] })
	});
}
var $$splitComponentImporter$7 = () => import("./routes-COd7uOxU.mjs");
var Route$8 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Polyclinique Solumed — Yaoundé | Votre santé, notre priorité" },
		{
			name: "description",
			content: "Polyclinique Solumed à Yaoundé : 16 spécialités, urgences 24h/24 et 7j/7, prise de rendez-vous en ligne."
		},
		{
			property: "og:title",
			content: "Polyclinique Solumed — Yaoundé"
		},
		{
			property: "og:description",
			content: "Des soins de qualité, une équipe engagée à vos côtés, chaque jour."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./a-propos-C4u0oYkI.mjs");
var Route$7 = createFileRoute("/a-propos")({
	head: () => ({ meta: [
		{ title: "À propos – Polyclinique Solumed" },
		{
			name: "description",
			content: "Mission, vision, valeurs et spécialistes de la Polyclinique Solumed à Yaoundé."
		},
		{
			property: "og:title",
			content: "À propos – Polyclinique Solumed"
		},
		{
			property: "og:description",
			content: "Des spécialistes expérimentés, une clinique 100% digitalisée."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./actualites-DEKQjLmG.mjs");
var Route$6 = createFileRoute("/actualites")({
	head: () => ({ meta: [
		{ title: "Actualités & Conseils Santé – Polyclinique Solumed" },
		{
			name: "description",
			content: "Actualités, promotions et conseils santé de la Polyclinique Solumed."
		},
		{
			property: "og:title",
			content: "Actualités & Conseils Santé – Solumed"
		},
		{
			property: "og:description",
			content: "Restez informé pour mieux prendre soin de vous."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./contact-DXCsfWWf.mjs");
var Route$5 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact – Polyclinique Solumed" },
		{
			name: "description",
			content: "Contactez la Polyclinique Solumed : téléphone, WhatsApp, formulaire et plan d'accès à Biyem-Assi, Yaoundé."
		},
		{
			property: "og:title",
			content: "Contact – Polyclinique Solumed"
		},
		{
			property: "og:description",
			content: "Notre équipe vous répond rapidement."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./nos-prestations-CKGHAqVY.mjs");
var Route$4 = createFileRoute("/nos-prestations")({
	head: () => ({ meta: [
		{ title: "Nos prestations – Polyclinique Solumed" },
		{
			name: "description",
			content: "Santé maternelle et infantile, vaccinations et suivi médical à la Polyclinique Solumed, Yaoundé."
		},
		{
			property: "og:title",
			content: "Nos prestations – Polyclinique Solumed"
		},
		{
			property: "og:description",
			content: "Découvrez les prestations de santé et le suivi proposés à la Polyclinique Solumed."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./promotions-igwXRgqB.mjs");
var Route$3 = createFileRoute("/promotions")({
	head: () => ({ meta: [
		{ title: "Promotions – Polyclinique Solumed" },
		{
			name: "description",
			content: "Consultez les offres du moment de la Polyclinique Solumed à Yaoundé."
		},
		{
			property: "og:title",
			content: "Promotions – Polyclinique Solumed"
		},
		{
			property: "og:description",
			content: "Les offres du moment et les contacts de la Polyclinique Solumed."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var Route$2 = createFileRoute("/services")({ beforeLoad: () => {
	throw redirect({ to: "/nos-services" });
} });
var $$splitComponentImporter$1 = () => import("./temoignages-CaFkEW5z.mjs");
var Route$1 = createFileRoute("/temoignages")({
	head: () => ({ meta: [
		{ title: "Témoignages – Polyclinique Solumed" },
		{
			name: "description",
			content: "L’espace de témoignages des patients de la Polyclinique Solumed à Yaoundé."
		},
		{
			property: "og:title",
			content: "Témoignages – Polyclinique Solumed"
		},
		{
			property: "og:description",
			content: "La parole aux patients de la Polyclinique Solumed."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./specialites.index-BjcUFRBB.mjs");
var Route = createFileRoute("/specialites/")({
	head: () => ({ meta: [
		{ title: "Nos 16 spécialités — Polyclinique Solumed Yaoundé" },
		{
			name: "description",
			content: "Les 16 spécialités de la Polyclinique Solumed à Yaoundé : pédiatrie, néonatologie, gynécologie, cardiologie, ophtalmologie et plus."
		},
		{
			property: "og:title",
			content: "Nos 16 spécialités — Polyclinique Solumed"
		},
		{
			property: "og:description",
			content: "Toutes les spécialités médicales de la Polyclinique Solumed à Yaoundé."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AProposRoute = Route$7.update({
	id: "/a-propos",
	path: "/a-propos",
	getParentRoute: () => Route$9
});
var ActualitesRoute = Route$6.update({
	id: "/actualites",
	path: "/actualites",
	getParentRoute: () => Route$9
});
var ContactRoute = Route$5.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$9
});
var NosEquipementsRoute = Route$10.update({
	id: "/nos-equipements",
	path: "/nos-equipements",
	getParentRoute: () => Route$9
});
var NosPrestationsRoute = Route$4.update({
	id: "/nos-prestations",
	path: "/nos-prestations",
	getParentRoute: () => Route$9
});
var NosServicesRoute = Route$11.update({
	id: "/nos-services",
	path: "/nos-services",
	getParentRoute: () => Route$9
});
var PromotionsRoute = Route$3.update({
	id: "/promotions",
	path: "/promotions",
	getParentRoute: () => Route$9
});
var ServicesRoute = Route$2.update({
	id: "/services",
	path: "/services",
	getParentRoute: () => Route$9
});
var TemoignagesRoute = Route$1.update({
	id: "/temoignages",
	path: "/temoignages",
	getParentRoute: () => Route$9
});
var SpecialitesIndexRoute = Route.update({
	id: "/specialites/",
	path: "/specialites/",
	getParentRoute: () => Route$9
});
var rootRouteChildren = {
	IndexRoute,
	AProposRoute,
	ActualitesRoute,
	ContactRoute,
	NosEquipementsRoute,
	NosPrestationsRoute,
	NosServicesRoute,
	PromotionsRoute,
	ServicesRoute,
	TemoignagesRoute,
	SpecialitesSlugRoute: Route$12.update({
		id: "/specialites/$slug",
		path: "/specialites/$slug",
		getParentRoute: () => Route$9
	}),
	SpecialitesIndexRoute
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
