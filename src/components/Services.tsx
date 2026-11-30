"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Car,
  KeyRound,
  Settings2,
  Sparkles,
  Tractor,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const ICONS: LucideIcon[] = [Car, KeyRound, Tractor, Waves, Settings2, Sparkles];

export function Services() {
  const { t, locale, requestService } = useApp();
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-[#F4F6F9] py-20 dark:bg-[#050C18] md:py-28"
    >
      <div className="ambient-glow absolute inset-0" aria-hidden />
      <div className="blueprint-grid absolute inset-0" aria-hidden />

      <div className="section-pad relative">
        <div className="container-max">
          <div className="mb-12 max-w-3xl md:mb-16">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#8B0000] uppercase">
              {t.services.eyebrow}
            </p>
            <h2 className="text-3xl font-black tracking-tight text-[#0B2D5B] dark:text-white md:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#1E293B] dark:text-[#E2E8F0] md:text-lg">
              {t.services.description}
            </p>
            <div className="metallic-line mt-8 h-px w-full max-w-md opacity-80" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {t.services.items.map((item, index) => {
              const Icon = ICONS[index];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="shimmer-card group relative border border-[#D8DEE8] bg-white shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8B0000] hover:shadow-[0_0_30px_rgba(192,198,204,0.25)] dark:border-[#C0C6CC]/20 dark:bg-[#0A1628] dark:shadow-black/40 dark:hover:shadow-[0_0_32px_rgba(192,198,204,0.12)]"
                >
                  <div className="metallic-line h-1 w-full" />

                  <div className="relative z-[1] p-6 md:p-7">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute end-3 top-3 font-black text-5xl leading-none text-[#C0C6CC]/25 select-none"
                    >
                      {item.id}
                    </span>

                    <div className="mb-7 flex items-start justify-between gap-4">
                      <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#475569] dark:text-[#C0C6CC]/80">
                        SPEC {item.id}
                      </span>
                      <span className="inline-flex h-11 w-11 items-center justify-center bg-[#0B2D5B]/10 text-[#0B2D5B] transition-all duration-300 group-hover:bg-[#8B0000] group-hover:text-white group-hover:shadow-[0_0_18px_rgba(139,0,0,0.45)] dark:bg-[#C0C6CC]/10 dark:text-[#C0C6CC]">
                        <Icon size={20} strokeWidth={1.5} />
                      </span>
                    </div>

                    <h3 className="relative text-lg font-bold text-[#0B2D5B] dark:text-white md:text-xl">
                      {item.title}
                    </h3>
                    <p className="relative mt-3 text-sm leading-relaxed text-[#1E293B] dark:text-[#E2E8F0] md:text-[0.95rem]">
                      {item.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => requestService(item.id)}
                      className="relative mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#8B0000] transition-colors hover:text-[#0B2D5B] dark:hover:text-[#C0C6CC]"
                    >
                      {t.services.request}
                      <ArrowIcon size={15} strokeWidth={1.75} />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
