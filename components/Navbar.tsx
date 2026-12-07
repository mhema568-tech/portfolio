"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

const links = [
  { id: "home", label: "Home", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "skills", label: "Skills", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
];

export default function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const menuWasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: [0, 0.05, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    return () => document.documentElement.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);

      if (event.key !== "Tab" || !menuOpen) return;

      const focusable = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".nav button:not([disabled]), .mobile-menu button:not([disabled]), .mobile-menu a[href]",
        ),
      ).filter((element) => element.offsetParent !== null);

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
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      menuWasOpen.current = true;
    } else if (menuWasOpen.current) {
      menuWasOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    setActive(id);
    scrollTo(`#${id}`);
  };

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
        <button className="nav-logo" onClick={() => go("home")} aria-label="Ibrahem Muhammed — go to top" data-cursor="link">
          <span className="nav-logo-mark">IM<span>.</span></span>
          <span className="nav-logo-meta mono">TECHNICAL<br />PRODUCTION</span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <button
              key={link.id}
              className={`nav-link ${active === link.id ? "is-active" : ""}`}
              onClick={() => go(link.id)}
              data-cursor="link"
            >
              <span>{link.label}</span>
              {active === link.id ? (
                <motion.span layoutId="nav-active" className="nav-active" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              ) : null}
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <button className="nav-cta" onClick={() => go("contact")} data-cursor="link">
            <span>Let&apos;s talk</span>
            <ArrowUpRight size={14} strokeWidth={1.8} />
          </button>
          <button
            ref={menuButtonRef}
            className="nav-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            data-cursor="link"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={menuPanelRef}
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mobile-menu-inner">
              <div className="mobile-menu-head mono">
                <span>NAVIGATION / IM.</span>
                <span>CAIRO — EG</span>
              </div>
              <nav className="mobile-menu-links" aria-label="Mobile navigation">
                {links.map((link, index) => (
                  <motion.button
                    key={link.id}
                    className={`mobile-link ${active === link.id ? "is-active" : ""}`}
                    onClick={() => go(link.id)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ delay: 0.06 * index + 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="mono">{link.index}</span>
                    <span>{link.label}</span>
                    <ArrowUpRight size={24} />
                  </motion.button>
                ))}
              </nav>
              <div className="mobile-menu-foot mono">
                <a href="mailto:Mhema568@gmail.com">Mhema568@gmail.com</a>
                <a href="tel:+201032697721">01032697721</a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
