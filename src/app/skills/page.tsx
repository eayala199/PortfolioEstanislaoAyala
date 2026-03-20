"use client";

import { useLang } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

interface Skill {
  name: string;
  level: number;
}

const skillGroups: {
  key: string;
  color: string;
  glow: string;
  skills: Skill[];
}[] = [
  {
    key: "languages",
    color: "from-cyan-500 to-blue-500",
    glow: "shadow-cyan-500/20",
    skills: [
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "HTML5", level: 96 },
      { name: "CSS3 / Sass", level: 92 },
      { name: "Java", level: 60 },
      { name: "SQL", level: 70 },
    ],
  },
  {
    key: "frameworks",
    color: "from-blue-500 to-indigo-500",
    glow: "shadow-blue-500/20",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 85 },
      { name: "Redux / Redux Toolkit", level: 88 },
      { name: "Bootstrap", level: 85 },
      { name: "styled-components", level: 84 },
      { name: "Spring Boot", level: 55 },
    ],
  },
  {
    key: "design_systems",
    color: "from-indigo-500 to-violet-500",
    glow: "shadow-indigo-500/20",
    skills: [
      { name: "Storybook", level: 82 },
      { name: "Design Tokens", level: 80 },
      { name: "Atomic Design", level: 85 },
      { name: "Componentes Reutilizables", level: 90 },
    ],
  },
  {
    key: "tools",
    color: "from-violet-500 to-purple-500",
    glow: "shadow-violet-500/20",
    skills: [
      { name: "Git / GitHub / GitLab", level: 90 },
      { name: "Figma", level: 70 },
      { name: "Postman", level: 80 },
      { name: "JIRA / Confluence", level: 82 },
      { name: "Webpack / ESLint / Prettier", level: 78 },
    ],
  },
  {
    key: "databases",
    color: "from-purple-500 to-pink-500",
    glow: "shadow-purple-500/20",
    skills: [
      { name: "MySQL", level: 72 },
      { name: "MongoDB", level: 68 },
      { name: "PostgreSQL", level: 65 },
    ],
  },
  {
    key: "testing",
    color: "from-pink-500 to-rose-500",
    glow: "shadow-pink-500/20",
    skills: [
      { name: "Jest", level: 78 },
      { name: "React Testing Library", level: 75 },
      { name: "Manual QA", level: 85 },
    ],
  },
];

const methodologies = [
  "Scrum",
  "Agile",
  "GitFlow",
  "Code Review",
  "Pair Programming",
  "CI/CD",
  "Clean Code",
  "SOLID",
  "SSR / SSG",
  "SEO",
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

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

export default function SkillsPage() {
  const { lang, t } = useLang();

  const tSkills = t.skills as Record<string, string>;

  return (
    <div className="relative overflow-hidden pt-24 pb-32">
      {/* Blobs */}
      <div className="blob w-[500px] h-[500px] bg-violet-500 -top-20 -right-40" />
      <div className="blob w-[400px] h-[400px] bg-cyan-500 bottom-40 -left-40" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <h1 className="section-title">{t.skills.title}</h1>
          <p className="section-subtitle">{t.skills.subtitle}</p>
        </AnimatedSection>

        {/* Skill groups grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {skillGroups.map((group, gi) => (
            <AnimatedSection key={group.key} delay={gi * 0.1}>
              <motion.div
                whileHover={{ y: -2 }}
                className={`glass-card p-6 hover:shadow-lg ${group.glow} transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-2 h-6 rounded-full bg-gradient-to-b ${group.color}`} />
                  <h2 className="font-bold text-slate-800 dark:text-slate-100">
                    {tSkills[group.key] || group.key}
                  </h2>
                </div>
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={group.color}
                    delay={gi * 0.1 + si * 0.08}
                  />
                ))}
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Methodologies */}
        <AnimatedSection className="mb-20">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8">
            {t.skills.methodologies}
          </h2>
          <div className="flex flex-wrap gap-3">
            {methodologies.map((m, i) => (
              <motion.span
                key={m}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 rounded-xl glass-card text-sm font-medium text-slate-600 dark:text-slate-300 hover:border-cyan-500/40 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-200 cursor-default"
              >
                {m}
              </motion.span>
            ))}
          </div>
        </AnimatedSection>

        {/* Soft Skills */}
        <AnimatedSection className="mb-20">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8">
            {t.skills.soft_skills}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {softSkills[lang].map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card p-4 text-center text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-indigo-500/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Languages */}
        <AnimatedSection>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8">
            {t.skills.spoken_languages}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { lang: "Español", level: t.skills.native, flag: "🇦🇷", percent: 100 },
              { lang: "English", level: t.skills.b2, flag: "🇺🇸", percent: 75 },
            ].map((item, i) => (
              <motion.div
                key={item.lang}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -3 }}
                className="glass-card p-6 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{item.flag}</span>
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{item.lang}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.level}</p>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600"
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
