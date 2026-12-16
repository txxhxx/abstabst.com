import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  async redirects() {
    return [
      { source: "/about", destination: "/company", permanent: true },
      { source: "/kr/about", destination: "/kr/company", permanent: true },
      { source: "/collaborate", destination: "/business", permanent: true },
      { source: "/kr/collaborate", destination: "/kr/business", permanent: true },
      // A language-switch bug once linked English pages to /kr/en/...; send any crawled copies home.
      { source: "/kr/en", destination: "/kr", permanent: true },
      { source: "/kr/en/:path*", destination: "/kr/:path*", permanent: true },
    ];
  },
  partialPrefetching: true,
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
