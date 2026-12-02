"use client";

import { person, ui } from "@/data/resume";
import { t } from "@/lib/utils";
import { BidiText } from "@/components/bidi-text";
import { useSite } from "@/components/providers";
import { Section } from "@/components/section";

export function About() {
  const { locale } = useSite();

  return (
    <Section id="about">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.75fr)] lg:gap-16">
        <div className="space-y-6 text-base leading-8 text-ink sm:text-lg sm:leading-9">
          {person.about[locale].map((paragraph) => (
            <p key={paragraph}>
              <BidiText text={paragraph} />
            </p>
          ))}
        </div>
        <aside className="rounded-[1.75rem] border border-line bg-elevated p-6 shadow-soft sm:p-7">
          <h3 className="text-lg font-bold text-ink">{t(ui.focusTitle, locale)}</h3>
          <ul className="mt-5 space-y-4">
            {person.focus.map((item) => (
              <li key={item.en} className="flex gap-3 text-sm leading-7 text-muted sm:text-base">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                <BidiText text={t(item, locale)} />
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
