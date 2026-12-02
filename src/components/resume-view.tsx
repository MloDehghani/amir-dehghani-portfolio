"use client";

import { FileDown } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import {
  education,
  experiences,
  languages,
  person,
  projects,
  skillGroups,
  ui,
} from "@/data/resume";
import { hasText, t } from "@/lib/utils";
import { BidiText } from "@/components/bidi-text";
import { LanguageToggle, ThemeToggle } from "@/components/controls";
import { Portrait } from "@/components/portrait";
import { useSite } from "@/components/providers";

export function ResumeView() {
  const { locale } = useSite();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("print") !== "1") return;

    let cancelled = false;
    const print = () => {
      if (!cancelled) window.print();
    };

    let timeout = 0;
    if (document.fonts?.ready) {
      document.fonts.ready.then(print);
    } else {
      timeout = window.setTimeout(print, 350);
    }

    return () => {
      cancelled = true;
      if (timeout) window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="min-h-full bg-bg text-ink">
      <div className="no-print sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="text-sm font-semibold text-muted hover:text-ink">
            {t(ui.backHome, locale)}
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-fg transition hover:brightness-110"
            >
              <FileDown className="size-4" aria-hidden />
              {t(ui.printCta, locale)}
            </button>
          </div>
        </div>
        <p className="mx-auto w-full max-w-[210mm] px-4 pb-3 text-xs leading-6 text-muted">
          {t(ui.printHint, locale)}
        </p>
      </div>

      <div className="px-3 py-6 sm:px-6 sm:py-10">
        <article className="resume-sheet mx-auto w-full max-w-[210mm]">
          <header className="keep flex items-start gap-4">
            <Portrait
              framed
              alt=""
              className="size-[4.5rem] rounded-xl border border-line"
            />
            <div className="min-w-0">
            <h1 className="text-[1.85rem] font-extrabold leading-tight">
              {t(person.name, locale)}
            </h1>
            <p className="mt-1 text-sm text-muted">
              <bdi dir={locale === "fa" ? "ltr" : "rtl"} lang={locale === "fa" ? "en" : "fa"}>
                {locale === "fa" ? person.name.en : person.name.fa}
              </bdi>
            </p>
            <p className="mt-3 text-base font-semibold text-accent">{t(person.title, locale)}</p>
            {locale === "fa" ? (
              <p className="text-sm text-muted">
                <bdi dir="ltr" lang="en">
                  {person.title.en}
                </bdi>
              </p>
            ) : null}
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] leading-6">
              <a dir="ltr" href={person.phoneHref}>
                {t(person.phoneDisplay, locale)}
              </a>
              <span aria-hidden>·</span>
              <a dir="ltr" href={`mailto:${person.email}`}>
                {person.email}
              </a>
              <span aria-hidden>·</span>
              <span>{t(person.location, locale)}</span>
            </p>
            </div>
          </header>

          <section className="keep" aria-labelledby="resume-profile">
            <h2 id="resume-profile">{t(ui.profile, locale)}</h2>
            <div className="space-y-2 text-[13px] leading-7">
              {person.about[locale].map((paragraph) => (
                <p key={paragraph}>
                  <BidiText text={paragraph} />
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="resume-experience">
            <h2 id="resume-experience">{t(ui.resumeExperience, locale)}</h2>
            <div className="space-y-4">
              {experiences.map((job) => (
                <article key={job.company.en} className="keep">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[15px] font-bold">{t(job.company, locale)}</h3>
                    <p className="text-xs font-medium text-accent">{t(job.period, locale)}</p>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    <bdi dir="ltr">{job.roles.join(", ")}</bdi>
                  </p>
                  <ul className="mt-2 list-disc space-y-1 ps-5 text-[13px] leading-6 marker:text-accent">
                    {job.highlights.map((item) => (
                      <li key={item.en}>
                        <BidiText text={t(item, locale)} />
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="resume-projects">
            <h2 id="resume-projects">{t(ui.resumeProjects, locale)}</h2>
            <div className="space-y-4">
              {projects.map((project) => {
                const summary = "summary" in project ? project.summary : undefined;
                const url = "url" in project ? project.url : undefined;
                const stack = "stack" in project ? project.stack : undefined;
                return (
                  <article key={project.name} className="keep">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 dir="ltr" className="text-[15px] font-bold">
                        {url ? <a href={url}>{project.name}</a> : project.name}
                      </h3>
                      <p className="text-xs text-muted">
                        <bdi dir="ltr">{t(project.role, locale)}</bdi>
                      </p>
                    </div>
                    {url ? (
                      <a dir="ltr" href={url} className="text-xs">
                        {url.replace(/^https?:\/\//, "")}
                      </a>
                    ) : null}
                    {summary ? (
                      <p className="mt-1 text-[13px] leading-6">
                        <BidiText text={t(summary, locale)} />
                      </p>
                    ) : null}
                    {stack ? (
                      <p dir="ltr" className="mt-1 text-[12px] leading-6 text-muted">
                        {stack.join(", ")}
                      </p>
                    ) : null}
                    <ul className="mt-1 list-disc space-y-1 ps-5 text-[13px] leading-6 marker:text-accent">
                      {project.highlights.map((item) => (
                        <li key={item.en}>
                          <BidiText text={t(item, locale)} />
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="resume-skills">
            <h2 id="resume-skills">{t(ui.resumeSkills, locale)}</h2>
            <div className="space-y-2">
              {skillGroups.map((group) => (
                <p key={group.id} className="keep text-[12.5px] leading-6">
                  <span className="font-bold text-ink">{t(group.title, locale)}: </span>
                  <span dir="ltr">{group.items.join(", ")}</span>
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="resume-education">
            <h2 id="resume-education">{t(ui.resumeEducation, locale)}</h2>
            <div className="space-y-3">
              {education.map((item) => {
                const school = t(item.school, locale);
                const status = "status" in item ? t(item.status, locale) : "";
                return (
                  <article key={item.degree.en} className="keep">
                    <h3 className="text-[15px] font-bold">{t(item.degree, locale)}</h3>
                    {hasText(school) ? <p className="text-[13px]">{school}</p> : null}
                    <p className="text-xs text-muted">
                      {hasText(status) ? `${status} · ` : ""}
                      {t(item.period, locale)}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="keep" aria-labelledby="resume-languages">
            <h2 id="resume-languages">{t(ui.resumeLanguages, locale)}</h2>
            <ul className="space-y-1 text-[13px]">
              {languages.map((item) => (
                <li key={item.name.en}>
                  <span className="font-semibold">{t(item.name, locale)}</span>
                  <span className="text-muted"> — {t(item.level, locale)}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
