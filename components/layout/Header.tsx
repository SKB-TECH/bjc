"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/new/LanguageSwitcher";

const items = [["Accueil", "/"], ["À propos", "/about"], ["Réalisations", "/projects"], ["Contact", "/contact"]] as const;
const services = [
  ["Forage", "Accès précis aux ressources en eau", "/drilling"],
  ["Génie civil", "Infrastructures et bâtiments durables", "/civil-engineering"],
  ["Adduction d’eau", "Stockage et réseaux de distribution", "/water-supply"],
  ["Captage de sources", "Valorisation des ressources naturelles", "/water-catchment"],
  ["Électricité & solaire", "Solutions industrielles et photovoltaïques", "/solar"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "fr";
  const href = (path: string) => `/${locale}${path === "/" ? "" : path}`;
  const serviceActive = services.some(([, , path]) => pathname.startsWith(href(path)));

  return <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
    <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10">
      <Link href={href("/")} aria-label="Accueil E.M.S.CO. SARL">
        <Image src="/brand/emsco-logo.png" alt="E.M.S.CO. SARL" width={328} height={88} priority className="h-12 w-auto object-contain" />
      </Link>
      <nav className="hidden items-center gap-7 xl:flex">
        {items.slice(0, 2).map(([label, path]) => <NavLink key={path} label={label} path={path} href={href(path)} pathname={pathname} />)}
        <div className="group relative">
          <button type="button" aria-haspopup="true" className={`flex h-20 items-center gap-1.5 text-sm font-bold transition ${serviceActive ? "text-[#d39a16]" : "text-slate-600 hover:text-[#d39a16]"}`}>
            Services <ChevronDown className="h-4 w-4 transition group-hover:rotate-180 group-focus-within:rotate-180" />
          </button>
          <div className="invisible absolute left-1/2 top-full w-[860px] -translate-x-1/2 translate-y-2 border-t-2 border-[#f5b916] bg-white p-3 opacity-0 shadow-[0_24px_60px_rgba(0,0,0,.18)] transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <div className="grid grid-cols-5">{services.map(([label, description, path], index) => <Link key={path} href={href(path)} className="group/item border-r border-slate-100 p-5 last:border-r-0 hover:bg-slate-50"><span className="block text-[10px] font-black tracking-[.18em] text-[#d39a16]">0{index + 1}</span><b className="mt-3 block text-sm text-[#202426] group-hover/item:text-[#d39a16]">{label}</b><span className="mt-2 block text-xs leading-5 text-slate-500">{description}</span></Link>)}</div>
          </div>
        </div>
        {items.slice(2).map(([label, path]) => <NavLink key={path} label={label} path={path} href={href(path)} pathname={pathname} />)}
      </nav>
      <div className="hidden items-center gap-3 xl:flex"><LanguageSwitcher /><Link href={href("/quote")} className="bg-[#f5b916] px-5 py-3 text-sm font-black text-[#202426]">Demander un devis</Link></div>
      <div className="flex items-center gap-2 xl:hidden"><LanguageSwitcher /><button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="border border-slate-200 p-2">{open ? <X /> : <Menu />}</button></div>
    </div>
    {open && <nav className="border-t border-slate-200 bg-white px-5 py-5 xl:hidden">
      {items.slice(0, 2).map(([label, path]) => <Link onClick={() => setOpen(false)} className="block border-b border-slate-100 py-3 font-bold text-[#202426]" key={path} href={href(path)}>{label}</Link>)}
      <button type="button" onClick={() => setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen} className="flex w-full items-center justify-between border-b border-slate-100 py-3 text-left font-bold text-[#202426]">Services <ChevronDown className={`h-4 w-4 transition ${servicesOpen ? "rotate-180" : ""}`} /></button>
      {servicesOpen && <div className="border-b border-slate-100 bg-slate-50 px-4 py-2">{services.map(([label, description, path]) => <Link onClick={() => setOpen(false)} className="block border-b border-slate-200 py-3 last:border-0" key={path} href={href(path)}><b className="block text-sm text-[#202426]">{label}</b><span className="mt-1 block text-xs text-slate-500">{description}</span></Link>)}</div>}
      {items.slice(2).map(([label, path]) => <Link onClick={() => setOpen(false)} className="block border-b border-slate-100 py-3 font-bold text-[#202426]" key={path} href={href(path)}>{label}</Link>)}
      <Link onClick={() => setOpen(false)} href={href("/quote")} className="mt-4 block bg-[#f5b916] p-3 text-center font-black text-[#202426]">Demander un devis</Link>
    </nav>}
  </header>;
}

function NavLink({ label, path, href, pathname }: { label: string; path: string; href: string; pathname: string }) {
  const active = path === "/" ? pathname === href : pathname.startsWith(href);
  return <Link className={`relative flex h-20 items-center text-sm font-bold transition after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#f5b916] after:transition-transform ${active ? "text-[#d39a16] after:scale-x-100" : "text-slate-600 after:scale-x-0 hover:text-[#d39a16] hover:after:scale-x-100"}`} href={href}>{label}</Link>;
}
