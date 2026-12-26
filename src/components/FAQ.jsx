import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "../data/site";
import { Reveal, SectionHead } from "./ui";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead eyebrow="FAQ" title={<>Questions, <span className="grad-text">answered</span></>} center />
        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className={`glass rounded-2xl transition ${isOpen ? "border-brand/50" : ""}`}>
                  <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                    <span className="font-display text-base font-semibold text-white sm:text-lg">{f.q}</span>
                    <Plus size={20} className={`shrink-0 text-sun transition-transform ${isOpen ? "rotate-45" : ""}`} />
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden"><p className="px-6 pb-5 text-[15px] leading-relaxed text-slate-400">{f.a}</p></div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
