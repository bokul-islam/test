import type { NextConfig } from "next";

// Static-export output (with the /test base path) is only for GitHub Pages.
// On Vercel the app must build as a normal Next.js site at the root, even
// though the storefront runs in static/catalog mode by default — see
// src/lib/static-mode.ts.
const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  images: {
    unoptimized: isPages,
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

if (isPages) {
  nextConfig.output = "export";
  nextConfig.basePath = "/test";
  nextConfig.trailingSlash = true;
}

export default nextConfig;
