import type { NextConfig } from "next";

/**
 * برای سایت پروژه‌ای GitHub Pages مقدار را مثل /repo-name بگذارید.
 * در توسعه محلی و سایت username.github.io خالی بماند.
 * ورک‌فلو انتشار این مقدار را خودکار تنظیم می‌کند.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(basePath ? { basePath } : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
