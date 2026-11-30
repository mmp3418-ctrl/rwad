"use client";

import { motion } from "framer-motion";
import { Building2, Ship, Truck } from "lucide-react";
import { useApp } from "@/context/AppContext";

const ICONS = [Truck, Building2, Ship];
const ACCENTS = ["#0B2D5B", "#C0C6CC", "#8B0000"];

export function Sectors() {
  const { t } = useApp();

  return (
    <section
      id="sectors"
      className="relative scroll-mt-24 bg-[#F4F6F9] py-4 dark:bg-[#050C18] md:py-6"
    >
      <div className="section-pad">
        <div className="container-max overflow-hidden border border-[#D8DEE8] bg-[#0B2D5B] shadow-xl shadow-slate-900/10 dark:border-[#C0C6CC]/15">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative border-b border-white/10 p-8 md:p-10 lg:border-b-0 lg:border-e">
              <div className="blueprint-grid absolute inset-0 opacity-30" aria-hidden />
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(192,198,204,0.16),transparent_55%)]"
                aria-hidden
              />
              <div className="relative">
                <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#C0C6CC] uppercase">
                  {t.sectors.eyebrow}
                </p>
                <h2 className="text-3xl font-black tracking-tight text-white md:text-4xl">
                  {t.sectors.title}
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-200">
                  {t.sectors.description}
                </p>
                <div className="mt-8 flex gap-2">
                  {ACCENTS.map((color) => (
                    <span
                      key={color}
                      className="h-1.5 w-10 shadow-[0_0_12px_currentColor]"
                      style={{ backgroundColor: color, color }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3">
              {t.sectors.items.map((item, index) => {
                const Icon = ICONS[index];
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="shimmer-card group relative border-b border-white/10 p-6 last:border-b-0 sm:border-b-0 sm:border-e sm:last:border-e-0 sm:p-7"
                  >
                    <span
                      className="mb-5 inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:border-transparent group-hover:shadow-[0_0_18px_rgba(192,198,204,0.25)]"
                      style={{
                        backgroundColor:
                          index === 2 ? "rgba(139,0,0,0.4)" : undefined,
                      }}
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        style={{ color: index === 1 ? "#C0C6CC" : "#ffffff" }}
                      />
                    </span>
                    <h3 className="relative z-[1] text-base font-bold leading-snug text-white md:text-lg">
                      {item.title}
                    </h3>
                    <p className="relative z-[1] mt-3 text-sm leading-relaxed text-slate-200">
                      {item.description}
                    </p>
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-start scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                      style={{ backgroundColor: ACCENTS[index] }}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
