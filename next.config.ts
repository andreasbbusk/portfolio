import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AGENTS.md is written by hand; without these, `next dev` adds its own blocks.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
