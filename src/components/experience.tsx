"use client";

import { experiences } from "@/data/resume";
import { t } from "@/lib/utils";
import { BidiText } from "@/components/bidi-text";
import { useSite } from "@/components/providers";
import { Section } from "@/components/section";

export function Experience() {
  const { locale } = useSite();

  return (
    <Section id="experience">
      <div className="relative">
        <span className="absolute bottom-3 start-[7px] top-3 w-px bg-line" aria-hidden />
        <ol className="space-y-8">
        {experiences.map((job) => (
          <li key={job.company.en} className="relative ps-10">
            <span
              className="absolute start-0 top-1.5 size-4 rounded-full border-2 border-accent bg-bg"
              aria-hidden
            />
            <article className="rounded-[1.5rem] border border-line bg-elevated p-6 shadow-soft sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="text-xl font-bold text-ink">{t(job.company, locale)}</h3>
                <p className="text-sm font-medium text-accent">{t(job.period, locale)}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {job.roles.map((role) => (
                  <li key={role}>
                    <span
                      dir="ltr"
                      className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-ink"
                    >
                      {role}
                    </span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                {job.highlights.map((item) => (
                  <li key={item.en} className="flex gap-3">
                    <span className="mt-3 h-px w-4 shrink-0 bg-accent" aria-hidden />
                    <BidiText text={t(item, locale)} />
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
        </ol>
      </div>
    </Section>
  );
}
