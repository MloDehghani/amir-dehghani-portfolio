"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { ui } from "@/data/resume";
import { cn, t } from "@/lib/utils";
import { useSite } from "@/components/providers";

export function BackToTop() {
  const { locale } = useSite();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={cn(
        "no-print fixed bottom-5 end-5 z-40 inline-flex size-11 items-center justify-center rounded-full border border-line bg-elevated text-ink shadow-soft transition duration-300 motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
      aria-label={t(ui.backToTop, locale)}
      onClick={() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }}
    >
      <ArrowUp className="size-5" aria-hidden />
    </button>
  );
}
