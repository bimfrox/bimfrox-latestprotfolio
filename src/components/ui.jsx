import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 28, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SectionHead = ({ eyebrow, title, text, center = false, light = false }) => (
  <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${light ? "border-brand/25 bg-brand/10 text-brand" : "border-white/10 bg-white/5 text-sun"}`}>
      <i className={`h-1.5 w-1.5 rounded-full ${light ? "bg-brand" : "bg-sun"}`} /> {eyebrow}
    </span>
    <h2 className={`font-display mt-4 text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl ${light ? "text-[#001537]" : "text-white"}`}>{title}</h2>
    {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-slate-600" : "text-slate-400"}`}>{text}</p>}
  </Reveal>
);

// cursor-follow glow for .spot cards
export const spot = {
  onMouseMove: (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  },
};

export function Counter({ value, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / 1400, 1);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}
