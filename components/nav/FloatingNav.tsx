"use client";

import { Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";

import { Magnetic } from "@/components/ui/Magnetic";
import { NAV_ITEMS, SITE } from "@/lib/constants/site";

interface FloatingNavProps {
  activeSection: string;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onNavigate: (href: string) => void;
}

export const FloatingNav = ({ activeSection, menuOpen, onMenuToggle, onNavigate }: FloatingNavProps) => {
  const activeItem = NAV_ITEMS.find((item) => item.id === activeSection);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <header className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-8 sm:pt-6">
      <div className="mx-auto max-w-[1450px] rounded-full border border-white/15 bg-black/35 px-3 py-2 shadow-soft backdrop-blur-md sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <Magnetic strength={0.15}>
            <button
              type="button"
              aria-label="Go to top"
              className="inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm text-white/90"
              data-cursor="Open"
              onClick={() => onNavigate("#hero")}
            >
              <span className="font-heading tracking-tight">{SITE.name}</span>
              <span className="hidden text-xs uppercase tracking-[0.2em] text-white/45 sm:inline">{SITE.role}</span>
            </button>
          </Magnetic>

          <div className="hidden items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/65 sm:flex">
            <span>Scene</span>
            <span className="text-white">{activeItem?.label ?? "Home"}</span>
          </div>

          <Magnetic strength={0.22}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-white/[0.03]"
              data-cursor={menuOpen ? "Close" : "Open"}
              onClick={onMenuToggle}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </Magnetic>
        </div>

        <div className="relative mt-2 h-[2px] overflow-hidden rounded-full bg-white/15">
          <motion.div className="absolute inset-y-0 left-0 bg-white" style={{ scaleX: progress, originX: 0 }} />
        </div>
      </div>
    </header>
  );
};

