import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.leadconnectorhq.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "assets.cdn.filesafe.space",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
