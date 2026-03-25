import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/Lemonade_stand_nextjs",
  assetPrefix: "/Lemonade_stand_nextjs/",
  trailingSlash: true,
};

export default nextConfig;