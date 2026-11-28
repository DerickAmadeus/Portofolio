import type { NextConfig } from "next";

// Static export so the site can be served by GitHub Pages (custom domain in public/CNAME).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
