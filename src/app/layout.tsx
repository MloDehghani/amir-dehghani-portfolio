import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import { person } from "@/data/resume";
import { Providers } from "@/components/providers";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

const description =
  "پرتفولیو و رزومه امیر حسین دهقانی، توسعه‌دهنده ارشد فول‌استک در یزد. تجربه توسعه وب، API، پایگاه داده و معماری نرم‌افزار.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "امیر حسین دهقانی | توسعه‌دهنده ارشد فول‌استک",
    template: "%s | امیر حسین دهقانی",
  },
  description,
  applicationName: person.name.en,
  authors: [{ name: person.name.en }],
  creator: person.name.en,
  keywords: [
    person.name.en,
    person.name.fa,
    person.title.en,
    "توسعه‌دهنده فول‌استک",
    "Portfolio",
    "یزد",
  ],
  robots: { index: true, follow: true },
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "fa_IR",
    alternateLocale: ["en_US"],
    siteName: person.name.en,
    title: `${person.name.fa} | ${person.title.en}`,
    description,
    url: siteUrl,
    ...(siteUrl ? { images: [{ url: "/portrait.jpg", alt: person.name.fa }] } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#070b14",
  width: "device-width",
  initialScale: 1,
};

const bootScript = `(function(){try{var r=document.documentElement;var theme=localStorage.getItem("theme");var lang=localStorage.getItem("lang");var dark=theme==="light"?false:theme==="dark"?true:window.matchMedia("(prefers-color-scheme: dark)").matches;r.classList.toggle("dark",dark);r.style.colorScheme=dark?"dark":"light";if(lang==="en"||lang==="fa"){r.lang=lang;r.dir=lang==="fa"?"rtl":"ltr";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name.fa,
    alternateName: person.name.en,
    jobTitle: person.title.en,
    email: person.email,
    telephone: "+989162593345",
    description: person.summary.fa,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Taft",
      addressRegion: "Yazd",
      addressCountry: "IR",
    },
    worksFor: {
      "@type": "Organization",
      name: "پژواک اندیشه فرزین",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "دانشگاه میبد",
    },
    knowsLanguage: ["fa", "en"],
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`dark ${vazirmatn.variable} h-full`}
    >
      <body className={`${vazirmatn.className} min-h-full antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
