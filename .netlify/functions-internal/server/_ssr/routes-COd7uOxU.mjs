import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useLang, i as pick, o as useT, r as cn, t as Button } from "./button-BUSi-eu9.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as CircleCheck, A as MapPin, C as Pill, E as Monitor, M as Lock, U as FlaskConical, V as HeartHandshake, Y as Clock, a as Users, d as Stethoscope, et as ChevronRight, f as Star, j as Mail, k as MessageCircle, mt as ArrowLeft, o as User, p as Sparkles, pt as ArrowRight, rt as CalendarDays, t as Zap, u as Syringe, ut as Baby, w as Phone, x as ScanLine } from "../_libs/lucide-react.mjs";
import { n as SiteFooter, t as Navbar } from "./SiteFooter-DO5Uur6O.mjs";
import { t as clinic_default } from "./clinic-BNfEwbmx.mjs";
import { n as campagne_oeil_default, r as suivie_prenatal_default, t as campagne_dent_default } from "./suivie_prenatal-qAlAaHbW.mjs";
import { t as CountUp } from "./SiteMotion-CEVuh8To.mjs";
import { r as specialtyCatalog, t as dentist_default } from "./specialty-catalog-DE8o2aSr.mjs";
import { t as useEmblaCarousel } from "../_libs/embla-carousel-react+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-COd7uOxU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var promotions = [
	{
		id: "dent",
		badge: "-20%",
		text: {
			fr: "Dentisterie : détartrage et soins dentaires",
			en: "Dentistry: scaling and dental care"
		},
		href: "/contact"
	},
	{
		id: "radio",
		badge: "-10%",
		text: {
			fr: "Radiologie : échographie et radiographie",
			en: "Radiology: ultrasound and X-ray"
		},
		href: "/contact"
	},
	{
		id: "vacc",
		badge: {
			fr: "Gratuit",
			en: "Free"
		},
		text: {
			fr: "Vaccination des enfants de 0 à 5 ans",
			en: "Vaccination for children aged 0 to 5"
		},
		href: "/contact"
	},
	{
		id: "bilan",
		badge: {
			fr: "Nouveau",
			en: "New"
		},
		text: {
			fr: "Bilan de santé complet sur rendez-vous",
			en: "Full health check-up by appointment"
		},
		href: "/contact"
	}
];
function PromoTicker() {
	const { lang } = useLang();
	const items = [...promotions, ...promotions];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"data-no-reveal": true,
		"aria-label": lang === "fr" ? "Promotions du moment" : "Current offers",
		className: "relative z-10 border-y border-gold/30 bg-navy-deep text-navy-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-stretch",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex shrink-0 items-center gap-2 bg-brand-green px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-navy-foreground shadow-luxe sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 animate-pulse" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: lang === "fr" ? "Promotions du moment" : "Current offers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sm:hidden",
						children: "Promo"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "promo-ticker relative flex-1 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "promo-track flex w-max items-center",
					children: items.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: p.href ?? "/contact",
						"aria-hidden": i >= promotions.length,
						tabIndex: i >= promotions.length ? -1 : 0,
						className: "group flex items-center gap-3 px-6 py-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-gold px-3 py-0.5 font-display text-sm font-semibold text-navy-deep",
								children: pick(p.badge, lang)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "whitespace-nowrap text-navy-foreground/90 transition group-hover:text-gold",
								children: pick(p.text, lang)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-3 text-gold/60",
								children: "✦"
							})
						]
					}, p.id + i))
				})
			})]
		})
	});
}
var CarouselContext = import_react.createContext(null);
function useCarousel() {
	const context = import_react.useContext(CarouselContext);
	if (!context) throw new Error("useCarousel must be used within a <Carousel />");
	return context;
}
var Carousel = import_react.forwardRef(({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }, ref) => {
	const [carouselRef, api] = useEmblaCarousel({
		...opts,
		axis: orientation === "horizontal" ? "x" : "y"
	}, plugins);
	const [canScrollPrev, setCanScrollPrev] = import_react.useState(false);
	const [canScrollNext, setCanScrollNext] = import_react.useState(false);
	const onSelect = import_react.useCallback((api) => {
		if (!api) return;
		setCanScrollPrev(api.canScrollPrev());
		setCanScrollNext(api.canScrollNext());
	}, []);
	const scrollPrev = import_react.useCallback(() => {
		api?.scrollPrev();
	}, [api]);
	const scrollNext = import_react.useCallback(() => {
		api?.scrollNext();
	}, [api]);
	const handleKeyDown = import_react.useCallback((event) => {
		if (event.key === "ArrowLeft") {
			event.preventDefault();
			scrollPrev();
		} else if (event.key === "ArrowRight") {
			event.preventDefault();
			scrollNext();
		}
	}, [scrollPrev, scrollNext]);
	import_react.useEffect(() => {
		if (!api || !setApi) return;
		setApi(api);
	}, [api, setApi]);
	import_react.useEffect(() => {
		if (!api) return;
		onSelect(api);
		api.on("reInit", onSelect);
		api.on("select", onSelect);
		return () => {
			api?.off("select", onSelect);
		};
	}, [api, onSelect]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarouselContext.Provider, {
		value: {
			carouselRef,
			api,
			opts,
			orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
			scrollPrev,
			scrollNext,
			canScrollPrev,
			canScrollNext
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref,
			onKeyDownCapture: handleKeyDown,
			className: cn("relative", className),
			role: "region",
			"aria-roledescription": "carousel",
			...props,
			children
		})
	});
});
Carousel.displayName = "Carousel";
var CarouselContent = import_react.forwardRef(({ className, ...props }, ref) => {
	const { carouselRef, orientation } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: carouselRef,
		className: "overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref,
			className: cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className),
			...props
		})
	});
});
CarouselContent.displayName = "CarouselContent";
var CarouselItem = import_react.forwardRef(({ className, ...props }, ref) => {
	const { orientation } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		role: "group",
		"aria-roledescription": "slide",
		className: cn("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className),
		...props
	});
});
CarouselItem.displayName = "CarouselItem";
var CarouselPrevious = import_react.forwardRef(({ className, variant = "outline", size = "icon", ...props }, ref) => {
	const { orientation, scrollPrev, canScrollPrev } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		ref,
		variant,
		size,
		className: cn("absolute  h-8 w-8 rounded-full", orientation === "horizontal" ? "-left-12 top-1/2 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", className),
		disabled: !canScrollPrev,
		onClick: scrollPrev,
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Previous slide"
		})]
	});
});
CarouselPrevious.displayName = "CarouselPrevious";
var CarouselNext = import_react.forwardRef(({ className, variant = "outline", size = "icon", ...props }, ref) => {
	const { orientation, scrollNext, canScrollNext } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		ref,
		variant,
		size,
		className: cn("absolute h-8 w-8 rounded-full", orientation === "horizontal" ? "-right-12 top-1/2 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", className),
		disabled: !canScrollNext,
		onClick: scrollNext,
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Next slide"
		})]
	});
});
CarouselNext.displayName = "CarouselNext";
var flyers = [
	{
		id: "suivi-maternel",
		image: suivie_prenatal_default,
		alt: "Suivi maternel CPN 1 - 35 000 FCFA - Polyclinique La Solumed"
	},
	{
		id: "odontostomatologie",
		image: campagne_dent_default,
		alt: "Odontostomatologie - Consultation gratuite - Polyclinique La Solumed"
	},
	{
		id: "ophtalmologie",
		image: campagne_oeil_default,
		alt: "Santé visuelle et ophtalmologie - Consultation gratuite - Polyclinique La Solumed"
	}
];
function PromotionFlyers() {
	const t = useT();
	const [api, setApi] = (0, import_react.useState)(null);
	const autoScroll = (0, import_react.useCallback)(() => {
		if (!api) return;
		api.scrollNext();
	}, [api]);
	(0, import_react.useEffect)(() => {
		if (!api) return;
		const interval = window.setInterval(autoScroll, 5e3);
		return () => window.clearInterval(interval);
	}, [api, autoScroll]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "flyers",
		"data-no-reveal": true,
		className: "relative w-full overflow-hidden bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-7xl px-3 py-8 md:px-6 md:py-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold uppercase tracking-wider text-brand-green",
						children: t("Prévention et accompagnement", "Prevention and support")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-3xl font-bold text-navy md:text-4xl",
						children: t("Nos campagnes santé", "Our health campaigns")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base",
						children: t("Faites défiler les flyers et ouvrez une campagne pour en découvrir les détails.", "Browse the flyers and open a campaign to discover more details.")
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Carousel, {
				opts: {
					align: "start",
					loop: true,
					duration: 35
				},
				setApi,
				"aria-label": t("Promotions de la Polyclinique La Solumed", "La Solumed Clinic promotions"),
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarouselContent, {
						className: "-ml-0",
						children: flyers.map((flyer) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarouselItem, {
							className: "basis-full pl-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex w-full items-center justify-center overflow-hidden rounded-xl bg-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: flyer.image,
									alt: flyer.alt,
									loading: "eager",
									className: "block h-auto max-h-[500px] w-full object-contain"
								})
							})
						}, flyer.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarouselPrevious, {
						className: "absolute left-2 top-1/2 z-10 size-9 -translate-y-1/2 border-0 bg-white/90 text-navy shadow-md hover:bg-white md:left-4 md:size-11",
						"aria-label": t("Flyer précédent", "Previous flyer")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarouselNext, {
						className: "absolute right-2 top-1/2 z-10 size-9 -translate-y-1/2 border-0 bg-white/90 text-navy shadow-md hover:bg-white md:right-4 md:size-11",
						"aria-label": t("Flyer suivant", "Next flyer")
					})
				]
			})]
		})
	});
}
var radiology_default = "/assets/radiology-jpQZ0lql.jpg";
var nurse_default = "/assets/nurse-C7XeKnuT.jpg";
function HomeReassurance() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": t("Accueil et accès", "Reception and directions"),
		className: "border-y border-border bg-green-soft",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl items-center gap-6 px-6 py-7 md:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-12 shrink-0 place-items-center rounded-full bg-brand-green text-brand-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold text-navy",
						children: t("Accueil et garde", "Reception and on-call care")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-brand-green",
						children: t("24 h/24 – 7 j/7", "24 hours a day, 7 days a week")
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-6 shrink-0 text-brand-green" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-sm text-navy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Carrefour TKC, Entrée Prodige"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-muted-foreground",
							children: "Biyem-Assi, Yaoundé"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "h-auto rounded-full bg-brand-green px-6 py-3.5 text-brand-foreground hover:bg-brand-green/90 md:col-span-2 md:justify-self-start lg:col-span-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://wa.me/237686204678",
						target: "_blank",
						rel: "noreferrer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}),
							t("Nous écrire sur WhatsApp", "Message us on WhatsApp"),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow" })
						]
					})
				})
			]
		})
	});
}
function HomeCareServices() {
	const t = useT();
	const groups = [{
		to: "/nos-services",
		image: radiology_default,
		title: t("Nos services médico-techniques", "Our medical-technical services"),
		intro: t("Des examens et des services complémentaires à votre consultation.", "Tests and services that complement your consultation."),
		link: t("Découvrir nos services", "Explore our medical services"),
		items: [
			{
				icon: ScanLine,
				title: t("Radiologie et imagerie médicale", "Radiology and medical imaging")
			},
			{
				icon: FlaskConical,
				title: t("Laboratoire d’analyses médicales", "Medical laboratory")
			},
			{
				icon: Pill,
				title: t("Pharmacie", "Pharmacy")
			}
		]
	}, {
		to: "/nos-prestations",
		image: nurse_default,
		title: t("Nos prestations de santé", "Our healthcare services"),
		intro: t("Prévention, accompagnement et suivi pour vous et votre famille.", "Prevention, support and follow-up for you and your family."),
		link: t("Découvrir nos prestations", "Explore our healthcare services"),
		items: [
			{
				icon: Baby,
				title: t("Santé maternelle et infantile", "Maternal and child health")
			},
			{
				icon: Syringe,
				title: t("Vaccinations de routine", "Routine vaccinations")
			},
			{
				icon: Stethoscope,
				title: t("Consultations et suivi médical", "Consultations and medical follow-up")
			}
		]
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "soins",
		className: "bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-6 py-20 lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase text-brand-green",
					children: t("Un parcours de soins complet", "Comprehensive care")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-4xl text-navy md:text-5xl",
					children: t("Au-delà de la consultation", "Beyond the consultation")
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16",
				children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: group.to,
						className: "group relative block aspect-[16/9] overflow-hidden rounded-lg",
						"aria-label": group.title,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: group.image,
							alt: group.title,
							loading: "lazy",
							className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-background text-navy",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow size-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-7 font-display text-3xl text-navy",
						children: group.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted-foreground",
						children: group.intro
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 divide-y divide-border border-y border-border",
						children: group.items.map(({ icon: Icon, title }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 py-4 text-sm font-medium text-navy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5 shrink-0 text-brand-green" }), title]
						}, title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "link",
						className: "mt-5 h-auto px-0 py-2 text-brand-green",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: group.to,
							children: [group.link, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow" })]
						})
					})
				] }, group.to))
			})]
		})
	});
}
var doctor_default = "/assets/doctor-19UZd8WQ.jpg";
var vaccine_default = "/assets/vaccine-DQT259FQ.jpg";
/** English versions of the home page texts, keyed by the French text. */
var EN = {
	"Découvrir nos spécialités": "Explore our specialties",
	"100m du goudron, Biyem-Assi, Yaoundé": "100 m from the main road, Biyem-Assi, Yaoundé",
	"Accompagner chaque étape de la vie.": "Supporting every stage of life.",
	"Accueil": "Home",
	"Actualités": "News",
	"Adresse": "Address",
	"Analyses médicales": "Medical tests",
	"Assurances": "Insurance",
	"Cardiologie": "Cardiology",
	"Choisissez une spécialité": "Choose a specialty",
	"Choix du spécialiste": "Choice of specialist",
	"Confirmation par téléphone": "Confirmation by phone",
	"Conçu avec": "Designed with",
	"Date souhaitée": "Preferred date",
	"Dentisterie": "Dentistry",
	"Des centaines de patients nous font déjà confiance. Voici leurs témoignages.": "Hundreds of patients already trust us. Here is what they say.",
	"Des médecins expérimentés réunis sous un même toit, pour un parcours de soins fluide, de la consultation au suivi.": "Experienced doctors under one roof, for seamless care from consultation to follow-up.",
	"Des résultats fiables, rapidement.": "Reliable results, fast.",
	"Une prise en charge adaptée": "Tailored care",
	"Des soins tout en douceur.": "Gentle care for children.",
	"Découvrir Solumed": "Discover Solumed",
	"En ce moment": "Right now",
	"En savoir plus": "Learn more",
	"Envoyer ma demande": "Send my request",
	"Façade de la Polyclinique La Solumed à Yaoundé": "Front of the Polyclinique La Solumed in Yaoundé",
	"Gratuit": "Free",
	"Gynécologie - Obstétrique": "Gynaecology - Obstetrics",
	"Hospitalisation": "Hospitalisation",
	"Ils nous font confiance": "They trust us",
	"Imagerie médicale": "Medical imaging",
	"Imagerie, laboratoire et néonatologie équipés.": "Fully equipped imaging, laboratory and neonatal care.",
	"L'excellence médicale au cœur de Biyem-Assi : 16 spécialités, un plateau technique moderne et une équipe engagée à vos côtés, jour et nuit.": "Medical excellence in the heart of Biyem-Assi: 16 specialties, modern equipment and a dedicated team by your side, day and night.",
	"La direction médicale": "The medical directors",
	"Laboratoire": "Laboratory",
	"Liens rapides": "Quick links",
	"Mentions légales": "Legal notice",
	"Modification possible": "Easy to reschedule",
	"Médecin de la Polyclinique Solumed": "Doctor at Polyclinique Solumed",
	"Médecine générale": "General medicine",
	"Médecins spécialistes et personnel dévoué.": "Specialist doctors and dedicated staff.",
	"Nom complet": "Full name",
	"Nos offres du moment": "Current offers",
	"Nos services": "Our services",
	"Nos spécialités": "Our specialties",
	"Nos spécialités médicales": "Our medical specialties",
	"Voir tout": "View all",
	"Nos équipements": "Our equipment",
	"Nous trouver à Yaoundé": "Find us in Yaoundé",
	"Nous vous répondons sous 24h": "We reply within 24 hours",
	"Numéro de téléphone": "Phone number",
	"Obtenir l'itinéraire": "Get directions",
	"Orthopédie": "Orthopaedics",
	"Ouvrir dans Google Maps": "Open in Google Maps",
	"Ouvrir la Polyclinique La Solumed dans Google Maps": "Open Polyclinique La Solumed in Google Maps",
	"Patients satisfaits": "Satisfied patients",
	"Pharmacie": "Pharmacy",
	"Plan d'accès à la Polyclinique Solumed depuis le Carrefour TKC, Biyem-Assi": "Directions to Polyclinique Solumed from Carrefour TKC, Biyem-Assi",
	"Plateau technique moderne": "Modern equipment",
	"Politique de confidentialité": "Privacy policy",
	"Pour les enfants de 0 à 5 ans": "For children aged 0 to 5",
	"Pourquoi Solumed": "Why Solumed",
	"Prendre rendez-vous": "Book an appointment",
	"Prenez rendez-vous": "Book an appointment",
	"Prise de rendez-vous": "Appointments",
	"Prise en charge rapide": "Fast care",
	"Pédiatrie": "Paediatrics",
	"Radiologie": "Radiology",
	"Rapide et simple": "Quick and simple",
	"Recrutement": "Careers",
	"Retrouver votre mobilité.": "Regain your mobility.",
	"Réponse rapide garantie": "Fast reply guaranteed",
	"Réservez votre consultation en ligne ; notre équipe vous rappelle pour confirmer.": "Book your consultation online; our team will call you back to confirm.",
	"Soins pour une vie meilleure": "Care for a better life",
	"Solumed allie expertise médicale, technologie de pointe et accueil chaleureux pour offrir à chaque patient une prise en charge digne des meilleurs établissements.": "Solumed combines medical expertise, advanced technology and a warm welcome to give every patient care worthy of the finest institutions.",
	"Spécialité": "Specialty",
	"Spécialités médicales": "Medical specialties",
	"Suivi médical pour tous les âges.": "Medical care for all ages.",
	"Suivi personnalisé": "Personalised follow-up",
	"Sur tous les examens d'imagerie": "On all imaging exams",
	"Sur tous les soins dentaires": "On all dental care",
	"Téléphone": "Phone",
	"Un accès facile, en plein cœur de la ville.": "Easy access, right in the heart of the city.",
	"Un cœur en bonne santé, une vie meilleure.": "A healthy heart, a better life.",
	"Un rendez-vous en quelques clics": "An appointment in a few clicks",
	"Une polyclinique moderne au service de votre santé": "A modern polyclinic dedicated to your health",
	"Une polyclinique moderne, humaine et accessible, au service de votre santé et de celle de votre famille à Yaoundé.": "A modern, caring and accessible polyclinic serving the health of you and your family in Yaoundé.",
	"Une écoute attentive à chaque étape.": "Attentive listening at every step.",
	"Urgences & garde": "Emergencies & on-call",
	"Urgences 24h/24": "24/7 emergencies",
	"Urgences 24h/24 — Consultations 7h00 - 20h00": "24/7 emergencies — Consultations 7am - 8pm",
	"Urgences ouvertes 24h/24, 7j/7.": "Emergency department open 24/7.",
	"Vaccins enfants": "Children's vaccines",
	"Vaccins gratuits": "Free vaccines",
	"0–5 ans": "0–5 yrs",
	"Voir la page": "View page:",
	"Voir tous les avis": "See all reviews",
	"Vos informations sont sécurisées et confidentielles.": "Your information is secure and confidential.",
	"Votre demande de rendez-vous a été envoyée !": "Your appointment request has been sent!",
	"Votre nom complet": "Your full name",
	"Votre santé,": "Your health,",
	"notre": "our",
	"pour une meilleure santé au Cameroun.": "for better health in Cameroon.",
	"priorité.": "priority.",
	"© 2026 Polyclinique Solumed. Tous droits réservés.": "© 2026 Polyclinique Solumed. All rights reserved.",
	"« Accueil chaleureux, délais courts et médecins compétents. Ma famille et moi sommes fidèles ! »": "“Warm welcome, short waiting times and skilled doctors. My family and I keep coming back!”",
	"« Des soins de qualité et un personnel très professionnel. Je recommande vivement cette polyclinique. »": "“Quality care and very professional staff. I highly recommend this polyclinic.”",
	"« Soigner avec humanité, aujourd'hui et demain. »": "“Caring with humanity, today and tomorrow.”",
	"« Une équipe exceptionnelle et à l'écoute. J'ai été très bien prise en charge pendant ma grossesse. Merci Solumed ! »": "“An exceptional, attentive team. I was very well looked after during my pregnancy. Thank you Solumed!”",
	"À propos": "About",
	"Équipe qualifiée": "Qualified team",
	"Par téléphone": "By phone",
	"Simple et rapide": "Simple and fast",
	"Votre parcours de soins": "Your care journey",
	"En ligne, par téléphone ou sur WhatsApp.": "Online, by phone or on WhatsApp.",
	"Confirmation": "Confirmation",
	"Notre équipe vous rappelle pour fixer l'heure.": "Our team calls you back to set the time.",
	"Consultation": "Consultation",
	"Un spécialiste vous reçoit et vous examine.": "A specialist sees and examines you.",
	"Suivi": "Follow-up",
	"Résultats, traitement et suivi personnalisé.": "Results, treatment and personalised follow-up.",
	"Une urgence ? Nous sommes là 24h/24": "An emergency? We're here 24/7",
	"Notre service d'urgence et de garde vous accueille jour et nuit, 7j/7.": "Our emergency department welcomes you day and night, 7 days a week.",
	"Questions fréquentes": "Frequently asked questions",
	"Vous avez des questions ?": "Have questions?",
	"Quels sont vos horaires ?": "What are your opening hours?",
	"Les consultations ont lieu de 7h00 à 20h00. Les urgences sont ouvertes 24h/24 et 7j/7.": "Consultations run from 7:00 am to 8:00 pm. The emergency department is open 24/7.",
	"Comment prendre rendez-vous ?": "How do I book an appointment?",
	"Remplissez le formulaire en ligne, appelez-nous ou écrivez-nous sur WhatsApp. Nous vous rappelons pour confirmer.": "Fill in the online form, call us or message us on WhatsApp. We'll call you back to confirm.",
	"Les vaccins sont-ils gratuits pour les enfants ?": "Are vaccines free for children?",
	"Oui, les vaccins sont gratuits pour les enfants de 0 à 5 ans.": "Yes, vaccines are free for children aged 0 to 5.",
	"Où se trouve la polyclinique ?": "Where is the polyclinic?",
	"Au Carrefour TKC, Entrée Prodige, à 100 m du goudron, Biyem-Assi, Yaoundé.": "At Carrefour TKC, Entrée Prodige, 100 m from the main road, Biyem-Assi, Yaoundé.",
	"Demande de rendez-vous": "Appointment request",
	"Réponse de notre équipe sous 24h": "Our team replies within 24 hours",
	"Notre équipe vous rappelle pour confirmer.": "Our team will call you back to confirm.",
	"Nouvelle demande": "New request",
	"Moment préféré": "Preferred time",
	"Matin": "Morning",
	"Après-midi": "Afternoon",
	"Soir": "Evening",
	"Message (facultatif)": "Message (optional)",
	"Décrivez brièvement le motif de votre visite": "Briefly describe the reason for your visit",
	"Médecine interne": "Internal medicine",
	"Une approche globale de votre santé.": "A holistic approach to your health."
};
var solumed_direction_map_default = "/assets/solumed-direction-map-COcNW6QI.png";
function useTr() {
	const { lang } = useLang();
	return (s) => lang === "en" ? EN[s] ?? s : s;
}
var Eyebrow = ({ children, light }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
	className: `text-[11px] font-semibold tracking-[0.2em] uppercase ${light ? "text-navy-foreground/70" : "text-muted-foreground"}`,
	children
});
var specialties = specialtyCatalog.map((s) => ({
	icon: Stethoscope,
	t: s.name,
	d: s.intro,
	slug: s.slug,
	img: s.img
}));
var reviews = [
	{
		name: "Marie N.",
		text: "« Une équipe exceptionnelle et à l'écoute. J'ai été très bien prise en charge pendant ma grossesse. Merci Solumed ! »"
	},
	{
		name: "Jean P.",
		text: "« Des soins de qualité et un personnel très professionnel. Je recommande vivement cette polyclinique. »"
	},
	{
		name: "Aïssatou M.",
		text: "« Accueil chaleureux, délais courts et médecins compétents. Ma famille et moi sommes fidèles ! »"
	}
];
function Index() {
	const tr = useTr();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background font-sans text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative isolate min-h-[88vh] overflow-hidden bg-navy-deep text-navy-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: clinic_default,
						alt: tr("Façade de la Polyclinique La Solumed à Yaoundé"),
						className: "photo-parallax absolute inset-0 -z-10 h-full w-full object-cover object-left"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-navy-deep/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy-deep lg:via-navy-deep/80 lg:to-navy-deep/10" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-deep to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-6 py-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-10 bg-gold" }), tr("Polyclinique Solumed · Yaoundé")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-6 max-w-3xl font-display text-5xl font-medium leading-[1.02] md:text-7xl",
								children: [
									tr("Votre santé,"),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									tr("notre"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "text-brand-green",
										children: tr("priorité.")
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-xl text-lg text-navy-foreground/80",
								children: tr("L'excellence médicale au cœur de Biyem-Assi : 16 spécialités, un plateau technique moderne et une équipe engagée à vos côtés, jour et nuit.")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 flex flex-wrap gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#rdv",
										className: "inline-flex items-center gap-3 rounded-full bg-brand-green px-7 py-4 text-sm font-semibold text-brand-foreground shadow-luxe transition hover:bg-brand-green/90",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4" }),
											tr("Prendre rendez-vous"),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow h-4 w-4" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										className: "h-auto whitespace-normal rounded-full border-navy-foreground/30 bg-transparent px-7 py-4 text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#specialites",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, {}),
												tr("Découvrir nos spécialités"),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow" })
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "tel:+237652467154",
										className: "inline-flex items-center gap-3 rounded-full border border-navy-foreground/30 px-7 py-4 text-sm font-semibold backdrop-blur transition hover:bg-navy-foreground/10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), tr("Urgences 24h/24")]
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 mx-auto -mt-16 max-w-6xl px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 divide-border overflow-hidden rounded-3xl bg-card shadow-luxe md:grid-cols-4 md:divide-x",
					children: [
						{
							n: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, { value: specialtyCatalog.length }),
							l: "Spécialités médicales"
						},
						{
							n: "24/7",
							l: "Urgences & garde"
						},
						{
							n: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
								value: 98,
								suffix: "%"
							}),
							l: "Patients satisfaits"
						},
						{
							n: "0–5 ans",
							l: "Vaccins gratuits"
						}
					].map((x, k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 text-center md:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-4xl text-navy md:text-5xl",
							children: typeof x.n === "string" ? tr(x.n) : x.n
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
							children: tr(x.l)
						})]
					}, k))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeReassurance, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "specialites",
				className: "mx-auto max-w-7xl px-6 py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 md:grid-cols-2 md:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: tr("Une prise en charge adaptée") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-4xl text-navy md:text-5xl",
							children: tr("Nos spécialités médicales")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground md:text-right",
							children: tr("Des médecins expérimentés réunis sous un même toit, pour un parcours de soins fluide, de la consultation au suivi.")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: specialties.slice(0, 6).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialtyCard, { ...s }, s.slug))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/specialites",
							className: "inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 text-sm font-semibold text-navy-foreground shadow-luxe transition hover:bg-navy/90",
							children: [
								tr("Voir tout"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow h-4 w-4" })
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromotionFlyers, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeCareServices, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-navy text-navy-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: doctor_default,
							alt: tr("Médecin de la Polyclinique Solumed"),
							loading: "lazy",
							className: "h-[520px] w-full rounded-[2rem] object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -bottom-8 right-6 max-w-xs rounded-2xl bg-card p-6 text-navy shadow-luxe",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl italic",
								children: tr("« Soigner avec humanité, aujourd'hui et demain. »")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
								children: tr("La direction médicale")
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, {
							light: true,
							children: tr("Pourquoi Solumed")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-4xl md:text-5xl",
							children: tr("Une polyclinique moderne au service de votre santé")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-navy-foreground/75",
							children: tr("Solumed allie expertise médicale, technologie de pointe et accueil chaleureux pour offrir à chaque patient une prise en charge digne des meilleurs établissements.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2",
							children: [
								{
									i: Monitor,
									t: "Plateau technique moderne",
									d: "Imagerie, laboratoire et néonatologie équipés."
								},
								{
									i: Users,
									t: "Équipe qualifiée",
									d: "Médecins spécialistes et personnel dévoué."
								},
								{
									i: Zap,
									t: "Prise en charge rapide",
									d: "Urgences ouvertes 24h/24, 7j/7."
								},
								{
									i: HeartHandshake,
									t: "Suivi personnalisé",
									d: "Une écoute attentive à chaque étape."
								}
							].map(({ i: I, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/40 text-gold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold",
									children: tr(t)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-sm text-navy-foreground/65",
									children: tr(d)
								})] })]
							}, t))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/a-propos",
								className: "inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-navy",
								children: [
									tr("Découvrir Solumed"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow h-4 w-4" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/nos-equipements",
								className: "inline-flex items-center gap-2 rounded-full border border-navy-foreground/30 px-6 py-3.5 text-sm font-semibold",
								children: tr("Nos équipements")
							})]
						})
					] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-6 py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: tr("En ce moment") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-4xl text-navy md:text-5xl",
						children: tr("Nos offres du moment")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-6 md:grid-cols-3",
						children: [
							{
								t: "Dentisterie",
								big: "-20%",
								s: "Sur tous les soins dentaires",
								img: dentist_default
							},
							{
								t: "Radiologie",
								big: "-10%",
								s: "Sur tous les examens d'imagerie",
								img: radiology_default
							},
							{
								t: "Vaccins enfants",
								big: "Gratuit",
								s: "Pour les enfants de 0 à 5 ans",
								img: vaccine_default
							}
						].map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#rdv",
							className: "group relative block h-80 overflow-hidden rounded-3xl text-navy-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: o.img,
									alt: tr(o.t),
									loading: "lazy",
									className: "absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-x-0 bottom-0 p-7",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-semibold uppercase tracking-[0.2em] text-gold",
											children: tr(o.t)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 font-display text-5xl",
											children: tr(o.big)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 text-sm text-navy-foreground/80",
											children: tr(o.s)
										})
									]
								})
							]
						}, tr(o.t)))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-6 pt-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: tr("Simple et rapide") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-4xl text-navy md:text-5xl",
						children: tr("Votre parcours de soins")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-6 md:grid-cols-4",
					children: [
						{
							i: CalendarDays,
							t: "Prenez rendez-vous",
							d: "En ligne, par téléphone ou sur WhatsApp."
						},
						{
							i: Phone,
							t: "Confirmation",
							d: "Notre équipe vous rappelle pour fixer l'heure."
						},
						{
							i: Stethoscope,
							t: "Consultation",
							d: "Un spécialiste vous reçoit et vous examine."
						},
						{
							i: HeartHandshake,
							t: "Suivi",
							d: "Résultats, traitement et suivi personnalisé."
						}
					].map(({ i: I, t, d }, k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative rounded-3xl border bg-card p-7 transition hover:-translate-y-1 hover:shadow-luxe",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "absolute right-6 top-5 font-display text-5xl text-navy/10",
								children: ["0", k + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-12 w-12 place-items-center rounded-2xl bg-blue-soft text-navy",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-5 font-display text-xl text-navy",
								children: tr(t)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: tr(d)
							})
						]
					}, t))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "rdv",
				className: "relative overflow-hidden bg-blue-soft",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-green/15 blur-3xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-navy/10 blur-3xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1fr_1.3fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: tr("Prenez rendez-vous") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 font-display text-4xl text-navy md:text-5xl",
								children: tr("Un rendez-vous en quelques clics")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-muted-foreground",
								children: tr("Réservez votre consultation en ligne ; notre équipe vous rappelle pour confirmer.")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 space-y-3 text-navy",
								children: [
									"Rapide et simple",
									"Choix du spécialiste",
									"Confirmation par téléphone",
									"Modification possible"
								].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-brand-green" }),
										" ",
										tr(x)
									]
								}, x))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "tel:+237652467154",
									className: "flex items-center gap-3 rounded-2xl bg-card p-4 shadow-sm transition hover:shadow-luxe",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-navy-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
											className: "block text-navy",
											children: tr("Par téléphone")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "+237 652 467 154"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://wa.me/237686204678",
									target: "_blank",
									rel: "noreferrer",
									className: "flex items-center gap-3 rounded-2xl bg-card p-4 shadow-sm transition hover:shadow-luxe",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-green text-brand-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
											className: "block text-navy",
											children: "WhatsApp"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "+237 686 204 678"
										})]
									})]
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppointmentForm, {})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-6 py-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl text-navy md:text-5xl",
						children: tr("Ils nous font confiance")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: tr("Des centaines de patients nous font déjà confiance. Voici leurs témoignages.")
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "hidden items-center gap-2 rounded-lg border border-navy/30 px-4 py-2 text-xs font-semibold text-navy md:flex",
						children: [tr("Voir tous les avis"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-5 md:grid-cols-3",
					children: reviews.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border bg-card p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-12 w-12 place-items-center rounded-full bg-blue-soft font-bold text-navy",
								children: r.name[0]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-navy",
									children: r.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: tr("Yaoundé")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex",
									children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-star text-star" }, i))
								})
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 font-display text-lg leading-relaxed text-navy",
							children: tr(r.text)
						})]
					}, r.name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-7xl px-6 pb-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-center gap-6 rounded-[2rem] bg-navy-deep p-10 text-navy-foreground md:grid-cols-[auto_1fr_auto] md:p-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-16 w-16 place-items-center rounded-2xl bg-destructive text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-7 w-7" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl md:text-4xl",
							children: tr("Une urgence ? Nous sommes là 24h/24")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-navy-foreground/75",
							children: tr("Notre service d'urgence et de garde vous accueille jour et nuit, 7j/7.")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+237652467154",
							className: "inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-7 py-4 text-sm font-semibold text-brand-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " +237 652 467 154"]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-4xl px-6 pb-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: tr("Questions fréquentes") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-4xl text-navy md:text-5xl",
						children: tr("Vous avez des questions ?")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 space-y-3",
					children: [
						{
							q: "Quels sont vos horaires ?",
							a: "Les consultations ont lieu de 7h00 à 20h00. Les urgences sont ouvertes 24h/24 et 7j/7."
						},
						{
							q: "Comment prendre rendez-vous ?",
							a: "Remplissez le formulaire en ligne, appelez-nous ou écrivez-nous sur WhatsApp. Nous vous rappelons pour confirmer."
						},
						{
							q: "Les vaccins sont-ils gratuits pour les enfants ?",
							a: "Oui, les vaccins sont gratuits pour les enfants de 0 à 5 ans."
						},
						{
							q: "Où se trouve la polyclinique ?",
							a: "Au Carrefour TKC, Entrée Prodige, à 100 m du goudron, Biyem-Assi, Yaoundé."
						}
					].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "group rounded-2xl border bg-card p-6 open:shadow-luxe",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
							className: "flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy",
							children: [tr(f.q), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 shrink-0 transition group-open:rotate-90" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: tr(f.a)
						})]
					}, f.q))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-6 pb-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl text-navy md:text-5xl",
						children: tr("Nous trouver à Yaoundé")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: tr("Un accès facile, en plein cœur de la ville.")
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://maps.app.goo.gl/uvtwHxjVvaJjNvnE6?g_st=aw",
						target: "_blank",
						rel: "noreferrer",
						className: "hidden items-center gap-2 rounded-lg border border-navy/30 px-4 py-2 text-xs font-semibold text-navy md:flex",
						children: [tr("Obtenir l'itinéraire"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-5 lg:grid-cols-[2fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-xl border bg-background",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: solumed_direction_map_default,
							alt: tr("Plan d'accès à la Polyclinique Solumed depuis le Carrefour TKC, Biyem-Assi"),
							loading: "lazy",
							className: "h-auto w-full"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://maps.app.goo.gl/uvtwHxjVvaJjNvnE6?g_st=aw",
							target: "_blank",
							rel: "noreferrer",
							"aria-label": tr("Ouvrir la Polyclinique La Solumed dans Google Maps"),
							title: tr("Ouvrir dans Google Maps"),
							className: "absolute cursor-pointer",
							style: {
								left: "30.9%",
								top: "77.6%",
								width: "8.7%",
								height: "14.1%"
							}
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: [
							{
								i: MapPin,
								t: "Adresse",
								a: "Carrefour TKC, Entrée Prodige",
								b: "100m du goudron, Biyem-Assi, Yaoundé"
							},
							{
								i: Phone,
								t: "Téléphone",
								a: "+237 652 467 154 / +237 686 204 678",
								b: "Urgences 24h/24 — Consultations 7h00 - 20h00"
							},
							{
								i: MessageCircle,
								t: "WhatsApp",
								a: "+237 686 204 678",
								b: "Réponse rapide garantie"
							},
							{
								i: Mail,
								t: "Email",
								a: "contact@solumed.cm",
								b: "Nous vous répondons sous 24h"
							}
						].map(({ i: I, t, a, b }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 rounded-xl border bg-card p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-9 w-9 place-items-center rounded-lg bg-brand-green",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-4 w-4 text-navy-foreground" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-bold text-navy",
										children: tr(t)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-navy",
										children: a
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted-foreground",
										children: tr(b)
									})
								]
							})]
						}, t))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromoTicker, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function SpecialtyCard({ icon: I, t, d, slug, img }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/specialites/$slug",
		params: { slug },
		"aria-label": tr("Voir la page", "View page:") + " " + tr(t),
		className: "group relative block overflow-hidden rounded-3xl border bg-card transition hover:shadow-luxe",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-52 overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: img,
				alt: tr(t),
				loading: "lazy",
				className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative p-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute -top-7 left-7 grid h-14 w-14 place-items-center rounded-2xl bg-brand-green text-brand-foreground shadow-luxe",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-4 font-display text-2xl text-navy",
					children: tr(t)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: tr(d)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-green",
					children: [
						tr("En savoir plus", "Learn more"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow h-4 w-4" })
					]
				})
			]
		})]
	});
}
var slots = [
	"Matin",
	"Après-midi",
	"Soir"
];
function AppointmentForm() {
	const tr = useTr();
	const t = useT();
	const [slot, setSlot] = (0, import_react.useState)("Matin");
	const [sent, setSent] = (0, import_react.useState)(false);
	const inp = "w-full rounded-xl border border-input bg-background py-3 pl-11 pr-4 text-sm text-navy outline-hidden transition placeholder:text-muted-foreground focus:border-brand-green focus:ring-3 focus:ring-brand-green/20";
	const ico = "pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-[2rem] bg-card shadow-luxe ring-1 ring-border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-4 bg-navy px-8 py-6 text-navy-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-green text-brand-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-5 w-5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-2xl",
					children: tr("Demande de rendez-vous")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs text-navy-foreground/70",
					children: tr("Réponse de notre équipe sous 24h")
				})]
			})]
		}), sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-green/15 text-brand-green",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-8 w-8" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 font-display text-2xl text-navy",
					children: tr("Votre demande de rendez-vous a été envoyée !")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: tr("Notre équipe vous rappelle pour confirmer.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSent(false),
					className: "mt-6 rounded-full border border-navy/20 px-6 py-3 text-sm font-semibold text-navy",
					children: tr("Nouvelle demande")
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (e) => {
				e.preventDefault();
				setSent(true);
			},
			className: "grid gap-5 p-8 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nom complet",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: ico }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							placeholder: tr("Votre nom complet"),
							className: inp
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Numéro de téléphone",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: ico }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							type: "tel",
							placeholder: tr("+237 6XX XX XX XX"),
							className: inp
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Spécialité",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { className: ico }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							required: true,
							className: "w-full rounded-xl border border-input bg-background py-3 pl-11 pr-4 text-sm text-navy outline-hidden transition placeholder:text-muted-foreground focus:border-brand-green focus:ring-3 focus:ring-brand-green/20 appearance-none",
							defaultValue: "",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								disabled: true,
								children: tr("Choisissez une spécialité")
							}), specialties.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: s.slug,
								children: t(s.t)
							}, s.slug))]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Date souhaitée",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: ico }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							type: "date",
							className: inp
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-semibold text-navy",
						children: tr("Moment préféré")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 grid grid-cols-3 gap-2",
						children: slots.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSlot(x),
							"aria-pressed": slot === x,
							className: `inline-flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition ${slot === x ? "border-brand-green bg-brand-green/10 text-navy" : "border-input text-muted-foreground hover:border-navy/30"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), tr(x)]
						}, x))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block space-y-1 text-xs font-semibold text-navy sm:col-span-2",
					children: [tr("Message (facultatif)"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 3,
						placeholder: tr("Décrivez brièvement le motif de votre visite"),
						className: "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm font-normal text-navy outline-hidden transition placeholder:text-muted-foreground focus:border-brand-green focus:ring-3 focus:ring-brand-green/20"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "group inline-flex items-center justify-center gap-2 rounded-full bg-brand-green py-4 text-sm font-semibold text-brand-foreground shadow-luxe transition hover:bg-brand-green/90 sm:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4" }),
						" ",
						tr("Envoyer ma demande"),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "site-arrow h-4 w-4" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center justify-center gap-1 text-center text-xs text-muted-foreground sm:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3" }),
						" ",
						tr("Vos informations sont sécurisées et confidentielles.")
					]
				})
			]
		})]
	});
}
function Field({ label, children }) {
	const tr = useTr();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "text-xs font-semibold text-navy space-y-1 block",
		children: [
			tr(label),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-destructive",
				children: "*"
			}),
			children
		]
	});
}
//#endregion
export { Index as component };
