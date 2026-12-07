"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

const LINKEDIN_URL = "https://www.linkedin.com/in/ibrahem-muhammed-89bb2826b";

export default function Contact() {
  const reduce = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="contact" className="section contact">
      <div className="contact-grid-bg" aria-hidden="true" />
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-blueprint" aria-hidden="true">
        <span className="contact-blueprint-line" />
        <span className="contact-blueprint-line contact-blueprint-line--2" />
        <span className="contact-blueprint-cross" />
        <span className="contact-blueprint-label mono">READY FOR THE NEXT BUILD / 06</span>
      </div>

      <div className="container contact-inner">
        <div className="contact-top mono">
          <span className="section-index"><i />06</span>
          <span>CONTACT / START A PROJECT</span>
          <span>CAIRO, EGYPT</span>
        </div>

        <div className="contact-main">
          <div className="contact-heading-wrap">
            <motion.h2
              className="contact-title"
              initial={reduce ? false : { opacity: 0, y: 35 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            >
              HAVE A PROJECT
              <br />
              IN MIND?
              <br />
              <span>LET&apos;S BUILD IT.</span>
            </motion.h2>
            <Reveal delay={0.15}>
              <p className="contact-copy">
                For production management, technical direction or a build that needs to be
                made real — let&apos;s talk about the details.
              </p>
            </Reveal>
          </div>

          <Reveal className="contact-links" delay={0.1} y={28}>
            <a className="contact-primary" href="mailto:Mhema568@gmail.com" data-cursor="link">
              <span className="contact-link-label mono">EMAIL / DIRECT</span>
              <span className="contact-email">Mhema568@gmail.com</span>
              <span className="contact-link-icon"><ArrowUpRight size={24} strokeWidth={1.3} /></span>
            </a>

            <a className="contact-row" href="tel:+201032697721" data-cursor="link">
              <span className="contact-row-icon"><Phone size={17} strokeWidth={1.3} /></span>
              <span>
                <i className="mono">PHONE</i>
                <strong>01032697721</strong>
              </span>
              <ArrowUpRight size={17} strokeWidth={1.3} />
            </a>

            <div className="contact-row contact-row--static">
              <span className="contact-row-icon"><MapPin size={17} strokeWidth={1.3} /></span>
              <span>
                <i className="mono">LOCATION</i>
                <strong>Cairo, Egypt</strong>
              </span>
              <span className="mono contact-available"><i /> AVAILABLE</span>
            </div>

            <div className="contact-actions">
              <div className="contact-cta-row">
                <Magnetic strength={0.18}>
                  <a
                    href="mailto:Mhema568@gmail.com?subject=Project%20enquiry"
                    className="btn btn--primary"
                    data-cursor="link"
                  >
                    <span>Start a conversation</span>
                    <Mail size={16} strokeWidth={1.6} className="btn-icon" />
                  </a>
                </Magnetic>
                <a
                  className="contact-linkedin"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ibrahem Muhammed on LinkedIn"
                  title="LinkedIn — Ibrahem Muhammed"
                  data-cursor="link"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="currentColor"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
              <button
                type="button"
                className="contact-back contact-back--button mono"
                onClick={() => scrollTo(0)}
                data-cursor="link"
              >
                BACK TO TOP <ArrowUpRight size={14} />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="contact-foot mono">
          <span>IBRAHEM MUHAMMED / TECHNICAL &amp; PRODUCTION MANAGER</span>
          <span>FROM CONCEPT TO REALITY.</span>
          <span>OPEN TO COLLABORATION</span>
        </div>
      </div>
    </section>
  );
}
