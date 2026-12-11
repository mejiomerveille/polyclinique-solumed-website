import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { i as pick, o as useT } from "./button-BUSi-eu9.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as CircleCheck, D as Microscope, L as Info, c as TriangleAlert, d as Stethoscope, k as MessageCircle, lt as BadgeCheck, pt as ArrowRight, rt as CalendarDays, tt as ChevronDown, w as Phone } from "../_libs/lucide-react.mjs";
import { n as SiteLayout } from "./Layout-CjWSpnYh.mjs";
import { n as getSpecialty, r as specialtyCatalog } from "./specialty-catalog-DE8o2aSr.mjs";
import { t as Route } from "./specialites._slug-GwP8yhez.mjs";
import { t as NotFoundSpecialty } from "./specialites._slug-D9yBfPx0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/specialites._slug-81YhUNlA.js
var import_jsx_runtime = require_jsx_runtime();
var specialtyDetails = {
	pediatrie: {
		definition: l("La pédiatrie est la spécialité consacrée à la santé des nourrissons, des enfants et des adolescents. Elle accompagne leur croissance, leur développement et la prise en charge des maladies de l'enfance.", "Paediatrics is the specialty dedicated to the health of infants, children and adolescents. It supports their growth, development and the treatment of childhood illnesses."),
		whenToConsult: llist([
			"fièvre, toux persistante, difficultés respiratoires",
			"troubles digestifs, douleurs, éruption cutanée",
			"perte d'appétit, fatigue inhabituelle ou changement de comportement",
			"visites de suivi et conseils de prévention"
		], "fever, persistent cough, breathing difficulties", "digestive problems, pain, skin rash", "loss of appetite, unusual tiredness or behaviour change", "follow-up visits and preventive advice"),
		benefits: llist([
			"surveiller la croissance et le développement",
			"repérer précocement des problèmes de santé",
			"recevoir des conseils adaptés à l'âge de l'enfant",
			"organiser un suivi lorsque cela est nécessaire"
		], "monitor growth and development", "detect health problems early", "get advice suited to your child's age", "arrange follow-up when needed"),
		evaluations: llist([
			"consultation pédiatrique",
			"mesure du poids, de la taille et du périmètre crânien",
			"évaluation du développement",
			"examen clinique",
			"orientation vers des analyses ou examens complémentaires selon les symptômes et l'avis du médecin"
		], "paediatric consultation", "measurement of weight, height and head circumference", "development assessment", "clinical examination", "referral for laboratory tests or further exams depending on symptoms and the doctor's advice"),
		practical: llist([
			"Public cible : nourrissons, enfants et adolescents",
			"Service annoncé tous les jours, 7j/7",
			"L'accueil général de la clinique est assuré 24h/24, 7j/7"
		], "For: infants, children and adolescents", "Service announced every day, 7 days a week", "The clinic's general reception is open 24/7, 7 days a week"),
		faq: [
			faq("À partir de quel âge mon enfant peut-il être suivi ?", "Dès la naissance : le suivi pédiatrique accompagne le nourrisson, l'enfant et l'adolescent.", "From what age can my child be followed?", "From birth: paediatric follow-up supports infants, children and teenagers."),
			faq("Les vaccins sont-ils gratuits ?", "Oui, les vaccins sont gratuits pour les enfants de 0 à 5 ans à La Solumed.", "Are vaccines free?", "Yes, vaccines are free for children aged 0 to 5 at La Solumed."),
			faq("Faut-il un rendez-vous pour une urgence pédiatrique ?", "Non : en cas d'urgence, présentez-vous directement à l'accueil, disponible 24h/24.", "Do we need an appointment for a paediatric emergency?", "No: in an emergency, go straight to reception, open 24/7.")
		]
	},
	neonatologie: {
		definition: l("La néonatologie prend en charge les nouveau-nés, en particulier les bébés prématurés, de faible poids ou nécessitant une surveillance médicale particulière après la naissance.", "Neonatology cares for newborns, especially premature, low-weight or medically fragile babies after birth."),
		whenToConsult: llist([
			"naissance prématurée",
			"difficulté à téter, jaunisse",
			"fièvre ou température anormalement basse",
			"respiration difficile, somnolence inhabituelle, faible prise de poids",
			"tout signe inquiétant chez un nouveau-né"
		], "premature birth", "difficulty feeding, jaundice", "fever or abnormally low temperature", "breathing difficulty, unusual sleepiness, poor weight gain", "any worrying sign in a newborn"),
		benefits: llist([
			"évaluer l'adaptation du bébé à la vie extra-utérine",
			"surveiller ses fonctions vitales, son alimentation, sa température et sa croissance",
			"accompagner les parents dans les premiers soins"
		], "assess the baby's adaptation to life outside the womb", "monitor vital functions, feeding, temperature and growth", "support parents with first care"),
		evaluations: llist([
			"examen clinique du nouveau-né",
			"surveillance du poids, de la température, de la respiration et de l'alimentation",
			"suivi de la jaunisse",
			"surveillance adaptée à l'état du bébé",
			"les examens biologiques ou techniques sont décidés par l'équipe médicale"
		], "newborn clinical examination", "monitoring of weight, temperature, breathing and feeding", "jaundice follow-up", "monitoring tailored to the baby's condition", "laboratory or technical tests are decided by the medical team"),
		practical: llist(["Seuls les équipements et niveaux de soins réellement disponibles dans l'unité sont annoncés", "Les situations nécessitant un plateau technique supérieur font l'objet d'une orientation adaptée"], "Only equipment and care levels actually available in the unit are announced", "Cases needing a higher level of care are referred appropriately"),
		faq: [
			faq("Mon bébé est prématuré : pouvez-vous le prendre en charge ?", "L'unité accueille les nouveau-nés nécessitant une surveillance ; les cas très complexes sont orientés selon l'état du bébé.", "My baby is premature: can you care for him?", "The unit welcomes newborns needing monitoring; very complex cases are referred depending on the baby's condition."),
			faq("Comment surveiller la jaunisse ?", "L'équipe contrôle la couleur de la peau et, si nécessaire, prescrit un dosage de la bilirubine.", "How is jaundice monitored?", "The team checks skin colour and, if needed, orders a bilirubin test."),
			faq("Les parents peuvent-ils rester avec le bébé ?", "Oui, l'équipe accompagne les parents dans les premiers soins et encourage le lien avec le bébé.", "Can parents stay with the baby?", "Yes, the team supports parents with first care and encourages bonding.")
		]
	},
	gynecologie: {
		definition: l("La gynécologie est dédiée à la santé de l'appareil reproducteur féminin et au suivi de la santé de la femme à différents âges de la vie.", "Gynaecology is dedicated to female reproductive health and women's health at every stage of life."),
		whenToConsult: llist([
			"douleurs pelviennes, règles douloureuses ou irrégulières",
			"saignements inhabituels, pertes vaginales anormales",
			"démangeaisons, douleurs pendant les rapports",
			"difficultés liées à la fertilité, contraception",
			"suivi gynécologique ou symptômes liés à la ménopause",
			"une grossesse relève également d'un suivi prénatal adapté"
		], "pelvic pain, painful or irregular periods", "unusual bleeding, abnormal discharge", "itching, pain during intercourse", "fertility difficulties, contraception", "gynaecological follow-up or menopause symptoms", "pregnancy also requires proper antenatal care"),
		benefits: llist([
			"faire le point sur les symptômes, l'histoire médicale et les besoins de la patiente",
			"dépister certaines affections",
			"proposer une prévention, un traitement ou un suivi personnalisé"
		], "review symptoms, medical history and needs", "screen certain conditions", "offer prevention, treatment or personalised follow-up"),
		evaluations: llist([
			"consultation gynécologique et examen clinique selon consentement et indication",
			"frottis cervico-utérin si indiqué et disponible",
			"prélèvements vaginaux ou cervicaux",
			"bilan sanguin pouvant inclure groupe sanguin/Rhésus, hémoglobine/PCV et dépistages selon prescription",
			"échographie pelvienne ou obstétricale selon indication et disponibilité"
		], "gynaecological consultation and clinical exam with consent and as indicated", "cervical smear if indicated and available", "vaginal or cervical samples", "blood tests possibly including blood group/Rh, haemoglobin/PCV and screenings as prescribed", "pelvic or obstetric ultrasound as indicated and available"),
		practical: llist(["Le parcours CPN est présenté séparément : première consultation avec le gynécologue, puis suivi régulier avec la sage-femme selon l'organisation de la clinique", "L'intimité, le consentement et la confidentialité sont respectés à chaque étape"], "The antenatal pathway is presented separately: first consultation with the gynaecologist, then regular follow-up with the midwife per clinic organisation", "Intimacy, consent and confidentiality are respected at every step"),
		faq: [
			faq("À quoi sert le frottis ?", "Il permet de dépister précocement des anomalies du col de l'utérus ; il est réalisé si indiqué et disponible.", "What is a smear test for?", "It screens for early cervical abnormalities; it is done if indicated and available."),
			faq("Comment se déroule le suivi de grossesse ?", "Une première consultation avec le gynécologue, puis un suivi régulier avec la sage-femme (CPN).", "How does pregnancy follow-up work?", "A first consultation with the gynaecologist, then regular follow-up with the midwife (ANC)."),
			faq("Puis-je demander une médecin femme ?", "Vous pouvez exprimer cette préférence à l'accueil ; nous nous efforçons de la respecter selon l'organisation du service.", "Can I ask for a female doctor?", "You can share this preference with reception; we do our best to accommodate it depending on the service.")
		]
	},
	"medecine-generale": {
		definition: l("La médecine générale est souvent le premier point de contact avec un professionnel de santé. Elle prend en charge les problèmes courants, la prévention, les bilans de santé et l'orientation vers un spécialiste si nécessaire.", "General medicine is usually the first point of contact with a health professional. It handles common problems, prevention, check-ups and referral to a specialist when needed."),
		whenToConsult: llist([
			"fièvre, douleurs, fatigue persistante",
			"toux, troubles digestifs, maux de tête",
			"malaise, symptômes inhabituels",
			"besoin d'un bilan de santé ou d'un avis médical"
		], "fever, pain, persistent tiredness", "cough, digestive problems, headaches", "feeling unwell, unusual symptoms", "need for a health check or medical advice"),
		benefits: llist([
			"première évaluation globale",
			"recherche des causes possibles des symptômes",
			"prise en charge des problèmes courants",
			"prévention et coordination du parcours de soins"
		], "a first overall assessment", "looking for possible causes of symptoms", "treatment of common problems", "prevention and care coordination"),
		evaluations: llist([
			"interrogatoire et examen clinique",
			"mesure de la tension artérielle, du poids et de la température",
			"prescription éventuelle d'analyses sanguines et urinaires",
			"orientation vers radiologie, imagerie ou spécialiste selon les besoins"
		], "interview and clinical examination", "blood pressure, weight and temperature measurement", "possible prescription of blood and urine tests", "referral to radiology, imaging or a specialist as needed"),
		practical: llist(["L'accueil général de la clinique est assuré 24h/24, 7j/7", "Consultations de 7h00 à 20h00"], "The clinic's general reception is open 24/7", "Consultations from 7:00 am to 8:00 pm"),
		faq: [
			faq("Le médecin généraliste peut-il m'orienter vers un spécialiste ?", "Oui : après l'examen, il vous oriente vers la spécialité adaptée à votre situation.", "Can the GP refer me to a specialist?", "Yes: after the examination, they refer you to the right specialty."),
			faq("Proposez-vous des bilans de santé ?", "Oui, des bilans de santé et visites pré-emploi sont réalisés sur rendez-vous.", "Do you offer health checks?", "Yes, health checks and pre-employment visits are done by appointment."),
			faq("Que faire en cas de fièvre élevée la nuit ?", "Présentez-vous à l'accueil des urgences, ouvert 24h/24, 7j/7.", "What if I have a high fever at night?", "Go to the emergency reception, open 24/7.")
		]
	},
	"chirurgie-generale": {
		definition: l("La chirurgie générale évalue et traite certaines affections pouvant nécessiter une intervention chirurgicale, ainsi que le suivi avant et après une intervention.", "General surgery assesses and treats conditions that may require surgery, plus care before and after an operation."),
		whenToConsult: llist([
			"hernie ou masse abdominale",
			"douleurs abdominales nécessitant une évaluation",
			"plaie, abcès, problème de cicatrisation",
			"lorsqu'un médecin recommande un avis chirurgical"
		], "hernia or abdominal mass", "abdominal pain needing assessment", "wound, abscess, healing problem", "when a doctor recommends a surgical opinion"),
		urgent: l("En cas de douleur intense, hémorragie ou détresse, se rendre directement aux urgences.", "In case of intense pain, bleeding or distress, go straight to the emergency department."),
		benefits: llist([
			"évaluer la situation",
			"déterminer si une intervention est nécessaire",
			"expliquer les options, les risques et les étapes de la prise en charge",
			"organiser le suivi"
		], "assess the situation", "determine whether surgery is needed", "explain options, risks and care steps", "arrange follow-up"),
		evaluations: llist([
			"consultation et examen clinique",
			"évaluation préopératoire",
			"prescription éventuelle d'analyses biologiques et d'imagerie",
			"suivi postopératoire",
			"les interventions réellement réalisées sur place sont décrites après validation du chirurgien"
		], "consultation and clinical examination", "pre-operative assessment", "possible blood tests and imaging", "post-operative follow-up", "procedures actually performed on site are described after the surgeon's validation"),
		practical: llist(["Toutes les interventions chirurgicales ne sont pas pratiquées sur place : les actes, conditions d'hospitalisation et éventuelles orientations sont décrits clairement en consultation"], "Not all procedures are performed on site: procedures, hospitalisation conditions and possible referrals are clearly described at consultation"),
		faq: [
			faq("Toutes les opérations sont-elles réalisées à la clinique ?", "Non : le chirurgien vous indique ce qui est réalisé sur place et ce qui nécessite une orientation.", "Are all operations done at the clinic?", "No: the surgeon tells you what is done on site and what requires a referral."),
			faq("Comment se préparer à une opération ?", "Une évaluation préopératoire (analyses, imagerie selon le cas) est organisée avant l'intervention.", "How do I prepare for surgery?", "A pre-operative assessment (blood tests, imaging as needed) is arranged before the procedure."),
			faq("Le suivi après l'opération est-il assuré ?", "Oui, un suivi postopératoire est organisé jusqu'à la cicatrisation complète.", "Is follow-up after surgery provided?", "Yes, post-operative follow-up is arranged until full healing.")
		]
	},
	urologie: {
		definition: l("L'urologie prend en charge les voies urinaires chez la femme et l'homme, ainsi que l'appareil génital masculin.", "Urology cares for the urinary tract in women and men, and the male genital system."),
		whenToConsult: llist([
			"brûlures urinaires, envies fréquentes d'uriner, difficultés à uriner",
			"sang dans les urines",
			"douleurs lombaires ou pelviennes, calculs urinaires",
			"troubles de la prostate, troubles génitaux masculins",
			"suivi urologique"
		], "burning urination, frequent urges, difficulty urinating", "blood in the urine", "lower back or pelvic pain, urinary stones", "prostate problems, male genital disorders", "urology follow-up"),
		benefits: llist([
			"rechercher l'origine des symptômes",
			"évaluer le fonctionnement de l'appareil urinaire",
			"proposer un traitement ou un suivi adapté"
		], "find the cause of symptoms", "assess how the urinary system works", "offer suitable treatment or follow-up"),
		evaluations: llist([
			"consultation et examen clinique",
			"analyse d'urines/ECBU selon indication",
			"bilan sanguin",
			"échographie réno-vésicale ou prostatique selon prescription et disponibilité",
			"autres explorations spécialisées sur indication"
		], "consultation and clinical examination", "urine test/urine culture as indicated", "blood tests", "kidney-bladder or prostate ultrasound as prescribed and available", "other specialised explorations as indicated"),
		practical: llist(["Jours de consultation : mercredi et vendredi", "Les urgences ne doivent pas attendre le jour de consultation spécialisé : présentez-vous à l'accueil de garde"], "Consultation days: Wednesday and Friday", "Emergencies should not wait for the specialty day: go to the on-call reception"),
		faq: [
			faq("Quels sont les jours de consultation ?", "La consultation d'urologie a lieu le mercredi et le vendredi.", "Which days are consultations?", "Urology consultations take place on Wednesday and Friday."),
			faq("J'ai une douleur intense ce soir : que faire ?", "Ne pas attendre le jour de consultation : présentez-vous aux urgences, ouvertes 24h/24.", "I have severe pain tonight: what should I do?", "Don't wait for consultation day: go to the emergency department, open 24/7."),
			faq("Le dépistage de la prostate est-il proposé ?", "Oui, un bilan prostatique (examen, PSA, échographie selon indication) est proposé.", "Is prostate screening offered?", "Yes, a prostate assessment (exam, PSA, ultrasound as indicated) is offered.")
		]
	},
	"traumatologie-orthopedie": {
		definition: l("La traumatologie et l'orthopédie concernent les os, les articulations, les muscles, les tendons et les ligaments. Elles évaluent les blessures et les troubles de l'appareil locomoteur.", "Traumatology and orthopaedics cover bones, joints, muscles, tendons and ligaments. They assess injuries and locomotor disorders."),
		whenToConsult: llist([
			"après une chute, un choc, une entorse, une suspicion de fracture",
			"douleur articulaire persistante",
			"difficulté à marcher, limitation des mouvements",
			"douleur du dos ou des membres"
		], "after a fall, a shock, a sprain, a suspected fracture", "persistent joint pain", "difficulty walking, limited movement", "back or limb pain"),
		urgent: l("En cas de traumatisme grave, déformation, plaie profonde ou perte de sensibilité, rendez-vous immédiatement aux urgences.", "In case of severe trauma, deformity, deep wound or loss of sensation, go to the emergency department immediately."),
		benefits: llist([
			"évaluer la blessure ou la douleur",
			"rechercher une lésion",
			"proposer un traitement, une immobilisation ou une rééducation adaptée",
			"orienter vers une prise en charge spécialisée si nécessaire"
		], "assess the injury or pain", "look for a lesion", "offer treatment, immobilisation or suitable rehabilitation", "refer to specialised care if needed"),
		evaluations: llist([
			"examen clinique ostéo-articulaire",
			"évaluation de la mobilité et de la douleur",
			"radiographie conventionnelle selon indication",
			"autres examens d'imagerie sur prescription et disponibilité"
		], "bone and joint clinical examination", "assessment of mobility and pain", "standard X-ray as indicated", "other imaging tests as prescribed and available"),
		practical: llist(["Jours annoncés : lundi, jeudi et samedi", "En cas de traumatisme grave, orientation immédiate vers les urgences"], "Announced days: Monday, Thursday and Saturday", "In severe trauma, immediate referral to the emergency department"),
		faq: [
			faq("Quels sont les jours de consultation ?", "La consultation a lieu le lundi, le jeudi et le samedi.", "Which days are consultations?", "Consultations take place on Monday, Thursday and Saturday."),
			faq("Peut-on faire un plâtre à la clinique ?", "Oui, la prise en charge des fractures (plâtre, attelle, chirurgie selon le cas) est assurée.", "Can I get a cast at the clinic?", "Yes, fracture care (cast, splint, surgery as needed) is provided."),
			faq("J'ai une entorse : faut-il une radiographie ?", "Le médecin évalue la blessure et prescrit une radiographie selon l'indication.", "I have a sprain: do I need an X-ray?", "The doctor assesses the injury and orders an X-ray as indicated.")
		]
	},
	"medecine-interne": {
		definition: l("La médecine interne est consacrée à l'évaluation globale de la santé de l'adulte, notamment lorsque plusieurs symptômes, organes ou maladies chroniques sont concernés.", "Internal medicine focuses on the overall health of adults, especially when several symptoms, organs or chronic diseases are involved."),
		whenToConsult: llist([
			"fatigue persistante inexpliquée",
			"fièvre prolongée, perte de poids involontaire",
			"symptômes touchant plusieurs organes",
			"maladies chroniques complexes ou besoin d'un avis médical global"
		], "unexplained persistent tiredness", "prolonged fever, involuntary weight loss", "symptoms affecting several organs", "complex chronic diseases or need for an overall medical opinion"),
		benefits: llist([
			"mettre en relation différents symptômes",
			"organiser les investigations nécessaires",
			"coordonner les soins et assurer le suivi de certaines maladies de l'adulte"
		], "connect different symptoms", "organise the necessary investigations", "coordinate care and follow certain adult diseases"),
		evaluations: llist([
			"consultation approfondie",
			"examen clinique général",
			"revue des antécédents et traitements",
			"prescription d'analyses biologiques ou d'imagerie selon les signes",
			"coordination avec les autres spécialités"
		], "in-depth consultation", "general clinical examination", "review of history and treatments", "blood tests or imaging as indicated by signs", "coordination with other specialties"),
		practical: llist(["L'accueil général de la clinique est assuré 24h/24, 7j/7"], "The clinic's general reception is open 24/7"),
		faq: [
			faq("Quelle est la différence avec la médecine générale ?", "La médecine interne prend en charge des situations plus complexes, souvent chroniques et touchant plusieurs organes.", "How is it different from general medicine?", "Internal medicine handles more complex cases, often chronic and affecting several organs."),
			faq("Je suis diabétique et hypertendu : ce service est-il pour moi ?", "Oui : le suivi des maladies chroniques multiples est au cœur de cette spécialité.", "I'm diabetic and hypertensive: is this for me?", "Yes: follow-up of multiple chronic diseases is at the heart of this specialty."),
			faq("Les analyses sont-elles faites sur place ?", "Le laboratoire de la clinique réalise la plupart des bilans ; les prélèvements sont organisés selon prescription.", "Are tests done on site?", "The clinic's laboratory performs most panels; samples are organised as prescribed.")
		]
	},
	cardiologie: {
		definition: l("La cardiologie est consacrée au cœur et aux vaisseaux sanguins. Elle évalue les symptômes cardiovasculaires et les facteurs de risque comme l'hypertension ou le diabète.", "Cardiology is dedicated to the heart and blood vessels. It assesses cardiovascular symptoms and risk factors like hypertension or diabetes."),
		whenToConsult: llist([
			"palpitations, essoufflement inhabituel",
			"douleurs thoraciques, malaises",
			"gonflement des jambes",
			"hypertension connue ou besoin de suivi cardiovasculaire"
		], "palpitations, unusual shortness of breath", "chest pain, fainting episodes", "swollen legs", "known hypertension or need for cardiovascular follow-up"),
		urgent: l("Une douleur thoracique intense, un essoufflement sévère ou une perte de connaissance nécessitent une prise en charge urgente.", "Intense chest pain, severe shortness of breath or loss of consciousness require urgent care."),
		benefits: llist([
			"évaluer les symptômes",
			"dépister ou suivre certains problèmes cardiovasculaires",
			"contrôler les facteurs de risque",
			"définir une stratégie de prise en charge"
		], "assess symptoms", "screen or follow certain cardiovascular problems", "control risk factors", "define a care strategy"),
		evaluations: llist([
			"consultation et examen clinique",
			"mesure de la tension artérielle",
			"électrocardiogramme (ECG) si disponible",
			"échocardiographie ou autres examens uniquement si proposés et indiqués",
			"bilans sanguins selon prescription"
		], "consultation and clinical examination", "blood pressure measurement", "electrocardiogram (ECG) if available", "echocardiography or other tests only if offered and indicated", "blood tests as prescribed"),
		practical: llist(["Jours annoncés : vendredi et autres jours sur rendez-vous", "Les examens effectivement disponibles sont clairement mentionnés en consultation"], "Announced days: Friday and other days by appointment", "Tests actually available are clearly stated at consultation"),
		faq: [
			faq("Quels sont les jours de consultation ?", "Le vendredi, et les autres jours sur rendez-vous.", "Which days are consultations?", "Friday, and other days by appointment."),
			faq("L'ECG est-il réalisé sur place ?", "L'ECG est réalisé si disponible ; le cardiologue confirme les examens possibles lors de la consultation.", "Is an ECG done on site?", "The ECG is done if available; the cardiologist confirms possible tests at consultation."),
			faq("J'ai une douleur dans la poitrine maintenant : que faire ?", "Ne prenez pas rendez-vous : rendez-vous immédiatement aux urgences ou appelez le +237 652 467 154.", "I have chest pain now: what should I do?", "Don't book an appointment: go to the emergency department now or call +237 652 467 154.")
		]
	},
	neurologie: {
		definition: l("La neurologie s'intéresse au cerveau, à la moelle épinière, aux nerfs et aux muscles, ainsi qu'aux troubles qui affectent les mouvements, la sensibilité, l'équilibre ou certaines fonctions.", "Neurology covers the brain, spinal cord, nerves and muscles, and disorders affecting movement, sensation, balance or certain functions."),
		whenToConsult: llist([
			"maux de tête récurrents ou inhabituels, vertiges",
			"tremblements, engourdissements, fourmillements",
			"faiblesse musculaire, troubles de l'équilibre",
			"crises convulsives ou troubles de la mémoire"
		], "recurrent or unusual headaches, dizziness", "tremors, numbness, tingling", "muscle weakness, balance disorders", "seizures or memory problems"),
		urgent: l("Une faiblesse brutale d'un côté du corps, un trouble soudain de la parole ou une perte de connaissance constituent une urgence.", "Sudden weakness on one side of the body, sudden speech trouble or loss of consciousness is an emergency."),
		benefits: llist([
			"évaluer le fonctionnement du système nerveux",
			"rechercher l'origine des symptômes",
			"organiser les examens ou le suivi adaptés"
		], "assess how the nervous system works", "find the cause of symptoms", "arrange suitable tests or follow-up"),
		evaluations: llist([
			"examen neurologique",
			"évaluation de la force, des réflexes, de la sensibilité, de la coordination et de l'équilibre",
			"prescription éventuelle d'imagerie cérébrale, EEG ou analyses selon indication et disponibilité"
		], "neurological examination", "assessment of strength, reflexes, sensation, coordination and balance", "possible prescription of brain imaging, EEG or blood tests as indicated and available"),
		practical: llist(["L'EEG, le scanner et l'IRM ne sont pas annoncés comme réalisés sur place sans confirmation", "Les examens prescrits sont organisés selon disponibilité"], "EEG, CT scan and MRI are not announced as done on site without confirmation", "Prescribed tests are organised subject to availability"),
		faq: [
			faq("L'IRM est-elle réalisée à la clinique ?", "L'IRM n'est pas annoncée comme disponible sur place : le neurologue vous oriente selon l'indication.", "Is an MRI done at the clinic?", "MRI is not announced as available on site: the neurologist refers you as indicated."),
			faq("Mon enfant fait des crises : qui consulter ?", "Pour un enfant, le suivi relève d'abord de la pédiatrie ; le neurologue intervient selon le cas.", "My child has seizures: who should we see?", "For a child, paediatrics comes first; the neurologist steps in as needed."),
			faq("Les migraines justifient-elles une consultation ?", "Oui, les maux de tête récurrents font partie des motifs fréquents de consultation.", "Do migraines justify a consultation?", "Yes, recurrent headaches are a common reason for consultation.")
		]
	},
	rhumatologie: {
		definition: l("La rhumatologie prend en charge les maladies et douleurs des articulations, des os, des muscles, des tendons et des tissus qui les entourent.", "Rheumatology treats diseases and pain of joints, bones, muscles, tendons and surrounding tissues."),
		whenToConsult: llist([
			"douleurs articulaires persistantes, raideur matinale",
			"gonflement d'une articulation",
			"douleurs du dos, douleurs musculaires",
			"limitation des mouvements ou suspicion de maladie inflammatoire"
		], "persistent joint pain, morning stiffness", "swelling of a joint", "back pain, muscle pain", "limited movement or suspected inflammatory disease"),
		benefits: llist([
			"identifier les causes des douleurs",
			"évaluer l'inflammation ou les limitations fonctionnelles",
			"proposer un traitement ainsi qu'un suivi adapté"
		], "identify the causes of pain", "assess inflammation or functional limitations", "offer treatment and suitable follow-up"),
		evaluations: llist([
			"consultation et examen ostéo-articulaire",
			"évaluation de la mobilité",
			"prescription éventuelle de bilans inflammatoires ou immunologiques et d'imagerie selon indication"
		], "consultation and bone-joint examination", "mobility assessment", "possible inflammatory or immunological panels and imaging as indicated"),
		practical: llist(["L'accueil général de la clinique est assuré 24h/24, 7j/7"], "The clinic's general reception is open 24/7"),
		faq: [
			faq("Quelle est la différence avec l'orthopédie ?", "La rhumatologie traite les maladies des articulations (arthrose, polyarthrite, goutte) sans chirurgie ; l'orthopédie prend en charge les blessures et la chirurgie.", "How is it different from orthopaedics?", "Rheumatology treats joint diseases (osteoarthritis, polyarthritis, gout) without surgery; orthopaedics handles injuries and surgery."),
			faq("La goutte se soigne-t-elle ?", "Oui, un traitement et un régime adaptés permettent de contrôler les crises.", "Is gout treatable?", "Yes, treatment and a suitable diet help control flare-ups."),
			faq("Faut-il une prise de sang avant la consultation ?", "Elle n'est pas obligatoire : le médecin prescrit les bilans nécessaires après l'examen.", "Do I need a blood test before the consultation?", "It isn't required: the doctor orders the necessary panels after the examination.")
		]
	},
	ophtalmologie: {
		definition: l("L'ophtalmologie est consacrée à la santé des yeux et de la vision. Elle permet d'évaluer la vue, de dépister certains troubles visuels et d'orienter la prise en charge des maladies oculaires.", "Ophthalmology is dedicated to eye and vision health. It assesses eyesight, screens for vision disorders and guides the care of eye diseases."),
		whenToConsult: llist([
			"vision floue, baisse de vision, douleurs oculaires",
			"rougeur, démangeaisons, larmoiement, gêne à la lumière",
			"maux de tête associés à la vision",
			"suivi de myopie, hypermétropie ou astigmatisme"
		], "blurred vision, vision loss, eye pain", "redness, itching, watery eyes, light sensitivity", "headaches related to vision", "follow-up of myopia, hyperopia or astigmatism"),
		urgent: l("Une baisse brutale de vision, un voile noir, des éclairs lumineux ou une douleur importante nécessitent une consultation urgente.", "Sudden vision loss, a black curtain, flashing lights or severe pain require urgent consultation."),
		benefits: llist([
			"vérifier l'acuité visuelle",
			"rechercher un trouble de la réfraction",
			"mesurer certains paramètres oculaires",
			"dépister des affections telles que le glaucome ou la cataracte"
		], "check visual acuity", "look for a refraction disorder", "measure certain eye parameters", "screen for conditions such as glaucoma or cataract"),
		evaluations: llist([
			"réfractométrie",
			"tonométrie (mesure de la pression intraoculaire)",
			"examen du fond d'œil",
			"gonioscopie",
			"autres examens selon indication — chaque examen est confirmé avant publication selon disponibilité"
		], "refractometry", "tonometry (intraocular pressure measurement)", "fundus examination", "gonioscopy", "other tests as indicated — each test is confirmed before publication, subject to availability"),
		practical: llist(["Campagne en cours : consultation gratuite et -25 % sur les examens et soins, du 19 novembre 2026 au 19 février 2027", "Les conditions exactes de l'offre sont précisées à l'accueil"], "Current campaign: free consultation and 25% off tests and care, from 19 November 2026 to 19 February 2027", "Exact offer conditions are given at reception"),
		faq: [
			faq("La consultation est-elle vraiment gratuite ?", "Oui, dans le cadre de la campagne du 19 novembre 2026 au 19 février 2027 ; les examens bénéficient de -25 %.", "Is the consultation really free?", "Yes, as part of the campaign from 19 November 2026 to 19 February 2027; tests get 25% off."),
			faq("À partir de quel âge peut-on consulter ?", "À tout âge : le suivi des yeux de l'enfant est assuré, comme celui des adultes.", "From what age can I be seen?", "At any age: children's eye care is provided, as well as adults'."),
			faq("Combien de temps dure l'examen de la vue ?", "Comptez environ 30 minutes ; certains examens avec collyre nécessitent un temps d'attente supplémentaire.", "How long does an eye exam take?", "Allow about 30 minutes; some tests with eye drops need extra waiting time.")
		]
	},
	odontostomatologie: {
		definition: l("L'odontostomatologie prend en charge la santé des dents, des gencives et de la bouche. Elle comprend la prévention, le diagnostic et les soins bucco-dentaires.", "Odontostomatology cares for teeth, gums and mouth. It includes prevention, diagnosis and oral care."),
		whenToConsult: llist([
			"douleur dentaire, carie, saignement des gencives",
			"mauvaise haleine persistante, tartre",
			"dent cassée, sensibilité, gêne à la mastication",
			"dent manquante ou souhait d'améliorer l'esthétique du sourire"
		], "toothache, cavity, bleeding gums", "persistent bad breath, tartar", "broken tooth, sensitivity, chewing discomfort", "missing tooth or wish to improve your smile"),
		benefits: llist([
			"évaluer l'état bucco-dentaire",
			"prévenir les complications",
			"proposer les soins adaptés",
			"établir un plan de traitement et un devis"
		], "assess your oral health", "prevent complications", "offer suitable treatments", "draw up a treatment plan and a quote"),
		evaluations: llist([
			"consultation",
			"hygiène et conseils bucco-dentaires",
			"détartrage",
			"soins conservateurs (plombage, dévitalisation)",
			"extraction dentaire, blanchiment, alignement dentaire",
			"prothèses dentaires",
			"chaque acte est confirmé selon les modalités du service"
		], "consultation", "oral hygiene and advice", "scaling", "conservative care (fillings, root canals)", "extraction, whitening, alignment", "dentures and crowns", "each procedure is confirmed per service arrangements"),
		practical: llist(["Campagne affichée : consultation gratuite ; -25 % sur les soins dentaires ; -50 % sur le détartrage", "Les dates de la campagne sont précisées à l'accueil"], "Displayed campaign: free consultation; 25% off dental care; 50% off scaling", "Campaign dates are given at reception"),
		faq: [
			faq("Le détartrage abîme-t-il les dents ?", "Non : réalisé par un professionnel, il élimine le tartre et protège les gencives.", "Does scaling damage teeth?", "No: done by a professional, it removes tartar and protects gums."),
			faq("Pourquoi un devis avant les soins ?", "Le devis vous permet de connaître le coût exact avant de commencer le traitement.", "Why a quote before treatment?", "The quote lets you know the exact cost before starting treatment."),
			faq("Les enfants peuvent-ils consulter ?", "Oui, les soins dentaires de l'enfant sont assurés, avec des conseils de prévention.", "Can children be seen?", "Yes, children's dental care is provided, with prevention advice.")
		]
	},
	endocrinologie: {
		definition: l("L'endocrinologie étudie les hormones et les glandes qui les produisent. La diabétologie est consacrée au dépistage, au traitement et au suivi du diabète.", "Endocrinology studies hormones and the glands that produce them. Diabetology focuses on screening, treating and monitoring diabetes."),
		whenToConsult: llist([
			"soif excessive, urines fréquentes, fatigue persistante",
			"variation inexpliquée du poids",
			"glycémie élevée, antécédents familiaux de diabète",
			"troubles de la thyroïde ou suivi d'un diabète déjà diagnostiqué"
		], "excessive thirst, frequent urination, persistent tiredness", "unexplained weight change", "high blood sugar, family history of diabetes", "thyroid disorders or follow-up of diagnosed diabetes"),
		benefits: llist([
			"dépister et surveiller le diabète",
			"évaluer certains troubles hormonaux",
			"prévenir les complications",
			"accompagner le patient dans l'alimentation, le traitement et le suivi médical"
		], "screen and monitor diabetes", "assess certain hormonal disorders", "prevent complications", "support the patient with diet, treatment and medical follow-up"),
		evaluations: llist([
			"consultation ; mesure du poids et de la tension",
			"glycémie ; HbA1c ; bilan lipidique",
			"bilans hormonaux (par exemple thyroïde) selon prescription et disponibilité",
			"évaluation des facteurs de risque et complications",
			"les analyses sont effectuées au laboratoire de la clinique ou prescrites"
		], "consultation; weight and blood pressure measurement", "blood sugar; HbA1c; lipid panel", "hormonal panels (e.g. thyroid) as prescribed and available", "assessment of risk factors and complications", "tests are done at the clinic's laboratory or prescribed"),
		practical: llist(["Planning : samedi et autres jours sur rendez-vous à partir de 15 h", "Tous les examens biologiques ne sont pas présentés comme réalisés dans le cabinet : ils sont effectués au laboratoire de la clinique ou prescrits"], "Schedule: Saturday and other days by appointment from 3 pm", "Not all lab tests are presented as done in the office: they are performed at the clinic's laboratory or prescribed"),
		faq: [
			faq("Quels sont les jours de consultation ?", "Le samedi, et les autres jours sur rendez-vous à partir de 15 h.", "Which days are consultations?", "Saturday, and other days by appointment from 3 pm."),
			faq("Le diabète se soigne-t-il ?", "Oui : un traitement, une alimentation adaptée et un suivi régulier permettent de vivre normalement avec.", "Is diabetes treatable?", "Yes: treatment, a suitable diet and regular follow-up allow living normally with it."),
			faq("Où se fait la prise de sang ?", "Au laboratoire de la clinique, selon la prescription du médecin.", "Where is the blood test done?", "At the clinic's laboratory, as prescribed by the doctor.")
		]
	},
	dermatologie: {
		definition: l("La dermatologie diagnostique et prend en charge les maladies de la peau, des cheveux, des ongles et certaines affections des muqueuses.", "Dermatology diagnoses and treats conditions of the skin, hair, nails and some mucosal conditions."),
		whenToConsult: llist([
			"boutons persistants, acné, démangeaisons",
			"eczéma, plaques, taches cutanées",
			"chute de cheveux, anomalies des ongles",
			"infections de la peau, grains de beauté qui changent d'aspect",
			"plaies qui ne guérissent pas"
		], "persistent pimples, acne, itching", "eczema, plaques, skin spots", "hair loss, nail abnormalities", "skin infections, moles that change appearance", "wounds that won't heal"),
		benefits: llist([
			"examiner la peau",
			"identifier les causes possibles des lésions",
			"proposer un traitement, des conseils de prévention et un suivi"
		], "examine the skin", "identify possible causes of lesions", "offer treatment, prevention advice and follow-up"),
		evaluations: llist([
			"examen dermatologique",
			"observation des lésions",
			"dermoscopie ou prélèvements cutanés uniquement si disponibles et indiqués",
			"examens biologiques ou orientation vers un autre service selon le cas"
		], "dermatological examination", "lesion observation", "dermoscopy or skin samples only if available and indicated", "blood tests or referral to another service as needed"),
		practical: llist(["Le laser, la biopsie, la cryothérapie et autres actes techniques ne sont pas annoncés comme disponibles sans validation expresse"], "Laser, biopsy, cryotherapy and other technical procedures are not announced as available without express validation"),
		faq: [
			faq("L'acné de l'adulte se traite-t-elle ?", "Oui, un traitement adapté permet d'améliorer la peau et de prévenir les marques.", "Is adult acne treatable?", "Yes, suitable treatment improves the skin and prevents marks."),
			faq("Mon grain de beauté a changé : que faire ?", "Consultez rapidement : un examen dermatologique permet de vérifier s'il présente un risque.", "My mole has changed: what should I do?", "See us soon: a dermatological exam checks whether it carries any risk."),
			faq("Faites-vous du laser à la clinique ?", "Le laser n'est pas annoncé comme disponible sans validation expresse du service.", "Do you do laser at the clinic?", "Laser is not announced as available without the service's express validation.")
		]
	},
	orl: {
		definition: l("L'oto-rhino-laryngologie (ORL) prend en charge les oreilles, le nez, les sinus, la gorge, le larynx et certaines fonctions comme l'audition, la respiration nasale, la voix et la déglutition.", "ENT (otorhinolaryngology) cares for the ears, nose, sinuses, throat, larynx and functions such as hearing, nasal breathing, voice and swallowing."),
		whenToConsult: llist([
			"douleur d'oreille, baisse d'audition, bourdonnements",
			"vertiges, nez bouché persistant, sinusites répétées",
			"saignements de nez, maux de gorge récurrents",
			"enrouement prolongé, ronflements ou difficultés à avaler"
		], "ear pain, hearing loss, ringing", "dizziness, persistent blocked nose, repeated sinusitis", "nosebleeds, recurring sore throat", "prolonged hoarseness, snoring or swallowing difficulty"),
		benefits: llist([
			"examiner les oreilles, le nez et la gorge",
			"rechercher l'origine des symptômes",
			"proposer un traitement ou une orientation spécialisée"
		], "examine the ears, nose and throat", "find the cause of symptoms", "offer treatment or specialised referral"),
		evaluations: llist([
			"examen ORL clinique",
			"otoscopie",
			"examen des fosses nasales et de la gorge",
			"tests auditifs ou endoscopie ORL uniquement si disponibles et indiqués",
			"examens complémentaires selon le médecin"
		], "clinical ENT examination", "otoscopy", "examination of the nasal cavities and throat", "hearing tests or ENT endoscopy only if available and indicated", "further tests as decided by the doctor"),
		practical: llist(["L'audiométrie, la fibroscopie et la chirurgie ORL ne sont pas annoncées comme disponibles sur place sans confirmation des équipements et compétences"], "Audiometry, fibroscopy and ENT surgery are not announced as available on site without confirmation of equipment and skills"),
		faq: [
			faq("Nettoyez-vous les oreilles ?", "Oui, le retrait des bouchons de cérumen est réalisé en consultation.", "Do you clean ears?", "Yes, earwax removal is done at consultation."),
			faq("L'audiométrie est-elle disponible ?", "Elle n'est pas annoncée comme disponible sans confirmation : le médecin vous oriente selon l'indication.", "Is audiometry available?", "It is not announced as available without confirmation: the doctor refers you as indicated."),
			faq("Mes sinusites reviennent souvent : qui consulter ?", "L'ORL est la spécialité adaptée pour rechercher la cause et proposer un traitement de fond.", "My sinusitis keeps coming back: who should I see?", "ENT is the right specialty to find the cause and offer long-term treatment.")
		]
	}
};
function l(fr, en) {
	return {
		fr,
		en
	};
}
function faq(qFr, aFr, qEn, aEn) {
	return {
		q: {
			fr: qFr,
			en: qEn
		},
		a: {
			fr: aFr,
			en: aEn
		}
	};
}
/**
* Construit une liste de chaînes traduisibles : les textes sont passés par paires
* alternées (fr1, en1, fr2, en2…), éventuellement précédées d'un tableau de textes fr.
*/
function llist(arr, ...rest) {
	const all = Array.isArray(arr) ? [...arr, ...rest] : [arr, ...rest];
	const out = [];
	for (let i = 0; i + 1 < all.length; i += 2) out.push({
		fr: all[i],
		en: all[i + 1]
	});
	return out;
}
var PHONE = "+237652467154";
var PHONE_DISPLAY = "+237 652 467 154";
var WHATSAPP = "https://wa.me/237686204678";
function ContactButtons() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 flex flex-wrap gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/contact",
				className: "inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-luxe transition hover:bg-brand-green/90",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4" }), t("Prendre rendez-vous", "Book an appointment")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: WHATSAPP,
				target: "_blank",
				rel: "noreferrer",
				className: "inline-flex items-center gap-2 rounded-full border border-navy/25 bg-card px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-navy/5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), t("Poser une question sur WhatsApp", "Ask a question on WhatsApp")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: `tel:${PHONE}`,
				className: "inline-flex items-center gap-2 rounded-full border border-navy/25 bg-card px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-navy/5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), t("Appeler la clinique", "Call the clinic")]
			})
		]
	});
}
function SectionCard({ id, eyebrow, title, children, tone = "light" }) {
	const tones = {
		light: "rounded-3xl border bg-card shadow-sm",
		dark: "rounded-3xl bg-navy-deep text-navy-foreground shadow-luxe",
		accent: "rounded-3xl bg-green-soft"
	};
	const eyebrowColor = tone === "dark" ? "text-gold" : "text-brand-green";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: tones[tone] + " p-7 sm:p-9",
		children: [
			eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `text-[11px] font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`,
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: `mt-2 font-display text-2xl sm:text-3xl ${tone === "dark" ? "" : "text-navy"}`,
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5",
				children
			})
		]
	});
}
function CheckList({ items, dark, icon }) {
	const t = useT();
	const I = icon === "scope" ? Microscope : CircleCheck;
	const color = icon === "scope" ? "text-gold" : "text-brand-green";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-3.5",
		children: items.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: `mt-0.5 h-5 w-5 shrink-0 ${color}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `min-w-0 leading-relaxed ${dark ? "text-navy-foreground/85" : "text-foreground"}`,
				children: t(x)
			})]
		}, i))
	});
}
function Page() {
	const t = useT();
	const { slug } = Route.useLoaderData();
	const sp = getSpecialty(slug);
	if (!sp) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFoundSpecialty, {});
	const detail = specialtyDetails[slug];
	const others = specialtyCatalog.filter((s) => s.slug !== slug).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden bg-navy-deep text-navy-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: sp.img,
					alt: t(sp.name),
					className: "absolute inset-0 -z-10 h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-navy-deep/75 lg:bg-transparent lg:bg-linear-to-r lg:from-navy-deep lg:via-navy-deep/80 lg:to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-6 py-20 lg:py-28",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/specialites",
							className: "text-xs font-semibold uppercase tracking-[0.25em] text-gold",
							children: t("Nos spécialités", "Our specialties")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 max-w-2xl font-display text-4xl md:text-6xl",
							children: t(sp.name)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-xl",
							children: t(sp.tagline)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-xl text-navy-foreground/80",
							children: t(sp.intro)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactButtons, {})
					]
				})
			]
		}),
		detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative z-10 mx-auto -mt-10 max-w-6xl px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-px overflow-hidden rounded-3xl bg-border shadow-luxe sm:grid-cols-3",
				children: [
					{
						i: Stethoscope,
						title: t("Quand consulter ?", "When to consult?"),
						text: t(detail.whenToConsult[0])
					},
					{
						i: BadgeCheck,
						title: t("Un suivi personnalisé", "Personalised care"),
						text: t(detail.benefits[0])
					},
					{
						i: Microscope,
						title: t("Un bilan adapté", "A suitable assessment"),
						text: t(detail.evaluations[0])
					}
				].map(({ i: I, title, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-10 w-10 place-items-center rounded-xl bg-green-soft text-brand-green",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold text-navy",
							children: title
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: text
					})]
				}, title))
			})
		}),
		detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl space-y-8 px-6 py-16 lg:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
					id: "definition",
					eyebrow: t("De quoi s'agit-il ?", "What is it?"),
					title: t("Définition", "Definition"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg leading-relaxed text-foreground",
						children: t(detail.definition)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-8 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
						id: "quand",
						eyebrow: t("Les signes qui doivent vous alerter", "The signs to watch for"),
						title: t("Quand consulter ?", "When to consult?"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckList, { items: detail.whenToConsult }), detail.urgent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex gap-3 rounded-2xl border border-destructive/25 bg-destructive/5 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-5 w-5 shrink-0 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-foreground",
								children: t(detail.urgent)
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
						id: "apports",
						eyebrow: t("Pourquoi nous consulter", "Why consult us"),
						title: t("Ce que ce service peut vous apporter", "What this service can do for you"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckList, { items: detail.benefits })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
					id: "examens",
					tone: "dark",
					eyebrow: t("Bilan et évaluations", "Assessment and tests"),
					title: t("Examens ou évaluations possibles", "Possible tests and assessments"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckList, {
						items: detail.evaluations,
						dark: true,
						icon: "scope"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 flex items-start gap-2 rounded-2xl bg-navy-foreground/10 p-4 text-sm text-navy-foreground/75",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 h-4 w-4 shrink-0 text-gold" }), t("Les examens ci-dessus sont des exemples courants d'évaluation médicale : la réalisation effective dépend de l'indication médicale et de la disponibilité.", "The tests above are common examples of medical assessment: whether they are performed depends on medical indication and availability.")]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-8 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
						id: "prestations",
						eyebrow: t("Prestations", "Services"),
						title: t("Nos prestations en", "Our services in") + " " + t(sp.name),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckList, { items: sp.prestations.map((p) => ({
							fr: pick(p.text, "fr"),
							en: pick(p.text, "en")
						})) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
						id: "infos",
						eyebrow: t("Bon à savoir", "Good to know"),
						title: t("Informations pratiques", "Practical information"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckList, { items: detail.practical }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 rounded-2xl bg-navy p-5 text-navy-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold uppercase tracking-[0.2em] text-gold",
									children: t("Tarifs", "Pricing")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm",
									children: t("Tarifs validés communiqués à l'accueil — devis après évaluation par le médecin.", "Validated prices given at reception — quote after medical assessment.")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 space-y-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `tel:${PHONE}`,
									className: "flex items-center gap-2 font-semibold text-navy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-brand-green" }), PHONE_DISPLAY]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2 text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 text-brand-green" }), "WhatsApp : +237 686 204 678"]
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
					id: "faq",
					tone: "accent",
					eyebrow: "FAQ",
					title: t("Questions fréquentes", "Frequently asked questions"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: detail.faq.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group rounded-2xl border bg-card p-5 open:shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy",
								children: [t(f.q), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 transition group-open:rotate-180" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted-foreground",
								children: t(f.a)
							})]
						}, i))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-navy p-8 text-center text-navy-foreground sm:p-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-3xl",
							children: [
								t("Une question sur", "A question about"),
								" ",
								t(sp.name),
								" ?"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-3 max-w-xl text-navy-foreground/75",
							children: t("Notre équipe vous répond et vous oriente vers le bon spécialiste.", "Our team will answer and refer you to the right specialist.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactButtons, {})
						})
					]
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border bg-card p-6 shadow-luxe sm:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-3xl text-navy",
					children: [
						t("Nos prestations en", "Our services in"),
						" ",
						t(sp.name)
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckList, { items: sp.prestations.map((p) => ({
					fr: pick(p.text, "fr"),
					en: pick(p.text, "en")
				})) })]
			}), sp.examens.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-navy-deep p-6 text-navy-foreground sm:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: t("Examens réalisables", "Available tests")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckList, {
					items: sp.examens.map((e) => ({
						fr: pick(e, "fr"),
						en: pick(e, "en")
					})),
					dark: true,
					icon: "scope"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-green-soft",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-6 py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-navy",
					children: t("Découvrez aussi", "See also")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-6 sm:grid-cols-3",
					children: others.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/specialites/$slug",
						params: { slug: o.slug },
						className: "group overflow-hidden rounded-2xl border bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: o.img,
							alt: t(o.name),
							loading: "lazy",
							className: "h-40 w-full object-cover transition duration-500 group-hover:scale-105"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between p-5 font-semibold text-navy",
							children: [t(o.name), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })]
						})]
					}, o.slug))
				})]
			})
		})
	] });
}
//#endregion
export { Page as component };
