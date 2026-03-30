import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  transpilePackages: ["@lk68/ui", "@lk68/api-client", "@lk68/types"],
};

export default nextConfig;
