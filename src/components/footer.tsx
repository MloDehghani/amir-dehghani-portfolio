"use client";

import Link from "next/link";
import { navigation, person, ui } from "@/data/resume";
import { localizeDigits, t } from "@/lib/utils";
import { Portrait } from "@/components/portrait";
import { useSite } from "@/components/providers";

export function Footer() {
  const { locale } = useSite();
  const yearLabel = localizeDigits(new Date().getFullYear(), locale);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Portrait framed alt="" className="size-11 rounded-2xl" />
            <div>
              <p className="font-bold text-ink">{t(person.name, locale)}</p>
              <p className="mt-1 text-sm text-muted">{t(person.title, locale)}</p>
            </div>
          </div>
          <a
            dir="ltr"
            className="text-sm font-medium text-accent"
            href={`mailto:${person.email}`}
          >
            {person.email}
          </a>
        </div>
        <nav aria-label={t(ui.navLabel, locale)} className="flex flex-wrap gap-x-4 gap-y-2">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-sm text-muted hover:text-ink">
              {t(item.nav, locale)}
            </a>
          ))}
          <Link href="/resume" className="text-sm text-muted hover:text-ink">
            {t(ui.resumeNav, locale)}
          </Link>
        </nav>
        <p className="text-sm text-muted">
          <span dir="ltr">© {yearLabel}</span> {t(person.name, locale)}. {t(ui.rights, locale)}
        </p>
      </div>
    </footer>
  );
}
