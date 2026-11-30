"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  translations,
  type Locale,
  type TranslationDictionary,
} from "@/data/translations";

type Theme = "light" | "dark";

interface AppContextValue {
  locale: Locale;
  theme: Theme;
  dir: "rtl" | "ltr";
  t: TranslationDictionary;
  selectedService: string;
  setSelectedService: (serviceId: string) => void;
  requestService: (serviceId: string) => void;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const THEME_KEY = "rowad-theme";
const LOCALE_KEY = "rowad-locale";

function applyDocumentState(locale: Locale, theme: Theme) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = translations[locale].dir;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  document.body.setAttribute("data-locale", locale);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("light");
  const [selectedService, setSelectedService] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem(THEME_KEY) as Theme | null;
    const storedLocale = localStorage.getItem(LOCALE_KEY) as Locale | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const nextTheme =
      storedTheme === "light" || storedTheme === "dark"
        ? storedTheme
        : prefersDark
          ? "dark"
          : "light";
    const nextLocale =
      storedLocale === "en" || storedLocale === "ar" ? storedLocale : "ar";

    setTheme(nextTheme);
    setLocaleState(nextLocale);
    applyDocumentState(nextLocale, nextTheme);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    applyDocumentState(locale, theme);
    localStorage.setItem(THEME_KEY, theme);
    localStorage.setItem(LOCALE_KEY, locale);
    document.title = translations[locale].meta.title;
  }, [locale, theme, hydrated]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const requestService = useCallback((serviceId: string) => {
    setSelectedService(serviceId);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(() => {
      const select = document.getElementById("service") as HTMLSelectElement | null;
      select?.focus();
    }, 450);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      theme,
      dir: translations[locale].dir,
      t: translations[locale],
      selectedService,
      setSelectedService,
      requestService,
      setLocale,
      toggleLocale,
      toggleTheme,
    }),
    [
      locale,
      theme,
      selectedService,
      requestService,
      setLocale,
      toggleLocale,
      toggleTheme,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
