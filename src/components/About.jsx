import React from "react";
import { Check } from "lucide-react";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FOUNDERS, FOUNDER_TEXT, WHY } from "../data/site";
import { Reveal, SectionHead } from "./ui";

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-brand/40 via-transparent to-sun/30 blur-2xl" />
            <div className="glass relative overflow-hidden rounded-[2rem] p-2">
              <img src="/founders.webp" alt="Rahul Chaurasiya (Founder & CEO) and Rishabh (Co-Founder) of BIMFROX" loading="lazy" className="aspect-square w-full rounded-[1.6rem] bg-black object-cover" />
            </div>
            <div className="absolute -bottom-6 left-3 right-3 grid grid-cols-2 gap-2 sm:left-4 sm:right-4">
              {FOUNDERS.map((f) => (
                <div key={f.name} className="glass rounded-2xl bg-ink/80 px-4 py-3 backdrop-blur-xl">
                  <p className="font-display text-base font-bold text-white sm:text-lg">{f.name}</p>
                  <p className="text-xs font-semibold text-sun">{f.role}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHead eyebrow="About BIMFROX" title={<>Small-town roots, <span className="grad-text">global standards</span></>} />
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{FOUNDER_TEXT}</p>
            <ul className="mt-6 space-y-3">
              {WHY.map((w) => (
                <li key={w} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-sun text-ink"><Check size={12} strokeWidth={3} /></span>
                  {w}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex gap-3">
              <a href={FOUNDERS[0].linkedin} target="_blank" rel="noopener noreferrer" aria-label="Rahul on LinkedIn" className="btn-ghost flex h-11 w-11 items-center justify-center rounded-full"><FaLinkedinIn /></a>
              <a href={FOUNDERS[0].instagram} target="_blank" rel="noopener noreferrer" aria-label="Rahul on Instagram" className="btn-ghost flex h-11 w-11 items-center justify-center rounded-full"><FaInstagram /></a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
