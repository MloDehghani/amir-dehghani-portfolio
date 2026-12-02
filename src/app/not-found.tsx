"use client";

import Link from "next/link";
import { ui } from "@/data/resume";
import { t } from "@/lib/utils";
import { useSite } from "@/components/providers";

export default function NotFound() {
  const { locale } = useSite();

  return (
    <main className="mx-auto flex min-h-full w-full max-w-xl flex-col items-start justify-center gap-6 px-5 py-24">
      <p className="text-sm font-semibold text-accent">404</p>
      <h1 className="text-3xl font-bold text-ink">{t(ui.notFoundTitle, locale)}</h1>
      <p className="text-base leading-8 text-muted">{t(ui.notFoundBody, locale)}</p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg"
      >
        {t(ui.backHome, locale)}
      </Link>
    </main>
  );
}
