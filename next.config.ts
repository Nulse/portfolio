import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

// Basic protections that cost nothing to the reader. No policy on scripts: it
// would need a nonce per request, so every page would render on demand.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  headers: async () => [{ source: "/(.*)", headers: SECURITY_HEADERS }],
  // The portfolio study lived at /agents until the launch.
  redirects: async () => [
    { source: "/agents", destination: "/ai-agents", permanent: true },
    { source: "/en/agents", destination: "/en/ai-agents", permanent: true },
    { source: "/fr/agents", destination: "/ai-agents", permanent: true },
  ],
  partialPrefetching: true,
  reactCompiler: true,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // Importing a video gives its address, with a hash for the cache.
      "*.mp4": { type: "asset" },
    },
  },
};

export default withNextIntl(nextConfig);
