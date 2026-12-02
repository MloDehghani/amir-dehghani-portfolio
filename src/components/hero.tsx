"use client";

import { FileDown, Mail, MapPin, Phone } from "lucide-react";
import { person, ui } from "@/data/resume";
import { t } from "@/lib/utils";
import { BidiText } from "@/components/bidi-text";
import { Button } from "@/components/button";
import { Portrait } from "@/components/portrait";
import { useSite } from "@/components/providers";

export function Hero() {
  const { locale } = useSite();
  const phone = t(person.phoneDisplay, locale);

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-24 end-[-8%] size-[28rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--hero-glow), transparent 68%)" }}
        aria-hidden
      />
      <div className="relative mx-auto grid min-h-[100svh] w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.72fr)] lg:gap-16">
        <div>
          <p className="mb-6 flex items-center gap-3 text-sm font-semibold text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden />
            {t(ui.portfolio, locale)}
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.28] text-ink sm:text-6xl sm:leading-[1.22]">
            {t(person.name, locale)}
          </h1>
          <p className="mt-3 text-base text-muted sm:text-lg">
            <bdi dir={locale === "fa" ? "ltr" : "rtl"} lang={locale === "fa" ? "en" : "fa"}>
              {locale === "fa" ? person.name.en : person.name.fa}
            </bdi>
          </p>
          <p className="mt-6 text-xl font-semibold text-accent sm:text-2xl">
            {t(person.title, locale)}
          </p>
          {locale === "fa" ? (
            <p className="mt-1 text-sm text-muted">
              <bdi dir="ltr" lang="en">
                {person.title.en}
              </bdi>
            </p>
          ) : null}
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            <BidiText text={t(person.summary, locale)} />
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/resume">
              <FileDown className="size-4" aria-hidden />
              {t(ui.viewResume, locale)}
            </Button>
            <Button href="#contact" variant="secondary">
              <Mail className="size-4" aria-hidden />
              {t(ui.contactCta, locale)}
            </Button>
            <Button href="/resume?print=1" variant="ghost">
              {t(ui.printCta, locale)}
            </Button>
          </div>
        </div>

        <aside className="flex flex-col gap-5">
          <Portrait
            priority
            alt={t(person.name, locale)}
            className="aspect-[3/4] w-32 self-start rounded-2xl border border-line shadow-soft sm:w-36"
          />
          <div className="rounded-[1.75rem] border border-line bg-elevated/90 p-6 shadow-soft backdrop-blur-sm sm:p-7">
          <p className="text-sm font-semibold text-accent">{t(ui.contactCard, locale)}</p>
          <dl className="mt-6 space-y-5">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <dt className="text-xs text-muted">{t(ui.location, locale)}</dt>
                <dd className="mt-1 font-semibold text-ink">{t(person.location, locale)}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <dt className="text-xs text-muted">{t(ui.phone, locale)}</dt>
                <dd className="mt-1 font-semibold">
                  <a dir="ltr" className="text-ink hover:text-accent" href={person.phoneHref}>
                    {phone}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              <div className="min-w-0">
                <dt className="text-xs text-muted">{t(ui.email, locale)}</dt>
                <dd className="mt-1 font-semibold">
                  <a
                    dir="ltr"
                    className="block text-left text-sm leading-6 break-words text-ink hover:text-accent"
                    href={`mailto:${person.email}`}
                  >
                    {person.email}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
