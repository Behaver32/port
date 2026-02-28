"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { Magnetic } from "@/components/ui/Magnetic";
import { SITE } from "@/lib/constants/site";

const FLOATERS = [
  { id: "one", size: 92, x: "8%", y: "14%", delay: 0 },
  { id: "two", size: 68, x: "84%", y: "18%", delay: 0.4 },
  { id: "three", size: 120, x: "72%", y: "78%", delay: 0.8 },
  { id: "four", size: 54, x: "18%", y: "74%", delay: 1.2 },
];

export const ContactSection = () => {
  return (
    <section id="contact" className="section-shell relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(200,255,157,0.16),transparent_42%)]" />

      {FLOATERS.map((floater, index) => (
        <motion.div
          key={floater.id}
          className="pointer-events-none absolute"
          style={{ left: floater.x, top: floater.y, width: floater.size, height: floater.size }}
          animate={{
            y: [0, -12 - index * 3, 0],
            rotate: [0, index % 2 === 0 ? 4 : -4, 0],
          }}
          transition={{ duration: 4.5 + index, delay: floater.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={index % 2 === 0 ? "/images/decor/ring.svg" : "/images/decor/circle.svg"}
            alt="decorative shape"
            fill
            className="object-contain opacity-70"
          />
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-10">
        <div className="inline-flex w-fit items-center rounded-full border border-emerald-300/40 bg-emerald-300/8 px-4 py-2 text-xs uppercase tracking-[0.2em] text-emerald-100">
          Open for freelance
        </div>

        <h2 className="max-w-4xl text-[clamp(2.2rem,8vw,6rem)] leading-[0.92] tracking-tightest">
          Ready to turn your next digital launch into an unforgettable story?
        </h2>

        <div className="flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="Open"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-7 py-3 text-xs uppercase tracking-[0.2em] text-black transition-colors hover:bg-[var(--accent)]"
            >
              Chat on WhatsApp
              <motion.span
                className="inline-flex"
                initial={{ x: 0, y: 0 }}
                whileHover={{ x: 5, y: -3 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </a>
          </Magnetic>

          <Magnetic>
            <a
              href={`mailto:${SITE.email}`}
              data-cursor="Open"
              className="inline-flex items-center rounded-full border border-white/28 px-6 py-3 text-xs uppercase tracking-[0.2em] text-white/85 transition-colors hover:bg-white hover:text-black"
            >
              Email me
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};

