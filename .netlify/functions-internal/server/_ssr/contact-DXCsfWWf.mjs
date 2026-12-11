import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { o as useT } from "./button-BUSi-eu9.mjs";
import { $ as CircleCheck, A as MapPin, S as Plus, Y as Clock, _ as ShieldCheck, h as Siren, it as CalendarClock, k as MessageCircle, rt as CalendarDays, v as Send, w as Phone } from "../_libs/lucide-react.mjs";
import { n as SiteLayout, t as Breadcrumb } from "./Layout-CjWSpnYh.mjs";
import { t as MapIllustration } from "./MapIllustration-DeVEvIj4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-DXCsfWWf.js
var import_jsx_runtime = require_jsx_runtime();
function MapitalBadge({ light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `inline-flex items-center gap-2 text-xs ${light ? "text-background/80" : "text-muted-foreground"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-6 w-6 place-items-center rounded bg-navy text-[10px] font-extrabold text-background",
				children: "M"
			}),
			"Powered by ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `font-bold ${light ? "text-background" : "text-navy"}`,
				children: "Mapital"
			})
		]
	});
}
var clinique_hero_default = "/assets/clinique-hero-CtsHEd_S.jpg";
var infirmiere_default = "/assets/infirmiere-DvCMgU34.png";
var input = "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring";
var label = "mb-1 block text-xs font-semibold text-navy";
var faqs = [
	["Comment prendre un rendez-vous ?", "How do I book an appointment?"],
	["Acceptez-vous les assurances ?", "Do you accept insurance?"],
	["Quels sont vos horaires ?", "What are your opening hours?"],
	["Les vaccinations sont-elles vraiment gratuites ?", "Are vaccinations really free?"],
	["Comment s'y rendre depuis le centre-ville ?", "How do I get there from the city centre?"]
];
function ContactPage() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: clinique_hero_default,
					alt: "Polyclinique La Solumed, Yaoundé",
					width: 1600,
					height: 900,
					className: "absolute inset-0 h-full w-full object-cover object-[center_20%]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-hero-overlay" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto max-w-7xl px-5 py-16 md:py-28 text-background",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { current: "Contact" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-6 text-4xl font-extrabold md:text-5xl",
							children: t("Contactez-nous", "Contact us")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-lg font-medium",
							children: t("Notre équipe vous répond rapidement.", "Our team replies quickly.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [
								[Phone, t("Appeler", "Call")],
								[MessageCircle, "WhatsApp"],
								[CalendarDays, t("RDV", "Appointment")]
							].map(([I, t]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#",
								className: "flex min-w-32 items-center justify-center gap-2 rounded-md border border-background/80 px-5 py-2.5 text-sm font-semibold hover:bg-background/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-4 w-4" }), t]
							}, t))
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_380px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-bold text-navy",
					children: t("Envoyez-nous un message", "Send us a message")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-5 space-y-4",
					onSubmit: (e) => e.preventDefault(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: label,
							children: t("Nom complet *", "Full name *")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: input,
							placeholder: t("Votre nom complet", "Your full name")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: label,
								children: t("Téléphone *", "Phone *")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: input,
								placeholder: "+237 6XX XXX XXX"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: label,
								children: t("Email (optionnel)", "Email (optional)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: input,
								placeholder: t("votre@email.com", "your@email.com")
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: label,
							children: t("Service concerné *", "Related service *")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: input,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t("Sélectionnez un service", "Select a service") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t("Médecine générale", "General medicine") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t("Pédiatrie", "Paediatrics") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t("Gynécologie", "Gynaecology") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t("Dentisterie", "Dentistry") })
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: label,
							children: t("Objet du message *", "Subject *")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: input,
							placeholder: t("Ex : Demande de rendez-vous", "E.g. Appointment request")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: label,
							children: t("Message *", "Message *")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 5,
							className: input,
							placeholder: t("Votre message ici...", "Your message here...")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "flex w-full items-center justify-center gap-2 rounded-md bg-brand py-3 text-sm font-semibold text-brand-foreground hover:opacity-90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), t("Envoyer le message", "Send message")]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-lg bg-accent/50 p-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-accent-foreground",
							children: t("Ou contactez-nous directement sur WhatsApp", "Or contact us directly on WhatsApp")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#",
							className: "mx-auto mt-3 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), t("Discuter sur WhatsApp", "Chat on WhatsApp")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: t("Réponse rapide pendant nos horaires d'ouverture", "Quick reply during our opening hours")
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg bg-surface p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-bold text-navy",
						children: t("Nos coordonnées", "Our contact details")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-5 space-y-5 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								icon: MapPin,
								title: t("Adresse", "Address"),
								children: "Carrefour TKC, Entrée Prodige, 100m du pouvoir, Biyem-Assi, Yaoundé"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Info$1, {
								icon: Phone,
								title: t("Téléphone", "Phone"),
								children: [
									"+237 652 487 154",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"+237 686 204 678"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								icon: MessageCircle,
								title: "WhatsApp",
								children: "+237 686 204 678"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Info$1, {
								icon: Clock,
								title: t("Horaires", "Opening hours"),
								children: [
									t("Urgences 24h/24", "Emergencies 24/7"),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									t("Consultations 7h–20h", "Consultations 7am–8pm")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								icon: Siren,
								title: t("Services urgents (24h/24)", "Emergency services (24/7)"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-1 space-y-1",
									children: [
										["Urgences médicales", "Medical emergencies"],
										["Urgences chirurgicales", "Surgical emergencies"],
										["Maternité / Accouchement", "Maternity / Childbirth"],
										["Pédiatrie d'urgence", "Paediatric emergencies"],
										["Traumatologie", "Traumatology"],
										["Réanimation", "Intensive care"]
									].map(([fr, en]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-navy" }), t(fr, en)]
									}, fr))
								})
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden rounded-lg bg-surface p-6 pr-36",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-bold text-navy",
							children: t("Une question ?", "Any questions?")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: t("Notre équipe est là pour vous aider.", "Our team is here to help.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapitalBadge, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: infirmiere_default,
							alt: t("Infirmière Solumed", "Solumed nurse"),
							loading: "lazy",
							width: 768,
							height: 1024,
							className: "absolute bottom-0 right-2 h-40 w-auto"
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-5 py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-bold text-navy",
				children: t("Horaires, garde et coordonnées", "Hours, on-call care and contact details")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 overflow-hidden rounded-2xl bg-navy text-background shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-center gap-3 bg-brand-green px-6 py-4 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base font-bold sm:text-lg",
						children: t("Accueil et garde : 24 h/24, 7 j/7", "Reception and on-call care: 24/7, 7 days a week")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 px-6 py-6 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "flex items-center gap-2 font-display text-lg font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-5 text-brand-green" }), t("Horaires spécialisés", "Specialty hours")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2 text-sm text-background/90",
							children: [
								["Radiographie / Échographie", "tous les jours, 7 j/7"],
								["Pédiatrie – Néonatologie", "tous les jours, 7 j/7"],
								["Gynécologie", "tous les jours"],
								["Urologie", "mercredi et vendredi"],
								["Traumatologie", "lundi, jeudi et samedi"],
								["Cardiologie", "vendredi et autres jours sur rendez-vous"],
								["Endocrinologie / Diabétologie", "samedi et autres jours sur rendez-vous dès 15 h"]
							].map(([name, when]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex flex-wrap items-baseline gap-x-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold",
									children: [name, " :"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-background/80",
									children: when
								})]
							}, name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs leading-relaxed text-background/70",
							children: t("La disponibilité d’un spécialiste suit son planning : une demande de rendez-vous permet de vérifier le créneau.", "A specialist’s availability follows their own schedule: an appointment request lets us confirm the slot.")
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+237652467154",
								className: "flex items-center gap-3 rounded-xl bg-background/10 px-4 py-3 transition hover:bg-background/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-5 shrink-0 text-brand-green" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-background/70",
									children: t("Téléphone", "Phone")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: "+237 652 467 154"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://wa.me/237686720678",
								target: "_blank",
								rel: "noreferrer",
								className: "flex items-center gap-3 rounded-xl bg-background/10 px-4 py-3 transition hover:bg-background/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-5 shrink-0 text-brand-green" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-background/70",
									children: "WhatsApp"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: "+237 686 720 678"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 rounded-xl bg-background/10 px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 size-5 shrink-0 text-brand-green" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-background/90",
									children: t("Yaoundé, Carrefour TKC, entrée Prodige, à 100 m du goudron, en face de l’Hôtel Pascalia", "Yaoundé, Carrefour TKC, Prodige entrance, 100 m from the tarmac road, opposite Hôtel Pascalia")
								})]
							})
						]
					})]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-5 pb-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-bold text-navy",
				children: t("Comment nous trouver ?", "How to find us")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapIllustration, {})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-5 pb-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-bold text-navy",
				children: t("Questions fréquentes", "Frequently asked questions")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 divide-y divide-border border-y border-border",
				children: faqs.map(([fr, en], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "group py-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
						className: "flex cursor-pointer list-none items-center justify-between text-sm font-medium text-navy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-3 font-bold",
							children: i + 1
						}), t(fr, en)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 transition group-open:rotate-45" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 pl-6 text-sm text-muted-foreground",
						children: t("Contactez notre accueil au +237 652 487 154 ou par WhatsApp pour plus d'informations.", "Contact our reception on +237 652 487 154 or via WhatsApp for more information.")
					})]
				}, fr))
			})]
		})
	] });
}
function Info$1({ icon: I, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "mt-0.5 h-5 w-5 shrink-0 text-navy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-bold text-navy",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-muted-foreground",
			children
		})] })]
	});
}
var SplitComponent = ContactPage;
//#endregion
export { SplitComponent as component };
