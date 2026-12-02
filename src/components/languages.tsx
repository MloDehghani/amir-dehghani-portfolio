"use client";

import { languages } from "@/data/resume";
import { t } from "@/lib/utils";
import { useSite } from "@/components/providers";
import { Section } from "@/components/section";

export function Languages() {
  const { locale } = useSite();

  return (
    <Section id="languages" tone="muted">
      <ul className="grid gap-5 sm:grid-cols-2">
        {languages.map((item) => (
          <li
            key={item.name.en}
            className="flex items-center justify-between gap-4 rounded-[1.5rem] border border-line bg-elevated px-6 py-6 shadow-soft"
          >
            <span className="text-xl font-bold text-ink">{t(item.name, locale)}</span>
            <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent">
              {t(item.level, locale)}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
