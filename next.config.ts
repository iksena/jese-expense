import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Stop `next dev` from generating AGENTS.md
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
