import type { Locale, Localized } from "@/data/resume";

export function t(value: Localized, locale: Locale) {
  return value[locale];
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function hasText(value: string | undefined | null) {
  return Boolean(value?.trim());
}

export function localizeDigits(value: string | number, locale: Locale) {
  const text = String(value);
  if (locale !== "fa") return text;
  return text.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)] ?? digit);
}

/** Prefix a public asset path for GitHub Pages project sites. */
export function asset(path: string) {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
