import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure the JSON seed content ships with every serverless function
  // (used to seed the database and as read-only fallback).
  outputFileTracingIncludes: {
    "/**": ["./content/**"],
  },
  // Hero images are already sized and compressed; serve them directly rather
  // than through the image optimiser, which can fail or run out of quota.
  images: { unoptimized: true },
  // One address for search engines. The bare domain always goes to www.
  // The Vercel default domain is redirected only once www.dataplexor.com
  // points at Vercel: set REDIRECT_VERCEL_APP=1 in the Vercel project then.
  async redirects() {
    const hosts = ["dataplexor.com"];
    if (process.env.REDIRECT_VERCEL_APP === "1") hosts.push("dataplexor.vercel.app");
    return hosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://www.dataplexor.com/:path*",
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
