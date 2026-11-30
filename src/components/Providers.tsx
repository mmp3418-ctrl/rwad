"use client";

import { type ReactNode } from "react";
import { AppProvider, useApp } from "@/context/AppContext";

function LocaleBody({ children }: { children: ReactNode }) {
  const { locale } = useApp();
  return (
    <div data-locale={locale} className="min-h-screen">
      {children}
    </div>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <LocaleBody>{children}</LocaleBody>
    </AppProvider>
  );
}
