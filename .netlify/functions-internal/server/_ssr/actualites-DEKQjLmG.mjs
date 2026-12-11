import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { j as Mail, rt as CalendarDays, y as Search } from "../_libs/lucide-react.mjs";
import { n as SiteLayout, t as Breadcrumb } from "./Layout-CjWSpnYh.mjs";
import { n as art3_default, t as art2_default } from "./art3-CHGKhUFR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/actualites-DEKQjLmG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var octobre_rose_default = "/assets/octobre-rose-DtXPCSLm.jpg";
var art1_default = "/assets/art1-BNhN1CIJ.jpg";
var art4_default = "/assets/art4-zmbUaVia.jpg";
var art5_default = "/assets/art5-Ck6Ka69A.jpg";
var art6_default = "/assets/art6-DtUOt6-9.jpg";
var cats = [
	"Tous",
	"Conseils santé",
	"Promotions",
	"Nouveautés",
	"Événements"
];
var articles = [
	[
		art1_default,
		"Promotions",
		"Promotion dentisterie -20% : Profitez-en maintenant",
		"10 Octobre 2024"
	],
	[
		art2_default,
		"Nouveautés",
		"Nouveau service : La Radiologie Digitale est arrivée chez Solumed",
		"5 Octobre 2024"
	],
	[
		art3_default,
		"Conseils santé",
		"Vaccinations gratuites : Le programme complet pour vos enfants",
		"28 Septembre 2024"
	],
	[
		art4_default,
		"Conseils santé",
		"Arthrose : Quand consulter un rhumatologue ?",
		"20 Septembre 2024"
	],
	[
		art5_default,
		"Conseils santé",
		"Hypertension : Les signes à ne pas ignorer",
		"15 Septembre 2024"
	],
	[
		art6_default,
		"Événements",
		"Journée de santé communautaire à Biyem-Assi",
		"8 Septembre 2024"
	]
];
function NewsPage() {
	const [cat, setCat] = (0, import_react.useState)("Tous");
	const list = articles.filter((a) => cat === "Tous" || a[1] === cat);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-navy-gradient text-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-5 pb-12 pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { current: "Actualités" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-4xl font-extrabold",
							children: "Actualités & Conseils Santé"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-background/80",
							children: "Restez informé pour mieux prendre soin de vous."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto mt-6 flex max-w-md items-center rounded-full bg-background p-1 pl-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								placeholder: "Rechercher un article...",
								className: "flex-1 bg-transparent text-sm text-foreground outline-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "grid h-9 w-9 place-items-center rounded-full bg-navy",
								"aria-label": "Rechercher",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 flex flex-wrap justify-center gap-2",
							children: cats.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setCat(c),
								className: `rounded-full border px-4 py-1.5 text-xs font-semibold ${cat === c ? "border-brand bg-brand" : "border-background/50 hover:bg-background/10"}`,
								children: c
							}, c))
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-5 py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-bold text-navy",
					children: "Article à la une"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "mt-4 grid overflow-hidden rounded-lg border border-border shadow-card md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: octobre_rose_default,
						alt: "Octobre Rose",
						width: 1200,
						height: 800,
						className: "h-full min-h-64 w-full object-cover object-left"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-rose/15 px-3 py-1 text-xs font-semibold text-rose",
								children: "Conseils santé"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-2xl font-bold text-navy",
								children: "Octobre Rose : Tout savoir sur le dépistage du cancer du sein"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex items-center gap-1.5 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-3.5 w-3.5" }), "15 Octobre 2024"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-muted-foreground",
								children: "Le dépistage précoce du cancer du sein sauve des vies. Découvrez quand et comment vous faire dépister, les signes à surveiller et nos conseils de prévention."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								className: "mt-5 inline-block text-sm font-semibold text-brand",
								children: "Lire l'article →"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-12 text-xl font-bold text-navy",
					children: "Nos derniers articles"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
					children: list.map(([img, c, t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "overflow-hidden rounded-lg border border-border bg-card shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: img,
								alt: t,
								loading: "lazy",
								width: 500,
								height: 400,
								className: "h-48 w-full object-cover object-top"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute bottom-2 left-2 rounded bg-brand px-2 py-0.5 text-[11px] font-semibold text-brand-foreground",
								children: c
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-navy",
									children: t
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex items-center gap-1.5 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-3.5 w-3.5" }), d]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-muted-foreground",
									children: "Découvrez tous les détails et nos conseils de spécialistes pour prendre soin de votre santé."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#",
									className: "mt-3 inline-block text-xs font-semibold text-brand",
									children: "Lire l'article →"
								})
							]
						})]
					}, t))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-brand text-brand-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 md:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-10 w-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-bold",
						children: "Recevez nos actualités et conseils santé"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm opacity-85",
						children: "Inscrivez-vous à notre newsletter pour ne rien manquer."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex w-full max-w-md overflow-hidden rounded-md bg-background p-1",
					onSubmit: (e) => e.preventDefault(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						placeholder: "Votre adresse email",
						className: "flex-1 bg-transparent px-3 text-sm text-foreground outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "rounded bg-navy px-5 py-2 text-sm font-semibold text-primary-foreground",
						children: "S'abonner"
					})]
				})]
			})
		})
	] });
}
var SplitComponent = NewsPage;
//#endregion
export { SplitComponent as component };
