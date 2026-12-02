"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Locale } from "@/data/resume";

type Theme = "light" | "dark";

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onMedia = () => {
    if (!storedTheme()) listener();
  };
  media.addEventListener("change", onMedia);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", onMedia);
  };
}

function storedTheme() {
  try {
    const value = localStorage.getItem("theme");
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function readLocale(): Locale {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
}

function readTheme(): Theme {
  const stored = storedTheme();
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function serverLocale(): Locale {
  return "fa";
}

function serverTheme(): Theme {
  return "dark";
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#070b14" : "#f4f7f8");
}

export function applyLocale(locale: Locale) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = locale === "fa" ? "rtl" : "ltr";
}

function pageTitle(locale: Locale, pathname: string) {
  const isResume = pathname.includes("/resume");
  if (locale === "fa") {
    return isResume
      ? "رزومه | امیر حسین دهقانی"
      : "امیر حسین دهقانی | توسعه‌دهنده ارشد فول‌استک";
  }
  return isResume
    ? "Resume | Amir Hossein Dehghani"
    : "Amir Hossein Dehghani | Senior Full Stack Developer";
}

type SiteContextValue = {
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = useSyncExternalStore(subscribe, readLocale, serverLocale);
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);

  useLayoutEffect(() => {
    applyLocale(locale);
    applyTheme(theme);
  }, [locale, theme]);

  useEffect(() => {
    document.title = pageTitle(locale, pathname);
  }, [locale, pathname]);

  const value = useMemo<SiteContextValue>(
    () => ({
      locale,
      theme,
      setLocale: (next) => {
        try {
          localStorage.setItem("lang", next);
        } catch {
          /* Preference still applies for this visit. */
        }
        applyLocale(next);
        emit();
      },
      toggleTheme: () => {
        const next = (theme === "dark" ? "light" : "dark") satisfies Theme;
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* Preference still applies for this visit. */
        }
        applyTheme(next);
        emit();
      },
    }),
    [locale, theme],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSite must be used within Providers");
  }
  return context;
}
