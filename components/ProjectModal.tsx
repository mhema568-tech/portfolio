"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/data";

export default function ProjectModal({
  project,
  onClose,
  onNext,
  onPrev,
  index,
  total,
}: {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  index: number;
  total: number;
}) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("modal-open");
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrev();

      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      document.documentElement.classList.remove("modal-open");
    };
  }, [project, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — project preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            className="project-modal-panel"
            initial={reduce ? false : { y: 46, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: 32, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="modal-topbar">
              <div className="modal-topbar-meta mono">
                <span>SELECTED WORK / {project.index}</span>
                <span>{String(index + 1).padStart(2, "0")} OF {String(total).padStart(2, "0")}</span>
              </div>
              <button
                ref={closeRef}
                className="modal-close"
                onClick={onClose}
                aria-label="Close project preview"
                data-cursor="link"
              >
                <span className="mono">CLOSE</span>
                <X size={19} strokeWidth={1.5} />
              </button>
            </div>

            <div className="modal-grid">
              <motion.div
                className="modal-media"
                initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 58vw"
                  quality={90}
                  placeholder="blur"
                  className="modal-image"
                />
                <div className="modal-media-shade" />
                <div className="modal-media-corners" aria-hidden="true">
                  <span /><span /><span /><span />
                </div>
                <span className="modal-media-project mono">{project.client}</span>
                <span className="modal-media-index mono">{project.index}</span>
              </motion.div>

              <div className="modal-info">
                <div className="modal-info-top mono">
                  <span>{project.category}</span>
                  <span>IM / 2026</span>
                </div>
                <h2>{project.title}</h2>
                <p className="modal-summary">{project.summary}</p>

                <div className="modal-scope">
                  <span className="mono">SCOPE / DISCIPLINES</span>
                  <ul>
                    {project.scope.map((item) => (
                      <li key={item}>
                        <span className="mono">+</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-note">
                  <span className="mono">PROJECT</span>
                  <p>
                    {project.title} — {project.category.toLowerCase()}. Photography from the
                    completed build.
                  </p>
                </div>

                <div className="modal-actions">
                  <a
                    href="mailto:Mhema568@gmail.com?subject=Project%20enquiry"
                    className="btn btn--primary modal-cta"
                    data-cursor="link"
                  >
                    <span>Discuss a project</span>
                    <ArrowUpRight size={16} strokeWidth={1.7} />
                  </a>
                  <div className="modal-nav">
                    <button onClick={onPrev} aria-label="Previous project" data-cursor="link">
                      <ArrowLeft size={18} />
                    </button>
                    <button onClick={onNext} aria-label="Next project" data-cursor="link">
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
