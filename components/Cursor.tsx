"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type CursorMode = "default" | "link" | "view";

export default function Cursor() {
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("VIEW");

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 360, damping: 32, mass: 0.45 });
  const ringY = useSpring(dotY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    document.documentElement.classList.add("custom-cursor");

    const move = (event: PointerEvent) => {
      dotX.set(event.clientX);
      dotY.set(event.clientY);
    };

    const over = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const holder = target?.closest<HTMLElement>("[data-cursor]");
      const next = (holder?.dataset.cursor as CursorMode | undefined) ?? "default";
      if (holder?.dataset.cursorLabel) setLabel(holder.dataset.cursorLabel);
      else setLabel(next === "view" ? "VIEW" : "OPEN");
      setMode(next);
    };

    const leave = () => {
      dotX.set(-100);
      dotY.set(-100);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);

    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [dotX, dotY]);

  return (
    <div className="cursor-layer" aria-hidden="true">
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY }}
        animate={{ scale: mode === "view" ? 0.55 : 1 }}
        transition={{ duration: 0.25 }}
      />
      <motion.div
        className={`cursor-ring cursor-ring--${mode}`}
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: mode === "view" ? 1 : mode === "link" ? 1.35 : 1,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      >
        <span>{mode === "view" ? label : ""}</span>
      </motion.div>
    </div>
  );
}
