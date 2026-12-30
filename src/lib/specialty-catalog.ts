import { type L } from "@/lib/i18n";
import pediatrie from "@/assets/sp-pediatrie.jpg";
import neonat from "@/assets/sp-neonatologie.jpg";
import gyneco from "@/assets/sp-gynecologie.jpg";
import generale from "@/assets/sp-medecine-generale.jpg";
import chirurgie from "@/assets/sp-chirurgie.jpg";
import urologie from "@/assets/sp-urologie.jpg";
import ortho from "@/assets/sp-orthopedie.jpg";
import interne from "@/assets/sp-medecine-interne.jpg";
import cardio from "@/assets/sp-cardiologie.jpg";
import neuro from "@/assets/sp-neurologie.jpg";
import rhumato from "@/assets/sp-rhumatologie.jpg";
import ophtalmo from "@/assets/sp-ophtalmologie.jpg";
import dentist from "@/assets/dentist.jpg";
import clinic from "@/assets/clinic.jpg";
import maternite from "@/assets/sp-maternite.jpg";
import doctor from "@/assets/doctor.jpg";
import nurse from "@/assets/nurse.jpg";
import radiologie from "@/assets/radiologie-examen.jpg";
import laboratoire from "@/assets/laboratoire-analyses.jpg";
import vaccine from "@/assets/vaccine.jpg";
import pharmacie from "@/assets/pharmacie-conseil.jpg";

export type CareFamilyId = "urgences" | "mere-enfant" | "sante-quotidienne" | "chirurgie" | "sens" | "diagnostic";

export type CareFamily = {
  id: CareFamilyId;
  name: L;
  description: L;
};

export type SpecialtyEntry = {
  slug: string;
  family: CareFamilyId;
  name: L;
  tagline: L;
  intro: L;
  img: string;
};

const l = (fr: string, en: string): L => ({ fr, en });

/** Les six familles éditoriales du contenu validé par la direction. */
export const careFamilies: CareFamily[] = [
  {
    id: "urgences",
    name: l("Quand chaque minute compte", "When every minute counts"),
    description: l("Certains jours ne peuvent pas attendre. Nos portes sont ouvertes jour et nuit, et les soins commencent dès votre arrivée.", "Some days cannot wait. Our doors are open day and night, and help starts the moment you arrive."),
  },
  {
    id: "mere-enfant",
    name: l("La mère et l’enfant", "Mother and child"),
    description: l("Des premiers battements de cœur aux années d’école, nous prenons soin de ceux que vous aimez le plus.", "From the first heartbeat to the last school exam, we care for those you love most."),
  },
  {
    id: "sante-quotidienne",
    name: l("La santé de tous les jours et dans la durée", "Everyday and long-term health"),
    description: l("La santé se construit une visite après l’autre. Quel que soit votre souci, il y a une porte d’entrée.", "Good health is built one visit at a time. Whatever is troubling you, there is a place to start."),
  },
  {
    id: "chirurgie",
    name: l("Chirurgie et soins spécialisés", "Surgery and specialised care"),
    description: l("Des explications claires, des conseils honnêtes et un suivi attentif, avant et après tout geste.", "Clear explanations, honest advice and careful follow-up, before and after any procedure."),
  },
  {
    id: "sens",
    name: l("La vue, l’ouïe et le sourire", "Sight, hearing and smile"),
    description: l("Ces petits soucis pèsent sur chaque instant de la journée. Corrigeons-les.", "Small troubles here affect every moment of the day. Let us put them right."),
  },
  {
    id: "diagnostic",
    name: l("Diagnostic, prévention et pharmacie", "Diagnosis, prevention and pharmacy"),
    description: l("Des analyses fiables, la prévention et les bons médicaments, sous un même toit.", "Accurate tests, protection and the right medicines, all under one roof."),
  },
];

/** Les 29 unités de soins, dans l’ordre des documents français et anglais du PDG. */
export const specialtyCatalog: SpecialtyEntry[] = [
  {
    slug: "urgences", family: "urgences", img: clinic,
    name: l("Service des urgences", "Emergency Unit"),
    tagline: l("Une équipe prête, à toute heure.", "A team ready at any hour."),
    intro: l("Un moment d’angoisse paraît moins lourd quand quelqu’un prend le relais. Venez : nous prenons soin de vous et informons vos proches.", "A frightening moment feels smaller when someone takes charge. Come in: we will look after you, and keep your family informed."),
  },
  {
    slug: "bloc-operatoire", family: "urgences", img: chirurgie,
    name: l("Bloc opératoire", "Operating Theatre"),
    tagline: l("Un bloc bien équipé, ouvert jour et nuit.", "A well-equipped theatre, open day and night."),
    intro: l("Une opération compte dans une vie. Nous vous expliquons chaque étape et restons à vos côtés jusqu’au réveil et au rétablissement.", "An operation is a big moment in any life. We explain each step, answer your questions and stay with you until you wake and recover."),
  },
  {
    slug: "anesthesie-reanimation", family: "urgences", img: chirurgie,
    name: l("Anesthésie et réanimation", "Anaesthesia and Intensive Care"),
    tagline: l("Veiller sur vous quand chaque instant compte.", "Watching over you when every moment counts."),
    intro: l("Il est naturel d’avoir peur de « s’endormir ». Confiez-nous vos inquiétudes : veiller sur vous est tout notre métier.", "It is natural to feel nervous before ‘going to sleep’. Tell us your worries: watching over you is our whole job."),
  },
  {
    slug: "gynecologie", family: "mere-enfant", img: gyneco,
    name: l("Gynécologie", "Gynaecology"),
    tagline: l("Votre santé de femme, à chaque âge, en toute confidentialité.", "Your health as a woman, at every age, in full confidence."),
    intro: l("Certaines questions sont difficiles à poser. Ici, vous les posez en toute discrétion, sans jugement.", "Some questions are hard to ask. Here you can ask them quietly, without judgement, and leave with clear answers."),
  },
  {
    slug: "consultation-prenatale", family: "mere-enfant", img: maternite,
    name: l("Consultation prénatale (CPN)", "Antenatal Care (ANC)"),
    tagline: l("Une grossesse sereine, une visite après l’autre.", "A healthy pregnancy, one visit at a time."),
    intro: l("Attendre un bébé apporte de la joie et des questions. Venez avec les deux : nous vous suivons, vous et votre enfant, jusqu’à la naissance.", "Waiting for a baby brings joy and questions. Come with both: we will follow you and your little one all the way to birth."),
  },
  {
    slug: "neonatologie", family: "mere-enfant", img: neonat,
    name: l("Néonatologie", "Neonatology"),
    tagline: l("Les premiers jours comptent : nous veillons sur votre nouveau-né.", "The first days matter: we watch over your newborn."),
    intro: l("Les premiers jours sont tendres et parfois inquiétants. Votre tout-petit est suivi de près, et vous n’êtes jamais seuls.", "Those first days can be tender and worrying. Your tiny one is watched closely, and you are never left to wonder alone."),
  },
  {
    slug: "pediatrie", family: "mere-enfant", img: pediatrie,
    name: l("Pédiatrie", "Paediatrics"),
    tagline: l("Grandir en bonne santé, de la petite enfance à l’adolescence.", "Growing up healthy, from infancy to adolescence."),
    intro: l("Quand votre enfant va mal, tout s’arrête. Nous vous écoutons d’abord, car vous le connaissez mieux que personne.", "When your child is unwell, your whole world stops. We listen to you first, because you know your child best."),
  },
  {
    slug: "chirurgie-pediatrique", family: "mere-enfant", img: pediatrie,
    name: l("Chirurgie pédiatrique", "Paediatric Surgery"),
    tagline: l("Opérer l’enfant avec des soins pensés pour lui.", "Surgery with care designed for children."),
    intro: l("Aucun parent n’entend le mot « opération » sereinement. Nous prenons le temps d’expliquer et traitons votre enfant avec douceur.", "No parent hears the word ‘operation’ calmly. We take time to explain, and we treat your child gently."),
  },
  {
    slug: "medecine-generale", family: "sante-quotidienne", img: generale,
    name: l("Médecine générale", "General Medicine"),
    tagline: l("Votre premier interlocuteur santé.", "Your first point of contact for health."),
    intro: l("Vous ne savez pas où aller ? Commencez ici. Nous vous écoutons, vous examinons et vous orientons.", "Not sure where to go? Start here. We will listen, examine you and point you the right way."),
  },
  {
    slug: "medecine-interne", family: "sante-quotidienne", img: interne,
    name: l("Médecine interne", "Internal Medicine"),
    tagline: l("Une vision globale quand plusieurs problèmes se croisent.", "The whole picture when several problems overlap."),
    intro: l("Fatigué d’aller d’un endroit à l’autre sans réponse ? Faisons le point ensemble, sur tous vos symptômes.", "Tired of going from one place to another without answers? Let us look at the whole picture with you."),
  },
  {
    slug: "cardiologie", family: "sante-quotidienne", img: cardio,
    name: l("Cardiologie", "Cardiology"),
    tagline: l("Prendre soin de son cœur avant l’alerte.", "Care for your heart before the warning comes."),
    intro: l("Votre cœur travaille pour vous jour et nuit. Un contrôle simple aujourd’hui protège bien des lendemains.", "Your heart works for you day and night. A simple check today can protect many tomorrows."),
  },
  {
    slug: "pneumologie", family: "sante-quotidienne", img: interne,
    name: l("Pneumologie", "Pulmonology"),
    tagline: l("Respirer librement.", "Breathe freely."),
    intro: l("Respirer devrait être facile. Si ce n’est pas le cas, ne vous y habituez pas.", "Breathing should feel effortless. If it does not, do not simply get used to it."),
  },
  {
    slug: "endocrinologie", family: "sante-quotidienne", img: "https://images.pexels.com/photos/11391942/pexels-photo-11391942.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    name: l("Endocrinologie et diabétologie", "Endocrinology and Diabetology"),
    tagline: l("Équilibrer ses hormones et vivre bien avec le diabète.", "Balancing hormones and living well with diabetes."),
    intro: l("Vivre avec le diabète est un chemin quotidien. Vous n’avez pas à le parcourir seul.", "Living with diabetes is a daily journey. You do not have to walk it alone."),
  },
  {
    slug: "rhumatologie", family: "sante-quotidienne", img: rhumato,
    name: l("Rhumatologie", "Rheumatology"),
    tagline: l("Soulager les douleurs qui durent.", "Relief for pain that lasts."),
    intro: l("Une douleur qui dure vole le sommeil et le sourire. Vous n’êtes pas obligé de la subir.", "Pain that lasts can steal your sleep and your smile. You do not have to just bear it."),
  },
  {
    slug: "neurologie", family: "sante-quotidienne", img: neuro,
    name: l("Neurologie", "Neurology"),
    tagline: l("Comprendre les signaux du cerveau et des nerfs.", "Understanding signals from the brain and nerves."),
    intro: l("Des symptômes inexpliqués inquiètent. Nous les prenons au sérieux et vous expliquons ce que nous trouvons.", "Unexplained symptoms can be worrying. We take them seriously and explain what we find."),
  },
  {
    slug: "psychiatrie", family: "sante-quotidienne", img: doctor,
    name: l("Psychiatrie", "Psychiatry"),
    tagline: l("La santé mentale est une santé à part entière.", "Mental health is health in its own right."),
    intro: l("Chacun traverse des périodes lourdes. En parler est un premier pas courageux, et vous serez accueilli avec respect.", "Everyone has heavy seasons. Talking is a brave first step, and you will be met with respect."),
  },
  {
    slug: "nutrition-dietetique", family: "sante-quotidienne", img: nurse,
    name: l("Nutrition et diététique", "Nutrition and Dietetics"),
    tagline: l("Bien manger pour mieux vivre.", "Eat well to live better."),
    intro: l("Ni leçons ni régimes impossibles : des conseils pratiques, à partir de ce qui est dans votre assiette.", "No lectures and no impossible diets: just practical advice built around the food on your own table."),
  },
  {
    slug: "dermatologie", family: "sante-quotidienne", img: "https://images.pexels.com/photos/7446669/pexels-photo-7446669.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    name: l("Dermatologie", "Dermatology"),
    tagline: l("Une peau soignée, une confiance retrouvée.", "Healthy skin, restored confidence."),
    intro: l("Votre peau est ce que le monde voit. Retrouvez le plaisir de vous y sentir bien.", "Your skin is what the world sees. Let us help you feel comfortable in it again."),
  },
  {
    slug: "chirurgie-generale", family: "chirurgie", img: chirurgie,
    name: l("Chirurgie générale", "General Surgery"),
    tagline: l("Un avis clair avant toute décision d’opérer.", "Clear advice before any decision to operate."),
    intro: l("Avant toute décision, vous méritez de comprendre pourquoi, comment et ce qui suivra.", "Before any decision, you deserve to understand why, how and what comes next."),
  },
  {
    slug: "traumatologie-orthopedie", family: "chirurgie", img: ortho,
    name: l("Chirurgie orthopédique (traumatologie)", "Orthopaedic Surgery (Trauma)"),
    tagline: l("Retrouver le mouvement en sécurité.", "Getting you moving again, safely."),
    intro: l("Une chute ou une blessure peut tout arrêter. Laissez-nous vous aider à vous remettre sur pied.", "A fall or an injury can put life on hold. Let us help you get back on your feet."),
  },
  {
    slug: "neurochirurgie", family: "chirurgie", img: neuro,
    name: l("Neurochirurgie", "Neurosurgery"),
    tagline: l("Protéger le cerveau et la colonne vertébrale.", "Protecting the brain and spine."),
    intro: l("Les problèmes du cerveau et de la colonne sont sérieux. Vous serez guidé pas à pas.", "Problems of the brain and spine are serious matters. You will be guided step by step."),
  },
  {
    slug: "urologie", family: "chirurgie", img: urologie,
    name: l("Urologie", "Urology"),
    tagline: l("Parler des troubles urinaires, sans gêne.", "Talk about urinary problems without embarrassment."),
    intro: l("Beaucoup attendent trop longtemps par gêne. Ici, vous pouvez tout nous dire.", "Many people wait too long out of embarrassment. There is nothing here you cannot tell us."),
  },
  {
    slug: "ophtalmologie", family: "sens", img: ophtalmo,
    name: l("Ophtalmologie", "Ophthalmology"),
    tagline: l("Voir clair, à tout âge.", "See clearly at every age."),
    intro: l("Lire, conduire, reconnaître un visage aimé : votre vue mérite attention.", "Reading, driving, recognising a face you love: your sight deserves attention."),
  },
  {
    slug: "orl", family: "sens", img: "https://images.pexels.com/photos/5206946/pexels-photo-5206946.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    name: l("ORL (oto-rhino-laryngologie)", "ENT (Ear, Nose and Throat)"),
    tagline: l("Entendre, respirer et parler à l’aise.", "Hear, breathe and speak with ease."),
    intro: l("Un enfant qui entend bien apprend bien. Un adulte qui respire bien dort bien.", "A child who hears well learns well. An adult who breathes well sleeps well."),
  },
  {
    slug: "odontostomatologie", family: "sens", img: dentist,
    name: l("Odontostomatologie", "Dentistry and Oral Health"),
    tagline: l("Un sourire sain, sans douleur.", "A healthy smile without pain."),
    intro: l("Peur du dentiste ? Dites-le-nous. Nous avançons à votre rythme et expliquons avant d’agir.", "Afraid of the dentist? Tell us. We go at your pace and explain before we act."),
  },
  {
    slug: "imagerie-medicale", family: "diagnostic", img: radiologie,
    name: l("Imagerie médicale", "Medical Imaging"),
    tagline: l("Voir clair, décider vite.", "See clearly, decide quickly."),
    intro: l("Attendre de savoir ce qui ne va pas est éprouvant. De bonnes images aident votre médecin à vous répondre plus tôt.", "Waiting to know what is wrong is hard. Good images help your doctor give you answers sooner."),
  },
  {
    slug: "laboratoire-analyses", family: "diagnostic", img: laboratoire,
    name: l("Laboratoire d’analyses médicales", "Medical Laboratory"),
    tagline: l("Un laboratoire moderne et très spécialisé.", "A modern, highly specialised laboratory."),
    intro: l("Derrière un bon traitement, il y a un résultat fiable. Notre laboratoire aide votre médecin à traiter la bonne cause.", "Behind every good treatment is a reliable result. Our laboratory helps your doctor treat the right cause."),
  },
  {
    slug: "vaccination", family: "diagnostic", img: vaccine,
    name: l("Vaccination", "Vaccination"),
    tagline: l("Protéger avant la maladie.", "Protect before disease strikes."),
    intro: l("Quelques minutes aujourd’hui peuvent épargner à votre famille des semaines de maladie.", "A few minutes today can spare your family weeks of illness."),
  },
  {
    slug: "pharmacie", family: "diagnostic", img: pharmacie,
    name: l("Pharmacie", "Pharmacy"),
    tagline: l("Le bon médicament, le bon conseil.", "The right medicine, the right advice."),
    intro: l("Repartez en sachant quoi prendre, quand et pourquoi.", "Leave knowing what to take, when and why."),
  },
];

export const getSpecialty = (slug: string) => specialtyCatalog.find((s) => s.slug === slug);
export const getCareFamily = (id: CareFamilyId) => careFamilies.find((family) => family.id === id);
export const unitsByFamily = (id: CareFamilyId) => specialtyCatalog.filter((unit) => unit.family === id);
