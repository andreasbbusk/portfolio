import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // /works was a "coming soon" page. The case studies are listed on the home page.
  redirects: async () => [
    { source: "/works", destination: "/#selected-works", permanent: false },
  ],
  // AGENTS.md is written by hand; without these, `next dev` adds its own blocks.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
