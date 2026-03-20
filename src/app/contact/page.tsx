"use client";

import { useLang } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Download, Linkedin, MapPin, FileText, Send, User, Mail, MessageSquare } from "lucide-react";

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
    <div className="relative overflow-hidden pt-24 pb-32">
      {/* Blobs */}
      <div className="blob w-[500px] h-[500px] bg-cyan-500 -top-20 -left-40" />
      <div className="blob w-[400px] h-[400px] bg-indigo-500 bottom-40 -right-40" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <h1 className="section-title">{t.contact.title}</h1>
          <p className="text-5xl md:text-6xl font-black text-slate-800 dark:text-slate-100 mt-2 mb-4">
            {t.contact.subtitle}
          </p>
          <p className="section-subtitle max-w-xl mx-auto">{t.contact.description}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Left: Form */}
          <AnimatedSection delay={0.1} className="lg:col-span-3">
            <motion.div
              whileHover={{ y: -2 }}
              className="glass-card p-8 h-full"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                      <User size={12} />
                      {l.name}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={l.namePh}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                      <Mail size={12} />
                      {l.email}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={l.emailPh}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    <MessageSquare size={12} />
                    {l.subject}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={l.subjectPh}
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    {l.message}
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder={l.messagePh}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={!loading ? { scale: 1.02, y: -1 } : {}}
                  whileTap={!loading ? { scale: 0.98 } : {}}
                  className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send size={16} className={loading ? "animate-spin" : ""} />
                  {loading ? l.sending : l.send}
                </motion.button>

                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-cyan-600 dark:text-cyan-400 font-medium"
                  >
                    ✓ {l.success}
                  </motion.p>
                )}
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-red-500 font-medium"
                  >
                    {l.error}
                  </motion.p>
                )}
              </form>
            </motion.div>
          </AnimatedSection>

          {/* Right: Links & CV */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            {/* LinkedIn */}
            <AnimatedSection delay={0.2}>
              <motion.a
                href="https://linkedin.com/in/estanislao-ayala-b65a33203"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.01 }}
                className="flex items-center gap-4 glass-card p-5 hover:border-blue-500/40 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform shrink-0">
                  <Linkedin size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{t.contact.linkedin}</p>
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
                whileHover={{ y: -3, scale: 1.01 }}
                className="flex items-center gap-4 glass-card p-5 hover:border-slate-500/40 dark:hover:border-slate-400/30 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 dark:from-slate-600 dark:to-slate-800 flex items-center justify-center shadow-lg shadow-slate-900/30 group-hover:scale-105 transition-transform shrink-0 text-white">
                  <GitHubIcon />
                </div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">GitHub</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">github.com/eayala199</p>
                </div>
              </motion.a>
            </AnimatedSection>

            {/* Location */}
            <AnimatedSection delay={0.3}>
              <motion.div
                whileHover={{ y: -2 }}
                className="flex items-center gap-4 glass-card p-5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 shrink-0">
                  <MapPin size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{t.contact.location}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.contact.location_value}</p>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* CV Downloads */}
            <AnimatedSection delay={0.35}>
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FileText size={16} className="text-indigo-500" />
                  <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{t.contact.download_cv}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <motion.a
                    href="/cv/estanislao_ayala_cv_es.pdf"
                    download="Estanislao_Ayala_CV_ES.pdf"
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 hover:bg-indigo-500/5 transition-all duration-200 group cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold shrink-0">ES</span>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{t.contact.cv_es}</span>
                    <Download size={14} className="ml-auto text-slate-400 group-hover:text-indigo-500 transition-colors" />
                  </motion.a>
                  <motion.a
                    href="/cv/estanislao_ayala_cv_en.pdf"
                    download="Estanislao_Ayala_CV_EN.pdf"
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-400 hover:bg-cyan-500/5 transition-all duration-200 group cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold shrink-0">EN</span>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{t.contact.cv_en}</span>
                    <Download size={14} className="ml-auto text-slate-400 group-hover:text-cyan-500 transition-colors" />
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
