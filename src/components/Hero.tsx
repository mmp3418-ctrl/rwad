"use client";

import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowDownRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Logo } from "@/components/Logo";

export function Hero() {
  const { t, locale } = useApp();
  const ArrowIcon = locale === "ar" ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-24 md:pt-28"
    >
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2400&q=85)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(192,198,204,0.2),transparent_42%),radial-gradient(ellipse_at_85%_70%,rgba(139,0,0,0.28),transparent_40%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#050C18]/92 via-[#0B2D5B]/88 to-[#050C18]"
        aria-hidden
      />
      <div className="blueprint-grid absolute inset-0 opacity-40" aria-hidden />

      <div className="section-pad relative z-10 flex flex-1 items-center pb-8 pt-10 md:pb-12">
        <div className="container-max max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 flex items-center gap-4"
          >
            {/* LOGO FILE: public/logo.png — Hero spotlight plate */}
            <Logo size="hero" priority />
            <div className="inline-flex items-center gap-3 border border-white/20 bg-white/5 px-3.5 py-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#8B0000] shadow-[0_0_12px_rgba(139,0,0,0.8)]" />
              <span className="text-[0.72rem] font-semibold tracking-[0.1em] text-[#C0C6CC] sm:text-xs sm:tracking-wide">
                {t.hero.badge}
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.15rem]"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-3xl text-lg font-semibold text-[#C0C6CC] sm:text-xl md:text-2xl"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-[#8B0000] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#8B0000]/35 transition-all duration-300 hover:-translate-y-1 hover:bg-[#6f0000]"
            >
              {t.hero.ctaPrimary}
              <ArrowIcon size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-[#C0C6CC]/70 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10"
            >
              {t.hero.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </div>

      <div className="section-pad relative z-10 pb-8 md:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="container-max border border-white/15 bg-[#050C18]/60 shadow-[0_0_40px_rgba(192,198,204,0.08)] backdrop-blur-xl"
        >
          <div className="grid divide-y divide-[#C0C6CC]/25 md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
            {t.hero.stats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col gap-1.5 px-5 py-5 md:px-7 md:py-6"
              >
                <span className="text-2xl font-black tracking-tight text-white md:text-3xl">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold leading-snug text-[#C0C6CC]">
                  {stat.label}
                </span>
                <span className="text-xs text-slate-400">{stat.detail}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
