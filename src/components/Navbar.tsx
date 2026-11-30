"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Logo } from "@/components/Logo";

export function Navbar() {
  const { t, locale, theme, setLocale, toggleTheme } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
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
    { id: "sectors", label: t.nav.sectors },
    { id: "services", label: t.nav.services },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`nav-glass fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="section-pad">
        <div className="container-max flex h-16 items-center justify-between gap-3 md:h-[4.5rem]">
          <a href="#home" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            {/* LOGO FILE: public/logo.png — single logo placement */}
            <Logo />
            <span className="t-heading truncate text-sm font-bold tracking-wide sm:text-[0.95rem]">
              {locale === "ar" ? "رواد عالم السيارات" : "Rowad Alam Al-Sayarat"}
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="t-body px-3 py-2 text-sm font-semibold transition-colors hover:text-[#0B2D5B] dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.theme.light : t.theme.dark}
              className="inline-flex h-9 w-9 items-center justify-center border border-[#CBD5E1] bg-white/80 text-[#0F172A] transition-colors hover:border-[#8B0000] dark:border-[#C0C6CC]/30 dark:bg-[#0B1B33]/90 dark:text-[#E2E8F0] sm:h-10 sm:w-10"
            >
              {theme === "dark" ? (
                <Sun size={17} strokeWidth={1.5} />
              ) : (
                <Moon size={17} strokeWidth={1.5} />
              )}
            </button>

            <div
              className="hidden h-9 items-center border border-[#CBD5E1] bg-white/80 p-0.5 dark:border-[#C0C6CC]/30 dark:bg-[#0B1B33]/90 sm:inline-flex sm:h-10"
              role="group"
              aria-label="Language"
            >
              {(["ar", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`h-8 min-w-9 px-2 text-xs font-bold sm:h-9 sm:min-w-10 ${
                    locale === code
                      ? "bg-[#0B2D5B] text-white"
                      : "t-muted hover:text-[#0F172A] dark:hover:text-white"
                  }`}
                >
                  {t.lang[code]}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden bg-[#8B0000] px-3.5 py-2 text-sm font-bold text-white transition-colors hover:bg-[#6f0000] md:inline-flex"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#CBD5E1] bg-white/80 text-[#0F172A] dark:border-[#C0C6CC]/30 dark:bg-[#0B1B33]/90 dark:text-[#E2E8F0] lg:hidden sm:h-10 sm:w-10"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={17} strokeWidth={1.5} /> : <Menu size={17} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-200/70 bg-white/90 backdrop-blur-lg dark:border-[#C0C6CC]/20 dark:bg-[#061121]/90 lg:hidden"
            style={{ WebkitBackdropFilter: "blur(16px)" }}
          >
            <div className="section-pad py-4">
              <div className="container-max flex flex-col">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="t-heading border-b border-[#E2E8F0] py-3.5 text-base font-semibold last:border-0 dark:border-[#C0C6CC]/15"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-4 flex gap-2">
                  {(["ar", "en"] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      className={`h-10 min-w-12 border px-3 text-xs font-bold ${
                        locale === code
                          ? "border-[#0B2D5B] bg-[#0B2D5B] text-white"
                          : "border-[#CBD5E1] bg-white text-[#1E293B] dark:border-[#C0C6CC]/30 dark:bg-[#0B1B33] dark:text-[#E2E8F0]"
                      }`}
                    >
                      {t.lang[code]}
                    </button>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex justify-center bg-[#8B0000] px-4 py-3 text-sm font-bold text-white"
                >
                  {t.nav.cta}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
