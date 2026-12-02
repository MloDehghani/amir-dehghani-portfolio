"use client";

import { ArrowUpRight } from "lucide-react";
import { projects, ui } from "@/data/resume";
import { cn, t } from "@/lib/utils";
import { BidiText } from "@/components/bidi-text";
import { useSite } from "@/components/providers";
import { Section } from "@/components/section";

function projectHost(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function Projects() {
  const { locale } = useSite();

  return (
    <Section id="projects" tone="muted">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => {
          const summary = "summary" in project ? project.summary : undefined;
          const url = "url" in project ? project.url : undefined;
          const stack = "stack" in project ? project.stack : undefined;
          return (
            <article
              key={project.name}
              className={cn(
                "flex h-full flex-col rounded-[1.5rem] border border-line bg-elevated p-6 shadow-soft",
                stack && "lg:col-span-2",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <p dir="ltr" className="text-xs font-semibold tracking-[0.18em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <span
                  dir="ltr"
                  className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-ink"
                >
                  {t(project.role, locale)}
                </span>
              </div>
              <h3 dir="ltr" className="mt-5 text-2xl font-bold text-ink">
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              {summary ? (
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                  <BidiText text={t(summary, locale)} />
                </p>
              ) : null}
              {stack ? (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={t(ui.stack, locale)}>
                  {stack.map((item) => (
                    <li key={item}>
                      <span
                        dir="ltr"
                        className="inline-flex rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-ink"
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
              <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
                {project.highlights.map((item) => (
                  <li key={item.en} className="flex gap-3">
                    <span className="mt-3 h-px w-4 shrink-0 bg-accent" aria-hidden />
                    <BidiText text={t(item, locale)} />
                  </li>
                ))}
              </ul>
              {url ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent"
                >
                  <span>{t(ui.viewProject, locale)}</span>
                  <span dir="ltr">{projectHost(url)}</span>
                  <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
                </a>
              ) : null}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
