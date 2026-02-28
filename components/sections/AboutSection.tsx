"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import SplitType from "split-type";
import { useEffect, useRef } from "react";

import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

export const AboutSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  const splitRef = useRef<SplitType | null>(null);
  const wordNodesRef = useRef<HTMLElement[]>([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 40%"],
  });

  useEffect(() => {
    const element = textRef.current;
    if (!element || prefersReducedMotion) {
      return;
    }

    splitRef.current = new SplitType(element, {
      types: "words",
      tagName: "span",
    });

    wordNodesRef.current = splitRef.current.words as HTMLElement[];
    wordNodesRef.current.forEach((word) => {
      word.style.opacity = "0.12";
      word.style.transform = "translateY(16px)";
      word.style.willChange = "transform, opacity";
      word.style.display = "inline-block";
      word.style.transition = "opacity 0.18s linear, transform 0.24s ease-out";
    });

    return () => {
      splitRef.current?.revert();
      splitRef.current = null;
      wordNodesRef.current = [];
    };
  }, [prefersReducedMotion]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReducedMotion) {
      return;
    }

    const words = wordNodesRef.current;
    const count = words.length;
    if (!count) {
      return;
    }

    words.forEach((word, index) => {
      const start = (index / count) * 0.65;
      const end = start + 0.22;
      const progress = Math.min(1, Math.max(0, (latest - start) / (end - start)));
      const opacity = 0.12 + progress * 0.88;
      const y = (1 - progress) * 16;

      word.style.opacity = opacity.toFixed(2);
      word.style.transform = `translateY(${y.toFixed(2)}px)`;
    });
  });

  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.5], [0, 1, 1]);
  const titleY = useTransform(scrollYProgress, [0, 0.3], [30, 0]);

  return (
    <section id="about" ref={sectionRef} className="section-shell relative overflow-hidden border-t border-white/10">
      <div className="overlay-grid absolute inset-0 opacity-30" />

      <motion.div className="relative z-10 mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr,1.4fr]" style={{ opacity: titleOpacity, y: titleY }}>
        <div>
          <p className="section-eyebrow">About</p>
          <h2 className="mt-3 text-[var(--text-3xl)] leading-[0.95]">Building narrative-first digital products</h2>
        </div>

        <p ref={textRef} className="text-[var(--text-lg)] leading-[1.7] text-white/85">
          I am a web developer focused on turning brands and ideas into cinematic browser experiences. My approach blends
          performance engineering with direction-level motion design, so every scroll feels intentional, alive, and deeply
          memorable while staying robust for production teams.
        </p>
      </motion.div>
    </section>
  );
};

