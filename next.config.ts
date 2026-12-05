import type { NextConfig } from "next";
import { SITE_NO_INDEX } from "./src/config/indexing";
import { securityHeaders } from "./src/config/security-headers";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  // The live site's addresses (makondonexus.co.za) keep working if this site
  // replaces it: old .html pages and /business-support move permanently.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/tender-pricing.html", destination: "/tender-pricing", permanent: true },
      { source: "/business-support.html", destination: "/business-records", permanent: true },
      { source: "/business-support", destination: "/business-records", permanent: true },
      { source: "/career-support.html", destination: "/career-support", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders({
          isDev: process.env.NODE_ENV === "development",
          noIndex: SITE_NO_INDEX,
        }),
      },
    ];
  },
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
