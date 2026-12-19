import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The Service Builder page was removed; keep old links working.
      { source: "/burger-builder", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
