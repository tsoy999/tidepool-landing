import type { NextConfig } from "next";

// On GitHub Pages the site lives at https://<user>.github.io/tidepool-landing/
const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: isPages ? "/tidepool-landing" : "",
  images: { unoptimized: true },
};

export default nextConfig;
