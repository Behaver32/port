"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const isFinePointer = () => {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(pointer: fine)").matches;
};

export const CustomCursor = () => {
  const prefersReducedMotion = useReducedMotionPreference();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const dotX = useSpring(x, { stiffness: 850, damping: 45, mass: 0.1 });
  const dotY = useSpring(y, { stiffness: 850, damping: 45, mass: 0.1 });
  const ringX = useSpring(x, { stiffness: 280, damping: 28, mass: 0.32 });
  const ringY = useSpring(y, { stiffness: 280, damping: 28, mass: 0.32 });

  useEffect(() => {
    if (prefersReducedMotion || !isFinePointer()) {
      setEnabled(false);
      document.body.classList.remove("cursor-none");
      return;
    }

    setEnabled(true);
    document.body.classList.add("cursor-none");

    return () => {
      document.body.classList.remove("cursor-none");
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const onLeave = () => {
      x.set(-100);
      y.set(-100);
    };

    const onOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>("[data-cursor]");

      if (cursorTarget) {
        setHovering(true);
        setLabel(cursorTarget.dataset.cursor ?? "");
      }
    };

    const onOut = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorTarget) {
        setHovering(false);
        setLabel("");
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("mouseover", onOver, true);
    document.addEventListener("mouseout", onOut, true);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("mouseover", onOver, true);
      document.removeEventListener("mouseout", onOut, true);
    };
  }, [enabled, x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed left-0 top-0 z-[90] h-2.5 w-2.5 rounded-full bg-white mix-blend-difference pointer-events-none"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      <motion.div
        aria-hidden
        className="fixed left-0 top-0 z-[89] pointer-events-none flex items-center justify-center rounded-full border border-white/60 bg-white/5 text-[10px] uppercase tracking-[0.16em] text-white"
        style={{
          x: ringX,
          y: ringY,
          width: hovering ? 90 : 42,
          height: hovering ? 90 : 42,
          translateX: "-50%",
          translateY: "-50%",
          backdropFilter: hovering ? "blur(4px)" : "blur(0px)",
        }}
      >
        <span className="pointer-events-none">{label}</span>
      </motion.div>
    </>
  );
};

