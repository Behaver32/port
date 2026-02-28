"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";

import { Magnetic } from "@/components/ui/Magnetic";
import { NAV_ITEMS, SITE } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";

interface FullscreenMenuProps {
  open: boolean;
  activeSection: string;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

const focusSelector =
  "a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])";

export const FullscreenMenu = ({ open, activeSection, onClose, onNavigate }: FullscreenMenuProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const navItems = useMemo(() => NAV_ITEMS, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    previousFocusRef.current = document.activeElement as HTMLElement;

    const focusables = containerRef.current?.querySelectorAll<HTMLElement>(focusSelector);
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const nodes = containerRef.current?.querySelectorAll<HTMLElement>(focusSelector);
      if (!nodes || nodes.length === 0) {
        return;
      }

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const isShift = event.shiftKey;

      if (isShift && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!isShift && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          ref={containerRef}
          className="fixed inset-0 z-[75] flex min-h-screen flex-col justify-between bg-black px-6 pb-10 pt-24 sm:px-10 md:px-16"
          initial={{ clipPath: "circle(0% at calc(100% - 46px) 44px)", opacity: 0.98 }}
          animate={{ clipPath: "circle(150% at calc(100% - 46px) 44px)", opacity: 1 }}
          exit={{ clipPath: "circle(0% at calc(100% - 46px) 44px)", opacity: 0.98 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-modal="true"
          role="dialog"
        >
          <nav aria-label="Fullscreen navigation">
            <ul className="space-y-3 sm:space-y-4">
              {navItems.map((item, index) => (
                <li key={item.href}>
                  <Magnetic strength={0.2}>
                    <motion.button
                      type="button"
                      data-cursor="Open"
                      className={cn(
                        "group relative inline-flex items-end gap-3 overflow-hidden text-left font-heading text-[clamp(2.1rem,8vw,6rem)] leading-none tracking-tightest text-white/88",
                        activeSection === item.id ? "text-white" : "text-white/62",
                      )}
                      initial={{ opacity: 0, y: 36 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.07 * index, duration: 0.55 }}
                      onClick={() => {
                        onNavigate(item.href);
                        onClose();
                      }}
                    >
                      <span>{item.label}</span>
                      <span className="mb-3 h-[2px] w-0 bg-white transition-all duration-500 group-hover:w-20" />
                    </motion.button>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-8 border-t border-white/15 pt-8 text-sm text-white/70 md:grid-cols-3">
            <div>
              <p className="section-eyebrow">Contact</p>
              <a
                className="mt-4 inline-block text-base text-white hover:text-[var(--accent)]"
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
              >
                WhatsApp
              </a>
              <a
                className="mt-2 block text-white/45 hover:text-[var(--accent)]"
                href={`mailto:${SITE.email}`}
                data-cursor="Open"
              >
                {SITE.email}
              </a>
            </div>

            <div>
              <p className="section-eyebrow">Social</p>
              <p className="mt-4">Dribbble / Behance / LinkedIn</p>
            </div>

            <div className="max-w-sm">
              <p className="section-eyebrow">Profile</p>
              <p className="mt-4 text-white/80">
                Cinematic digital experiences focused on narrative pacing, precision interaction, and scalable UI engineering.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

