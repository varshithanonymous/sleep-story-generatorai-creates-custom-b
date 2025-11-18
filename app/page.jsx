"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Metrics from "./components/Metrics";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { layoutType } from "./content";

export default function Page() {
  const heroImage = "/hero-ai.png"; // will exist if AI image generation ran

  return (
    <div id="top" className="min-h-screen bg-slate-950">
      <Navbar />
      <main>
        <Hero heroImage={heroImage} />
        <Features />
        <Metrics />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
