import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/components/industry/site-data";

export default function Footer() {
  return <footer className="bg-[#202426] text-slate-300">
    <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
      <div><div className="inline-block bg-white p-2"><Image src="/brand/emsco-logo.png" alt="E.M.S.CO. SARL" width={328} height={88} className="h-10 w-auto" /></div><p className="mt-5 leading-7 text-slate-400">Entreprise congolaise de construction spécialisée dans le forage, le génie civil, l’adduction d’eau, le captage et l’électricité industrielle et solaire.</p></div>
      <Links title="Navigation" links={[["Accueil", "/"], ["À propos", "/about"], ["Réalisations", "/projects"], ["Contact", "/contact"]]} />
      <Links title="Spécialités" links={[["Forage", "/drilling"], ["Génie civil", "/civil-engineering"], ["Adduction d’eau", "/water-supply"], ["Captage de sources", "/water-catchment"], ["Électricité & solaire", "/solar"]]} />
      <div><h3 className="font-black text-white">Nous contacter</h3><div className="mt-5 space-y-4 text-sm"><p className="flex gap-3"><Phone className="h-4 w-4 text-[#f5b916]" />{contact.phone}</p><p className="flex gap-3"><Phone className="h-4 w-4 text-[#f5b916]" />{contact.secondaryPhone}</p><p className="flex gap-3"><Mail className="h-4 w-4 text-[#f5b916]" />{contact.email}</p><p className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-[#f5b916]" />{contact.address}</p></div></div>
    </div>
    <div className="border-t border-white/10"><div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-6 text-xs text-slate-500 sm:px-8 lg:px-10"><div className="flex flex-col gap-2 md:flex-row md:justify-between"><p>© 2026 E.M.S.CO. SARL. Tous droits réservés.</p><p>Electro · Meca · System · Congo</p></div><p>RCCM {contact.rccm} · ID. NAT. {contact.idNat} · N° IMPÔT {contact.tax}</p></div></div>
  </footer>;
}

function Links({ title, links }: { title: string; links: string[][] }) {
  return <div><h3 className="font-black text-white">{title}</h3><ul className="mt-5 space-y-3 text-sm">{links.map(([label, href]) => <li key={href}><Link className="hover:text-[#f5b916]" href={href}>{label}</Link></li>)}</ul></div>;
}
