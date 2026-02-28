"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import { Magnetic } from "@/components/ui/Magnetic";
import { PROJECT_FILTERS, PROJECTS, type ProjectItem } from "@/lib/constants/projects";
import { cn } from "@/lib/utils/cn";

type FilterType = (typeof PROJECT_FILTERS)[number];

export const ProjectsSection = () => {
  const [filter, setFilter] = useState<FilterType>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      return PROJECTS;
    }

    return PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="section-shell relative border-t border-white/10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-eyebrow">Projects</p>
            <h2 className="mt-4 text-[var(--text-3xl)] leading-[0.95]">Case studies designed for impact and conversion.</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                data-cursor="View"
                onClick={() => setFilter(item)}
                className={cn(
                  "relative rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors",
                  filter === item
                    ? "border-white text-black"
                    : "border-white/20 text-white/75 hover:border-white/45 hover:text-white",
                )}
              >
                {filter === item ? (
                  <motion.span layoutId="project-filter-pill" className="absolute inset-0 rounded-full bg-white" />
                ) : null}
                <span className="relative z-10">{item}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              className="group relative overflow-hidden rounded-[1.35rem] border border-white/12 bg-white/[0.03]"
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                event.currentTarget.style.setProperty("--mx", `${x}px`);
                event.currentTarget.style.setProperty("--my", `${y}px`);
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(560px circle at var(--mx, 50%) var(--my, 50%), rgba(200,255,157,0.18), transparent 42%)",
                }}
              />

              <div className="relative h-56 overflow-hidden sm:h-64">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>

              <div className="relative z-10 space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl leading-none">{project.title}</h3>
                  <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/65">
                    {project.category}
                  </span>
                </div>

                <p className="text-xs uppercase tracking-[0.15em] text-white/56">{project.role}</p>
                <p className="text-sm leading-relaxed text-white/78">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/[0.02] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Magnetic>
                  <button
                    type="button"
                    data-cursor="Open"
                    className="mt-2 inline-flex rounded-full border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black"
                    onClick={() => setSelected(project)}
                  >
                    Preview Case Study
                  </button>
                </Magnetic>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Magnetic>
            <button
              type="button"
              data-cursor="Open"
              className="rounded-full border border-white/30 px-6 py-3 text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
            >
              See All Projects
            </button>
          </Magnetic>
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-[85] flex items-end justify-center bg-black/75 p-4 md:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="glass relative w-full max-w-3xl overflow-hidden rounded-3xl"
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.4 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative h-64 w-full sm:h-72">
                <Image src={selected.image} alt={selected.title} fill className="object-cover" />
              </div>

              <div className="space-y-4 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[clamp(1.8rem,3.2vw,2.6rem)] leading-none">{selected.title}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/60">{selected.role}</p>
                  </div>

                  <button
                    type="button"
                    className="rounded-full border border-white/30 px-3 py-1 text-xs uppercase tracking-[0.16em]"
                    onClick={() => setSelected(null)}
                    data-cursor="Close"
                  >
                    Close
                  </button>
                </div>

                <p className="text-base leading-relaxed text-white/85">{selected.description}</p>

                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};

