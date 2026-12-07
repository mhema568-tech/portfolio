"use client";

import Image from "next/image";
import { withBasePath } from "@/lib/site";
import { Boxes, ClipboardCheck, Factory, Ruler, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import Reveal from "@/components/ui/Reveal";

const disciplines = [
  {
    icon: Ruler,
    title: "Design intelligence",
    copy: "Architectural shop drawings and technical files that translate intent into buildable detail.",
  },
  {
    icon: Boxes,
    title: "Material logic",
    copy: "Value engineering, material optimisation and fabrication methods that protect the design.",
  },
  {
    icon: Factory,
    title: "Workshop control",
    copy: "Direct oversight of carpentry, CNC routing, finishing and quality across the production line.",
  },
  {
    icon: ClipboardCheck,
    title: "Site delivery",
    copy: "Installation management, live problem-solving and clear communication from kickoff to handover.",
  },
];

export default function About() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="ABOUT / THE APPROACH"
          aside={<span>CAIRO, EGYPT — WORKING GLOBALLY</span>}
        >
          ENGINEERING CREATIVITY.
          <br />
          <span className="title-outline">BUILDING REALITY.</span>
        </SectionHeading>

        <div className="about-grid">
          <Reveal className="about-visual" y={36}>
            <div className="about-image-main">
              <Image
                src={withBasePath("/images/architecture-04.jpg")}
                alt="Architectural drafting and technical drawing work"
                fill
                sizes="(max-width: 900px) 100vw, 42vw"
                className="about-image"
                priority={false}
              />
              <div className="about-image-overlay" />
              <div className="about-image-top mono">
                <span>FIG. 01 — TECHNICAL HANDOVER</span>
                <span>SCALE 1:20</span>
              </div>
              <div className="about-image-bottom mono">
                <span>DETAIL BEFORE DECORATION</span>
                <span>IM / 2026</span>
              </div>
              <span className="about-image-cross about-image-cross--1" />
              <span className="about-image-cross about-image-cross--2" />
            </div>
            <div className="about-image-secondary">
              <Image
                src={withBasePath("/images/interior-02.jpg")}
                alt="Contemporary interior with structural black framing"
                fill
                sizes="30vw"
                className="about-image"
              />
              <span className="about-image-secondary-label mono">SPATIAL STUDY / 02</span>
            </div>
          </Reveal>

          <div className="about-copy">
            <Reveal delay={0.08}>
              <p className="about-lead">
                I turn ambitious 3D concepts into buildable, production-ready realities.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="about-text">
                <p>
                  I am a detail-oriented Technical &amp; Production Manager with hands-on
                  experience across advertising, BTL activations, exhibitions and events.
                  My work sits between the design studio and the workshop floor — translating
                  creative intent into precise architectural shop drawings, optimised
                  production files and structural solutions that can actually be built.
                </p>
                <p>
                  From material selection and CNC fabrication to on-site installation, I lead
                  the full execution lifecycle. I solve the technical problems that appear
                  under deadline pressure, protect the quality of the final build and keep
                  clients informed with clear, practical alternatives when a concept meets
                  reality.
                </p>
              </div>
            </Reveal>

            <div className="about-disciplines">
              {disciplines.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={0.1 + index * 0.04} y={20}>
                    <div className="discipline" data-cursor="link">
                      <div className="discipline-head">
                        <Icon size={18} strokeWidth={1.45} />
                        <span className="mono">0{index + 1}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.copy}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.08}>
              <div className="about-signature">
                <div>
                  <span className="about-signature-name">IBRAHEM MUHAMMED</span>
                  <span className="mono">TECHNICAL &amp; PRODUCTION MANAGER</span>
                </div>
                <button
                  type="button"
                  className="text-link text-link--button"
                  onClick={() => scrollTo("#contact")}
                  data-cursor="link"
                >
                  Start a conversation <ArrowUpRight size={14} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="about-metrics" y={24}>
          <div className="metric">
            <span className="metric-index mono">01</span>
            <strong>Concept → site</strong>
            <span className="mono">FULL EXECUTION LIFECYCLE</span>
          </div>
          <div className="metric">
            <span className="metric-index mono">02</span>
            <strong>3D → shop drawings</strong>
            <span className="mono">TECHNICAL TRANSLATION</span>
          </div>
          <div className="metric">
            <span className="metric-index mono">03</span>
            <strong>Built to last</strong>
            <span className="mono">STRUCTURAL &amp; MATERIAL LOGIC</span>
          </div>
          <div className="metric">
            <span className="metric-index mono">04</span>
            <strong>On the ground</strong>
            <span className="mono">CAIRO, EGYPT</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
