import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { CATEGORIES, PROJECTS } from "../data/site";
import { Reveal, SectionHead } from "./ui";

function Modal({ project, onClose }) {
  useEffect(() => {
    const key = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label={project.name}
        initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }}
        className="glass relative my-auto grid w-full max-w-5xl overflow-hidden rounded-3xl bg-ink-2 md:grid-cols-[1.1fr_1fr]"
      >
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white transition hover:bg-white hover:text-ink"><X size={18} /></button>
        <img src={project.image} alt={project.name} className="h-full max-h-[70vh] w-full object-cover md:max-h-none" />
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <div className="flex flex-wrap gap-2">
            {project.cats.map((c) => <span key={c} className="rounded-full bg-brand/20 px-3 py-1 text-xs font-semibold text-[#FFC9A0]">{c}</span>)}
          </div>
          <h3 className="font-display mt-4 text-3xl font-bold text-white">{project.name}</h3>
          <p className="mt-1 text-sm font-medium text-sun">{project.label}</p>
          <p className="mt-4 leading-relaxed text-slate-400">{project.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{t}</li>)}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            {project.url ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-grad inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm">Visit live site <ArrowUpRight size={16} /></a>
            ) : (
              <span className="rounded-full border border-white/10 px-5 py-3 text-sm text-slate-400">Private / client app</span>
            )}
            <a href="#contact" onClick={onClose} className="btn-ghost inline-flex items-center rounded-full px-6 py-3 text-sm">Build something similar</a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState(null);
  const list = useMemo(() => PROJECTS.filter((p) => cat === "All" || p.cats.includes(cat)), [cat]);

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-brand/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead eyebrow="Selected work" title={<>Projects we're <span className="grad-text">proud of</span></>} text="Real products for real businesses — from dog-social apps in the USA to local finance, staffing and surveillance brands." />
          <Reveal>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((c) => (
                <button
                  key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? "btn-grad" : "border border-white/12 text-slate-300 hover:bg-white/8"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.button
                layout key={p.name} type="button" onClick={() => setActive(p)}
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35 }}
                className={`group glass overflow-hidden rounded-3xl p-2 text-left transition hover:-translate-y-1 hover:border-brand/50 ${p.featured && cat === "All" ? "lg:col-span-2" : ""}`}
                aria-label={`Open ${p.name}`}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img src={p.image} alt={`${p.name} — ${p.label}`} loading="lazy" className={`w-full object-cover object-top transition duration-500 group-hover:scale-105 ${p.featured && cat === "All" ? "aspect-[4/3] lg:aspect-[16/9]" : "aspect-[4/3]"}`} />
                  <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white opacity-0 transition group-hover:opacity-100"><ArrowUpRight size={18} /></span>
                  {p.featured && cat === "All" && <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Featured · USA</span>}
                </div>
                <div className="px-4 pb-4 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sun">{p.cats[0]}</p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-white">{p.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{p.label}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>{active && <Modal project={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  );
}
