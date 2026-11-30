"use client";

import { motion } from "framer-motion";
import {
  Car,
  KeyRound,
  Tractor,
  Waves,
  Settings2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const ICONS: LucideIcon[] = [Car, KeyRound, Tractor, Waves, Settings2, Sparkles];

export function Services() {
  const { t } = useApp();

  return (
    <section id="services" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="section-pad">
        <div className="container-max">
          <div className="mb-12 max-w-3xl md:mb-16">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[color:var(--crimson)] uppercase">
              {t.services.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[color:var(--navy)] dark:text-white md:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[color:var(--ink-muted)] md:text-lg">
              {t.services.description}
            </p>
            <div className="metallic-divider mt-8 h-px w-full" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {t.services.items.map((item, index) => {
              const Icon = ICONS[index];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative border border-[color:var(--border)] bg-[color:var(--card-glass)] p-6 shadow-[var(--shadow-soft)] backdrop-blur-sm transition-[border-color,transform] duration-300 hover:border-[color:var(--crimson)] hover:-translate-y-0.5 md:p-7"
                >
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <span className="font-mono text-sm tracking-[0.2em] text-[color:var(--silver)]">
                      {item.id}
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--navy)] transition-colors duration-300 group-hover:border-[color:var(--crimson)] group-hover:text-[color:var(--crimson)] dark:text-[#C0C6CC]">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[color:var(--ink)] md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--ink-muted)] md:text-[0.95rem]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
