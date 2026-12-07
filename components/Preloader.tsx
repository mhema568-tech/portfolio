"use client";

import { useEffect, useRef, useState } from "react";

export default function Preloader({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("is-loading");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visited = sessionStorage.getItem("im-site-visited") === "true";

    if (reduce || visited) {
      // Completion is immediate for reduced motion and repeat visits.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(100);
      const quick = window.setTimeout(() => {
        sessionStorage.setItem("im-site-visited", "true");
        root.classList.remove("is-loading");
        root.classList.add("intro-ready");
        completeRef.current();
        setHidden(true);
      }, reduce ? 80 : 450);
      return () => window.clearTimeout(quick);
    }

    let current = 0;
    const increment = window.setInterval(() => {
      current = Math.min(100, current + Math.max(1, Math.round((100 - current) * 0.12)));
      setProgress(current);
      if (current >= 100) window.clearInterval(increment);
    }, 80);

    const finish = window.setTimeout(() => {
      setProgress(100);
      setLeaving(true);
      sessionStorage.setItem("im-site-visited", "true");
      root.classList.remove("is-loading");
      root.classList.add("intro-ready");
      completeRef.current();
      window.setTimeout(() => setHidden(true), 900);
    }, 1750);

    return () => {
      window.clearInterval(increment);
      window.clearTimeout(finish);
      root.classList.remove("is-loading");
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`preloader ${leaving ? "is-leaving" : ""}`} aria-hidden="true">
      <div className="preloader-grid" />
      <div className="preloader-top mono">
        <span>IM / PORTFOLIO</span>
        <span>CAIRO — EG</span>
      </div>
      <div className="preloader-center">
        <div className="preloader-mark">
          <span>IM</span>
          <i />
        </div>
        <p className="mono">CONSTRUCTING EXPERIENCE</p>
      </div>
      <div className="preloader-bottom">
        <div className="preloader-progress">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <div className="preloader-meta mono">
          <span>LOADING ASSETS</span>
          <span>{String(progress).padStart(3, "0")}%</span>
        </div>
      </div>
    </div>
  );
}
