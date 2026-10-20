"use client";

import { useLang } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Download, Linkedin, MapPin, FileText, Send } from "lucide-react";

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const { t, lang } = useLang();
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const labels = {
    es: {
      name: "Nombre",
      email: "Email",
      subject: "Asunto",
      message: "Mensaje",
      send: "Enviar mensaje",
      sending: "Enviando...",
      success: "¡Mensaje enviado! Muchas gracias por escribirme.",
      error: "Algo salió mal. Por favor intentá de nuevo.",
      namePh: "Tu nombre",
      emailPh: "tu@email.com",
      subjectPh: "¿De qué quieres hablar?",
      messagePh: "Escríbeme...",
    },
    en: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send message",
      sending: "Sending...",
      success: "Message sent! Thank you for reaching out.",
      error: "Something went wrong. Please try again.",
      namePh: "Your name",
      emailPh: "you@email.com",
      subjectPh: "What do you want to talk about?",
      messagePh: "Write your message...",
    },
  };

  const l = labels[lang];

  const inputClass =
    "w-full px-4 py-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-600 text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-colors duration-150";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          subject: `[Portfolio] ${form.subject}`,
          message: form.message,
          from_name: "Portfolio Contact",
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error();
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 6000);
    } catch {
      setError(true);
      setTimeout(() => setError(false), 6000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-32">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-zinc-900 dark:text-zinc-50 mb-4">
            {t.contact.subtitle}
          </h1>
          <p className="section-subtitle max-w-xl">{t.contact.description}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Form */}
          <AnimatedSection delay={0.1} className="lg:col-span-3">
            <div className="glass-card p-8 h-full">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                      {l.name}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={l.namePh}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                      {l.email}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={l.emailPh}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    {l.subject}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={l.subjectPh}
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    {l.message}
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder={l.messagePh}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={!loading ? { scale: 1.01 } : {}}
                  whileTap={!loading ? { scale: 0.98 } : {}}
                  className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send size={16} className={loading ? "animate-spin" : ""} />
                  {loading ? l.sending : l.send}
                </motion.button>

                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-emerald-600 dark:text-emerald-400 font-medium"
                  >
                    ✓ {l.success}
                  </motion.p>
                )}
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-red-500 font-medium"
                  >
                    {l.error}
                  </motion.p>
                )}
              </form>
            </div>
          </AnimatedSection>

          {/* Right: Links & CV */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* LinkedIn */}
            <AnimatedSection delay={0.2}>
              <motion.a
                href="https://linkedin.com/in/estanislao-ayala-b65a33203"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="flex items-center gap-4 glass-card p-5 hover:border-blue-500/30 transition-colors duration-200 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-md bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <Linkedin size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-zinc-900 dark:text-zinc-50 text-sm">{t.contact.linkedin}</p>
                  <p className="text-xs text-blue-500 dark:text-blue-400">estanislao-ayala-b65a33203</p>
                </div>
              </motion.a>
            </AnimatedSection>

            {/* GitHub */}
            <AnimatedSection delay={0.25}>
              <motion.a
                href="https://github.com/eayala199"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="flex items-center gap-4 glass-card p-5 hover:border-zinc-500/30 dark:hover:border-zinc-400/30 transition-colors duration-200 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-md bg-zinc-900 dark:bg-zinc-700 flex items-center justify-center flex-shrink-0 text-white">
                  <GitHubIcon />
                </div>
                <div>
                  <p className="font-bold text-zinc-900 dark:text-zinc-50 text-sm">GitHub</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">github.com/eayala199</p>
                </div>
              </motion.a>
            </AnimatedSection>

            {/* Location */}
            <AnimatedSection delay={0.3}>
              <div className="flex items-center gap-4 glass-card p-5">
                <div className="w-10 h-10 rounded-md bg-emerald-500 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-zinc-900 dark:text-zinc-50 text-sm">{t.contact.location}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.contact.location_value}</p>
                </div>
              </div>
            </AnimatedSection>

            {/* CV Downloads */}
            <AnimatedSection delay={0.35}>
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FileText size={16} className="text-zinc-500 dark:text-zinc-400" />
                  <p className="font-bold text-zinc-900 dark:text-zinc-50 text-sm">{t.contact.download_cv}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <motion.a
                    href="/cv/estanislao_ayala_cv_es.pdf"
                    download="Estanislao_Ayala_CV_ES.pdf"
                    whileHover={{ x: 3 }}
                    className="flex items-center gap-3 p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 dark:hover:border-emerald-400 hover:bg-emerald-500/5 transition-colors duration-150 group cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-md bg-emerald-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">ES</span>
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{t.contact.cv_es}</span>
                    <Download size={14} className="ml-auto text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                  </motion.a>
                  <motion.a
                    href="/cv/estanislao_ayala_cv_en.pdf"
                    download="Estanislao_Ayala_CV_EN.pdf"
                    whileHover={{ x: 3 }}
                    className="flex items-center gap-3 p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 dark:hover:border-emerald-400 hover:bg-emerald-500/5 transition-colors duration-150 group cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-md bg-zinc-800 dark:bg-zinc-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">EN</span>
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{t.contact.cv_en}</span>
                    <Download size={14} className="ml-auto text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                  </motion.a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  );
}
