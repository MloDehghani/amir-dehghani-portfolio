"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { person, ui } from "@/data/resume";
import { t } from "@/lib/utils";
import { useSite } from "@/components/providers";
import { Section } from "@/components/section";

export function Contact() {
  const { locale } = useSite();

  const rows = [
    {
      label: t(ui.email, locale),
      value: person.email,
      href: `mailto:${person.email}`,
      icon: Mail,
      ltr: true,
    },
    {
      label: t(ui.phone, locale),
      value: t(person.phoneDisplay, locale),
      href: person.phoneHref,
      icon: Phone,
      ltr: true,
    },
    {
      label: t(ui.location, locale),
      value: t(person.location, locale),
      href: undefined,
      icon: MapPin,
      ltr: false,
    },
  ];

  return (
    <Section id="contact" intro={ui.contactIntro}>
      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-elevated shadow-soft">
        {rows.map((row) => {
          const Icon = row.icon;
          const content = (
            <>
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted">{row.label}</span>
                <span
                  dir={row.ltr ? "ltr" : undefined}
                  className={`mt-1 block text-lg font-semibold text-ink sm:text-xl ${
                    row.ltr ? "text-left break-words" : ""
                  }`}
                >
                  {row.value}
                </span>
              </span>
            </>
          );

          if (!row.href) {
            return (
              <div
                key={row.label}
                className="flex items-center gap-4 border-b border-line px-5 py-5 last:border-b-0 sm:px-7"
              >
                {content}
              </div>
            );
          }

          return (
            <a
              key={row.label}
              href={row.href}
              className="flex items-center gap-4 border-b border-line px-5 py-5 transition last:border-b-0 hover:bg-accent-soft sm:px-7"
            >
              {content}
            </a>
          );
        })}
      </div>
    </Section>
  );
}
