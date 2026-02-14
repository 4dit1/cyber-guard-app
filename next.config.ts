import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cyber-guard-app",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
