import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { TechMarquee, ClientLogos } from "./components/Logos";
import Services from "./components/Services";
import Work from "./components/Work";
import Process from "./components/Process";
import About from "./components/About";
import Pricing from "./components/Pricing";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import CtaBand from "./components/CtaBand";
import WhatsAppBot from "./components/WhatsAppBot";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <Work />
        <Services />
        <Process />
        <About />
        <ClientLogos />
        <Pricing />
        <Reviews />
        <CtaBand />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBot />
    </>
  );
}
