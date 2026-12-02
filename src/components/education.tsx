"use client";

import { education } from "@/data/resume";
import { hasText, t } from "@/lib/utils";
import { useSite } from "@/components/providers";
import { Section } from "@/components/section";

export function Education() {
  const { locale } = useSite();

  return (
    <Section id="education">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item) => {
          const school = t(item.school, locale);
          const status = "status" in item ? t(item.status, locale) : "";
          return (
            <article
              key={item.degree.en}
              className="rounded-[1.5rem] border border-line bg-elevated p-6 shadow-soft sm:p-7"
            >
              <h3 className="text-xl font-bold leading-8 text-ink">{t(item.degree, locale)}</h3>
              {hasText(school) ? (
                <p className="mt-3 text-base text-muted">{school}</p>
              ) : null}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {hasText(status) ? (
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent">
                    {status}
                  </span>
                ) : null}
                <span className="text-sm font-medium text-muted">{t(item.period, locale)}</span>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
