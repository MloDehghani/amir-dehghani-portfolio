"use client";

import { FileDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation, person, ui } from "@/data/resume";
import { cn, t } from "@/lib/utils";
import { LanguageToggle, ThemeToggle } from "@/components/controls";
import { Portrait } from "@/components/portrait";
import { useSite } from "@/components/providers";

export function Navbar() {
  const { locale } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = navigation
      .map((item) => document.getElementById(item.id))
      .filter((item): item is HTMLElement => item !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function goHome(event: React.MouseEvent<HTMLAnchorElement>) {
    const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
    const path = window.location.pathname.replace(/\/$/, "");
    if (path === base) {
      event.preventDefault();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      setOpen(false);
    }
  }

  return (
    <header
      className={cn(
        "no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-line bg-bg/88 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        {t(ui.skip, locale)}
      </a>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/#top" onClick={goHome} className="flex min-w-0 items-center gap-3">
          <Portrait framed alt="" className="size-10 rounded-xl" />
          <span className="truncate text-sm font-bold text-ink sm:text-base">
            {t(person.name, locale)}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label={t(ui.navLabel, locale)}>
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:text-ink",
                active === item.id && "bg-accent-soft text-accent",
              )}
            >
              {t(item.nav, locale)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/resume"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-fg transition hover:brightness-110 lg:inline-flex"
          >
            <FileDown className="size-4" aria-hidden />
            {t(ui.resumeNav, locale)}
          </Link>
          <LanguageToggle className="hidden lg:flex" />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-elevated/80 text-ink xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t(ui.closeMenu, locale) : t(ui.openMenu, locale)}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label={t(ui.navLabel, locale)}
          className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-line bg-bg px-5 py-4 xl:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3 py-3 text-base font-medium text-ink hover:bg-accent-soft"
              >
                {t(item.title, locale)}
              </a>
            ))}
            <Link
              href="/resume"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-fg"
            >
              <FileDown className="size-4" aria-hidden />
              {t(ui.printCta, locale)}
            </Link>
            <div className="pt-3 lg:hidden">
              <LanguageToggle />
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
