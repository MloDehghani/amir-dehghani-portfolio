"use client";

import {
  AppWindow,
  Boxes,
  Cloud,
  Database,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { skillGroups } from "@/data/resume";
import { t } from "@/lib/utils";
import { useSite } from "@/components/providers";
import { Section } from "@/components/section";

const icons: Record<string, LucideIcon> = {
  frontend: AppWindow,
  backend: Server,
  database: Database,
  devops: Cloud,
  architecture: Boxes,
  ai: Sparkles,
};

export function Skills() {
  const { locale } = useSite();

  return (
    <Section id="skills" tone="muted">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.id] ?? AppWindow;
          return (
            <article
              key={group.id}
              className="rounded-[1.5rem] border border-line bg-elevated p-6 shadow-soft"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="text-lg font-bold text-ink">{t(group.title, locale)}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <span
                      dir="ltr"
                      className="inline-flex rounded-full border border-line bg-bg px-3 py-1.5 text-sm text-ink"
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
