import React from "react";
import { ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "../data/site";
import { Reveal } from "./ui";

export default function CtaBand() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-[#ff7a1a] to-[#ff9a4d] p-8 sm:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#001537]/25 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold leading-[1.1] text-white sm:text-5xl">Ready to launch your next digital product?</h2>
                <p className="mt-3 text-base text-white/90 sm:text-lg">Share your idea — get a free quote and a clear plan within 24 hours.</p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#001537] px-7 py-4 text-base font-bold text-white shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-black">
                  Start a project <ArrowUpRight size={18} />
                </a>
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-bold text-[#001537] transition hover:-translate-y-0.5">
                  <FaWhatsapp size={18} className="text-[#25D366]" /> WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
