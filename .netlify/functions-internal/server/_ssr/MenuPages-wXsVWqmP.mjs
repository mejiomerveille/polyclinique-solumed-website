import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useLang, o as useT } from "./button-BUSi-eu9.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Pill, Q as CirclePlay, U as FlaskConical, b as Scan, d as Stethoscope, it as CalendarClock, k as MessageCircle, l as Tag, lt as BadgeCheck, pt as ArrowRight, r as X, rt as CalendarDays, u as Syringe, ut as Baby } from "../_libs/lucide-react.mjs";
import { n as SiteLayout, t as Breadcrumb } from "./Layout-CjWSpnYh.mjs";
import { n as campagne_oeil_default, r as suivie_prenatal_default, t as campagne_dent_default } from "./suivie_prenatal-qAlAaHbW.mjs";
import { a as DialogTitle, r as DialogContent, t as Dialog } from "./dialog-CrV5NrUs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MenuPages-wXsVWqmP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Hero({ title, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-navy-gradient text-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 pb-14 pt-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { current: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl font-semibold sm:text-5xl",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-3 max-w-2xl text-background/80",
					children: sub
				})]
			})]
		})
	});
}
function Cta() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-12 flex flex-wrap justify-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/contact",
			className: "inline-flex items-center gap-2 rounded-lg bg-brand-green px-5 py-3 text-sm font-semibold text-white",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4" }), t("Prendre rendez-vous", "Book an appointment")]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: "https://wa.me/237686204678",
			target: "_blank",
			rel: "noreferrer",
			className: "inline-flex items-center gap-2 rounded-lg border border-brand-green px-5 py-3 text-sm font-semibold text-brand-green",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), t("Poser une question sur WhatsApp", "Ask a question on WhatsApp")]
		})]
	});
}
function PrestationsPage() {
	const t = useT();
	const items = [
		[
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scan, {}),
			t("Radiologie et imagerie médicale", "Radiology and medical imaging"),
			t("Radiographie conventionnelle et échographie, tous les jours 7j/7, pour l’exploration et le diagnostic médical.", "Conventional X-ray and ultrasound, every day, to support medical exploration and diagnosis.")
		],
		[
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {}),
			t("Laboratoire d’analyses médicales", "Medical laboratory"),
			t("Bilans, dépistages et suivis. Les conditions de prélèvement et de récupération des résultats sont précisées pour chaque analyse.", "Check-ups, screening and follow-up tests. Sampling and result collection conditions are given for each test.")
		],
		[
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {}),
			t("Pharmacie", "Pharmacy"),
			t("Délivrance des médicaments prescrits, selon les horaires et conditions du service.", "Dispensing of prescribed medicines, according to the service’s hours and conditions.")
		],
		[
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Baby, {}),
			t("Santé maternelle et infantile", "Maternal and child health"),
			t("CPN, suivi de grossesse, accompagnement de la mère et suivi du nourrisson et de l’enfant.", "Antenatal care, pregnancy follow-up, support for mothers and follow-up of infants and children.")
		],
		[
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Syringe, {}),
			t("Vaccinations de routine", "Routine vaccinations"),
			t("Vaccinations proposées selon les personnes concernées et les programmes en cours.", "Vaccinations offered according to the people concerned and current programmes.")
		],
		[
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, {}),
			t("Consultations et suivi médical", "Consultations and medical follow-up"),
			t("Accueil, consultation, orientation vers une spécialité, examens prescrits et suivi continu.", "Reception, consultation, referral to a specialty, prescribed tests and continuous follow-up.")
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {
		title: t("Nos prestations", "Our services"),
		sub: t("Services médico-techniques et prestations de santé. Accueil et garde 24 h/24, 7 j/7.", "Medical-technical services and healthcare. Reception and on-call care 24/7.")
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-7xl px-5 py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: items.map(([icon, title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border bg-background p-6 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-4 flex size-11 items-center justify-center rounded-xl bg-green-soft text-brand-green",
						children: icon
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold text-navy",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted-foreground",
						children: text
					})
				]
			}, title))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cta, {})]
	})] });
}
var campaigns = [
	{
		id: "suivi-maternel",
		badge: "SUIVI MATERNEL",
		category: "CPN 1",
		highlight: "35 000 FCFA",
		image: suivie_prenatal_default,
		imageAlt: "Suivi maternel – CPN 1 à 35 000 FCFA",
		period: "Dates à confirmer selon le flyer actif",
		message: "Une campagne dédiée à la santé de la mère et au bon suivi de la grossesse.",
		contentTitle: "Contenu de la campagne",
		points: ["Première consultation prénatale (CPN 1)", "Bilan et conseils pour le suivi de la grossesse"],
		notice: "Le contenu détaillé et les modalités sont précisés à l’accueil selon le flyer actif."
	},
	{
		id: "odontostomatologie",
		badge: "SANTÉ BUCCO-DENTAIRE",
		category: "Odontostomatologie",
		highlight: "Consultation gratuite",
		image: campagne_dent_default,
		imageAlt: "Santé bucco-dentaire – consultation gratuite",
		period: "Dates à confirmer selon le flyer actif",
		message: "Une campagne dédiée à la santé bucco-dentaire et à l’amélioration du sourire.",
		contentTitle: "Contenu de la campagne",
		points: [
			"Consultation gratuite",
			"-25 % sur les soins dentaires",
			"-50 % sur le détartrage",
			"Soins conservateurs, extraction et blanchiment selon évaluation"
		],
		notice: "Le plan de traitement et les tarifs applicables sont précisés après l’évaluation bucco-dentaire."
	},
	{
		id: "ophtalmologie",
		badge: "SANTÉ VISUELLE",
		category: "Ophtalmologie",
		highlight: "Consultation gratuite",
		image: campagne_oeil_default,
		imageAlt: "Santé visuelle – consultation ophtalmologique gratuite",
		period: "19 novembre 2026 – 19 février 2027",
		message: "Une campagne pour faire évaluer votre santé oculaire et prendre soin de votre vue.",
		contentTitle: "Contenu de la campagne",
		points: [
			"Consultation ophtalmologique gratuite",
			"-25 % sur les examens et soins",
			"Réfractométrie",
			"Tonométrie",
			"Examen du fond d’œil",
			"Gonioscopie"
		],
		notice: "Les examens sont proposés selon l’indication médicale et leur disponibilité."
	}
];
function CampaignDialog({ campaign, onClose }) {
	if (!campaign) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[88vh] w-[calc(100%-2rem)] max-w-lg gap-0 overflow-y-auto p-0",
			"aria-label": campaign.badge,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: campaign.image,
					alt: campaign.imageAlt,
					className: "h-48 w-full object-cover object-top sm:h-56"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					"aria-label": "Fermer",
					className: "absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-background/90 text-navy shadow-md hover:bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-widest text-brand-green",
						children: campaign.badge
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "mt-1 text-2xl font-extrabold text-navy",
						children: campaign.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 inline-flex items-center gap-2 rounded-full bg-gold/20 px-3 py-1 text-sm font-bold text-navy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-4 text-brand-green" }),
							" ",
							campaign.highlight
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 flex items-start gap-2 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "mt-0.5 size-4 shrink-0 text-brand-green" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-navy",
								children: "Période :"
							}),
							" ",
							campaign.period
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted-foreground",
						children: campaign.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 rounded-xl bg-green-soft/60 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-navy",
							children: campaign.contentTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1.5",
							children: campaign.points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2 text-sm text-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "mt-0.5 size-4 shrink-0 text-brand-green" }),
									" ",
									p
								]
							}, p))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-xs leading-relaxed text-muted-foreground",
						children: campaign.notice
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							onClick: onClose,
							className: "inline-flex items-center gap-2 rounded-lg bg-brand-green px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4" }), " Je souhaite en profiter / Prendre rendez-vous"]
						})
					})
				]
			})]
		})
	});
}
function PromotionsPage() {
	const t = useT();
	const { lang } = useLang();
	const [open, setOpen] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {
			title: t("Offres et campagnes", "Offers and campaigns"),
			sub: t("Nos campagnes santé du moment. Cliquez sur une campagne pour découvrir son contenu et ses modalités.", "Our current health campaigns. Click a campaign to see its content and terms.")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-5xl px-5 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: campaigns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setOpen(c),
					"aria-haspopup": "dialog",
					className: "group flex h-full flex-col overflow-hidden rounded-2xl border bg-background text-left shadow-sm transition hover:shadow-luxe",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: c.image,
							alt: c.imageAlt,
							loading: "lazy",
							className: "h-44 w-full object-cover object-top"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy shadow-sm",
							children: c.badge
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-semibold text-navy",
								children: c.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-brand-green",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "size-3.5" }), c.highlight]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-green",
								children: ["Ouvrir la campagne", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition group-hover:translate-x-0.5" })]
							})
						]
					})]
				}, c.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cta, {})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CampaignDialog, {
			campaign: open,
			onClose: () => setOpen(null)
		})
	] });
}
function TemoignagesPage() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {
		title: t("Témoignages", "Testimonials"),
		sub: t("La parole à nos patients.", "In our patients’ words.")
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-3xl px-5 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "mx-auto size-14 text-brand-green" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: t("Les vidéos de témoignages de nos patients seront bientôt disponibles ici.", "Video testimonials from our patients will be available here soon.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cta, {})
		]
	})] });
}
//#endregion
export { PromotionsPage as n, TemoignagesPage as r, PrestationsPage as t };
