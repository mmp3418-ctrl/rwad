"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-slate-200/80 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-md dark:border-[#C0C6CC]/20 dark:bg-[#050D1A]/90 dark:shadow-black/40"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="section-pad">
        <div className="container-max flex h-[4.25rem] items-center justify-between gap-4 md:h-[4.75rem]">
          <a href="#home" className="group flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C0C6CC]/40 bg-[#0B2D5B] text-[0.7rem] font-black tracking-[0.12em] text-white">
              RA
            </span>
            <span className="min-w-0">
              <span
                className={`block truncate text-sm font-bold tracking-wide md:text-[0.95rem] ${
                  scrolled || open
                    ? "text-[#0B2D5B] dark:text-white"
                    : "text-white"
                }`}
              >
                {locale === "ar" ? "رواد عالم السيارات" : "Rowad Alam Al-Sayarat"}
              </span>
              <span
                className={`hidden text-[0.68rem] font-semibold uppercase tracking-[0.18em] sm:block ${
                  scrolled || open
                    ? "text-slate-600 dark:text-[#C0C6CC]"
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
                  scrolled || open
                    ? "text-slate-700 hover:text-[#0B2D5B] dark:text-slate-300 dark:hover:text-white"
                    : "text-slate-200 hover:text-white"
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
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors duration-200 ${
                scrolled || open
                  ? "border-slate-300 bg-white text-slate-800 hover:border-[#8B0000] dark:border-[#C0C6CC]/25 dark:bg-[#0B192C] dark:text-white"
                  : "border-white/25 bg-white/10 text-white hover:border-white/50"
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
                scrolled || open
                  ? "border-slate-300 bg-white dark:border-[#C0C6CC]/25 dark:bg-[#0B192C]"
                  : "border-white/25 bg-white/10"
              }`}
              role="group"
              aria-label="Language"
            >
              {(["ar", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`h-9 min-w-10 px-2.5 text-xs font-bold tracking-wide transition-colors duration-200 ${
                    locale === code
                      ? "bg-[#0B2D5B] text-white"
                      : scrolled || open
                        ? "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                        : "text-slate-200 hover:text-white"
                  }`}
                >
                  {t.lang[code]}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden items-center bg-[#8B0000] px-4 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#6f0000] md:inline-flex"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center border xl:hidden ${
                scrolled || open
                  ? "border-slate-300 bg-white text-slate-800 dark:border-[#C0C6CC]/25 dark:bg-[#0B192C] dark:text-white"
                  : "border-white/25 bg-white/10 text-white"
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
            className="border-t border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-[#C0C6CC]/20 dark:bg-[#050D1A]/95 xl:hidden"
          >
            <div className="section-pad py-5">
              <div className="container-max flex flex-col gap-1">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="border-b border-slate-200 px-1 py-3.5 text-base font-semibold text-[#0B2D5B] last:border-b-0 dark:border-[#C0C6CC]/15 dark:text-white"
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
                          : "border-slate-300 text-slate-700 dark:border-[#C0C6CC]/25 dark:text-slate-300"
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

                <p className="mt-3 text-xs text-slate-600 dark:text-slate-400" dir={dir}>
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
