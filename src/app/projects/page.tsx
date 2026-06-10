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
    accent: "from-red-500 to-rose-600",
    accentShadow: "shadow-red-500/20 hover:shadow-red-500/40",
    accentBorder: "hover:border-red-500/30 dark:hover:border-red-400/30",
  },
];

export default function ProjectsPage() {
  const { t } = useLang();

  return (
    <div className="relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="blob w-[500px] h-[500px] bg-indigo-500 -top-40 -right-40 dark:opacity-[0.07] opacity-[0.08]" />
      <div className="blob w-[400px] h-[400px] bg-cyan-500 top-60 -left-40 dark:opacity-[0.05] opacity-[0.06]" />

      <section className="min-h-screen px-6 pt-32 pb-24">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <AnimatedSection className="mb-16 text-center">
            <h1 className="section-title">{t.projects.title}</h1>
            <p className="section-subtitle">{t.projects.subtitle}</p>
          </AnimatedSection>

          {/* Projects grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => {
              const title =
                project.key === "pokedex" ? t.projects.pokedex_title : "";
              const desc =
                project.key === "pokedex" ? t.projects.pokedex_desc : "";

              return (
                <AnimatedSection key={project.key} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                    className={`glass-card overflow-hidden group transition-all duration-300 ${project.accentBorder} shadow-lg ${project.accentShadow} transition-shadow`}
                  >
                    {/* Content */}
                    <div className="p-6">
                      {/* Title + live link */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                          {title}
                        </h2>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r ${project.accent} text-white text-xs font-semibold shadow-md ${project.accentShadow} hover:-translate-y-0.5 transition-all duration-200`}
                        >
                          {t.projects.live_demo}
                          <ExternalLink size={12} />
                        </a>
                      </div>

                      {/* Description */}
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-5">
                        {desc}
                      </p>

                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
