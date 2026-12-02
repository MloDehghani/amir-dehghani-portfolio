"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg hover:brightness-110",
  secondary: "border border-line bg-elevated text-ink hover:border-accent",
  ghost: "border border-transparent text-ink hover:bg-accent-soft",
};

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
};

export function Button({
  children,
  href,
  external,
  variant = "primary",
  className,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition duration-200 motion-reduce:transition-none",
    variants[variant],
    className,
  );

  if (href && external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  if (href?.startsWith("#")) {
    return (
      <a href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
