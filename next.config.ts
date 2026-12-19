import type { NextConfig } from "next";

// Built as a static site for GitHub Pages. The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH to "/paeds-pg-app" (or "" for a custom domain).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
