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
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Home() {
  const { t } = useLang();

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto w-full"
        >
          {/* Name — dominant element */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-zinc-900 dark:text-zinc-50 leading-none tracking-tight mb-4"
          >
            {t.home.name}
          </motion.h1>

          {/* Role + company */}
          <motion.p
            variants={item}
            className="text-base md:text-lg font-medium text-zinc-500 dark:text-zinc-400 mb-6"
          >
            {t.home.title} · {t.home.currently} Globant
          </motion.p>

          {/* Summary */}
          <motion.p
            variants={item}
            className="text-base md:text-lg text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed mb-10"
          >
            {t.home.summary}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-3 mb-10"
          >
            <Link href="/career" className="btn-primary flex items-center gap-2">
              {t.home.cta_career}
              <ArrowRight size={16} />
            </Link>
            <Link href="/skills" className="btn-outline">
              {t.home.cta_skills}
            </Link>
            <Link href="/contact" className="btn-outline flex items-center gap-2">
              {t.home.cta_contact}
              <ExternalLink size={14} />
            </Link>
          </motion.div>

          {/* Location */}
          <motion.div
            variants={item}
            className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 text-sm"
          >
            <MapPin size={14} className="text-emerald-500" />
            <span>{t.home.location}</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400 dark:text-zinc-600 text-xs"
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

      {/* Divider */}
      <div className="border-t border-zinc-200 dark:border-zinc-800" />

      {/* Stack */}
      <section className="py-16 px-6">
        <AnimatedSection className="max-w-5xl mx-auto">
          <p className="text-sm font-medium text-zinc-400 dark:text-zinc-500 mb-6">
            {t.home.stack}
          </p>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-600 dark:text-zinc-300 cursor-default hover:border-emerald-500 hover:text-emerald-500 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors duration-150"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Stats */}
      <section className="py-8 px-6 pb-32">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
            {[
              { value: "5+", label: "años de experiencia" },
              { value: "4", label: "empresas" },
              { value: "100%", label: "trabajo remoto" },
            ].map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1}>
                <div className="bg-white dark:bg-zinc-900 p-8 md:p-10 text-center">
                  <p className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-zinc-50 mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {stat.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
