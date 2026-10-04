import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The single portfolio PDF (/portfolio.pdf) was replaced by two versions
  // (2026-10-04, lib/content.ts PORTFOLIOS); old links get the full one.
  async redirects() {
    return [
      {
        source: "/portfolio.pdf",
        destination: "/portfolio/ruan-visagie-portfolio-full.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
