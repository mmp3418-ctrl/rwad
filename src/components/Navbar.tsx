"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

const NAV_IDS = ["home", "services", "about", "contact"] as const;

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
    { id: "about", label: t.nav.about },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-[color:var(--border)] bg-[color:var(--nav-bg)] shadow-[var(--shadow-soft)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent backdrop-blur-0"
      }`}
    >
      <div className="section-pad">
        <div className="container-max flex h-[4.25rem] items-center justify-between gap-4 md:h-[4.75rem]">
          <a href="#home" className="group flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[color:var(--silver)]/40 bg-[color:var(--navy)] text-[0.7rem] font-semibold tracking-[0.12em] text-white">
              RA
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-wide text-[color:var(--ink)] md:text-[0.95rem]">
                {locale === "ar" ? "رواد عالم السيارات" : "Rowad Alam Al-Sayarat"}
              </span>
              <span className="hidden text-[0.68rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)] sm:block">
                {locale === "ar" ? "استيراد • معدات • بحر" : "Import • Heavy • Marine"}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="px-3 py-2 text-sm font-medium text-[color:var(--ink-muted)] transition-colors duration-200 hover:text-[color:var(--navy)] dark:hover:text-white"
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
              className="inline-flex h-10 w-10 items-center justify-center border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] transition-colors duration-200 hover:border-[color:var(--crimson)]"
            >
              {theme === "dark" ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
            </button>

            <div
              className="hidden h-10 items-center border border-[color:var(--border)] bg-[color:var(--surface-elevated)] p-0.5 sm:inline-flex"
              role="group"
              aria-label="Language"
            >
              {(["ar", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`h-9 min-w-10 px-2.5 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                    locale === code
                      ? "bg-[color:var(--navy)] text-white"
                      : "text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
                  }`}
                >
                  {t.lang[code]}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden items-center bg-[color:var(--crimson)] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#6f0000] md:inline-flex"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] lg:hidden"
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
            className="border-t border-[color:var(--border)] bg-[color:var(--nav-bg)] backdrop-blur-md lg:hidden"
          >
            <div className="section-pad py-5">
              <div className="container-max flex flex-col gap-1">
                {NAV_IDS.map((id, index) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="border-b border-[color:var(--border)] px-1 py-3.5 text-base font-medium text-[color:var(--ink)] last:border-b-0"
                    style={{ transitionDelay: `${index * 30}ms` }}
                  >
                    {links.find((l) => l.id === id)?.label}
                  </a>
                ))}

                <div className="mt-4 flex items-center gap-2">
                  {(["ar", "en"] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      className={`h-10 min-w-12 border px-3 text-xs font-semibold ${
                        locale === code
                          ? "border-[color:var(--navy)] bg-[color:var(--navy)] text-white"
                          : "border-[color:var(--border)] text-[color:var(--ink-muted)]"
                      }`}
                    >
                      {t.lang[code]}
                    </button>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex items-center justify-center bg-[color:var(--crimson)] px-4 py-3 text-sm font-semibold text-white"
                >
                  {t.nav.cta}
                </a>

                <p className="mt-3 text-xs text-[color:var(--ink-muted)]" dir={dir}>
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
