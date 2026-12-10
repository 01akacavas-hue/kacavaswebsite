import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/favicon.ico", destination: "/icon", permanent: false }]
  },
  images: {
    // The optimizer fetches /images without the session cookie, and the gate
    // then answers with the password page. The browser request includes the cookie.
    unoptimized: true,
    // Portraits ask for 65. The default list is only 75, which logs a console warning.
    qualities: [65, 75],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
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
