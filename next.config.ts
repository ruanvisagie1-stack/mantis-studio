import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The single portfolio PDF (/portfolio.pdf) was replaced by two versions
  // (2026-10-04, lib/content.ts PORTFOLIOS); old links get the full one.
  // Images and films in public/ were served with max-age=0, so every visit
  // re-checked each hero with the server before showing it (owner reported
  // slow heroes, 2026-11-27). A day fresh, then shown from cache while it
  // re-checks. Replaced images get a new file name (project rule), so a
  // stale copy never outlives a change by more than that.
  async headers() {
    return [
      {
        source: "/:path*\\.(jpg|jpeg|png|webp|avif|mp4)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/portfolio.pdf",
        destination: "/portfolio/ruan-visagie-portfolio-full.pdf",
        permanent: true,
      },
      {
        // The All Services page was removed (owner, 2026-11-28): it
        // repeated the service pages. Old links land on the home page's
        // What We Do section.
        source: "/services",
        destination: "/#services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
