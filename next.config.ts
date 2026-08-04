import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    unoptimized: true, // TEMP: local QA only, see note below
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
