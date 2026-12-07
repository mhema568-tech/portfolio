"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import Magnetic from "@/components/ui/Magnetic";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <div className="hero-scene-fallback" aria-hidden="true" />,
});

const lineVariants = {
  hidden: { y: "115%" },
  show: (delay: number) => ({
    y: "0%",
    transition: { duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function Hero({ introReady }: { introReady: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const node = sectionRef.current;
    if (!node) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;
      node.style.setProperty("--mx", currentX.toFixed(4));
      node.style.setProperty("--my", currentY.toFixed(4));
      raf = requestAnimationFrame(animate);
    };

    const onMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <section ref={sectionRef} id="home" className="hero" aria-label="Introduction">
      <div className="hero-scene" aria-hidden="true">
        <HeroScene />
        <div className="hero-scene-vignette" />
        <div className="hero-scene-glow" />
      </div>

      <div className="hero-blueprint" aria-hidden="true">
        <div className="hero-blueprint-grid" />
        <div className="bp-parallax bp-parallax--back">
          <svg className="bp-svg" viewBox="0 0 1600 900" preserveAspectRatio="none">
            <g className="bp-line-group">
              <path pathLength={1} d="M0 132H470M470 132V382M470 382H350M350 382V214" />
              <path pathLength={1} d="M1180 88H1530M1530 88V252M1530 252H1430" />
              <path pathLength={1} d="M92 770H440M92 770V580M92 580H200" />
              <path pathLength={1} d="M935 60V148M905 104H965" />
              <path pathLength={1} d="M750 780V850M718 815H782" />
              <circle pathLength={1} cx="1342" cy="346" r="34" />
              <circle pathLength={1} cx="1342" cy="346" r="3" />
              <path pathLength={1} d="M1342 296V312M1342 380V396M1292 346H1308M1376 346H1392" />
              <path pathLength={1} d="M1110 735L1240 805L1175 770L1110 735Z" />
            </g>
          </svg>
        </div>
        <div className="bp-parallax bp-parallax--mid">
          <span className="bp-label bp-label--1 mono">AXIS 04 / STRUCTURAL GRID</span>
          <span className="bp-label bp-label--2 mono">TOLERANCE ± 2 MM</span>
          <span className="bp-label bp-label--3 mono">DETAIL / CONNECTION A</span>
          <span className="bp-cross bp-cross--1" />
          <span className="bp-cross bp-cross--2" />
          <span className="bp-cross bp-cross--3" />
        </div>
        <div className="bp-parallax bp-parallax--front">
          <div className="hero-measure">
            <span className="hero-measure-line" />
            <span className="hero-measure-tick hero-measure-tick--top" />
            <span className="hero-measure-tick hero-measure-tick--bottom" />
            <span className="hero-measure-label mono">4800</span>
          </div>
          <div className="hero-scale mono">
            <span>0</span><i /><span>1</span><i /><span>2 M</span>
          </div>
          <span className="bp-coordinate mono">30.0444° N / 31.2357° E</span>
        </div>
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-eyebrow mono"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={introReady ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 0.05 }}
        >
          <span className="hero-eyebrow-dot" />
          <span>TECHNICAL &amp; PRODUCTION MANAGER</span>
          <span className="hero-eyebrow-sep">/</span>
          <span>CAIRO, EG</span>
        </motion.div>

        <h1 className="hero-title" aria-label="From concept to reality.">
          <span className="hero-title-line">
            <span className="line-mask">
              <motion.span
                custom={0.12}
                variants={lineVariants}
                initial={reduce ? false : "hidden"}
                animate={introReady ? "show" : "hidden"}
              >
                FROM CONCEPT
              </motion.span>
            </span>
          </span>
          <span className="hero-title-line hero-title-line--accent">
            <span className="line-mask">
              <motion.span
                custom={0.24}
                variants={lineVariants}
                initial={reduce ? false : "hidden"}
                animate={introReady ? "show" : "hidden"}
              >
                TO REALITY<span className="hero-title-period">.</span>
              </motion.span>
            </span>
          </span>
        </h1>

        <motion.div
          className="hero-identity"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={introReady ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-identity-bar" />
          <div>
            <p className="hero-name">IBRAHEM MUHAMMED</p>
            <p className="hero-role">Technical &amp; Production Manager <span>/</span> Advertising &amp; BTL Expert</p>
          </div>
        </motion.div>

        <motion.p
          className="hero-copy"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={introReady ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
        >
          Transforming creative ideas into technically precise,
          production-ready experiences.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={introReady ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
        >
          <Magnetic strength={0.18}>
            <button
              className="btn btn--primary"
              onClick={() => scrollTo("#projects")}
              data-cursor="link"
            >
              <span>Explore my work</span>
              <ArrowUpRight className="btn-icon" size={16} strokeWidth={1.7} />
            </button>
          </Magnetic>
          <Magnetic strength={0.16}>
            <button
              className="btn btn--ghost"
              onClick={() => scrollTo("#contact")}
              data-cursor="link"
            >
              <span>Let&apos;s connect</span>
              <span className="btn-arrow-line" />
            </button>
          </Magnetic>
        </motion.div>
      </div>

      <motion.div
        className="hero-foot"
        initial={reduce ? false : { opacity: 0 }}
        animate={introReady ? { opacity: 1 } : undefined}
        transition={{ duration: 0.8, delay: 1.05 }}
      >
        <button className="hero-scroll mono" onClick={() => scrollTo("#about")} data-cursor="link">
          <span className="hero-scroll-icon"><ArrowDown size={13} /></span>
          <span>SCROLL TO EXPLORE</span>
        </button>
        <span className="hero-foot-center mono">FROM CONCEPT TO REALITY — PORTFOLIO 2026</span>
        <span className="hero-foot-right mono">BUILD / 001 — CAIRO, EGYPT</span>
      </motion.div>
    </section>
  );
}
