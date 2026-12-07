"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const experience = [
  {
    number: "01",
    title: "Technical & Production Manager",
    company: "GOOD GAME Advertising",
    period: "Sep 2026 — Present",
    current: true,
    tags: ["Technical direction", "Production operations", "Large-scale builds"],
    bullets: [
      "Directing technical and production operations for large-scale advertising, BTL activations, exhibitions, and events.",
      "Leading the end-to-end execution lifecycle from 3D conceptual design handover to final on-site delivery.",
      "Overseeing workshop manufacturing, material optimization, and quality control across carpentry, CNC routing, and finishing processes.",
      "Managing technical teams, resolving complex site challenges, and ensuring strict adherence to timelines and safety standards.",
    ],
  },
  {
    number: "02",
    title: "Technical & Production Engineer",
    company: "BTL HOUSE",
    period: "Sep 2024 — 2026",
    current: false,
    tags: ["Shop drawings", "Finalizing", "Fabrication oversight"],
    bullets: [
      "Managed the full project lifecycle for BTL activations, exhibitions, and events from initial 3D conceptual design handover to final client delivery.",
      "Developed comprehensive, high-quality architectural shop drawings and detailed production files ensuring structural stability and material optimization.",
      "Acted as a Finalizer, reviewing and prepping final digital design paths and production files to prevent execution and machine errors.",
      "Prepared, reviewed, and optimized large-scale printing files and corporate branding logos, meticulously auditing artwork for errors or low resolution prior to production.",
      "Supervised fabrication processes across manufacturing workshops, maintaining strict quality control over materials, CNC routing, and carpentry.",
      "Led on-site installation and execution, resolving immediate technical, structural, and alignment issues on the field under tight deadlines.",
      "Interfaced directly with corporate clients to manage modifications, address technical feedback, and present structural alternatives to unfeasible concepts.",
      "Demonstrated agile problem-solving on-site, including emergency technical rectifications and manual color matching/finishing adjustments under pressure.",
    ],
  },
  {
    number: "03",
    title: "Production Engineer",
    company: "More Company for Office Furniture",
    period: "Earlier role",
    current: false,
    tags: ["Manufacturing", "Quality control", "Assembly"],
    bullets: [
      "Oversaw manufacturing workflows for premium office furniture pieces, ensuring adherence to technical drawings and quality standards.",
      "Monitored assembly, material sourcing, and final finishing stages before distribution and installation.",
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !lineRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 62%",
            end: "bottom 72%",
            scrub: 0.7,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="EXPERIENCE / TRACK RECORD"
          aside={<span>BUILT IN THE FIELD</span>}
        >
          A CAREER BUILT
          <br />
          <span className="title-outline">ON EXECUTION.</span>
        </SectionHeading>

        <div className="experience-intro">
          <p>
            Three environments. One constant: the discipline of taking a design from the
            screen and making it stand, align and perform in the real world.
          </p>
          <span className="mono">CV / LAST UPDATED 2026</span>
        </div>

        <div ref={sectionRef} className="experience-timeline">
          <div className="timeline-rail" aria-hidden="true">
            <span ref={lineRef} className="timeline-rail-fill" />
          </div>

          {experience.map((role) => (
            <article key={role.company} className="experience-row">
              <div className="experience-meta">
                <span className="experience-number mono">{role.number}</span>
                <span className="experience-period mono">{role.period}</span>
                {role.current ? (
                  <span className="experience-current mono"><i /> CURRENT</span>
                ) : null}
              </div>

              <span className="experience-node" aria-hidden="true">
                <i />
              </span>

              <Reveal className="experience-body" y={32}>
                <div className="experience-heading">
                  <div>
                    <h3>{role.title}</h3>
                    <p className="experience-company">{role.company}</p>
                  </div>
                  <ArrowUpRight size={22} strokeWidth={1.3} />
                </div>

                <div className="experience-tags mono">
                  {role.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <ul className={`experience-bullets ${role.bullets.length > 5 ? "is-two-col" : ""}`}>
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>
                      <span className="bullet-mark" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>

        <Reveal className="experience-foot mono" y={18}>
          <span>END OF TIMELINE</span>
          <span>REFERENCES AVAILABLE ON REQUEST</span>
        </Reveal>
      </div>
    </section>
  );
}
