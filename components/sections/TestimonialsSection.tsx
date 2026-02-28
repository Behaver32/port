"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "Itsan2 turned a complex brief into an immersive web story that lifted engagement metrics in the first week.",
    name: "Nadia K.",
    title: "Brand Director, Studio Flux",
  },
  {
    quote: "From performance to polish, the execution quality was rare. The final site feels premium on every device.",
    name: "Arif H.",
    title: "Product Lead, Nova Commerce",
  },
  {
    quote:
      "The motion system was both elegant and practical. Our team can now scale the UI while preserving the creative language.",
    name: "Elena P.",
    title: "Design Manager, Atelier Grid",
  },
];

export const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5300);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="section-shell relative border-t border-white/10">
      <div className="mx-auto max-w-5xl">
        <p className="section-eyebrow">Testimonials</p>
        <h2 className="mt-4 text-[var(--text-3xl)] leading-[0.95]">Trusted by teams that value craft and velocity.</h2>

        <div
          className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10"
          data-cursor="Drag"
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.5 }}
              className="space-y-7"
            >
              <blockquote className="text-[clamp(1.2rem,2.6vw,2rem)] leading-[1.5] text-white/90">
                "{TESTIMONIALS[index].quote}"
              </blockquote>
              <figcaption>
                <p className="font-heading text-xl">{TESTIMONIALS[index].name}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.15em] text-white/55">{TESTIMONIALS[index].title}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-8 flex items-center gap-2">
            {TESTIMONIALS.map((item, itemIndex) => (
              <button
                key={item.name}
                type="button"
                aria-label={`View testimonial ${itemIndex + 1}`}
                className={`h-2 rounded-full transition-all ${itemIndex === index ? "w-10 bg-white" : "w-3 bg-white/35"}`}
                onClick={() => setIndex(itemIndex)}
                data-cursor="View"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};