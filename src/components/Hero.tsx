"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowDownLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function Hero() {
  const { t, locale } = useApp();
  const ArrowIcon = locale === "ar" ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-32"
    >
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=80)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
        aria-hidden
      />
      <div className="engineering-grid absolute inset-0 opacity-10" aria-hidden />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[color:var(--surface)] to-transparent"
        aria-hidden
      />

      <div className="section-pad relative z-10 w-full">
        <div className="container-max max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-3 border border-white/20 bg-white/5 px-3.5 py-2 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 bg-[color:var(--crimson)]" />
            <span className="text-[0.72rem] font-medium tracking-[0.14em] text-[#C0C6CC] uppercase sm:text-xs sm:normal-case sm:tracking-wide">
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.1rem]"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-3xl text-lg font-medium text-[#C0C6CC] sm:text-xl md:text-2xl"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-[color:var(--crimson)] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#6f0000]"
            >
              {t.hero.ctaPrimary}
              <ArrowIcon size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-[#C0C6CC]/70 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/5"
            >
              {t.hero.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
