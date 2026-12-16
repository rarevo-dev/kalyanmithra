import type { NextConfig } from "next";

// GitHub Pages build: `PAGES_BASE_PATH=/kalyanmithra npm run build` makes a static site in `out/`.
const pagesBase = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  images: pagesBase ? { loader: "custom", loaderFile: "./src/lib/pages-image-loader.ts" } :{ formats: ["image/avif", "image/webp"] },
  ...(pagesBase ? { output: "export" as const, basePath: pagesBase, trailingSlash: true } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: pagesBase ?? "" },
  // Let phones/tablets on ANY local WiFi (home, office, hotspot) load the dev server
  // and its live-reload: every private IP range + this computer's network name.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "desktop-9krige4", "desktop-9krige4.local"],
};

export default nextConfig;
