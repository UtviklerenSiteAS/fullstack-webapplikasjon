import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent Next from inferring the wrong workspace root when multiple lockfiles exist.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
