"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useMemo, useRef, useState } from "react";
import ProjectModal from "@/components/ProjectModal";
import SectionHeading from "@/components/SectionHeading";
import { LINKEDIN_URL, projects, type Project } from "@/lib/data";

const TILT_X = 4;
const TILT_Y = 7;

function ProjectCard({
  project,
  onOpen,
  reduce,
}: {
  project: Project;
  onOpen: () => void;
  reduce: boolean | null;
}) {
  const move = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--tilt-y", `${(x * TILT_Y).toFixed(2)}deg`);
    node.style.setProperty("--tilt-x", `${(-y * TILT_X).toFixed(2)}deg`);
    node.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
    node.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`);
  };

  const leave = (event: React.PointerEvent<HTMLButtonElement>) => {
    const node = event.currentTarget;
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--glow-x", "50%");
    node.style.setProperty("--glow-y", "50%");
  };

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -18, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="project-card"
    >
      <button
        type="button"
        className="project-card-inner"
        onClick={onOpen}
        onPointerMove={move}
        onPointerLeave={leave}
        data-cursor="view"
        aria-label={`View ${project.title} — ${project.client}`}
      >
        <div className="project-media">
          <div className="project-media-zoom">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 50vw"
              quality={90}
              placeholder="blur"
              className="project-image"
            />
          </div>

          <div className="project-veil" />
          <div className="project-glow" />
          <div className="project-frame" aria-hidden="true">
            <span /><span /><span /><span />
          </div>

          <div className="project-top mono">
            <span>{project.index}</span>
            <span>{project.client}</span>
          </div>

          <div className="project-reveal">
            <span className="mono">{project.category}</span>
            <h3>{project.title}</h3>
            <span className="project-reveal-cta mono">
              VIEW PROJECT
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const selectedIndex = useMemo(
    () => (selectedId ? projects.findIndex((project) => project.id === selectedId) : -1),
    [selectedId],
  );
  const selected = selectedIndex >= 0 ? projects[selectedIndex] : null;

  const openProject = useCallback((id: string) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setSelectedId(id);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedId(null);
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  const next = useCallback(() => {
    const current = selectedIndex >= 0 ? selectedIndex : 0;
    setSelectedId(projects[(current + 1) % projects.length].id);
  }, [selectedIndex]);

  const prev = useCallback(() => {
    const current = selectedIndex >= 0 ? selectedIndex : 0;
    setSelectedId(projects[(current - 1 + projects.length) % projects.length].id);
  }, [selectedIndex]);

  return (
    <>
      <section id="projects" className="section projects">
        <div className="container">
          <SectionHeading
            index="03"
            eyebrow="BUILT WORK / SELECTED PROJECTS"
            aside={<span>{String(projects.length).padStart(2, "0")} PROJECTS — CAIRO, EG</span>}
          >
            FROM CONCEPT
            <br />
            <span className="title-outline">TO REALITY.</span>
          </SectionHeading>

          <div className="projects-intro">
            <p>
              Selected stands and brand environments delivered from first concept to
              on-site build — structure, lighting, screens and finishing handled as one
              system.
            </p>
            <div className="projects-count mono">
              <span><i /> AVAILABLE FOR PRODUCTION</span>
              <span>CAIRO / EG</span>
            </div>
          </div>

          <motion.div layout={!reduce} className="project-grid">
            <AnimatePresence mode="popLayout">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  reduce={reduce}
                  onOpen={() => openProject(project.id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="projects-link">
            <motion.a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-cta"
              data-cursor="link"
              aria-label="Visit Ibrahem Muhammed's LinkedIn profile to explore more projects"
              initial={reduce ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="linkedin-cta-question">Want to explore more of my projects?</span>
              <span className="linkedin-cta-line">
                <svg
                  className="linkedin-cta-icon"
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>Visit my LinkedIn profile</span>
                <ArrowUpRight size={13} strokeWidth={1.6} className="linkedin-cta-arrow" />
              </span>
            </motion.a>
          </div>

          <div className="projects-foot mono">
            <span>SELECTED PROJECTS / EXHIBITION &amp; BTL DELIVERY</span>
            <span>SELECT A PROJECT TO OPEN THE FULL VIEW</span>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selected}
        index={selectedIndex < 0 ? 0 : selectedIndex}
        total={projects.length}
        onClose={closeProject}
        onNext={next}
        onPrev={prev}
      />
    </>
  );
}
