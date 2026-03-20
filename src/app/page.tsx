"use client";

import { useLang } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, ChevronDown, ExternalLink } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const stack = [
  "React",
  "TypeScript",
  "Next.js",
  "Redux",
  "Node.js",
  "Tailwind",
  "Jest",
  "Git",
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Home() {
  const { t } = useLang();

  return (
    <div className="relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="blob w-[600px] h-[600px] bg-cyan-500 -top-40 -left-40 dark:opacity-[0.07] opacity-[0.1]" />
      <div className="blob w-[500px] h-[500px] bg-indigo-500 top-20 -right-40 dark:opacity-[0.07] opacity-[0.08]" />
      <div className="blob w-[400px] h-[400px] bg-violet-500 bottom-20 left-1/3 dark:opacity-[0.05] opacity-[0.06]" />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 dark:border-cyan-400/20">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              {t.home.currently} Globant
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={item}
            className="text-lg md:text-xl text-slate-500 dark:text-slate-400 font-medium mb-3"
          >
            {t.home.greeting}
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 leading-tight"
          >
            <span className="gradient-text">{t.home.name}</span>
          </motion.h1>

          {/* Title */}
          <motion.div variants={item} className="mb-6">
            <p className="text-xl md:text-3xl font-semibold text-slate-700 dark:text-slate-300">
              {t.home.title}
            </p>
            <p className="text-lg md:text-xl text-slate-500 dark:text-slate-500 font-medium mt-1">
              {t.home.subtitle}
            </p>
          </motion.div>

          {/* Summary */}
          <motion.p
            variants={item}
            className="text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            {t.home.summary}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-3 mb-12"
          >
            <Link href="/career" className="btn-primary flex items-center gap-2">
              {t.home.cta_career}
              <ArrowRight size={16} />
            </Link>
            <Link href="/skills" className="btn-outline">
              {t.home.cta_skills}
            </Link>
            <Link
              href="/contact"
              className="btn-outline flex items-center gap-2"
            >
              {t.home.cta_contact}
              <ExternalLink size={14} />
            </Link>
          </motion.div>

          {/* Location */}
          <motion.div
            variants={item}
            className="flex items-center justify-center gap-2 text-slate-400 dark:text-slate-500 text-sm mb-16"
          >
            <MapPin size={14} className="text-cyan-500" />
            <span>{t.home.location}</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 dark:text-slate-600 text-xs"
        >
          <span>{t.home.scroll}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </section>

      {/* Stack section */}
      <section className="py-20 px-6">
        <AnimatedSection className="max-w-4xl mx-auto">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-8">
            {t.home.stack}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {stack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 rounded-xl glass-card text-sm font-medium text-slate-600 dark:text-slate-300 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Quick highlights */}
      <section className="py-20 px-6 pb-32">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { value: "5+", label: "años de experiencia" },
            { value: "4", label: "empresas" },
            { value: "100%", label: "trabajo remoto" },
          ].map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card p-8 text-center group hover:border-cyan-500/30 dark:hover:border-cyan-400/30 transition-all duration-300"
              >
                <p className="text-4xl font-black gradient-text mb-2 group-hover:scale-105 transition-transform">
                  {stat.value}
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  {stat.label}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
}
