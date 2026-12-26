import React from "react";
import { PROCESS } from "../data/site";
import { Reveal, SectionHead } from "./ui";

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead eyebrow="How we work" title={<>A simple process, <span className="grad-text">no surprises</span></>} text="Five clear steps from first call to launch — with a demo at every stage." center />
        <div className="relative mt-14 grid gap-5 md:grid-cols-5">
          <div className="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent md:block" />
          {PROCESS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <div className="relative text-center md:px-2">
                <span className="font-display glass relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-sun">{p.n}</span>
                <h3 className="font-display mt-5 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
