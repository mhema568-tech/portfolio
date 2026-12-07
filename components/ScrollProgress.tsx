"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const fillRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;
      if (labelRef.current) labelRef.current.textContent = `${String(Math.round(progress * 100)).padStart(3, "0")}`;
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="scroll-progress mono" aria-hidden="true">
      <span className="scroll-progress-label" ref={labelRef}>000</span>
      <span className="scroll-progress-track"><span ref={fillRef} /></span>
      <span>END</span>
    </div>
  );
}
