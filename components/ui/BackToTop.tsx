"use client";

import { ChevronUp } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export const BackToTop = () => {
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();
  const visible = useTransform(scrollY, [200, 800], [0, 1]);

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      data-cursor="Top"
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white shadow-soft backdrop-blur-md"
      style={{ opacity: visible, scale: visible }}
      onClick={() => scrollTo(0)}
    >
      <ChevronUp size={18} />
    </motion.button>
  );
};

