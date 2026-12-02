"use client";

import { Moon, Sun } from "lucide-react";
import { ui } from "@/data/resume";
import { t } from "@/lib/utils";
import { useSite } from "@/components/providers";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useSite();

  return (
    <div
      className={`flex rounded-full border border-line bg-elevated/80 p-1 ${className}`}
      role="group"
      aria-label={t(ui.languageLabel, locale)}
    >
      {(
        [
          ["fa", "فا"],
          ["en", "EN"],
        ] as const
      ).map(([value, label]) => {
        const selected = locale === value;
        return (
          <button
            key={value}
            type="button"
            lang={value}
            aria-pressed={selected}
            onClick={() => setLocale(value)}
            className={`min-h-9 min-w-10 rounded-full px-2.5 text-sm font-semibold transition ${
              selected ? "bg-accent text-accent-fg" : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function ThemeToggle() {
  const { locale, theme, toggleTheme } = useSite();
  const label = theme === "dark" ? t(ui.themeToLight, locale) : t(ui.themeToDark, locale);
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-elevated/80 text-ink transition hover:border-accent"
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}
