"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

import { SKILLS_MARQUEE } from "@/lib/constants/site";

export const SkillsMarqueeSection = () => {
  const [direction, setDirection] = useState<"normal" | "reverse">("normal");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? latest;
    if (latest > previous) {
      setDirection("normal");
    } else if (latest < previous) {
      setDirection("reverse");
    }
  });

  const items = [...SKILLS_MARQUEE, ...SKILLS_MARQUEE];

  return (
    <section className="relative overflow-hidden border-y border-white/10 py-8">
      <motion.div
        className="flex min-w-max gap-3"
        style={{ animationDirection: direction }}
        animate={{ x: direction === "normal" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="rounded-full border border-white/20 bg-white/[0.03] px-5 py-2 text-xs uppercase tracking-[0.2em] text-white/70"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  );
};

