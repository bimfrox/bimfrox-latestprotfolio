import React from "react";
import { Globe, Smartphone, Cloud, Monitor, PenTool, TrendingUp, ArrowUpRight } from "lucide-react";
import { SERVICES } from "../data/site";
import { Reveal, SectionHead, spot } from "./ui";

const ICONS = { globe: Globe, phone: Smartphone, cloud: Cloud, monitor: Monitor, pen: PenTool, trend: TrendingUp };

export default function Services() {
  return (
    <section id="services" className="light relative py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead light eyebrow="What we do" title={<>Everything you need to <span className="grad-text">go digital</span></>} text="One team for design, development and growth — so your product feels consistent from first sketch to first customer." />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className={s.span || ""}>
                <article {...spot} className="spot group h-full rounded-3xl border border-[#001537]/8 bg-white p-7 shadow-[0_10px_30px_-18px_rgba(0,21,55,.25)] transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_24px_50px_-20px_rgba(254,105,2,.35)]">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-sun text-white shadow-lg shadow-brand/30"><Icon size={22} /></span>
                    <ArrowUpRight size={20} className="text-slate-300 transition group-hover:rotate-12 group-hover:text-brand" />
                  </div>
                  <h3 className="font-display mt-6 text-xl font-semibold text-[#001537]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => <span key={t} className="rounded-full bg-[#001537]/5 px-3 py-1 text-xs font-medium text-[#001537]">{t}</span>)}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
