"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { CustomCursor } from "@/components/cursor/CustomCursor";
import { FloatingNav } from "@/components/nav/FloatingNav";
import { FullscreenMenu } from "@/components/nav/FullscreenMenu";
import { PortfolioPreloader } from "@/components/preloader/PortfolioPreloader";
import { SmoothScrollProvider, useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { SequenceScroll } from "@/components/sequence/SequenceScroll";
import { BackToTop } from "@/components/ui/BackToTop";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { useSequenceAssets } from "@/hooks/useSequenceAssets";
import { NAV_ITEMS } from "@/lib/constants/site";

const AboutSection = dynamic(() => import("@/components/sections/AboutSection").then((mod) => mod.AboutSection), {
  ssr: false,
});
const ServicesSection = dynamic(
  () => import("@/components/sections/ServicesSection").then((mod) => mod.ServicesSection),
  { ssr: false },
);
const ProjectsSection = dynamic(
  () => import("@/components/sections/ProjectsSection").then((mod) => mod.ProjectsSection),
  { ssr: false },
);
const TestimonialsSection = dynamic(
  () => import("@/components/sections/TestimonialsSection").then((mod) => mod.TestimonialsSection),
  { ssr: false },
);
const SkillsMarqueeSection = dynamic(
  () => import("@/components/sections/SkillsMarqueeSection").then((mod) => mod.SkillsMarqueeSection),
  { ssr: false },
);
const ContactSection = dynamic(() => import("@/components/sections/ContactSection").then((mod) => mod.ContactSection), {
  ssr: false,
});
const FooterSection = dynamic(() => import("@/components/sections/FooterSection").then((mod) => mod.FooterSection), {
  ssr: false,
});

const PortfolioContent = ({
  menuOpen,
  setMenuOpen,
  isReady,
  frames,
  performanceMode,
}: {
  menuOpen: boolean;
  setMenuOpen: (value: boolean) => void;
  isReady: boolean;
  frames: ReturnType<typeof useSequenceAssets>["frames"];
  performanceMode: boolean;
}) => {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const { scrollTo } = useSmoothScroll();

  const handleNavigate = useCallback(
    (href: string) => {
      if (!href.startsWith("#")) {
        window.location.href = href;
        return;
      }

      setMenuOpen(false);
      scrollTo(href, { offset: -28 });
    },
    [scrollTo, setMenuOpen],
  );

  return (
    <>
      <FloatingNav
        activeSection={activeSection}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen(!menuOpen)}
        onNavigate={handleNavigate}
      />

      <FullscreenMenu open={menuOpen} activeSection={activeSection} onClose={() => setMenuOpen(false)} onNavigate={handleNavigate} />

      <main className="relative">
        <SequenceScroll frames={frames} performanceMode={performanceMode} />

        <div className="relative z-10 -mt-[100vh] bg-black">
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          <TestimonialsSection />
          <SkillsMarqueeSection />
          <ContactSection />
          <FooterSection onNavigate={handleNavigate} />
        </div>
      </main>

      <ScrollProgress />
      <BackToTop />
      <CustomCursor />

      {isReady ? (
        <motion.div
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-white/70 backdrop-blur-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${performanceMode ? "bg-amber-300" : "bg-emerald-300"}`} />
          {performanceMode ? "Performance Mode" : "Quality Mode"}
        </motion.div>
      ) : null}
    </>
  );
};

export const PortfolioApp = () => {
  const {
    status,
    error,
    progress,
    chapter,
    loadedCount,
    totalCount,
    frameCount,
    frames,
    retry,
    performanceMode: autoPerformanceMode,
  } = useSequenceAssets();

  const prefersReducedMotion = useReducedMotionPreference();
  const [menuOpen, setMenuOpen] = useState(false);
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [manualPerformanceMode, setManualPerformanceMode] = useState<boolean | null>(null);

  const isReady = status === "ready";

  useEffect(() => {
    if (isReady) {
      const timer = window.setTimeout(() => {
        setPreloaderVisible(false);
      }, 340);

      return () => window.clearTimeout(timer);
    }

    setPreloaderVisible(true);
    return undefined;
  }, [isReady]);

  useEffect(() => {
    const shouldLock = preloaderVisible || status === "error";
    document.body.style.overflow = shouldLock ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [preloaderVisible, status]);

  const effectivePerformanceMode = (manualPerformanceMode ?? autoPerformanceMode) || prefersReducedMotion;

  const providerEnabled = isReady && !preloaderVisible && !menuOpen;

  return (
    <SmoothScrollProvider enabled={providerEnabled}>
      <div className="relative min-h-screen bg-black text-white">
        <div className="film-grain" />
        <div className="vignette" />

        <PortfolioContent
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          isReady={!preloaderVisible}
          frames={frames}
          performanceMode={effectivePerformanceMode}
        />

        <PortfolioPreloader
          visible={preloaderVisible || status === "error"}
          progress={progress}
          chapter={status === "error" ? "Loading Frames" : chapter}
          loadedCount={loadedCount}
          totalCount={totalCount}
          frameCount={frameCount}
          error={error}
          onRetry={() => {
            setPreloaderVisible(true);
            retry();
          }}
        />

        {isReady ? (
          <button
            type="button"
            onClick={() => setManualPerformanceMode((prev) => (prev === null ? !effectivePerformanceMode : !prev))}
            className="fixed bottom-5 left-40 z-40 rounded-full border border-white/20 bg-black/60 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-white/70 backdrop-blur-md"
            data-cursor="Open"
          >
            Toggle {effectivePerformanceMode ? "Quality" : "Performance"}
          </button>
        ) : null}
      </div>
    </SmoothScrollProvider>
  );
};

