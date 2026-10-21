"use client";

import { useLang } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const projects = [
  {
    key: "pokedex",
    url: "https://pokedex-vjpp.vercel.app/",
    tech: ["React", "TypeScript", "PokéAPI", "CSS Modules"],
  },
  {
    key: "fernandoayala",
    url: "https://fernandoayala.vercel.app/",
    tech: ["Next.js", "TypeScript", "React", "Vercel"],
    client: true,
  },
];

export default function ProjectsPage() {
  const { t } = useLang();

  return (
    <div className="pt-24 pb-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <AnimatedSection className="mb-16">
          <h1 className="section-title">{t.projects.title}</h1>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </AnimatedSection>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const titles: Record<string, string> = {
              pokedex: t.projects.pokedex_title,
              fernandoayala: t.projects.fernandoayala_title,
            };
            const descs: Record<string, string> = {
              pokedex: t.projects.pokedex_desc,
              fernandoayala: t.projects.fernandoayala_desc,
            };
            const title = titles[project.key] ?? "";
            const desc = descs[project.key] ?? "";

            return (
              <AnimatedSection key={project.key} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="glass-card p-6 hover:border-emerald-500/20 dark:hover:border-emerald-400/20 transition-colors duration-200 group h-full flex flex-col"
                >
                  {/* Title + live link */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-1">
                        {title}
                      </h2>
                      {"client" in project && project.client && (
                        <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                          {t.projects.client_project}
                        </span>
                      )}
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-400 transition-colors duration-150"
                    >
                      {t.projects.live_demo}
                      <ExternalLink size={12} />
                    </a>
                  </div>

                  {/* Description */}
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-5 flex-1">
                    {desc}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </div>
  );
}
