"use client";

import { useLang } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

interface Skill {
  name: string;
  level: number;
}

const skillGroups: { key: string; skills: Skill[] }[] = [
  {
    key: "languages",
    skills: [
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Kotlin", level: 82 },
      { name: "HTML5", level: 96 },
      { name: "CSS3 / Sass", level: 92 },
      { name: "Java", level: 60 },
      { name: "SQL", level: 70 },
    ],
  },
  {
    key: "frameworks",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 85 },
      { name: "Redux / Redux Toolkit", level: 88 },
      { name: "Zustand", level: 80 },
      { name: "Bootstrap", level: 85 },
      { name: "styled-components", level: 84 },
      { name: "Spring Boot", level: 55 },
    ],
  },
  {
    key: "mobile",
    skills: [
      { name: "Jetpack Compose", level: 80 },
      { name: "Compose Multiplatform", level: 75 },
      { name: "Android Studio", level: 80 },
    ],
  },
  {
    key: "design_systems",
    skills: [
      { name: "Storybook", level: 82 },
      { name: "Design Tokens", level: 80 },
      { name: "Atomic Design", level: 85 },
      { name: "Componentes Reutilizables", level: 90 },
    ],
  },
  {
    key: "tools",
    skills: [
      { name: "Git / GitHub / GitLab", level: 90 },
      { name: "Azure DevOps", level: 85 },
      { name: "Claude Code", level: 92 },
      { name: "Figma", level: 70 },
      { name: "Postman", level: 80 },
      { name: "JIRA / Confluence", level: 82 },
      { name: "Webpack / ESLint / Prettier", level: 78 },
    ],
  },
  {
    key: "databases",
    skills: [
      { name: "MySQL", level: 72 },
      { name: "MongoDB", level: 68 },
      { name: "PostgreSQL", level: 65 },
    ],
  },
  {
    key: "testing",
    skills: [
      { name: "Jest", level: 78 },
      { name: "React Testing Library", level: 75 },
      { name: "Manual QA", level: 85 },
    ],
  },
];

const methodologies = [
  "Scrum", "Agile", "GitFlow", "Code Review",
  "Pair Programming", "CI/CD", "Clean Code",
  "SOLID", "SSR / SSG", "SEO",
];

const softSkills = {
  es: [
    "Trabajo en equipo",
    "Aprendizaje rápido",
    "Comunicación efectiva",
    "Orientación a resultados",
    "Mente abierta",
    "Creatividad",
    "Proactividad",
    "Atención al detalle",
  ],
  en: [
    "Teamwork",
    "Fast learner",
    "Effective communication",
    "Results-oriented",
    "Open-minded",
    "Creativity",
    "Proactivity",
    "Attention to detail",
  ],
};

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{name}</span>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">{level}%</span>
      </div>
      <div className="h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-emerald-500"
        />
      </div>
    </div>
  );
}

export default function SkillsPage() {
  const { lang, t } = useLang();

  const tSkills = t.skills as Record<string, string>;

  return (
    <div className="pt-24 pb-32">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="mb-16">
          <h1 className="section-title">{t.skills.title}</h1>
          <p className="section-subtitle">{t.skills.subtitle}</p>
        </AnimatedSection>

        {/* Skill groups grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {skillGroups.map((group, gi) => (
            <AnimatedSection key={group.key} delay={gi * 0.1}>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-5 rounded-full bg-emerald-500" />
                  <h2 className="font-bold text-zinc-900 dark:text-zinc-50">
                    {tSkills[group.key] || group.key}
                  </h2>
                </div>
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={gi * 0.1 + si * 0.07}
                  />
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Methodologies */}
        <AnimatedSection className="mb-20">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">
            {t.skills.methodologies}
          </h2>
          <div className="flex flex-wrap gap-2">
            {methodologies.map((m, i) => (
              <motion.span
                key={m}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-600 dark:text-zinc-300 cursor-default hover:border-emerald-500 hover:text-emerald-500 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors duration-150"
              >
                {m}
              </motion.span>
            ))}
          </div>
        </AnimatedSection>

        {/* Soft Skills */}
        <AnimatedSection className="mb-20">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">
            {t.skills.soft_skills}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {softSkills[lang].map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="glass-card p-4 text-center text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/30 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-150 cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Languages */}
        <AnimatedSection>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">
            {t.skills.spoken_languages}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { lang: "Español", level: t.skills.native, flag: "🇦🇷", percent: 100 },
              { lang: "English", level: t.skills.b2, flag: "🇺🇸", percent: 75 },
            ].map((item, i) => (
              <motion.div
                key={item.lang}
                initial={{ opacity: 0, x: i === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-6 hover:border-emerald-500/20 transition-colors duration-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{item.flag}</span>
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-zinc-50">{item.lang}</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.level}</p>
                  </div>
                </div>
                <div className="h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 + 0.3, ease: "easeOut" }}
                    className="h-full rounded-full bg-emerald-500"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
