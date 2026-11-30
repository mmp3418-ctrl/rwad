"use client";

import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowDownRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function Hero() {
  const { t, locale } = useApp();
  const ArrowIcon = locale === "ar" ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="home"
      className="on-dark relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-24 md:pt-28"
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
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_12%,rgba(192,198,204,0.18),transparent_42%),radial-gradient(ellipse_at_88%_72%,rgba(139,0,0,0.26),transparent_40%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#061121]/92 via-[#0B2D5B]/86 to-[#061121]"
        aria-hidden
      />
      <div className="blueprint-grid absolute inset-0 opacity-35" aria-hidden />

      <div className="section-pad relative z-10 flex flex-1 items-center pb-8 pt-8 md:pb-10">
        <div className="container-max max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-3 border border-white/20 bg-white/5 px-3.5 py-2 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 shrink-0 bg-[#8B0000]" />
            <span className="text-on-dark-muted text-xs font-semibold tracking-wide">
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-on-dark max-w-[18ch] text-[2.15rem] font-extrabold leading-[1.2] tracking-tight sm:max-w-none sm:text-5xl md:text-6xl lg:text-[3.85rem] lg:leading-[1.18]"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-on-dark-muted mt-5 max-w-3xl text-lg font-semibold leading-relaxed sm:text-xl md:mt-6 md:text-2xl"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="text-on-dark-body mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#services" className="btn-primary">
              {t.hero.ctaPrimary}
              <ArrowIcon size={16} strokeWidth={1.5} />
            </a>
            <a href="#contact" className="btn-secondary">
              {t.hero.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </div>

      <div className="section-pad relative z-10 pb-8 md:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="container-max border border-white/15 bg-[#061121]/55 backdrop-blur-xl"
        >
          <div className="grid divide-y divide-[#C0C6CC]/25 md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
            {t.hero.stats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col gap-1.5 px-5 py-5 md:px-7 md:py-6"
              >
                <span className="text-on-dark text-2xl font-extrabold tracking-tight md:text-3xl">
                  {stat.ltr ? (
                    <span dir="ltr" className="ltr-num">
                      {stat.value}
                    </span>
                  ) : (
                    stat.value
                  )}
                </span>
                <span className="text-on-dark-muted text-sm font-semibold leading-snug">
                  {stat.label}
                </span>
                <span className="text-on-dark-body text-xs opacity-80">
                  {stat.detail}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
