import type { NextConfig } from "next";

// Built as a static site for GitHub Pages. The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH to "/paeds-pg-app" (or "" for a custom domain).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Always defined, so the build can drop the draft cases when it isn't "1".
  env: { NEXT_PUBLIC_SHOW_DRAFTS: process.env.NEXT_PUBLIC_SHOW_DRAFTS ?? "" },
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
