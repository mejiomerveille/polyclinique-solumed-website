import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { o as useT, t as Button } from "./button-BUSi-eu9.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as MapPin, X as Clock3, _ as ShieldCheck, k as MessageCircle, nt as Check, p as Sparkles, rt as CalendarDays, x as ScanLine } from "../_libs/lucide-react.mjs";
import { n as SiteLayout, t as Breadcrumb } from "./Layout-CjWSpnYh.mjs";
import { n as equipmentCategories, r as equipmentCount, t as Route } from "./nos-equipements-NcPNdbnq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/nos-equipements-DarRlcSm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var equipements_hero_default = "/assets/equipements-hero-ChVx_ID6.webp";
function EquipmentPage() {
	const t = useT();
	const { categorie } = Route.useSearch();
	(0, import_react.useEffect)(() => {
		if (categorie) document.getElementById(categorie)?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}, [categorie]);
	const benefits = [
		{
			icon: ScanLine,
			title: t("Précision du diagnostic", "Diagnostic accuracy"),
			text: t("Des examens qui éclairent les décisions de votre médecin.", "Tests that inform your doctor's decisions.")
		},
		{
			icon: Clock3,
			title: t("Rapidité des résultats", "Fast results"),
			text: t("Des résultats disponibles plus vite selon l’examen prescrit.", "Faster results, depending on the test prescribed.")
		},
		{
			icon: Sparkles,
			title: t("Confort", "Comfort"),
			text: t("Du matériel adapté au déroulement de vos soins.", "Equipment suited to your care.")
		},
		{
			icon: ShieldCheck,
			title: t("Sécurité", "Safety"),
			text: t("Des équipements utilisés selon les besoins de chaque patient.", "Equipment used according to each patient's needs.")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden bg-navy text-navy-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: equipements_hero_default,
					alt: t("Façade de la Polyclinique Solumed à Yaoundé", "Exterior of Polyclinique Solumed in Yaoundé"),
					width: 1440,
					height: 821,
					fetchPriority: "high",
					className: "absolute inset-0 size-full object-cover object-center"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "absolute inset-0 bg-hero-overlay"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto max-w-7xl px-6 py-16 md:py-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { current: t("Nos équipements", "Our equipment") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "hero-line mt-5 text-4xl font-extrabold md:text-6xl",
							children: t("Nos équipements", "Our equipment")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-line mt-4 max-w-md text-lg font-medium",
							"data-step": "1",
							children: t("Des équipements modernes au service de votre santé", "Modern equipment dedicated to your health")
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-6 py-12 md:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-reveal": true,
					className: "max-w-3xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-extrabold text-navy md:text-3xl",
						children: t("La technologie au service des soins", "Technology supporting patient care")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 leading-7 text-muted-foreground",
						children: t("La Polyclinique Solumed investit dans la technologie médicale pour soutenir le travail de ses équipes. Ces équipements les aident à réaliser des examens et des soins adaptés à chaque patient. Lors de votre consultation, le personnel vous explique quel matériel sera utilisé et pourquoi.", "Polyclinique Solumed invests in medical technology to support its teams. This equipment helps them provide examinations and care tailored to each patient. During your consultation, staff explain which equipment will be used and why.")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-8 flex flex-wrap gap-10 border-y py-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-4xl font-extrabold text-navy",
							children: equipmentCategories.length
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-sm text-muted-foreground",
							children: t("Services équipés", "Equipped services")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-4xl font-extrabold text-navy",
							children: equipmentCount
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-sm text-muted-foreground",
							children: t("Équipements recensés", "Items listed")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-4xl font-extrabold text-navy",
							children: "24h/24"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-sm text-muted-foreground",
							children: t("Plateau disponible", "Available round the clock")
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": t("Services", "Services"),
					className: "mt-8 flex flex-wrap gap-2",
					children: equipmentCategories.map(({ id, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/nos-equipements",
						search: { categorie: id },
						replace: true,
						resetScroll: false,
						className: `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:border-navy hover:bg-navy hover:text-navy-foreground ${categorie === id ? "border-navy bg-navy text-navy-foreground" : "bg-card text-navy"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "size-4",
							"aria-hidden": "true"
						}), t(label)]
					}, id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pb-8",
			children: equipmentCategories.map(({ id, label, icon: Icon, image, items }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id,
				className: `scroll-mt-20 ${index % 2 ? "bg-blue-soft/50" : ""}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-reveal": true,
					className: "mx-auto grid max-w-7xl items-start gap-8 px-6 py-12 md:py-16 lg:grid-cols-2 lg:gap-14",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `relative lg:sticky lg:top-24 ${index % 2 ? "lg:order-2" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: image,
							alt: t(label),
							loading: "lazy",
							width: 1280,
							height: 896,
							className: "aspect-[10/7] w-full rounded-xl object-cover shadow-lg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute left-4 top-4 rounded-md bg-background/95 px-3 py-1.5 text-sm font-extrabold tabular-nums text-navy shadow-sm",
							children: String(index + 1).padStart(2, "0")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 place-items-center rounded-md bg-green-soft text-brand-green",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-brand-green",
								children: [
									items.length,
									" ",
									t("équipements", "items")
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-2xl font-extrabold text-navy md:text-3xl",
							children: t(label)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 grid gap-x-6 sm:grid-cols-2",
							children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-3 border-b py-3 text-sm text-navy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "mt-0.5 size-4 shrink-0 text-brand-green",
									"aria-hidden": "true"
								}), t(item)]
							}, t(item)))
						})
					] })]
				})
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-6 py-12 md:py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl font-extrabold text-navy",
				children: t("Pourquoi cela compte pour vous", "Why this matters to you")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4",
				children: benefits.map(({ icon: Icon, title: heading, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-lg border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-6 text-brand-green" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-bold text-navy",
							children: heading
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-6 text-muted-foreground",
							children: text
						})
					]
				}, heading))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-navy text-navy-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-7xl items-center gap-6 px-6 py-10 lg:grid-cols-[1fr_auto]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-extrabold",
					children: t("Prendre rendez-vous", "Book an appointment")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 flex items-start gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 shrink-0" }), t("Carrefour TKC, Entrée Prodige (100m du goudron), Biyem-Assi, Yaoundé.", "Carrefour TKC, Entrée Prodige (100m du goudron), Biyem-Assi, Yaoundé.")]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "bg-background text-navy hover:bg-blue-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							hash: "rdv",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {}),
								" ",
								t("Prendre RDV", "Book an appointment")
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "border-navy-foreground/50 bg-transparent text-navy-foreground hover:bg-background hover:text-navy",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://wa.me/237686204678",
							target: "_blank",
							rel: "noreferrer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}),
								" ",
								t("WhatsApp : +237 686 204 678", "WhatsApp : +237 686 204 678")
							]
						})
					})]
				})]
			})
		})
	] });
}
//#endregion
export { EquipmentPage as component };
