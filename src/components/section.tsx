"use client";

import { navigation, type Localized, type SectionId } from "@/data/resume";
import { cn, t } from "@/lib/utils";
import { BidiText } from "@/components/bidi-text";
import { useSite } from "@/components/providers";
import { Reveal } from "@/components/reveal";

export function Section({
  id,
  intro,
  tone = "plain",
  children,
}: {
  id: SectionId;
  intro?: Localized;
  tone?: "plain" | "muted";
  children: React.ReactNode;
}) {
  const { locale } = useSite();
  const item = navigation.find((entry) => entry.id === id);

  if (!item) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-24 py-20 sm:py-28", tone === "muted" && "bg-accent-soft")}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <header className="mb-10 max-w-2xl sm:mb-14">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden />
              <span
                dir="ltr"
                className="text-xs font-semibold tracking-[0.2em] text-accent"
              >
                {t(item.index, locale)}
              </span>
            </div>
            <h2
              id={`${id}-title`}
              className="text-3xl font-bold leading-tight text-ink sm:text-4xl"
            >
              {t(item.title, locale)}
            </h2>
            {intro ? (
              <p className="mt-4 text-base leading-8 text-muted">
                <BidiText text={t(intro, locale)} />
              </p>
            ) : null}
          </header>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
