import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/nos-services-DZ-T-HCj.js
var clinic = {
	name: "Polyclinique Solumed",
	slogan: "Your health, our priority",
	phone1: "+237 652 487 154",
	phone2: "+237 686 204 678",
	whatsappUrl: "https://wa.me/237686204678",
	addressShort: "Carrefour TKC, Entrée Prodige, Biyem-Assi, Yaoundé",
	addressSteps: "Carrefour TKC, Entrée Prodige (100 m du goudron), Biyem-Assi"
};
var categories = [{
	id: "medico-techniques",
	label: "Nos services médico-techniques"
}, {
	id: "prestations-sante",
	label: "Nos prestations de santé"
}];
var services = [
	{
		slug: "radiologie",
		name: "Radiologie et imagerie médicale",
		category: "medico-techniques",
		icon: "ScanLine",
		description: "La radiologie et l’imagerie médicale contribuent à explorer certaines parties du corps et à aider le médecin dans son diagnostic. Radiographie conventionnelle et échographie sont mentionnées dans les services de la clinique.",
		image: "radiologie",
		imageAlt: "Médecin consultant des images médicales",
		badges: [],
		priceFrom: null,
		details: [
			"Radiographie conventionnelle",
			"Échographie",
			"Aide au diagnostic et au suivi médical"
		],
		sections: [{
			title: "Le rôle de l’imagerie",
			text: "La radiographie conventionnelle et l’échographie permettent d’explorer l’intérieur du corps sans intervention : elles aident le médecin à confirmer un diagnostic, à préciser une lésion et à suivre l’évolution d’un traitement."
		}, {
			title: "Comment se déroule l’examen ?",
			text: "Certains examens nécessitent une préparation ou une ordonnance médicale. Le personnel vous explique les consignes adaptées à votre examen (position, zone à explorer, durée)."
		}],
		practical: [
			"Radiographie et échographie annoncées tous les jours, 7j/7",
			"Ordonnance médicale éventuellement nécessaire selon l’examen",
			"Conditions de préparation précisées à la prise du rendez-vous",
			"Délais de résultats validés communiqués à l’accueil"
		]
	},
	{
		slug: "laboratoire-analyses-medicales",
		name: "Laboratoire d’analyses médicales",
		category: "medico-techniques",
		icon: "Microscope",
		description: "Le laboratoire réalise les analyses prescrites pour contribuer au dépistage, au diagnostic et au suivi médical. Les familles d’analyses et conditions de prélèvement seront détaillées selon le catalogue réel.",
		image: "laboratoire",
		imageAlt: "Technicien de laboratoire devant un microscope",
		badges: [],
		priceFrom: null,
		details: [
			"Analyses biologiques",
			"Bilans de santé",
			"Suivi des traitements"
		],
		sections: [
			{
				title: "Le rôle du laboratoire",
				text: "Le laboratoire participe aux bilans de santé, aux dépistages et au suivi des traitements : les résultats aident le médecin à confirmer un diagnostic et à adapter votre prise en charge."
			},
			{
				title: "Les analyses proposées",
				text: "Les analyses sont organisées par catégories — hématologie, biochimie, sérologie, analyses urinaires… — selon le catalogue réel du laboratoire. La liste complète est disponible à l’accueil."
			},
			{
				title: "Avant votre prélèvement",
				text: "Certaines analyses nécessitent d’être à jeun ou demandent des conditions de prélèvement particulières : le laboratoire vous indique les consignes à respecter."
			}
		],
		practical: [
			"Conditions de prélèvement expliquées avant chaque analyse",
			"Être à jeun éventuellement nécessaire selon l’analyse",
			"Modalités de récupération des résultats précisées au prélèvement"
		]
	},
	{
		slug: "pharmacie",
		name: "Pharmacie",
		category: "medico-techniques",
		icon: "Pill",
		description: "La pharmacie accompagne les patients dans l’accès aux médicaments et produits de santé, dans le respect des prescriptions et des règles de délivrance.",
		image: "pharmacie",
		imageAlt: "Pharmacien vérifiant des médicaments",
		badges: [],
		priceFrom: null,
		details: [
			"Médicaments sur ordonnance",
			"Produits de santé",
			"Conseils de prise"
		],
		sections: [{
			title: "Le service pharmaceutique",
			text: "La pharmacie délivre vos médicaments sur ordonnance et vous accompagne avec des conseils pour leur bonne utilisation (dose, horaires, durée, conservation)."
		}, {
			title: "Délivrance et disponibilité",
			text: "La disponibilité de certains médicaments peut varier : n’hésitez pas à contacter la pharmacie avant votre déplacement pour vérifier la disponibilité de votre traitement."
		}],
		practical: [
			"Délivrance dans le respect des prescriptions et des règles de délivrance",
			"Horaires de la pharmacie communiqués à l’accueil",
			"Disponibilité des médicaments à vérifier avant votre déplacement"
		]
	},
	{
		slug: "sante-maternelle-et-infantile",
		name: "Santé maternelle et infantile",
		category: "prestations-sante",
		icon: "HandHeart",
		tagline: "Suivi et accompagnement",
		description: "Un accompagnement complet de la mère et de l’enfant : consultations prénatales (CPN), suivi de grossesse, accompagnement de la mère et suivi du nourrisson et de l’enfant.",
		image: "maternel",
		imageAlt: "Professionnelle de santé accueillant une mère et son bébé",
		badges: [],
		priceFrom: null,
		details: [
			"Consultations prénatales (CPN)",
			"Suivi de grossesse",
			"Suivi du nourrisson et de l’enfant"
		]
	},
	{
		slug: "vaccinations-de-routine",
		name: "Vaccinations de routine",
		category: "prestations-sante",
		icon: "Syringe",
		tagline: "Prévention",
		description: "Les vaccinations du calendrier vaccinal pour protéger les enfants et les femmes enceintes, avec un suivi des rappels.",
		image: "vaccination",
		imageAlt: "Professionnelle de santé vaccinant un enfant",
		badges: [{
			label: "Gratuit",
			tone: "gratuit"
		}],
		priceFrom: null,
		details: [
			"Calendrier vaccinal",
			"Enfants et femmes enceintes",
			"Suivi des rappels"
		],
		freeNotice: "Gratuité : vaccins gratuits pour les enfants de 0 à 5 ans, dans le cadre du programme de vaccination en cours à la clinique. Les bénéficiaires et conditions exactes sont précisés à l’accueil."
	},
	{
		slug: "consultations-et-suivi-medical",
		name: "Consultations et suivi médical",
		category: "prestations-sante",
		icon: "Stethoscope",
		tagline: "Parcours patient",
		description: "Un accompagnement continu : accueil, consultation, orientation vers la spécialité adaptée, examens prescrits et suivi médical dans la durée.",
		image: "consultation",
		imageAlt: "Médecin réalisant une consultation avec un stéthoscope",
		badges: [],
		priceFrom: null,
		details: [
			"Accueil et consultation",
			"Orientation vers une spécialité",
			"Examens prescrits et suivi"
		]
	}
];
var promotions = [];
/** Une promotion est active si aucune date de fin n'est encore dépassée. */
function activePromotions(now = /* @__PURE__ */ new Date(), list = promotions) {
	return list.filter((p) => !p.expiresAt || new Date(p.expiresAt).getTime() >= now.getTime());
}
var steps = [
	{
		icon: "ListChecks",
		title: "Choisissez votre service",
		text: "Parcourez la liste ou cherchez le soin dont vous avez besoin."
	},
	{
		icon: "CalendarCheck",
		title: "Demandez un rendez-vous",
		text: "En ligne depuis la page Contact, ou par WhatsApp au +237 686 204 678."
	},
	{
		icon: "MapPin",
		title: "Venez à la clinique",
		text: "Carrefour TKC, Entrée Prodige (100 m du goudron), Biyem-Assi."
	}
];
function categoryLabel(id) {
	return categories.find((c) => c.id === id)?.label ?? "";
}
var $$splitComponentImporter = () => import("./nos-services-CGk7Yob9.mjs");
var TITLE = "Nos services médicaux | Polyclinique Solumed Yaoundé";
var DESCRIPTION = "Les services médico-techniques et prestations de santé de la Polyclinique Solumed à Yaoundé : imagerie, laboratoire, pharmacie, ORL, endocrinologie, neurologie, neurochirurgie, santé maternelle, vaccinations et consultations.";
var Route = createFileRoute("/nos-services")({
	validateSearch: (search) => {
		const rawCat = search["categorie"];
		const rawQ = search["q"];
		return {
			categorie: typeof rawCat === "string" && rawCat.trim() ? rawCat.trim() : void 0,
			q: typeof rawQ === "string" && rawQ.trim() ? rawQ : void 0
		};
	},
	head: () => ({
		meta: [
			{ title: TITLE },
			{
				name: "description",
				content: DESCRIPTION
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:title",
				content: TITLE
			},
			{
				property: "og:description",
				content: DESCRIPTION
			},
			{
				property: "og:url",
				content: "/nos-services"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				name: "twitter:title",
				content: TITLE
			},
			{
				name: "twitter:description",
				content: DESCRIPTION
			}
		],
		links: [{
			rel: "canonical",
			href: "/nos-services"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "MedicalClinic",
				name: clinic.name,
				slogan: clinic.slogan,
				description: DESCRIPTION,
				url: "/nos-services",
				telephone: [clinic.phone1, clinic.phone2],
				address: {
					"@type": "PostalAddress",
					streetAddress: "Carrefour TKC, Entrée Prodige, Biyem-Assi",
					addressLocality: "Yaoundé",
					addressCountry: "CM"
				},
				availableService: services.map((s) => ({
					"@type": "MedicalProcedure",
					name: s.name,
					procedureType: categoryLabelFor(s.category)
				}))
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
function categoryLabelFor(id) {
	return categories.find((c) => c.id === id)?.label ?? "";
}
//#endregion
export { clinic as a, categoryLabel as i, activePromotions as n, services as o, categories as r, steps as s, Route as t };
