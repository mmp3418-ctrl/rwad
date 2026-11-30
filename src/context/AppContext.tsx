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

/** Primary key per product requirements */
const THEME_KEY = "theme";
const THEME_KEY_LEGACY = "rowad-theme";
const LOCALE_KEY = "locale";
const LOCALE_KEY_LEGACY = "rowad-locale";

function readStoredTheme(): Theme {
  const raw =
    localStorage.getItem(THEME_KEY) ?? localStorage.getItem(THEME_KEY_LEGACY);
  if (raw === "light" || raw === "dark") return raw;
  return "light";
}

function readStoredLocale(): Locale {
  const raw =
    localStorage.getItem(LOCALE_KEY) ?? localStorage.getItem(LOCALE_KEY_LEGACY);
  if (raw === "en" || raw === "ar") return raw;
  return "ar";
}

function applyDocumentState(locale: Locale, theme: Theme) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = translations[locale].dir;

  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  root.style.colorScheme = theme;
  root.dataset.theme = theme;
  document.body.setAttribute("data-locale", locale);
  document.body.setAttribute("data-theme", theme);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("light");
  const [selectedService, setSelectedService] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const nextTheme = readStoredTheme();
    const nextLocale = readStoredLocale();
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
    // Keep legacy keys in sync for older sessions
    localStorage.setItem(THEME_KEY_LEGACY, theme);
    localStorage.setItem(LOCALE_KEY_LEGACY, locale);
    document.title = translations[locale].meta.title;
  }, [locale, theme, hydrated]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      // Apply immediately so CSS flips before paint of next frame
      const root = document.documentElement;
      if (next === "dark") root.classList.add("dark");
      else root.classList.remove("dark");
      root.style.colorScheme = next;
      root.dataset.theme = next;
      localStorage.setItem(THEME_KEY, next);
      return next;
    });
  }, []);

  const requestService = useCallback((serviceId: string) => {
    setSelectedService(serviceId);
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    window.setTimeout(() => {
      (document.getElementById("service") as HTMLSelectElement | null)?.focus();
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
