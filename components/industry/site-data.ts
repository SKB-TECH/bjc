import { Droplets, Sun, Waves, Building2, Tractor, Factory, Home, HeartPulse, School, Users, ShieldCheck, HardHat, Network } from "lucide-react";

export const stats = [
  { value: "20+", label: "années d’expérience" },
  { value: "70+", label: "projets réalisés" },
  { value: "5", label: "domaines de spécialité" },
  { value: "RDC", label: "ancrage et intervention" },
];

export const services = [
  { slug: "drilling", icon: Droplets, eyebrow: "Ressources hydriques", title: "Forage", text: "Des services de forage de haute précision adaptés à différents types de projets pour garantir un accès optimal aux ressources en eau.", items: ["Études et implantation", "Forage et équipement", "Essais et mise en service"] },
  { slug: "civil-engineering", icon: HardHat, eyebrow: "Construction", title: "Génie civil", text: "Des projets de construction robustes et durables, des infrastructures publiques aux bâtiments privés.", items: ["Études et préparation", "Infrastructures publiques", "Bâtiments privés"] },
  { slug: "water-supply", icon: Network, eyebrow: "Hydraulique", title: "Adduction d’eau", text: "Conception et réalisation de réseaux efficaces pour garantir une eau de qualité aux communautés et aux entreprises.", items: ["Réseaux de distribution", "Stockage et châteaux d’eau", "Mise en service"] },
  { slug: "water-catchment", icon: Waves, eyebrow: "Captage", title: "Captage de sources", text: "Exploitation maîtrisée des ressources hydriques naturelles pour répondre à différents usages.", items: ["Reconnaissance de source", "Ouvrage de captage", "Protection et distribution"] },
  { slug: "solar", icon: Sun, eyebrow: "Énergie", title: "Électricité industrielle & solaire", text: "Des solutions électriques innovantes pour répondre aux besoins énergétiques tout en respectant l’environnement.", items: ["Électricité industrielle", "Installations photovoltaïques", "Maintenance électrique"] },
];

export const projects = [
  { slug: "ouvrage-adduction-eau", title: "Ouvrage d’adduction d’eau", location: "République démocratique du Congo", category: "Adduction d’eau", description: "Réalisation d’une infrastructure de stockage et de distribution d’eau." },
  { slug: "travaux-forage", title: "Travaux de forage", location: "République démocratique du Congo", category: "Forage", description: "Mobilisation d’une unité de forage et travaux d’accès à la ressource en eau." },
  { slug: "construction-genie-civil", title: "Construction en génie civil", location: "République démocratique du Congo", category: "Génie civil", description: "Travaux de fondation, structure et élévation d’un ouvrage durable." },
];

export const sectors = [
  [Home, "Particuliers"], [Tractor, "Agriculture"], [Building2, "Entreprises"], [Factory, "Industries"],
  [HeartPulse, "Hôpitaux"], [School, "Écoles"], [Users, "ONG & communautés"], [ShieldCheck, "Institutions"],
] as const;

export const process = ["Prise de contact", "Visite du site", "Étude technique", "Dimensionnement", "Proposition", "Réalisation", "Tests & mise en service", "Maintenance"];

export const contact = { phone: "+243 821 024 091", secondaryPhone: "+33 6 26 99 74 76", email: "paulinmbiye24@gmail.com", address: "223, avenue Kalembelembe, commune de Lingwala, Kinshasa", hours: "Lun – Sam · 08:00 – 17:00", rccm: "14-B-3372", idNat: "01-83-N85709T", tax: "A 1411857E" };

export const expertise = ["Expertise technique", "Études avant réalisation", "Équipements professionnels", "Solutions personnalisées", "Respect des délais", "Service après-vente", "Maintenance", "Solutions pour zones isolées"];

export const serviceDetails = {
  drilling: { label: "Forage d’eau", title: "Une ressource essentielle, maîtrisée de l’étude à la distribution.", text: "Nous évaluons le potentiel hydrogéologique, réalisons l’ouvrage selon les règles de l’art et installons les équipements adaptés au débit et à l’usage.", items: ["Étude hydrogéologique", "Forage et tubage", "Développement du forage", "Essai de pompage", "Pompe immergée", "Analyse de l’eau", "Stockage", "Maintenance"], flow: ["Surface", "Tubage", "Nappe phréatique", "Pompe immergée", "Remontée de l’eau", "Réservoir"] },
  solar: { label: "Énergie solaire", title: "Une énergie fiable, même loin du réseau.", text: "Nous concevons des installations résidentielles, commerciales et industrielles robustes, évolutives et simples à maintenir.", items: ["Solaire résidentiel", "Commercial et industriel", "Off-grid", "Hybride", "Panneaux photovoltaïques", "Onduleurs", "Batteries", "Lampadaires", "Maintenance"], flow: ["Panneaux solaires", "Onduleur", "Batteries", "Tableau électrique", "Équipements"] },
  "solar-pumping": { label: "Pompage solaire", title: "L’eau autonome au service des territoires.", text: "Le pompage photovoltaïque réduit les coûts d’exploitation et rend possible une distribution régulière dans les fermes, villages, écoles, hôpitaux et sites isolés.", items: ["Irrigation", "Agriculture", "Écoles", "Hôpitaux", "Villages", "Industries", "Entreprises", "Zones isolées"], flow: ["Panneaux solaires", "Contrôleur", "Pompe immergée", "Forage", "Réservoir", "Distribution"] },
  "civil-engineering": { label: "Génie civil", title: "Construire des ouvrages robustes et durables.", text: "Notre expertise couvre les infrastructures publiques et les bâtiments privés, de la préparation du chantier à la livraison.", items: ["Études préparatoires", "Fondations", "Structures en béton", "Maçonnerie", "Charpente", "Bâtiments publics", "Bâtiments privés", "Suivi de chantier"], flow: ["Étude", "Implantation", "Fondations", "Structure", "Second œuvre", "Réception"] },
  "water-supply": { label: "Adduction d’eau", title: "Acheminer et distribuer l’eau efficacement.", text: "Nous concevons et mettons en œuvre des systèmes d’adduction adaptés aux communautés, entreprises et institutions.", items: ["Étude hydraulique", "Conduites", "Châteaux d’eau", "Réservoirs", "Bornes-fontaines", "Réseaux de distribution", "Essais", "Maintenance"], flow: ["Captage", "Pompage", "Stockage", "Traitement", "Distribution"] },
  "water-catchment": { label: "Captage de sources", title: "Valoriser durablement les ressources hydriques naturelles.", text: "Nous réalisons des ouvrages de captage protégés permettant d’exploiter les sources d’eau pour différents usages.", items: ["Reconnaissance", "Étude du débit", "Ouvrage de captage", "Protection sanitaire", "Drainage", "Stockage", "Distribution", "Entretien"], flow: ["Source", "Drainage", "Chambre de captage", "Réservoir", "Distribution"] },
};
