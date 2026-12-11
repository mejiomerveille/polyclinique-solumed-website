import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as HeartPulse, C as Pill, G as Eye, U as FlaskConical, ct as Bone, g as ShieldPlus, m as Smile, q as Droplets, ut as Baby, x as ScanLine, z as Heart } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/nos-equipements-NcPNdbnq.js
var neonatologie_default = "/assets/neonatologie-urmBnMBN.jpg";
var gynecologie_default = "/assets/gynecologie-h_WLNBF3.jpg";
var imagerie_default = "/assets/imagerie-BeczOdLN.jpg";
var laboratoire_default = "/assets/laboratoire-D9FZ0IMM.jpg";
var dentisterie_default = "/assets/dentisterie-CZr7hiHH.jpg";
var ophtalmologie_default = "/assets/ophtalmologie-D6z41JMJ.jpg";
var cardiologie_default = "/assets/cardiologie-C3MwaDrD.jpg";
var traumatologie_default = "/assets/traumatologie-DI2Jwi94.jpg";
var urologie_default = "/assets/urologie-B1HpA7jp.jpg";
var pharmacie_default = "/assets/pharmacie-BpQJY92F.jpg";
var transversaux_default = "/assets/transversaux-BJprBO1X.jpg";
var i = (fr, en) => ({
	fr,
	en
});
var equipmentCategories = [
	{
		id: "neonatologie",
		image: neonatologie_default,
		label: i("Néonatologie et pédiatrie", "Neonatology & paediatrics"),
		icon: Baby,
		items: [
			i("Couveuses néonatales", "Neonatal incubators"),
			i("Moniteurs multiparamétriques", "Multiparameter monitors"),
			i("Appareil de photothérapie néonatale", "Neonatal phototherapy unit"),
			i("Oxymètre de pouls", "Pulse oximeter"),
			i("Toises pédiatriques", "Paediatric height measures"),
			i("Stéthoscopes pédiatriques", "Paediatric stethoscopes")
		]
	},
	{
		id: "gynecologie",
		image: gynecologie_default,
		label: i("Gynécologie et santé maternelle", "Gynaecology & maternal health"),
		icon: Heart,
		items: [
			i("Table d’examen gynécologique", "Gynaecological examination table"),
			i("Échographe", "Ultrasound scanner"),
			i("Sonde échographique gynécologique", "Gynaecological ultrasound probe"),
			i("Doppler fœtal", "Fetal Doppler"),
			i("Tensiomètre", "Blood pressure monitor"),
			i("Stéthoscope", "Stethoscope"),
			i("Pèse-personne", "Weighing scale"),
			i("Matériel de suivi prénatal", "Prenatal monitoring equipment")
		]
	},
	{
		id: "imagerie",
		image: imagerie_default,
		label: i("Radiologie et imagerie médicale", "Radiology & medical imaging"),
		icon: ScanLine,
		items: [
			i("Appareil de radiographie conventionnelle", "Conventional X-ray unit"),
			i("Générateur de rayons X", "X-ray generator"),
			i("Table radiologique", "Radiology table"),
			i("Détecteur numérique ou cassette radiographique", "Digital detector or X-ray cassette"),
			i("Console d’acquisition et de traitement des images", "Image acquisition and processing console"),
			i("Poste informatique de visualisation", "Image viewing workstation"),
			i("Tabliers plombés et protections radiologiques", "Lead aprons and radiation protection"),
			i("Négatoscope, si utilisé", "X-ray film viewer, if used")
		]
	},
	{
		id: "laboratoire",
		image: laboratoire_default,
		label: i("Laboratoire d’analyses médicales", "Medical laboratory"),
		icon: FlaskConical,
		items: [
			i("Microscope optique", "Optical microscope"),
			i("Centrifugeuse", "Centrifuge"),
			i("Automate d’hématologie", "Haematology analyser"),
			i("Automate de biochimie", "Biochemistry analyser"),
			i("Réfrigérateur de laboratoire", "Laboratory refrigerator"),
			i("Micropipettes", "Micropipettes"),
			i("Bain-marie", "Water bath"),
			i("Agitateur de laboratoire", "Laboratory shaker"),
			i("Glucomètre", "Glucometer"),
			i("Matériel de prélèvement sanguin", "Blood sampling equipment"),
			i("Tubes et consommables de laboratoire", "Laboratory tubes and consumables")
		]
	},
	{
		id: "dentisterie",
		image: dentisterie_default,
		label: i("Odontostomatologie", "Dentistry & oral health"),
		icon: Smile,
		items: [
			i("Fauteuil dentaire", "Dental chair"),
			i("Unité de soins dentaires", "Dental treatment unit"),
			i("Détartreur ultrasonique", "Ultrasonic scaler"),
			i("Lampe à photopolymériser", "Curing light"),
			i("Compresseur dentaire", "Dental compressor"),
			i("Système d’aspiration salivaire ou chirurgicale", "Saliva or surgical suction system"),
			i("Instruments d’extraction dentaire", "Dental extraction instruments"),
			i("Turbine et contre-angle", "Turbine and contra-angle handpiece"),
			i("Autoclave de stérilisation", "Sterilisation autoclave"),
			i("Matériel de radiographie dentaire, si disponible", "Dental X-ray equipment, if available")
		]
	},
	{
		id: "ophtalmologie",
		image: ophtalmologie_default,
		label: i("Ophtalmologie", "Ophthalmology"),
		icon: Eye,
		items: [
			i("Lampe à fente", "Slit lamp"),
			i("Autoréfractomètre", "Autorefractometer"),
			i("Tonomètre", "Tonometer"),
			i("Ophtalmoscope", "Ophthalmoscope"),
			i("Rétinoscope", "Retinoscope"),
			i("Échelle d’acuité visuelle", "Visual acuity chart"),
			i("Matériel de gonioscopie", "Gonioscopy equipment"),
			i("Lentilles d’examen du fond d’œil", "Fundus examination lenses")
		]
	},
	{
		id: "cardiologie",
		image: cardiologie_default,
		label: i("Cardiologie et médecine générale", "Cardiology & general medicine"),
		icon: HeartPulse,
		items: [
			i("Électrocardiographe (ECG)", "Electrocardiograph (ECG)"),
			i("Tensiomètres électroniques et manuels", "Electronic and manual blood pressure monitors"),
			i("Stéthoscopes", "Stethoscopes"),
			i("Oxymètres de pouls", "Pulse oximeters"),
			i("Thermomètres médicaux", "Medical thermometers"),
			i("Moniteurs multiparamétriques", "Multiparameter monitors"),
			i("Balance médicale", "Medical scale"),
			i("Toise médicale", "Medical height measure")
		]
	},
	{
		id: "traumatologie",
		image: traumatologie_default,
		label: i("Traumatologie et orthopédie", "Traumatology & orthopaedics"),
		icon: Bone,
		items: [
			i("Tables d’examen", "Examination tables"),
			i("Attelles et matériel d’immobilisation", "Splints and immobilisation equipment"),
			i("Bandes et matériel de contention", "Bandages and compression equipment"),
			i("Cannes anglaises et béquilles", "Forearm crutches and crutches"),
			i("Fauteuil roulant", "Wheelchair"),
			i("Déambulateur", "Walker"),
			i("Matériel de petite chirurgie, selon les actes pratiqués", "Minor surgery equipment, depending on procedures performed")
		]
	},
	{
		id: "urologie",
		image: urologie_default,
		label: i("Urologie", "Urology"),
		icon: Droplets,
		items: [
			i("Échographe avec sonde adaptée", "Ultrasound scanner with suitable probe"),
			i("Matériel de sondage urinaire", "Urinary catheterisation equipment"),
			i("Débitmètre urinaire, si disponible", "Uroflowmeter, if available"),
			i("Matériel de cystoscopie, si cette activité est pratiquée", "Cystoscopy equipment, if this procedure is performed"),
			i("Tables d’examen", "Examination tables")
		]
	},
	{
		id: "pharmacie",
		image: pharmacie_default,
		label: i("Pharmacie", "Pharmacy"),
		icon: Pill,
		items: [
			i("Rayonnages pharmaceutiques", "Pharmaceutical shelving"),
			i("Réfrigérateur médical", "Medical refrigerator"),
			i("Thermomètre de surveillance de température", "Temperature monitoring thermometer"),
			i("Comptoir de dispensation", "Dispensing counter"),
			i("Armoires de stockage sécurisées", "Secure storage cabinets"),
			i("Ordinateur et logiciel de gestion des stocks", "Computer and stock management software")
		]
	},
	{
		id: "transversaux",
		image: transversaux_default,
		label: i("Équipements transversaux", "Shared equipment"),
		icon: ShieldPlus,
		items: [
			i("Lits médicalisés", "Medical beds"),
			i("Brancards", "Stretchers"),
			i("Fauteuils roulants", "Wheelchairs"),
			i("Chariots de soins", "Care trolleys"),
			i("Paravents médicaux", "Medical privacy screens"),
			i("Bouteilles ou concentrateurs d’oxygène", "Oxygen cylinders or concentrators"),
			i("Aspirateurs médicaux", "Medical suction units"),
			i("Défibrillateur", "Defibrillator"),
			i("Ballons de ventilation manuelle (BAVU)", "Manual resuscitation bags (BVM)"),
			i("Trousse d’urgence", "Emergency kit"),
			i("Autoclaves", "Autoclaves"),
			i("Bacs de décontamination", "Decontamination tubs"),
			i("Matériel de désinfection", "Disinfection equipment"),
			i("Poubelles adaptées aux déchets biomédicaux", "Biomedical waste bins"),
			i("Boîtes de sécurité pour objets piquants et coupants", "Sharps disposal containers")
		]
	}
];
function parseEquipmentCategory(value) {
	return equipmentCategories.find(({ id }) => id === value)?.id;
}
var equipmentCount = equipmentCategories.reduce((n, c) => n + c.items.length, 0);
var $$splitComponentImporter = () => import("./nos-equipements-DarRlcSm.mjs");
var title = "Nos équipements | Polyclinique Solumed Yaoundé";
var description = "Découvrez les équipements de la Polyclinique Solumed à Yaoundé : néonatologie, gynécologie, imagerie, laboratoire, dentisterie, ophtalmologie, cardiologie, urologie, pharmacie et plus.";
var Route = createFileRoute("/nos-equipements")({
	validateSearch: (search) => search["categorie"] === void 0 ? {} : (() => {
		const c = parseEquipmentCategory(search["categorie"]);
		return c ? { categorie: c } : {};
	})(),
	head: () => ({ meta: [
		{ title },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: title
		},
		{
			property: "og:description",
			content: description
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
//#endregion
export { equipmentCategories as n, equipmentCount as r, Route as t };
