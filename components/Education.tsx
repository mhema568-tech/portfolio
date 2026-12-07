"use client";

import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const training = [
  { index: "01", title: "Architectural Shop Drawing", org: "Arvil Group" },
  { index: "02", title: "BIM Development Course", org: "Niqat Global" },
  { index: "03", title: "Interior & Decoration Design", org: "Soldag Design" },
  { index: "04", title: "Fine Arts Workshops", org: "Relief · Sculpture · Painting" },
];

const workshops = [
  "Relief & Bas-Relief Sculpture",
  "Statue Sculpting",
  "Pencil",
  "Acrylic",
  "Still Life Painting",
];

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="EDUCATION / TRAINING"
          aside={<span>APPLIED ARTS — CAIRO</span>}
        >
          TRAINED TO
          <br />
          <span className="title-outline">DETAIL.</span>
        </SectionHeading>

        <div className="education-grid">
          <Reveal className="degree-card" y={32}>
            <div className="degree-top mono">
              <span>FORMAL EDUCATION / 01</span>
              <GraduationCap size={17} strokeWidth={1.3} />
            </div>
            <p className="degree-kicker mono">BACHELOR&apos;S DEGREE</p>
            <h3>APPLIED ARTS</h3>
            <p className="degree-department">Department of Decoration</p>
            <p className="degree-school mono">FACULTY OF APPLIED ARTS</p>
            <div className="degree-grades">
              <div>
                <span className="mono">GENERAL GRADE</span>
                <strong>Very Good</strong>
              </div>
              <div>
                <span className="mono">GRADUATION PROJECT</span>
                <strong>Excellent</strong>
              </div>
            </div>
            <div className="degree-mark" aria-hidden="true">
              <Award size={92} strokeWidth={0.6} />
              <span className="mono">IM /<br />AA</span>
            </div>
            <span className="degree-watermark mono">DECORATION / APPLIED ARTS</span>
          </Reveal>

          <div className="training-wrap">
            <div className="training-head mono">
              <span>TRAINING &amp; WORKSHOPS / 04</span>
              <span>CONTINUOUS PRACTICE</span>
            </div>
            <div className="training-list">
              {training.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05} y={18}>
                  <div className="training-item" data-cursor="link">
                    <span className="training-index mono">{item.index}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.org}</p>
                    </div>
                    <ArrowUpRight size={18} strokeWidth={1.3} />
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="workshop-block" delay={0.1} y={20}>
              <span className="mono">FINE ARTS / MEDIUMS</span>
              <div className="workshop-tags">
                {workshops.map((workshop) => (
                  <span key={workshop}>{workshop}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
