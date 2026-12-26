import React from "react";
import { Star } from "lucide-react";
import { COMPANY, REVIEWS } from "../data/site";
import { Reveal, SectionHead, spot } from "./ui";

const Stars = () => (
  <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} className="fill-[#FBBF24] text-[#FBBF24]" />)}
  </div>
);

const initials = (n) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead eyebrow="Client love" title={<>Rated <span className="grad-text">4.9/5</span> on Google</>} text="Don't take our word for it — here's what clients say after going live with BIMFROX." />
          <Reveal>
            <a href={COMPANY.googleReviews} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex rounded-full px-6 py-3 text-sm">See all reviews on Google →</a>
          </Reveal>
        </div>

        <div className="mt-12 columns-1 gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 0.08} className="break-inside-avoid">
              <figure {...spot} className="spot glass rounded-3xl p-6">
                <Stars />
                <blockquote className="mt-4 text-[15px] leading-relaxed text-slate-300">“{r.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand to-sun text-sm font-bold text-ink">{initials(r.name)}</span>
                  <span>
                    <span className="block font-semibold text-white">{r.name}</span>
                    <span className="block text-xs text-emerald-400">Verified on Google · <span className="text-slate-500">{r.when}</span></span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
