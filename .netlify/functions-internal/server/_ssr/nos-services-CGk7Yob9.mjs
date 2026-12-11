import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { r as cn, t as Button } from "./button-BUSi-eu9.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as MapPin, B as HeartPulse, C as Pill, D as Microscope, H as HandHeart, J as Cross, L as Info, N as ListChecks, at as CalendarCheck, ct as Bone, d as Stethoscope, ht as Activity, i as Venus, k as MessageCircle, lt as BadgeCheck, m as Smile, nt as Check, p as Sparkles, pt as ArrowRight, q as Droplets, r as X, st as Brain, u as Syringe, ut as Baby, x as ScanLine, y as Search } from "../_libs/lucide-react.mjs";
import { n as SiteLayout, t as Breadcrumb } from "./Layout-CjWSpnYh.mjs";
import { n as art3_default, t as art2_default } from "./art3-CHGKhUFR.mjs";
import { t as MapIllustration } from "./MapIllustration-DeVEvIj4.mjs";
import { a as DialogTitle, i as DialogDescription, n as DialogClose, r as DialogContent, t as Dialog } from "./dialog-CrV5NrUs.mjs";
import { a as clinic, i as categoryLabel, n as activePromotions, o as services, r as categories, s as steps, t as Route } from "./nos-services-DZ-T-HCj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/nos-services-CGk7Yob9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var laboratoireImage = "https://images.pexels.com/photos/8533045/pexels-photo-8533045.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
var pharmacieImage = "https://images.pexels.com/photos/14797855/pexels-photo-14797855.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
var orlImage = "https://images.pexels.com/photos/5206946/pexels-photo-5206946.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
var endocrinologieImage = "https://images.pexels.com/photos/11391942/pexels-photo-11391942.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
var neurologieImage = "https://images.pexels.com/photos/39192371/pexels-photo-39192371.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
var neurochirurgieImage = "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
var maternelImage = "https://images.pexels.com/photos/34185226/pexels-photo-34185226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
var consultationImage = "https://images.pexels.com/photos/5214992/pexels-photo-5214992.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
var ICONS = {
	Activity,
	Baby,
	Bone,
	Brain,
	CalendarCheck,
	Cross,
	Droplets,
	HandHeart,
	HeartPulse,
	ListChecks,
	MapPin,
	Microscope,
	Pill,
	ScanLine,
	Smile,
	Stethoscope,
	Syringe,
	Venus
};
var SERVICE_IMAGES = {
	radiologie: art2_default,
	vaccination: art3_default,
	laboratoire: laboratoireImage,
	pharmacie: pharmacieImage,
	orl: orlImage,
	endocrinologie: endocrinologieImage,
	neurologie: neurologieImage,
	neurochirurgie: neurochirurgieImage,
	maternel: maternelImage,
	consultation: consultationImage
};
/** Insensible aux accents et à la casse. */
function norm(value) {
	return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
var TABS = ["Tous", ...categories.map((c) => c.id)];
function ServicesPage({ search }) {
	const navigate = useNavigate();
	const cat = search.categorie && TABS.includes(search.categorie) ? search.categorie : "Tous";
	const [term, setTerm] = (0, import_react.useState)(search.q ?? "");
	const [openService, setOpenService] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => setTerm(search.q ?? ""), [search.q]);
	const list = (0, import_react.useMemo)(() => {
		const needle = norm(term);
		return services.filter((s) => {
			const okCat = cat === "Tous" || s.category === cat;
			const okTerm = !needle || norm(`${s.name} ${s.description}`).includes(needle);
			return okCat && okTerm;
		});
	}, [cat, term]);
	const promos = activePromotions();
	const selectCategory = (next) => {
		navigate({
			to: "/nos-services",
			search: (prev) => ({
				...prev,
				categorie: next === "Tous" ? void 0 : next
			})
		});
	};
	const onTerm = (value) => {
		setTerm(value);
		navigate({
			to: "/nos-services",
			search: (prev) => ({
				...prev,
				q: value.trim() ? value : void 0
			}),
			replace: true
		});
	};
	const reset = () => {
		setTerm("");
		navigate({
			to: "/nos-services",
			search: () => ({})
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroImage, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-navy/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto max-w-7xl px-5 py-16 text-background md:py-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { current: "Nos services" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-6 text-4xl font-extrabold md:text-5xl",
							children: "Nos services"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-2xl text-lg font-medium text-background/90",
							children: "Des soins complets pour vous et votre famille, sous un même toit."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/contact",
								className: "inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "h-4 w-4" }), "Prendre rendez-vous"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: clinic.whatsappUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-2 rounded-md border border-background/80 px-6 py-3 text-sm font-semibold hover:bg-background/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Nous écrire sur WhatsApp"]
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 xl:flex-row xl:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex w-full items-center gap-2 rounded-md border border-input bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring md:w-72 md:shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: term,
								onChange: (e) => onTerm(e.target.value),
								placeholder: "Rechercher un service...",
								"aria-label": "Rechercher un service",
								className: "w-full bg-transparent text-sm text-foreground outline-none"
							}),
							term && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								onClick: () => onTerm(""),
								"aria-label": "Effacer la recherche",
								className: "h-6 w-6 shrink-0 text-muted-foreground hover:text-navy",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
						value: cat,
						onChange: selectCategory
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs font-medium text-muted-foreground",
					"aria-live": "polite",
					children: [
						list.length,
						" service",
						list.length > 1 ? "s" : "",
						" affiché",
						list.length > 1 ? "s" : "",
						cat !== "Tous" ? ` · ${categoryLabel(cat)}` : "",
						term ? ` · « ${term} »` : ""
					]
				})]
			})
		}),
		promos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-7xl px-5 pt-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 rounded-lg border border-brand/30 bg-accent/50 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5 shrink-0 text-brand" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-bold text-navy",
						children: "Promotions en cours"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-wrap items-center gap-2",
						children: promos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "badge-pulse rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground",
							children: [
								p.label,
								" −",
								p.percent,
								" %"
							]
						}, p.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-auto text-xs font-medium text-muted-foreground",
						children: "Offre limitée"
					})
				]
			})
		}),
		list.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-5 py-10",
			children: categories.map((category) => {
				const grouped = list.filter((service) => service.category === category.id);
				if (grouped.length === 0) return null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-labelledby": `heading-${category.id}`,
					className: "mb-12 last:mb-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-6 border-b border-border pb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: `heading-${category.id}`,
							className: "text-2xl font-bold text-navy",
							children: category.label
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
						children: grouped.map((service, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: Math.min(i, 7) * 80,
							className: "h-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceCard, {
								service,
								onOpen: () => setOpenService(service)
							})
						}, service.slug))
					})]
				}, category.id);
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-7xl px-5 py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				term,
				cat,
				onReset: reset
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-5 py-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-bold text-navy",
				children: "Comment ça marche"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-6 grid gap-5 md:grid-cols-3",
				children: steps.map((st, i) => {
					const I = ICONS[st.icon] ?? ListChecks;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 80,
						className: "h-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "svc-card flex h-full flex-col rounded-lg border border-border bg-card p-6 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "svc-icon grid h-11 w-11 place-items-center rounded-md bg-accent text-accent-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-5 w-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-3xl font-extrabold text-navy/15",
										children: i + 1
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 font-bold text-navy",
									children: st.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: st.text
								})
							]
						})
					}, st.title);
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-7xl px-5 pb-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-center gap-6 rounded-lg bg-surface p-7 md:grid-cols-[1fr_auto]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-11 w-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandHeart, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-navy",
							children: "Vous ne savez pas quel service choisir ?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Écrivez-nous : notre accueil vous oriente vers la bonne spécialité."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs font-semibold text-navy",
							children: "En cas d'urgence, présentez-vous directement à la clinique."
						})
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: clinic.whatsappUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground hover:opacity-90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " WhatsApp"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "inline-flex items-center gap-2 rounded-md border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy/5",
						children: "Page Contact"
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-navy-gradient text-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-extrabold md:text-3xl",
						children: "Un soin en tête ? Prenez rendez-vous."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-background/80",
						children: clinic.slogan
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							className: "inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "h-4 w-4" }), " Prendre RDV"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: clinic.whatsappUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-2 rounded-md border border-background/70 px-6 py-3 text-sm font-semibold hover:bg-background/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " WhatsApp"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 flex items-start gap-2 text-sm text-background/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 h-4 w-4 shrink-0" }), clinic.addressSteps]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg bg-background p-4 text-foreground shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-bold text-navy",
						children: "Comment nous trouver ?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapIllustration, {})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceDialog, {
			service: openService,
			onClose: () => setOpenService(null)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: clinic.whatsappUrl,
			target: "_blank",
			rel: "noopener noreferrer",
			"aria-label": "Écrire sur WhatsApp",
			className: "fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-brand text-brand-foreground shadow-card md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" })
		})
	] });
}
function HeroImage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: art2_default,
		alt: "",
		"aria-hidden": true,
		width: 1600,
		height: 900,
		className: "absolute inset-0 h-full w-full object-cover"
	});
}
/** Clic sur la carte : ouvre le descriptif du service. */
function ServiceCard({ service, onOpen }) {
	const I = ICONS[service.icon] ?? Stethoscope;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onOpen,
		"data-service": service.slug,
		"aria-haspopup": "dialog",
		className: "svc-card flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-card text-left shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: SERVICE_IMAGES[service.image],
			alt: service.imageAlt,
			loading: "lazy",
			width: 512,
			height: 512,
			className: "aspect-square w-full object-cover object-top"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "svc-icon grid h-11 w-11 place-items-center rounded-md bg-accent text-accent-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-5 w-5" })
					}), service.badges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap justify-end gap-1",
						children: service.badges.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `badge-pulse rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass(b.tone)}`,
							children: b.label
						}, b.label))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-3 font-bold text-navy",
					children: service.name
				}),
				service.tagline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs font-semibold uppercase tracking-wide text-brand",
					children: service.tagline
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: service.description
				}),
				service.priceFrom != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 text-sm font-semibold text-navy",
					children: [
						"À partir de ",
						service.priceFrom,
						" FCFA"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "svc-link mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand",
					children: ["Voir le descriptif ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "svc-arrow h-4 w-4" })]
				})
			]
		})]
	});
}
/** Petite fiche qui s'ouvre au clic : image, description et points clés du service. */
function ServiceDialog({ service, onClose }) {
	const I = service ? ICONS[service.icon] ?? Stethoscope : Stethoscope;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: service != null,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			"aria-label": service?.name,
			className: "max-h-[88vh] w-[calc(100%-2rem)] max-w-lg gap-0 overflow-y-auto p-0",
			children: service && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: SERVICE_IMAGES[service.image],
				alt: service.imageAlt,
				width: 768,
				height: 512,
				className: "h-44 w-full object-cover object-top sm:h-52"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-11 w-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-brand",
							children: categoryLabel(service.category)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "text-xl font-extrabold text-navy",
							children: service.name
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "mt-4 text-sm leading-relaxed text-muted-foreground",
						children: service.description
					}),
					service.sections && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 space-y-4",
						children: service.sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-navy",
							children: s.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-relaxed text-muted-foreground",
							children: s.text
						})] }, s.title))
					}),
					service.practical && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 rounded-lg bg-surface p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "flex items-center gap-2 text-sm font-bold text-navy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4 text-brand" }), " Informations pratiques"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1.5",
							children: service.practical.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2 text-sm text-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 h-4 w-4 shrink-0 text-brand" }),
									" ",
									p
								]
							}, p))
						})]
					}),
					service.freeNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 flex items-start gap-2 rounded-lg border border-brand/30 bg-accent/50 p-3 text-xs text-navy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-brand" }),
							" ",
							service.freeNotice
						]
					}),
					service.details.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-1.5",
						children: service.details.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2 text-sm text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 h-4 w-4 shrink-0 text-brand" }), d]
						}, d))
					}),
					service.badges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-wrap gap-1.5",
						children: service.badges.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", badgeClass(b.tone)),
							children: b.label
						}, b.label))
					}),
					service.priceFrom != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 text-sm font-semibold text-navy",
						children: [
							"À partir de ",
							service.priceFrom,
							" FCFA"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							onClick: onClose,
							className: "inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground hover:opacity-90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "h-4 w-4" }), " Prendre rendez-vous"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: "inline-flex items-center gap-2 rounded-md border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy/5",
							children: "Fermer"
						})]
					})
				]
			})] })
		})
	});
}
function badgeClass(tone) {
	if (tone === "promo") return "bg-brand text-brand-foreground";
	if (tone === "gratuit") return "border border-brand bg-accent text-accent-foreground";
	return "bg-navy text-primary-foreground";
}
function EmptyState({ term, cat, onReset }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-dashed border-border bg-surface px-6 py-14 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mx-auto grid h-12 w-12 place-items-center rounded-full bg-background text-navy shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-5 w-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-4 text-lg font-bold text-navy",
				children: "Aucun service ne correspond"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mx-auto mt-1 max-w-md text-sm text-muted-foreground",
				children: [
					term ? `Rien trouvé pour « ${term} »${cat !== "Tous" ? ` dans ${categoryLabel(cat)}` : ""}.` : "Aucun service dans cette catégorie pour le moment.",
					" ",
					"Écrivez-nous sur WhatsApp, notre accueil vous orientera."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap justify-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: onReset,
					className: "rounded-md border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy/5",
					children: "Voir tous les services"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: clinic.whatsappUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground hover:opacity-90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " Demander sur WhatsApp"]
				})]
			})
		]
	});
}
/** Onglets de catégorie avec indicateur actif qui glisse, accessibles au clavier. */
function CategoryTabs({ value, onChange }) {
	const wrapRef = (0, import_react.useRef)(null);
	const tabRefs = (0, import_react.useRef)({});
	const [indicator, setIndicator] = (0, import_react.useState)({
		left: 0,
		width: 0
	});
	(0, import_react.useEffect)(() => {
		const measure = () => {
			const el = tabRefs.current[value];
			if (el) setIndicator({
				left: el.offsetLeft,
				width: el.offsetWidth
			});
		};
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, [value]);
	const onKeyDown = (e) => {
		if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
		e.preventDefault();
		const i = TABS.indexOf(value);
		const id = TABS[e.key === "ArrowRight" ? (i + 1) % TABS.length : (i - 1 + TABS.length) % TABS.length] ?? "Tous";
		onChange(id);
		tabRefs.current[id]?.focus();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: wrapRef,
		role: "tablist",
		"aria-label": "Filtrer par catégorie",
		onKeyDown,
		className: "relative -mx-1 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": true,
			className: "pointer-events-none absolute bottom-1 h-0.5 rounded-full bg-brand transition-[left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
			style: {
				left: indicator.left,
				width: indicator.width
			}
		}), TABS.map((id) => {
			const label = id === "Tous" ? "Tous" : categoryLabel(id);
			const active = value === id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				ref: (el) => {
					tabRefs.current[id] = el;
				},
				role: "tab",
				"aria-selected": active,
				tabIndex: active ? 0 : -1,
				onClick: () => onChange(id),
				className: `shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-300 ${active ? "text-navy" : "text-muted-foreground hover:text-navy"}`,
				children: label
			}, id);
		})]
	});
}
/** Apparition au scroll : fade + montée, en cascade. */
function Reveal({ children, delay = 0, className = "" }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			el.classList.add("is-visible");
			return;
		}
		const io = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					el.classList.add("is-visible");
					io.disconnect();
				}
			});
		}, {
			rootMargin: "0px 0px -8% 0px",
			threshold: .05
		});
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: `reveal ${className}`,
		style: { transitionDelay: `${delay}ms` },
		children
	});
}
function NosServicesPage() {
	const search = Route.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicesPage, { search });
}
//#endregion
export { NosServicesPage as component };
