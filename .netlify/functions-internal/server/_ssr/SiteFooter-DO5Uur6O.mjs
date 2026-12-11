import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useLang, o as useT, t as Button } from "./button-BUSi-eu9.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Monitor, F as LayoutGrid, I as Instagram, L as Info, O as MessageSquareQuote, P as Linkedin, R as House, T as Newspaper, W as Facebook, Z as ClipboardList, _ as ShieldCheck, d as Stethoscope, j as Mail, l as Tag, n as Youtube, ot as Briefcase, r as X, rt as CalendarDays, tt as ChevronDown, w as Phone, z as Heart } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiteFooter-DO5Uur6O.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var solumed_logo_default = "/assets/solumed-logo-Bl-Z_wGm.png";
/** Official Solumed logo; on dark backgrounds it sits on a white disc to stay legible. */
function BrandLogo({ light = false, link = true }) {
	const img = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: solumed_logo_default,
		alt: "Polyclinique La Solumed",
		width: 1082,
		height: 1006,
		className: "h-14 w-auto"
	});
	const body = light ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex rounded-2xl bg-background p-1.5",
		children: img
	}) : img;
	return link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "inline-flex shrink-0 items-center",
		children: body
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex shrink-0",
		children: body
	});
}
function LangSwitch() {
	const { lang, setLang } = useLang();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "group",
		"aria-label": "Langue / Language",
		className: "flex rounded-full border border-navy/20 p-0.5 text-xs font-bold",
		children: ["fr", "en"].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-pressed": lang === l,
			onClick: () => setLang(l),
			className: `rounded-full px-2.5 py-1 uppercase ${lang === l ? "bg-navy text-navy-foreground" : "text-navy"}`,
			children: l
		}, l))
	});
}
var Logo = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {});
var desktopLinks = [
	{
		label: {
			fr: "Accueil",
			en: "Home"
		},
		to: "/"
	},
	{
		label: {
			fr: "Nos spécialités",
			en: "Specialties"
		},
		to: "/specialites"
	},
	{
		label: {
			fr: "Nos services",
			en: "Services"
		},
		to: "/nos-services"
	},
	{
		label: {
			fr: "Promotions",
			en: "Promotions"
		},
		to: "/promotions"
	},
	{
		label: {
			fr: "Témoignages",
			en: "Testimonials"
		},
		to: "/temoignages"
	},
	{
		label: {
			fr: "À propos",
			en: "About"
		},
		to: "/a-propos"
	},
	{
		label: {
			fr: "Contact / RDV",
			en: "Contact / Book"
		},
		to: "/contact"
	}
];
var moreLinks = [{
	label: {
		fr: "Nos équipements",
		en: "Equipment"
	},
	to: "/nos-equipements",
	icon: Monitor
}, {
	label: {
		fr: "Actualités",
		en: "News"
	},
	to: "/actualites",
	icon: Newspaper
}];
var allIcons = [
	House,
	Stethoscope,
	Briefcase,
	ClipboardList,
	Tag,
	MessageSquareQuote,
	Info,
	Mail
];
var mobileLinks = [
	{
		label: {
			fr: "Accueil",
			en: "Home"
		},
		to: "/",
		icon: House
	},
	{
		label: {
			fr: "Spécialités",
			en: "Specialties"
		},
		to: "/specialites",
		icon: Stethoscope
	},
	{
		label: {
			fr: "Promotions",
			en: "Promotions"
		},
		to: "/promotions",
		icon: Tag
	},
	{
		label: {
			fr: "Contact",
			en: "Contact"
		},
		to: "/contact",
		icon: Mail
	}
];
function MobileTabBar() {
	const t = useT();
	const [sheet, setSheet] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [sheet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-40 bg-navy-deep/50 lg:hidden",
		onClick: () => setSheet(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-x-3 bottom-20 rounded-3xl bg-background p-3 shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid grid-cols-2 gap-1",
				children: [...desktopLinks.map((l, i) => ({
					...l,
					icon: allIcons[i] ?? House
				})), ...moreLinks].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: l.to,
					onClick: () => setSheet(false),
					activeOptions: { exact: l.to === "/" },
					className: "flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-navy data-[status=active]:bg-navy data-[status=active]:text-navy-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(l.icon, { className: "size-4 shrink-0 text-brand-green" }), t(l.label)]
				}) }, l.to))
			})
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Menu principal",
		className: "mobile-menu fixed inset-x-3 bottom-3 z-40 lg:hidden",
		style: { paddingBottom: "env(safe-area-inset-bottom)" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1 rounded-full bg-navy p-1.5 shadow-2xl",
			children: [mobileLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: l.to,
				"aria-label": t(l.label),
				onClick: () => setSheet(false),
				activeOptions: { exact: l.to === "/" },
				className: "group flex h-12 min-w-0 flex-1 items-center justify-center gap-1 rounded-full text-navy-foreground data-[status=active]:flex-[3.2] data-[status=active]:bg-background data-[status=active]:text-navy",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(l.icon, { className: "h-5 w-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden truncate text-xs font-semibold group-data-[status=active]:inline sm:text-sm",
					children: t(l.label)
				})]
			}, l.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": t("Plus", "More"),
				"aria-expanded": sheet,
				onClick: () => setSheet((v) => !v),
				className: `flex h-12 min-w-0 flex-1 items-center justify-center rounded-full ${sheet ? "bg-background text-navy" : "text-navy-foreground"}`,
				children: sheet ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "h-5 w-5" })
			})]
		})
	})] });
}
function Navbar() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const toggle = (0, import_react.useRef)(null);
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileTabBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "site-header sticky top-0 z-30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-header-row mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": t("Menu principal", "Main menu"),
					className: "hidden items-center gap-4 text-[13px] font-medium text-navy lg:flex xl:gap-4 xl:text-sm",
					children: [desktopLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						className: "nav-underline whitespace-nowrap py-2 hover:text-brand-green",
						activeOptions: { exact: l.to === "/" },
						children: t(l.label)
					}, l.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex items-center",
						onMouseEnter: () => setOpen(true),
						onMouseLeave: () => setOpen(false),
						onBlur: (event) => {
							if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
						},
						onKeyDown: (event) => {
							if (event.key === "Escape" && open) {
								toggle.current?.focus();
								setOpen(false);
							}
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							ref: toggle,
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "h-8 gap-1 px-2 text-navy",
							"aria-expanded": open,
							"aria-controls": "more-submenu",
							onClick: () => setOpen((v) => !v),
							children: [t("Plus", "More"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {})]
						}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							id: "more-submenu",
							className: "nav-flyout absolute right-0 top-full min-w-56 pt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "rounded-lg border bg-popover p-1 text-popover-foreground shadow-lg",
								children: moreLinks.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to,
									onClick: () => setOpen(false),
									className: "flex items-center gap-2 rounded-md px-3 py-2.5 font-semibold hover:bg-blue-soft",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-brand-green" }), t(label)]
								}) }, to))
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 sm:gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangSwitch, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden items-center gap-2 md:flex lg:hidden 2xl:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-navy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-navy",
									children: "+237 652 467 154"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-muted-foreground",
									children: t("Lun - Dim 24h/24", "Mon - Sun 24/7")
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							hash: "rdv",
							className: "site-action flex items-center gap-2 whitespace-nowrap rounded-lg bg-navy px-3 py-2.5 sm:px-5 text-sm font-semibold text-navy-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4" }), t("Prendre RDV", "Book")]
						})
					]
				})
			]
		})
	})] });
}
var cols = [
	{
		h: {
			fr: "Liens rapides",
			en: "Quick links"
		},
		items: [
			{
				l: {
					fr: "Accueil",
					en: "Home"
				},
				to: "/"
			},
			{
				l: {
					fr: "Nos spécialités",
					en: "Our specialties"
				},
				to: "/specialites"
			},
			{
				l: {
					fr: "Nos équipements",
					en: "Our equipment"
				},
				to: "/nos-equipements"
			},
			{
				l: {
					fr: "À propos",
					en: "About us"
				},
				to: "/a-propos"
			},
			{
				l: {
					fr: "Actualités",
					en: "News"
				},
				to: "/actualites"
			},
			{
				l: "Contact",
				to: "/contact"
			}
		]
	},
	{
		h: {
			fr: "Nos services",
			en: "Our services"
		},
		items: [
			{
				l: {
					fr: "Prise de rendez-vous",
					en: "Appointment booking"
				},
				to: "/contact"
			},
			{ l: {
				fr: "Urgences 24h/24",
				en: "24/7 emergencies"
			} },
			{ l: {
				fr: "Hospitalisation",
				en: "Hospitalization"
			} },
			{ l: {
				fr: "Imagerie médicale",
				en: "Medical imaging"
			} },
			{ l: {
				fr: "Laboratoire",
				en: "Laboratory"
			} },
			{ l: {
				fr: "Pharmacie",
				en: "Pharmacy"
			} }
		]
	},
	{
		h: "Informations",
		items: [
			{ l: "FAQ" },
			{ l: {
				fr: "Assurances",
				en: "Insurance"
			} },
			{ l: {
				fr: "Recrutement",
				en: "Careers"
			} },
			{ l: {
				fr: "Mentions légales",
				en: "Legal notice"
			} },
			{ l: {
				fr: "Politique de confidentialité",
				en: "Privacy policy"
			} }
		]
	}
];
function SiteFooter() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-navy text-navy-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
						light: true,
						link: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xs text-xs text-navy-foreground/70",
						children: t("Une polyclinique moderne, humaine et accessible, au service de votre santé et de celle de votre famille à Yaoundé.", "A modern, caring and accessible polyclinic, serving your health and your family's in Yaoundé.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex gap-2",
						children: [
							Facebook,
							Instagram,
							Linkedin,
							Youtube
						].map((I, k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-7 w-7 place-items-center rounded-full bg-navy-foreground/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-3.5 w-3.5" })
						}, k))
					})
				]
			}), cols.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm font-bold",
				children: t(c.h)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-1.5 text-xs text-navy-foreground/70",
				children: c.items.map((x, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: x.to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: x.to,
					className: "hover:text-navy-foreground",
					children: t(x.l)
				}) : t(x.l) }, j))
			})] }, i))]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-navy-foreground/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-6 py-4 text-[11px] text-navy-foreground/60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("© 2026 Polyclinique Solumed. Tous droits réservés.", "© 2026 Solumed Polyclinic. All rights reserved.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						t("Conçu avec", "Made with"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-3 w-3 fill-destructive text-destructive" }),
						" ",
						t("pour une meilleure santé au Cameroun.", "for better health in Cameroon."),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3 w-3" })
					]
				})]
			})
		})]
	});
}
//#endregion
export { SiteFooter as n, Navbar as t };
