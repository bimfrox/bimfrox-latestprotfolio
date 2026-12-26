import React from "react";
import { Check } from "lucide-react";
import { PLANS } from "../data/site";
import { Reveal, SectionHead, spot } from "./ui";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-sun/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead eyebrow="Pricing" title={<>Website + App from <span className="grad-text">₹50,000</span></>} text="Transparent, one-time pricing. Websites alone start from ₹8,999. Every project begins with a free, no-obligation quote." center />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <article {...spot} className={`spot relative flex h-full flex-col rounded-3xl p-7 ${p.popular ? "bg-gradient-to-b from-brand/25 to-white/[0.03] ring-1 ring-brand/60" : "glass"}`}>
                {p.popular && <span className="btn-grad absolute -top-3 left-7 rounded-full px-3 py-1 text-[11px] uppercase tracking-wider">Most popular</span>}
                <p className="text-sm font-semibold text-sun">{p.tag}</p>
                <h3 className="font-display mt-2 text-2xl font-bold text-white">{p.name}</h3>
                <p className="font-display mt-5 text-4xl font-bold text-white">{p.price}</p>
                <p className="mt-1 text-xs text-slate-500">{p.note}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check size={16} className="mt-0.5 shrink-0 text-sun" /> {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`mt-8 inline-flex justify-center rounded-full px-6 py-3.5 text-sm ${p.popular ? "btn-grad" : "btn-ghost"}`}>Get a quote</a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
