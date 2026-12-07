"use client";

import { useEffect, useState } from "react";
import About from "@/components/About";
import CapabilityTicker from "@/components/CapabilityTicker";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import Skills from "@/components/Skills";
import SmoothScrollProvider from "@/components/providers/SmoothScroll";

export default function Portfolio() {
  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    if (introReady) document.documentElement.classList.add("intro-ready");
  }, [introReady]);

  return (
    <SmoothScrollProvider>
      <Preloader onComplete={() => setIntroReady(true)} />
      <Cursor />
      <ScrollProgress />
      <div className="site-shell">
        <a className="skip-link" href="#about">Skip to content</a>
        <Navbar />
        <main>
          <Hero introReady={introReady} />
          <CapabilityTicker />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
      <div className="grain" aria-hidden="true" />
    </SmoothScrollProvider>
  );
}
