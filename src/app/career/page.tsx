"use client";

import { useLang } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Briefcase, GraduationCap, Award, MapPin, Calendar, ExternalLink } from "lucide-react";

interface Experience {
  role: { es: string; en: string };
  company: string;
  period: { es: string; en: string };
  location: { es: string; en: string };
  remote: boolean;
  description: { es: string[]; en: string[] };
  tech?: string[];
  current?: boolean;
  link?: string;
}

interface Education {
  degree: { es: string; en: string };
  school: string;
  period: string;
  description: { es: string; en: string };
  backed?: string;
}

interface Certification {
  name: string;
  org: string;
  date: { es: string; en: string };
}

const experiences: Experience[] = [
  {
    role: { es: "Frontend Developer", en: "Frontend Developer" },
    company: "Globant",
    period: { es: "Oct. 2024 – Actualidad", en: "Oct. 2024 – Present" },
    location: { es: "Tucumán, Argentina", en: "Tucumán, Argentina" },
    remote: true,
    current: true,
    description: {
      es: [
        "Desarrollo de features en proyectos de clientes internacionales con React, TypeScript y Redux Toolkit.",
        "Diseño y mantenimiento de un Design System corporativo con componentes reutilizables y Storybook.",
        "Implementación de Next.js para SSR/SSG, mejorando performance y SEO.",
        "Sprints Scrum: planificación, refinamiento, dailies y retrospectivas.",
        "Code reviews y pair programming con equipos multidisciplinarios internacionales.",
        "Integración continua con pipelines CI/CD y manejo de ramas con GitFlow.",
      ],
      en: [
        "Feature development for international client projects using React, TypeScript, and Redux Toolkit.",
        "Design and maintenance of a corporate Design System with reusable components and Storybook.",
        "Next.js implementation for SSR/SSG, improving performance and SEO.",
        "Scrum sprints: planning, refinement, daily stand-ups, and retrospectives.",
        "Code reviews and pair programming with multidisciplinary international teams.",
        "Continuous integration with CI/CD pipelines and GitFlow branch management.",
      ],
    },
    tech: ["React", "TypeScript", "Redux Toolkit", "Next.js", "Storybook", "CI/CD", "GitFlow"],
  },
  {
    role: { es: "Programador Full Stack", en: "Full Stack Developer" },
    company: "Outsystem",
    period: { es: "Nov. 2023 – Oct. 2024", en: "Nov. 2023 – Oct. 2024" },
    location: { es: "San Miguel de Tucumán", en: "San Miguel de Tucumán" },
    remote: true,
    description: {
      es: [
        "Desarrollo de aplicaciones web full stack con React, Next.js, MongoDB y Bootstrap.",
        "Diseño e implementación de APIs RESTful consumidas desde el frontend.",
        "Gestión de estado global con Redux y Context API.",
        "Participación en metodologías ágiles (Scrum) con entrega iterativa de valor.",
      ],
      en: [
        "Full stack web application development with React, Next.js, MongoDB, and Bootstrap.",
        "Design and implementation of RESTful APIs consumed from the frontend.",
        "Global state management with Redux and Context API.",
        "Agile (Scrum) methodology with iterative value delivery.",
      ],
    },
    tech: ["React", "Next.js", "MongoDB", "Bootstrap", "Redux", "REST API"],
  },
  {
    role: { es: "Document Processor", en: "Document Processor" },
    company: "The Language Doctors",
    period: { es: "Jul. 2022 – Oct. 2024", en: "Jul. 2022 – Oct. 2024" },
    location: { es: "Maryland, EEUU", en: "Maryland, USA" },
    remote: true,
    description: {
      es: [
        "QA/QC manual de documentos multilingües y archivos de distintos tipos.",
        "Uso intensivo de Microsoft Excel para gestión y validación de datos.",
        "Comunicación diaria en inglés con equipos y traductores internacionales.",
      ],
      en: [
        "Manual QA/QC of multilingual documents and various file types.",
        "Intensive use of Microsoft Excel for data management and validation.",
        "Daily communication in English with translators and international teams.",
      ],
    },
    tech: ["QA/QC", "Microsoft Excel", "English Communication"],
  },
  {
    role: { es: "Maquetador Web", en: "Web Layout Developer" },
    company: "AettiHub",
    period: { es: "Ago. 2018 – Oct. 2019", en: "Aug. 2018 – Oct. 2019" },
    location: { es: "Tucumán, Argentina", en: "Tucumán, Argentina" },
    remote: false,
    description: {
      es: [
        "Maquetación de interfaces web con HTML, CSS y styled-components.",
        "Trabajo en equipo de desarrollo frontend resolviendo tareas de diseño e implementación.",
        "Uso de Git para control de versiones y colaboración en código.",
      ],
      en: [
        "Web interface layout with HTML, CSS, and styled-components.",
        "Frontend team collaboration resolving design and implementation tasks.",
        "Git for version control and code collaboration.",
      ],
    },
    tech: ["HTML", "CSS", "styled-components", "Git"],
  },
];

const education: Education[] = [
  {
    degree: { es: "Especialización en Frontend", en: "Frontend Specialization" },
    school: "Digital House",
    period: "Oct. 2023 – Oct. 2024",
    description: {
      es: "Profundización en React avanzado, TypeScript, Next.js, Redux y patrones modernos de frontend.",
      en: "Advanced React, TypeScript, Next.js, Redux, and modern frontend patterns.",
    },
  },
  {
    degree: { es: "Certified Tech Developer", en: "Certified Tech Developer" },
    school: "Digital House",
    period: "Ene. 2022 – Sep. 2023",
    description: {
      es: "Formación full stack en Java, Spring Boot, React, SQL, Git, testing y metodologías ágiles.",
      en: "Full stack training: Java, Spring Boot, React, SQL, Git, testing, and Agile methodologies.",
    },
    backed: "Mercado Libre & Globant",
  },
];

const certifications: Certification[] = [
  {
    name: "Succeeding in Web Development: Full Stack and Front End",
    org: "LinkedIn Learning",
    date: { es: "Feb. 2022", en: "Feb. 2022" },
  },
  {
    name: "Programming Foundations: Fundamentals",
    org: "LinkedIn Learning",
    date: { es: "Ene. 2022", en: "Jan. 2022" },
  },
  {
    name: "Programming Foundations: Databases",
    org: "LinkedIn Learning",
    date: { es: "Ene. 2022", en: "Jan. 2022" },
  },
  {
    name: "HTML Essential Training",
    org: "LinkedIn Learning",
    date: { es: "Ene. 2022", en: "Jan. 2022" },
  },
  {
    name: "LinkedIn Skill Assessment: MySQL",
    org: "LinkedIn",
    date: { es: "Aprobado", en: "Passed" },
  },
  {
    name: "LinkedIn Skill Assessment: Agile Methodologies",
    org: "LinkedIn",
    date: { es: "Aprobado", en: "Passed" },
  },
];

export default function CareerPage() {
  const { lang, t } = useLang();

  return (
    <div className="relative overflow-hidden pt-24 pb-32">
      {/* Blobs */}
      <div className="blob w-[500px] h-[500px] bg-indigo-500 -top-20 -right-40" />
      <div className="blob w-[400px] h-[400px] bg-cyan-500 bottom-40 -left-40" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <h1 className="section-title">{t.career.title}</h1>
          <p className="section-subtitle">{t.career.subtitle}</p>
        </AnimatedSection>

        {/* Work Experience */}
        <section className="mb-24">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Briefcase size={18} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {t.career.experience}
              </h2>
            </div>
          </AnimatedSection>

          <div className="relative pl-8">
            {/* Timeline line */}
            <div className="timeline-line" />

            <div className="space-y-10">
              {experiences.map((exp, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="relative glass-card p-6 hover:border-cyan-500/30 dark:hover:border-cyan-400/20 transition-all duration-300"
                  >
                    {/* Timeline dot */}
                    <div
                      className={`absolute -left-[2.35rem] top-6 w-4 h-4 rounded-full border-2 border-cyan-500 ${
                        exp.current
                          ? "bg-cyan-500 shadow-lg shadow-cyan-500/50"
                          : "bg-white dark:bg-slate-950"
                      }`}
                    />
                    {exp.current && (
                      <div className="absolute -left-[2.35rem] top-6 w-4 h-4 rounded-full bg-cyan-500 animate-ping opacity-30" />
                    )}

                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                            {exp.role[lang]}
                          </h3>
                          {exp.current && (
                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                              {t.career.present}
                            </span>
                          )}
                        </div>
                        <p className="text-base font-semibold gradient-text">
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-right text-sm text-slate-500 dark:text-slate-400 space-y-1">
                        <div className="flex items-center justify-end gap-1.5">
                          <Calendar size={12} />
                          <span>{exp.period[lang]}</span>
                        </div>
                        <div className="flex items-center justify-end gap-1.5">
                          <MapPin size={12} />
                          <span>{exp.location[lang]}</span>
                          {exp.remote && (
                            <span className="px-1.5 py-0.5 rounded text-xs bg-slate-100 dark:bg-slate-800 font-medium">
                              {t.career.remote}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.description[lang].map((desc, j) => (
                        <li
                          key={j}
                          className="flex gap-2 text-sm text-slate-600 dark:text-slate-400"
                        >
                          <span className="text-cyan-500 mt-1 shrink-0">▸</span>
                          {desc}
                        </li>
                      ))}
                    </ul>

                    {exp.tech && (
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-24">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <GraduationCap size={18} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {t.career.education}
              </h2>
            </div>
          </AnimatedSection>

          <div className="relative pl-8">
            <div className="timeline-line" />
            <div className="space-y-8">
              {education.map((edu, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="relative glass-card p-6 hover:border-indigo-500/30 dark:hover:border-indigo-400/20 transition-all duration-300"
                  >
                    <div className="absolute -left-[2.35rem] top-6 w-4 h-4 rounded-full border-2 border-indigo-500 bg-white dark:bg-slate-950" />

                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">
                          {edu.degree[lang]}
                        </h3>
                        <p className="font-semibold text-indigo-500 dark:text-indigo-400">
                          {edu.school}
                        </p>
                        {edu.backed && (
                          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                            Avalado por {edu.backed}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                        <Calendar size={12} />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {edu.description[lang]}
                    </p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section>
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Award size={18} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {t.career.certifications}
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="glass-card p-5 hover:border-violet-500/30 dark:hover:border-violet-400/20 transition-all duration-300"
                >
                  <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm mb-1">
                    {cert.name}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-violet-500 dark:text-violet-400 font-medium">
                      {cert.org}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      {cert.date[lang]}
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
