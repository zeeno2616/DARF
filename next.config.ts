import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // ❗ Build will succeed even if there are ESLint errors
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
