"use client";

import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useMemo, useRef } from "react";

import { Magnetic } from "@/components/ui/Magnetic";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { SITE } from "@/lib/constants/site";
import type { FrameAsset } from "@/lib/types/sequence";
import { clamp, drawCoverToContext, getCanvasDpr } from "@/lib/utils/sequence";

interface SequenceScrollProps {
  frames: FrameAsset[];
  performanceMode: boolean;
}

export const SequenceScroll = ({ frames, performanceMode }: SequenceScrollProps) => {
  const prefersReducedMotion = useReducedMotionPreference();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bufferCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameIndexRef = useRef(-1);
  const pendingFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const drawFrame = useCallback(
    (index: number, force = false) => {
      const canvas = canvasRef.current;
      const buffer = bufferCanvasRef.current;
      if (!canvas || !buffer || frames.length === 0) {
        return;
      }

      const safeIndex = clamp(index, 0, frames.length - 1);
      if (!force && frameIndexRef.current === safeIndex) {
        return;
      }

      const frame = frames[safeIndex];
      const ctx = canvas.getContext("2d", { alpha: false });
      const bufferCtx = buffer.getContext("2d", { alpha: false });
      if (!ctx || !bufferCtx) {
        return;
      }

      const cssWidth = canvas.clientWidth;
      const cssHeight = canvas.clientHeight;

      drawCoverToContext({
        ctx: bufferCtx,
        canvasWidth: cssWidth,
        canvasHeight: cssHeight,
        frame,
      });

      ctx.clearRect(0, 0, cssWidth, cssHeight);
      ctx.drawImage(buffer, 0, 0, cssWidth, cssHeight);

      frameIndexRef.current = safeIndex;
    },
    [frames],
  );

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    if (!bufferCanvasRef.current) {
      bufferCanvasRef.current = document.createElement("canvas");
    }

    const buffer = bufferCanvasRef.current;
    if (!buffer) {
      return;
    }

    const dpr = getCanvasDpr(performanceMode);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const pixelWidth = Math.max(1, Math.floor(width * dpr));
    const pixelHeight = Math.max(1, Math.floor(height * dpr));

    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      const ctx = canvas.getContext("2d", { alpha: false });
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    if (buffer.width !== pixelWidth || buffer.height !== pixelHeight) {
      buffer.width = pixelWidth;
      buffer.height = pixelHeight;
      const bufferCtx = buffer.getContext("2d", { alpha: false });
      bufferCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    drawFrame(frameIndexRef.current > -1 ? frameIndexRef.current : 0, true);
  }, [drawFrame, performanceMode]);

  useEffect(() => {
    setupCanvas();

    const onResize = () => {
      setupCanvas();
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [setupCanvas]);

  useEffect(() => {
    if (frames.length > 0) {
      drawFrame(0, true);
    }
  }, [drawFrame, frames]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (frames.length <= 1) {
      return;
    }

    const rawFrame = Math.round(clamp(value, 0, 1) * (frames.length - 1));
    const step = prefersReducedMotion ? Math.max(1, Math.floor(frames.length / 22)) : 1;
    const nextFrame = clamp(Math.round(rawFrame / step) * step, 0, frames.length - 1);
    if (nextFrame === frameIndexRef.current) {
      return;
    }

    pendingFrameRef.current = nextFrame;

    if (rafRef.current) {
      return;
    }

    rafRef.current = requestAnimationFrame(() => {
      if (pendingFrameRef.current !== null) {
        drawFrame(pendingFrameRef.current);
      }
      pendingFrameRef.current = null;
      rafRef.current = null;
    });
  });

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const heroOpacity = useTransform(scrollYProgress, [0.02, 0.08, 0.16], [0, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0.02, 0.16], [50, -45]);
  const heroBlur = useMotionTemplate`blur(${useTransform(scrollYProgress, [0.02, 0.09, 0.16], [8, 0, 10])}px)`;

  const leftOpacity = useTransform(scrollYProgress, [0.22, 0.3, 0.4], [0, 1, 0]);
  const leftY = useTransform(scrollYProgress, [0.22, 0.4], [45, -30]);

  const rightOpacity = useTransform(scrollYProgress, [0.52, 0.6, 0.7], [0, 1, 0]);
  const rightY = useTransform(scrollYProgress, [0.52, 0.7], [45, -32]);

  const ctaOpacity = useTransform(scrollYProgress, [0.84, 0.91, 0.98], [0, 1, 0]);
  const ctaY = useTransform(scrollYProgress, [0.84, 0.98], [48, -24]);

  const transitionFade = useTransform(scrollYProgress, [0.9, 1], [0, 1]);

  const description = useMemo(
    () =>
      "I craft high-impact digital narratives where visual storytelling, performance, and interaction design move in sync.",
    [],
  );

  const motto = useMemo(
    () => "Precision in code. Emotion in motion. Experiences that stay memorable.",
    [],
  );

  return (
    <section id="hero" ref={sectionRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <canvas ref={canvasRef} className="h-full w-full" aria-label="Cinematic sequence canvas" />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/8 to-black/42" />

        <motion.div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center"
          style={{ opacity: heroOpacity, y: heroY, filter: heroBlur }}
        >
          <div className="glass max-w-4xl rounded-[2rem] px-6 py-6 md:px-10 md:py-8">
            <p className="section-eyebrow mb-4">My Name is {SITE.name}</p>
            <h1 className="font-heading text-[clamp(2rem,8vw,6.5rem)] leading-[0.95] tracking-tightest">
              {SITE.role}
            </h1>
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute left-4 top-1/2 max-w-[min(36rem,92vw)] -translate-y-1/2 md:left-14"
          style={{ opacity: leftOpacity, y: leftY }}
        >
          <div className="glass rounded-2xl px-5 py-4 md:px-6 md:py-5">
            <p className="section-eyebrow mb-3">Editorial Craft</p>
            <p className="text-lg leading-relaxed text-white/90 md:text-2xl">{description}</p>
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute bottom-[24%] right-4 max-w-[min(34rem,90vw)] md:right-14"
          style={{ opacity: rightOpacity, y: rightY }}
        >
          <div className="glass rounded-2xl px-5 py-4 text-right md:px-6 md:py-5">
            <p className="section-eyebrow mb-3">Motto</p>
            <p className="text-lg leading-relaxed text-white/92 md:text-2xl">{motto}</p>
          </div>
        </motion.div>

        <motion.div
          className="absolute inset-x-0 bottom-20 flex justify-center px-4"
          style={{ opacity: ctaOpacity, y: ctaY }}
        >
          <div className="glass rounded-full p-1.5">
            <Magnetic>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black"
              >
                Let&apos;s Build Your Next Experience
                <motion.span
                  className="inline-flex"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4, y: -2 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                >
                  <ArrowUpRight size={16} />
                </motion.span>
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: transitionFade }} />
      </div>
    </section>
  );
};

