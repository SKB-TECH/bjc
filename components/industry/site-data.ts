import { Droplets, Sun, Waves, Building2, Tractor, Factory, Home, HeartPulse, School, Users, ShieldCheck } from "lucide-react";

export const stats = [
  { value: "150+", label: "projets réalisés*" },
  { value: "100+", label: "forages*" },
  { value: "50+", label: "installations solaires*" },
  { value: "10+", label: "zones d’intervention*" },
];

export const services = [
  { slug: "drilling", icon: Droplets, eyebrow: "Eau", title: "Forage d’eau", text: "De l’étude hydrogéologique à la mise en service, nous réalisons des ouvrages durables et adaptés au terrain.", items: ["Études hydrogéologiques", "Forage domestique, agricole et industriel", "Pompes immergées et analyse de l’eau"] },
  { slug: "solar-pumping", icon: Waves, eyebrow: "Solution intégrée", title: "Pompage solaire", text: "Une solution autonome pour extraire, stocker et distribuer l’eau dans les zones raccordées ou isolées.", items: ["Alimentation des forages", "Irrigation et agriculture", "Réservoirs et distribution d’eau"], featured: true },
  { slug: "solar", icon: Sun, eyebrow: "Énergie", title: "Énergie solaire", text: "Des systèmes photovoltaïques fiables, dimensionnés selon vos usages, votre budget et vos contraintes d’exploitation.", items: ["Résidentiel, commercial et industriel", "Systèmes off-grid et hybrides", "Batteries, onduleurs et maintenance"] },
];

export const projects = [
  { slug: "forage-industriel-kinshasa", title: "Forage industriel", location: "Kinshasa", category: "Forage", description: "Ouvrage à haut débit, essai de pompage et installation d’une pompe immergée." },
  { slug: "pompage-solaire-agricole", title: "Pompage solaire agricole", location: "Kongo Central", category: "Pompage solaire", description: "Alimentation autonome d’un réseau d’irrigation et stockage surélevé." },
  { slug: "installation-solaire-commerciale", title: "Installation solaire commerciale", location: "Lubumbashi", category: "Énergie solaire", description: "Système hybride avec batteries pour sécuriser les opérations essentielles." },
];

export const sectors = [
  [Home, "Particuliers"], [Tractor, "Agriculture"], [Building2, "Entreprises"], [Factory, "Industries"],
  [HeartPulse, "Hôpitaux"], [School, "Écoles"], [Users, "ONG & communautés"], [ShieldCheck, "Institutions"],
] as const;

export const process = ["Prise de contact", "Visite du site", "Étude technique", "Dimensionnement", "Proposition", "Réalisation", "Tests & mise en service", "Maintenance"];

export const contact = { phone: "+243 000 000 000", email: "contact@bj-consulting.cd", address: "Kinshasa, République démocratique du Congo", hours: "Lun – Sam · 08:00 – 17:00" };

export const expertise = ["Expertise technique", "Études avant réalisation", "Équipements professionnels", "Solutions personnalisées", "Respect des délais", "Service après-vente", "Maintenance", "Solutions pour zones isolées"];

export const serviceDetails = {
  drilling: { label: "Forage d’eau", title: "Une ressource essentielle, maîtrisée de l’étude à la distribution.", text: "Nous évaluons le potentiel hydrogéologique, réalisons l’ouvrage selon les règles de l’art et installons les équipements adaptés au débit et à l’usage.", items: ["Étude hydrogéologique", "Forage et tubage", "Développement du forage", "Essai de pompage", "Pompe immergée", "Analyse de l’eau", "Stockage", "Maintenance"], flow: ["Surface", "Tubage", "Nappe phréatique", "Pompe immergée", "Remontée de l’eau", "Réservoir"] },
  solar: { label: "Énergie solaire", title: "Une énergie fiable, même loin du réseau.", text: "Nous concevons des installations résidentielles, commerciales et industrielles robustes, évolutives et simples à maintenir.", items: ["Solaire résidentiel", "Commercial et industriel", "Off-grid", "Hybride", "Panneaux photovoltaïques", "Onduleurs", "Batteries", "Lampadaires", "Maintenance"], flow: ["Panneaux solaires", "Onduleur", "Batteries", "Tableau électrique", "Équipements"] },
  "solar-pumping": { label: "Pompage solaire", title: "L’eau autonome au service des territoires.", text: "Le pompage photovoltaïque réduit les coûts d’exploitation et rend possible une distribution régulière dans les fermes, villages, écoles, hôpitaux et sites isolés.", items: ["Irrigation", "Agriculture", "Écoles", "Hôpitaux", "Villages", "Industries", "Entreprises", "Zones isolées"], flow: ["Panneaux solaires", "Contrôleur", "Pompe immergée", "Forage", "Réservoir", "Distribution"] },
};
