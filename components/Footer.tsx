"use client";

import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">IM<span>.</span></span>
          <p>
            IBRAHEM MUHAMMED<br />
            TECHNICAL &amp; PRODUCTION MANAGER<br />
            CAIRO, EGYPT
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(href);
              }}
              data-cursor="link"
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          className="footer-top-button"
          onClick={() => scrollTo(0)}
          aria-label="Back to top"
          data-cursor="link"
        >
          <ArrowUp size={20} strokeWidth={1.4} />
        </button>
      </div>

      <div className="footer-bottom mono">
        <span>© 2026 IBRAHEM MUHAMMED. ALL RIGHTS RESERVED.</span>
        <span className="footer-disclaimer">
          PROJECT PHOTOGRAPHY FROM COMPLETED BUILDS.
        </span>
        <span>DESIGNED &amp; BUILT WITH INTENT.</span>
      </div>
    </footer>
  );
}
