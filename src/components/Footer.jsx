import React from "react";
import { FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { COMPANY, NAV } from "../data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-ink-2/60 pt-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <span className="inline-flex rounded-xl bg-white px-3 py-1.5"><img src="/logo.png" alt="BIMFROX" className="h-8 w-auto" /></span>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">Websites, mobile apps, SaaS and desktop software — designed and built in Surat for businesses across India and abroad.</p>
          <div className="mt-5 flex gap-3">
            <a href={COMPANY.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"><FaLinkedinIn /></a>
            <a href={COMPANY.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"><FaInstagram /></a>
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"><FaWhatsapp /></a>
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {NAV.map((l) => <li key={l.href}><a href={l.href} className="transition hover:text-sun">{l.label}</a></li>)}
            <li><a href={COMPANY.mainSite} target="_blank" rel="noopener noreferrer" className="transition hover:text-sun">Main website ↗</a></li>
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {COMPANY.phones.map((p) => <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className="transition hover:text-sun">{p}</a></li>)}
            <li><a href={`mailto:${COMPANY.email}`} className="transition hover:text-sun">{COMPANY.email}</a></li>
            <li className="text-slate-400">{COMPANY.address}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/8 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} BIMFROX. All rights reserved.</p>
        <p>Designed & built by BIMFROX, Surat.</p>
      </div>
    </footer>
  );
}
