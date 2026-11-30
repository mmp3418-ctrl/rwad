"use client";

import { motion } from "framer-motion";
import { Car, Settings2, Ship, Tractor } from "lucide-react";
import { useApp } from "@/context/AppContext";

const ICONS = [Car, Tractor, Ship, Settings2];
const ACCENTS = ["#0B2D5B", "#C0C6CC", "#8B0000", "#0B2D5B"];

export function Sectors() {
  const { t } = useApp();

  return (
    <section
      id="sectors"
      className="relative scroll-mt-24 overflow-hidden bg-[#F1F5F9] py-20 dark:bg-[#061121] md:py-24"
    >
      <div className="ambient-glow absolute inset-0" aria-hidden />
      <div className="blueprint-grid absolute inset-0" aria-hidden />

      <div className="section-pad relative">
        <div className="container-max">
          <div className="mb-12 max-w-3xl md:mb-14">
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#8B0000] uppercase">
              {t.sectors.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B2D5B] dark:text-white md:text-4xl">
              {t.sectors.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#1E293B] dark:text-[#E2E8F0] md:text-lg">
              {t.sectors.description}
            </p>
            <div className="metallic-line mt-8 h-px w-40 opacity-80" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {t.sectors.items.map((item, index) => {
              const Icon = ICONS[index];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="shimmer-card group border border-[#E2E8F0] bg-white p-6 shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8B0000] dark:border-[#C0C6CC]/25 dark:bg-[#0B1B33]"
                >
                  <div
                    className="mb-5 inline-flex h-11 w-11 items-center justify-center transition-colors duration-300 group-hover:bg-[#8B0000] group-hover:text-white"
                    style={{
                      backgroundColor:
                        index === 2
                          ? "rgba(139,0,0,0.12)"
                          : "rgba(11,45,91,0.1)",
                      color: index === 1 ? "#64748B" : "#0B2D5B",
                    }}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="dark:text-[#C0C6CC] group-hover:!text-white"
                    />
                  </div>
                  <span
                    className="mb-3 block h-0.5 w-10 transition-all duration-300 group-hover:w-16"
                    style={{ backgroundColor: ACCENTS[index] }}
                  />
                  <h3 className="relative z-[1] text-lg font-bold text-[#0B2D5B] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="relative z-[1] mt-3 text-sm leading-relaxed text-[#334155] dark:text-[#E2E8F0]">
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
