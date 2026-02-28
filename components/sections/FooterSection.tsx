"use client";

import { motion } from "motion/react";

import { NAV_ITEMS, SITE } from "@/lib/constants/site";

interface FooterSectionProps {
  onNavigate: (href: string) => void;
}

export const FooterSection = ({ onNavigate }: FooterSectionProps) => {
  return (
    <footer className="relative border-t border-white/10 px-4 pb-8 pt-20 sm:px-8 sm:pb-12">
      <motion.p
        className="text-center font-heading text-[clamp(3rem,18vw,13rem)] leading-[0.84] tracking-tightest text-white/12"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {SITE.name}
      </motion.p>

      <div className="mx-auto mt-4 flex max-w-6xl flex-col gap-5 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.16em] text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => onNavigate(item.href)}
              className="transition-colors hover:text-white"
              data-cursor="Open"
            >
              {item.label}
            </button>
          ))}
        </div>

        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-white"
          data-cursor="Open"
        >
          WhatsApp CTA
        </a>
      </div>
    </footer>
  );
};

