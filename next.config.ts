import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    qualities: [75, 85, 90],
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
