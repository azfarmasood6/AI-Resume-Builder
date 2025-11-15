import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Enable standalone output for Docker
  output: 'standalone',
  // Explicitly set the project root to silence the multiple lockfiles warning
  // turbopack: {
  //   root: process.cwd(),
  // },
};

export default nextConfig;
