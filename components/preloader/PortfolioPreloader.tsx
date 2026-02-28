"use client";

import { AnimatePresence, motion } from "motion/react";

import { SITE } from "@/lib/constants/site";

interface PortfolioPreloaderProps {
  visible: boolean;
  progress: number;
  chapter: string;
  loadedCount: number;
  totalCount: number;
  frameCount: number;
  error: string | null;
  onRetry: () => void;
}

export const PortfolioPreloader = ({
  visible,
  progress,
  chapter,
  loadedCount,
  totalCount,
  frameCount,
  error,
  onRetry,
}: PortfolioPreloaderProps) => {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const currentFrameTick = Math.max(1, Math.round((clamped / 100) * Math.max(frameCount, 90)));

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-black px-4 py-8 sm:px-8 sm:py-10"
          initial={{ clipPath: "inset(0 0 0 0 round 0px)" }}
          animate={{ clipPath: "inset(0 0 0 0 round 0px)" }}
          exit={{ clipPath: "inset(0 0 100% 0 round 0px)", transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="flex items-start justify-between text-[11px] uppercase tracking-[0.22em] text-white/70">
            <div>
              <p>{SITE.name}</p>
              <p className="mt-1 text-white/45">{SITE.role}</p>
            </div>
            <motion.p
              key={chapter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {chapter}
            </motion.p>
          </div>

          <div className="space-y-8">
            <div className="overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-[4px] rounded-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: `${clamped}%` }}
              />
            </div>

            <div className="flex items-end justify-between gap-4">
              <div>
                <motion.p
                  key={String(clamped)}
                  initial={{ opacity: 0.45, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-heading text-[clamp(3rem,18vw,8rem)] leading-none tracking-tightest"
                >
                  {clamped.toString().padStart(2, "0")}
                </motion.p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/55">
                  Frame {currentFrameTick.toString().padStart(4, "0")}
                </p>
              </div>

              <p className="text-right text-xs uppercase tracking-[0.2em] text-white/55">
                {loadedCount}/{Math.max(totalCount, 1)} assets
              </p>
            </div>

            {error ? (
              <div className="rounded-2xl border border-white/20 bg-white/[0.04] p-4 text-sm text-white/80">
                <p>{error}</p>
                <button
                  type="button"
                  data-cursor="Retry"
                  className="mt-4 inline-flex items-center rounded-full border border-white/35 px-4 py-2 text-xs uppercase tracking-[0.18em]"
                  onClick={onRetry}
                >
                  Retry Loading
                </button>
              </div>
            ) : null}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

