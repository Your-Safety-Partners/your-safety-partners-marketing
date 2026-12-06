import path from "node:path";
import type { NextConfig } from "next";
import { MODULE_REDIRECTS } from "./lib/module-routes";

const projectRoot = path.resolve(process.cwd());

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: projectRoot,
  },
  async redirects() {
    return MODULE_REDIRECTS;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.ghost.org",
      },
      // If your Ghost site uses a custom domain, add that hostname here too:
      {
        protocol: "https",
        hostname: "your-safety-portal.ghost.io",
      },
      {
        protocol: "https",
        hostname: "images.prismic.io",
      },
    ],
  },
};

export default nextConfig;
