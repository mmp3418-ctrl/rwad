"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Logo } from "@/components/Logo";

export function Navbar() {
  const { t, locale, theme, setLocale, toggleTheme, dir } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { id: "home", label: t.nav.home },
    { id: "services", label: t.nav.services },
    { id: "sectors", label: t.nav.sectors },
    { id: "about", label: t.nav.about },
    { id: "contact", label: t.nav.contact },
  ];

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-[#D8DEE8] bg-white/95 shadow-lg shadow-slate-900/5 backdrop-blur-md dark:border-[#C0C6CC]/20 dark:bg-[#050C18]/95 dark:shadow-black/40"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="section-pad">
        <div className="container-max flex h-[4.35rem] items-center justify-between gap-4 md:h-[4.85rem]">
          <a href="#home" className="group flex min-w-0 items-center gap-3">
            {/* LOGO FILE: public/logo.png */}
            <Logo size="nav" priority />
            <span className="min-w-0">
              <span
                className={`block truncate text-sm font-bold tracking-wide md:text-[0.95rem] ${
                  solid
                    ? "text-[#0B2D5B] dark:text-white"
                    : "text-white drop-shadow-sm"
                }`}
              >
                {locale === "ar" ? "رواد عالم السيارات" : "Rowad Alam Al-Sayarat"}
              </span>
              <span
                className={`hidden text-[0.68rem] font-semibold uppercase tracking-[0.16em] sm:block ${
                  solid
                    ? "text-[#334155] dark:text-[#C0C6CC]"
                    : "text-[#C0C6CC]"
                }`}
              >
                {locale === "ar" ? "استيراد • معدات • بحر" : "Import • Heavy • Marine"}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-2.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  solid
                    ? "text-[#1E293B] hover:text-[#0B2D5B] dark:text-[#E2E8F0] dark:hover:text-white"
                    : "text-slate-100 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.theme.light : t.theme.dark}
              className={`inline-flex h-10 w-10 items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 ${
                solid
                  ? "border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#8B0000] dark:border-[#C0C6CC]/30 dark:bg-[#0A1628] dark:text-white"
                  : "border-white/30 bg-white/10 text-white hover:border-white/60"
              }`}
            >
              {theme === "dark" ? (
                <Sun size={18} strokeWidth={1.5} />
              ) : (
                <Moon size={18} strokeWidth={1.5} />
              )}
            </button>

            <div
              className={`hidden h-10 items-center border p-0.5 sm:inline-flex ${
                solid
                  ? "border-[#CBD5E1] bg-white dark:border-[#C0C6CC]/30 dark:bg-[#0A1628]"
                  : "border-white/30 bg-white/10"
              }`}
              role="group"
              aria-label="Language"
            >
              {(["ar", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`h-9 min-w-10 px-2.5 text-xs font-bold tracking-wide transition-colors ${
                    locale === code
                      ? "bg-[#0B2D5B] text-white"
                      : solid
                        ? "text-[#334155] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white"
                        : "text-slate-200 hover:text-white"
                  }`}
                >
                  {t.lang[code]}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden items-center bg-[#8B0000] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#8B0000]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6f0000] md:inline-flex"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center border xl:hidden ${
                solid
                  ? "border-[#CBD5E1] bg-white text-[#0F172A] dark:border-[#C0C6CC]/30 dark:bg-[#0A1628] dark:text-white"
                  : "border-white/30 bg-white/10 text-white"
              }`}
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#D8DEE8] bg-white/98 backdrop-blur-md dark:border-[#C0C6CC]/20 dark:bg-[#050C18]/98 xl:hidden"
          >
            <div className="section-pad py-5">
              <div className="container-max flex flex-col gap-1">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="border-b border-[#E2E8F0] px-1 py-3.5 text-base font-semibold text-[#0B2D5B] last:border-b-0 dark:border-[#C0C6CC]/15 dark:text-white"
                  >
                    {link.label}
                  </a>
                ))}

                <div className="mt-4 flex items-center gap-2">
                  {(["ar", "en"] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      className={`h-10 min-w-12 border px-3 text-xs font-bold ${
                        locale === code
                          ? "border-[#0B2D5B] bg-[#0B2D5B] text-white"
                          : "border-[#CBD5E1] bg-white text-[#334155] dark:border-[#C0C6CC]/30 dark:bg-[#0A1628] dark:text-[#E2E8F0]"
                      }`}
                    >
                      {t.lang[code]}
                    </button>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex items-center justify-center bg-[#8B0000] px-4 py-3 text-sm font-bold text-white"
                >
                  {t.nav.cta}
                </a>

                <p className="mt-3 text-xs text-[#334155] dark:text-[#CBD5E1]" dir={dir}>
                  {locale === "ar" ? "واجهة عربية (RTL)" : "English interface (LTR)"}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
