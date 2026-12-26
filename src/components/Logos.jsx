import React from "react";
import { TECH, CLIENTS } from "../data/site";

export function TechMarquee() {
  const items = [...TECH, ...TECH];
  return (
    <section aria-label="Technologies we use" className="border-y border-white/8 bg-white/[0.02] py-6">
      <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">Built with modern technology</p>
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex items-center gap-12">
          {items.map((t, i) => (
            <div key={i} className="flex shrink-0 items-center gap-3 text-slate-300">
              <img src={`/tech/${t.icon}.png`} alt="" className="h-8 w-8 object-contain" loading="lazy" />
              <span className="text-sm font-medium">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClientLogos() {
  const items = [...CLIENTS, ...CLIENTS];
  return (
    <section aria-label="Our clients" className="py-14">
      <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">Trusted by growing businesses</p>
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex items-center gap-5" style={{ animationDuration: "46s" }}>
          {items.map((c, i) => (
            <div key={i} className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-4">
              <img src={`/clients/${c}.webp`} alt="" className="max-h-full max-w-full object-contain" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
