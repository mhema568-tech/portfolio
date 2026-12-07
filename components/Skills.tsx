"use client";

import {
  Factory,
  FileCheck,
  Languages,
  Layers,
  PenTool,
  Ruler,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const skillGroups = [
  {
    index: "01",
    title: "Engineering & CAD",
    icon: Ruler,
    code: "ENG / CAD",
    skills: [
      { name: "AutoCAD", note: "Advanced" },
      { name: "BIM Development", note: "Workflow" },
      { name: "SketchUp", note: "3D" },
    ],
  },
  {
    index: "02",
    title: "Design & Finalizing",
    icon: PenTool,
    code: "DSN / PREP",
    skills: [
      { name: "Adobe Illustrator", note: "Vector paths / Finalizing" },
      { name: "Adobe Photoshop", note: "Production artwork" },
      { name: "Adobe Animate", note: "Motion" },
      { name: "Lightroom", note: "Image finishing" },
    ],
  },
  {
    index: "03",
    title: "Production Knowledge",
    icon: Factory,
    code: "FAB / SITE",
    skills: [
      { name: "Material Science", note: "Wood / Acrylic / Steel" },
      { name: "CNC Fabrication", note: "Routing / Toolpaths" },
      { name: "Booth Structural Support", note: "Engineering" },
      { name: "Exhibition Site Management", note: "On-site" },
      { name: "Manual Color Mixing", note: "Finishing" },
      { name: "On-Site Troubleshooting", note: "Live resolution" },
    ],
  },
];

const softSkills = [
  "Structural Problem Solving & Value Engineering",
  "High-Pressure Crisis Management",
  "Client & Stakeholder Communication",
  "Time Management & Deadline Driven",
  "Continuous Self-Development",
];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="TECHNICAL SKILLS / SYSTEM MAP"
          aside={<span>DISCIPLINES — NOT PERCENTAGES</span>}
        >
          A COMPLETE
          <br />
          <span className="title-outline">PRODUCTION TOOLKIT.</span>
        </SectionHeading>

        <div className="skills-intro">
          <p>
            A cross-disciplinary toolkit covering the distance between a 3D file and a
            finished, installed environment — from CAD and final artwork to fabrication
            logic and live site resolution.
          </p>
          <div className="skills-status mono">
            <span><i /> SYSTEM READY</span>
            <span>REV. 2026.01</span>
          </div>
        </div>

        <Reveal className="skills-dashboard" y={30}>
          <div className="dashboard-bar mono">
            <span>IM / TECHNICAL PROFILE</span>
            <span>DISCIPLINE MAP — 03 MODULES</span>
            <span className="dashboard-coordinates">30.0444° N / 31.2357° E</span>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-group" key={group.title}>
                  <div className="skill-group-head">
                    <div className="skill-group-icon">
                      <Icon size={20} strokeWidth={1.4} />
                    </div>
                    <span className="mono">{group.index} / {group.code}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <ul className="skill-list">
                    {group.skills.map((skill, index) => (
                      <li key={skill.name} className="skill-row">
                        <span className="skill-index mono">{String(index + 1).padStart(2, "0")}</span>
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-note mono">{skill.note}</span>
                        <span className="skill-scan" aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
                  <div className="skill-group-foot mono">
                    <span>{String(group.skills.length).padStart(2, "0")} DISCIPLINES</span>
                    <span className="skill-signal"><i /><i /><i /><i /></span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="skills-bottom">
            <div className="soft-skills">
              <div className="skills-bottom-label mono">
                <ShieldCheck size={15} />
                <span>SOFT SKILLS / FIELD-TESTED</span>
              </div>
              <div className="soft-tags">
                {softSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
            <div className="languages">
              <div className="skills-bottom-label mono">
                <Languages size={15} />
                <span>LANGUAGES</span>
              </div>
              <div className="language-row">
                <span>Arabic <i className="mono">NATIVE</i></span>
                <span>English <i className="mono">GOOD</i></span>
              </div>
            </div>
          </div>

          <div className="dashboard-extra mono">
            <span><FileCheck size={13} /> OFFICE SUITE / WORD — POWERPOINT</span>
            <span><Wrench size={13} /> VALUE ENGINEERING / MATERIAL OPTIMIZATION</span>
            <span><Layers size={13} /> 3D HANDOVER → SHOP DRAWINGS → BUILD</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
