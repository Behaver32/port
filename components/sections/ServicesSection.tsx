"use client";

import { motion } from "motion/react";

const SERVICES = [
  {
    title: "Interactive Web Experiences",
    description: "Narrative-driven websites with premium transitions, editorial layouts, and bespoke interactions.",
  },
  {
    title: "Next.js Development",
    description: "Production-grade App Router architectures optimized for speed, stability, and maintainability.",
  },
  {
    title: "Motion & Micro-interactions",
    description: "Refined UI motion systems that elevate usability and communicate hierarchy with clarity.",
  },
  {
    title: "Performance & SEO",
    description: "Core Web Vitals-first implementation, technical SEO, and measurable loading performance upgrades.",
  },
  {
    title: "UI Engineering Systems",
    description: "Scalable component foundations using design tokens, robust states, and reusable interaction patterns.",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="section-shell relative border-t border-white/10">
      <div className="mx-auto max-w-6xl">
        <p className="section-eyebrow">Services</p>
        <h2 className="mt-4 max-w-3xl text-[var(--text-3xl)] leading-[0.95]">Engineering precision with creative intent.</h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/30 hover:bg-white/[0.06]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-xl text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/72">{service.description}</p>
              <span className="mt-8 block h-px w-12 bg-white/20 transition-all duration-500 group-hover:w-24 group-hover:bg-white/55" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

