import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "../data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 ${scrolled ? "glass mx-3 rounded-2xl py-2 sm:mx-auto" : ""}`}>
        <a href="#top" className="flex items-center rounded-xl bg-white px-3 py-1.5" aria-label="BIMFROX home">
          <img src="/logo.png" alt="BIMFROX" className="h-7 w-auto sm:h-8" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/8 hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn-grad hidden rounded-full px-5 py-2.5 text-sm sm:inline-flex">Start a project</a>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open} className="rounded-xl border border-white/15 p-2.5 text-white lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass mx-3 mt-2 rounded-2xl p-3 lg:hidden">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-base font-medium text-slate-200 hover:bg-white/8">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-grad mt-2 flex justify-center rounded-xl px-4 py-3 text-base">Start a project</a>
        </div>
      )}
    </header>
  );
}
