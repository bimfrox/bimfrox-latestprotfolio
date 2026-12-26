import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { STATS } from "../data/site";
import { Counter } from "./ui";

const cards = [
  { src: "/projects/Fuffy.webp", name: "Fuffy", cls: "left-[6%] top-[4%] w-[58%] -rotate-6", delay: 0 },
  { src: "/projects/valley-pani.webp", name: "Valley Pani", cls: "right-[0%] top-[22%] w-[52%] rotate-6", delay: 1.2 },
  { src: "/projects/shankh-finance.webp", name: "Shankh Finance", cls: "left-[18%] bottom-[0%] w-[50%] rotate-2", delay: 2.2 },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <span className="outline-text font-display pointer-events-none absolute -bottom-6 left-1/2 hidden -translate-x-1/2 select-none whitespace-nowrap text-[18vw] font-bold leading-none lg:block" aria-hidden="true">BIMFROX</span>
      <div className="aurora pointer-events-none absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-brand/30 blur-[120px]" />
      <div className="aurora pointer-events-none absolute -right-32 top-52 h-[420px] w-[420px] rounded-full bg-sun/20 blur-[120px]" style={{ animationDelay: "-6s" }} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-200"
          >
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
            Taking new projects · Surat, India
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display mt-6 text-[2.6rem] font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            We design & build <span className="grad-text">digital products</span> people love.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Websites, mobile apps, SaaS and desktop software for startups and growing businesses — from a Surat studio that has shipped 100+ projects across 20+ industries.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#work" className="btn-grad inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base">
              View our work <ArrowDown size={18} />
            </a>
            <a href="#contact" className="btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base">
              Start a project <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3" aria-hidden="true">
              {["valley-pani", "shankh-finance", "pshires", "kanha-dairy"].map((c) => (
                <span key={c} className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-ink bg-white p-1.5"><img src={`/clients/${c}.webp`} alt="" className="max-h-full max-w-full object-contain" /></span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-[#FBBF24]" role="img" aria-label="Rated 4.9 out of 5">{"★★★★★"}<span className="ml-2 text-sm font-semibold text-white">4.9/5</span></div>
              <p className="text-xs text-slate-400">Rated by clients on Google</p>
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-3xl font-bold text-white"><Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} /></dt>
                <dd className="mt-1 text-xs text-slate-500">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* floating collage */}
        <div className="relative mx-auto hidden aspect-[1/1.05] w-full max-w-[520px] lg:block" aria-hidden="true">
          <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-brand/25 to-sun/10 blur-2xl" />
          {cards.map((c) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 + c.delay * 0.15 }}
              className={`absolute ${c.cls}`}
            >
              <div className="floaty glass overflow-hidden rounded-2xl p-1.5 shadow-2xl shadow-black/50" style={{ animationDelay: `${c.delay}s` }}>
                <img src={c.src} alt="" className="aspect-square w-full rounded-xl object-cover" loading="eager" />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">{c.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="h-16 sm:h-24" />
    </section>
  );
}
