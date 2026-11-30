"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Globe2, ShieldCheck, Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";

const PILLAR_ICONS = [Globe2, ShieldCheck, Layers];

export function About() {
  const { t } = useApp();

  return (
    <>
      <section className="relative scroll-mt-24 bg-[#F8FAFC] py-16 dark:bg-[#061121] md:py-20">
        <div className="section-pad">
          <div className="container-max relative overflow-hidden border border-[#E2E8F0] bg-[#0B2D5B] shadow-xl dark:border-[#C0C6CC]/20">
            <div className="blueprint-grid absolute inset-0 opacity-25" aria-hidden />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(139,0,0,0.22),transparent_45%),radial-gradient(ellipse_at_10%_85%,rgba(192,198,204,0.14),transparent_40%)]"
              aria-hidden
            />
            <div className="relative p-8 md:p-10">
              <div className="mb-10 max-w-3xl">
                <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#C0C6CC] uppercase">
                  {t.standards.eyebrow}
                </p>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                  {t.standards.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-200 md:text-lg">
                  {t.standards.description}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {t.standards.pillars.map((pillar, index) => {
                  const Icon = PILLAR_ICONS[index];
                  return (
                    <motion.div
                      key={pillar.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: index * 0.06 }}
                      className="shimmer-card border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C0C6CC]/40"
                    >
                      <Icon
                        size={22}
                        strokeWidth={1.5}
                        className="relative z-[1] mb-5 text-[#C0C6CC]"
                      />
                      <h3 className="relative z-[1] text-base font-bold leading-snug text-white md:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="relative z-[1] mt-3 text-sm leading-relaxed text-slate-200">
                        {pillar.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative scroll-mt-24 overflow-hidden bg-[#F1F5F9] py-20 dark:bg-[#061121] md:py-28"
      >
        <div className="ambient-glow absolute inset-0" aria-hidden />
        <div className="section-pad relative">
          <div className="container-max grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#8B0000] uppercase">
                {t.about.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B2D5B] dark:text-white md:text-4xl">
                {t.about.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#1E293B] dark:text-[#E2E8F0] md:text-lg">
                {t.about.description}
              </p>
              <ul className="mt-8 space-y-4">
                {t.about.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-[#8B0000]"
                    />
                    <span className="text-sm leading-relaxed text-[#0F172A] dark:text-[#E2E8F0] md:text-base">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <motion.aside
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45 }}
              className="shimmer-card relative overflow-hidden border border-[#E2E8F0] bg-white p-7 shadow-[var(--shadow)] dark:border-[#C0C6CC]/25 dark:bg-[#0B1B33] md:p-8"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-[#8B0000]" />
              <p className="relative z-[1] text-xs font-bold tracking-[0.16em] text-[#475569] uppercase dark:text-[#C0C6CC]">
                {t.about.profileLabel}
              </p>
              <p className="relative z-[1] mt-5 text-xl font-bold leading-snug text-[#0B2D5B] dark:text-white">
                {t.footer.legalName}
              </p>
              <div className="metallic-line relative z-[1] my-6 h-px w-full opacity-70" />
              <dl className="relative z-[1] space-y-4 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#334155] dark:text-[#CBD5E1]">
                    {t.contact.locationLabel}
                  </dt>
                  <dd className="font-bold text-[#0F172A] dark:text-white">
                    {t.contact.locationValue}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#334155] dark:text-[#CBD5E1]">
                    {t.services.title}
                  </dt>
                  <dd className="font-bold text-[#0F172A] dark:text-white">06</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#334155] dark:text-[#CBD5E1]">
                    {t.about.sectorsLabel}
                  </dt>
                  <dd className="font-bold text-[#0F172A] dark:text-white">
                    {t.about.sectorsValue}
                  </dd>
                </div>
              </dl>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}
