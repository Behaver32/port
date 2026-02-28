"use client";

import { motion, useScroll, useSpring } from "motion/react";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const spring = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  return (
    <div className="fixed right-4 top-1/2 z-40 hidden h-40 w-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/20 md:block">
      <motion.div className="absolute inset-x-0 top-0 origin-top bg-white" style={{ scaleY: spring }} />
    </div>
  );
};

