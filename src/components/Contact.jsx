import React, { useState } from "react";
import axios from "axios";
import { Mail, MapPin, Phone, Send, Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { API_BASE, COMPANY, SERVICE_OPTIONS } from "../data/site";
import { Reveal, SectionHead } from "./ui";

const field = "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[15px] text-white placeholder:text-slate-500 transition focus:border-sun focus:bg-white/[0.07] focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", number: "", service: SERVICE_OPTIONS[0], message: "" });
  const [state, setState] = useState({ sending: false, done: false, error: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setState({ sending: false, done: false, error: "Please enter your name." });
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return setState({ sending: false, done: false, error: "Please enter a valid email." });
    if (!/^[+\d][\d\s-]{7,}$/.test(form.number.trim())) return setState({ sending: false, done: false, error: "Please enter a valid phone number." });
    setState({ sending: true, done: false, error: "" });
    try {
      await axios.post(`${API_BASE}/contact`, {
        fullName: form.name.trim(),
        email: form.email.trim(),
        number: form.number.trim(),
        serviceType: form.service,
        message: `[Via portfolio site] ${form.message.trim()}`.trim(),
      });
      setState({ sending: false, done: true, error: "" });
      setForm({ name: "", email: "", number: "", service: SERVICE_OPTIONS[0], message: "" });
    } catch (err) {
      const msg = err?.response?.data?.message;
      setState({ sending: false, done: false, error: msg || "Couldn't send right now. Please WhatsApp or call us instead." });
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="aurora pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[420px] w-[720px] max-w-full rounded-full bg-brand/20 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHead eyebrow="Let's talk" title={<>Have an idea? <span className="grad-text">Let's build it.</span></>} text="Tell us a little about your project. We'll reply within 24 hours with next steps and a free quote." />
              <Reveal delay={0.1}>
                <ul className="mt-8 space-y-4 text-slate-300">
                  {COMPANY.phones.map((p) => (
                    <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 transition hover:text-white"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/8 text-sun"><Phone size={18} /></span>{p}</a></li>
                  ))}
                  <li><a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 transition hover:text-white"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/8 text-sun"><Mail size={18} /></span>{COMPANY.email}</a></li>
                  <li className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/8 text-sun"><MapPin size={18} /></span><span className="pt-1.5">{COMPANY.address}</span></li>
                </ul>
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#052e16] transition hover:brightness-110">
                  <FaWhatsapp size={18} /> Chat on WhatsApp
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              {state.done ? (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-8 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400 text-ink"><Check size={32} strokeWidth={3} /></span>
                  <h3 className="font-display mt-5 text-2xl font-bold text-white">Message sent!</h3>
                  <p className="mt-2 max-w-sm text-slate-400">Thanks for reaching out. Our team will contact you within 24 hours.</p>
                  <button type="button" onClick={() => setState({ sending: false, done: false, error: "" })} className="btn-ghost mt-6 rounded-full px-6 py-2.5 text-sm">Send another</button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-4" aria-label="Contact form">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block"><span className="sr-only">Name</span><input className={field} placeholder="Your name" value={form.name} onChange={set("name")} autoComplete="name" /></label>
                    <label className="block"><span className="sr-only">Phone</span><input className={field} placeholder="Phone number" value={form.number} onChange={set("number")} inputMode="tel" autoComplete="tel" /></label>
                  </div>
                  <label className="block"><span className="sr-only">Email</span><input className={field} type="email" placeholder="Email address" value={form.email} onChange={set("email")} autoComplete="email" /></label>
                  <label className="block"><span className="sr-only">Service</span>
                    <select className={`${field} appearance-none`} value={form.service} onChange={set("service")}>
                      {SERVICE_OPTIONS.map((o) => <option key={o} value={o} className="bg-ink-2">{o}</option>)}
                    </select>
                  </label>
                  <label className="block"><span className="sr-only">Message</span><textarea className={`${field} min-h-[130px] resize-y`} placeholder="Tell us about your project…" value={form.message} onChange={set("message")} /></label>
                  {state.error && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">{state.error}</p>}
                  <button type="submit" disabled={state.sending} className="btn-grad inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-base disabled:opacity-60">
                    {state.sending ? "Sending…" : <>Send message <Send size={18} /></>}
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
