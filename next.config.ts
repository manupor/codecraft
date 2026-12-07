import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      { source: "/v2", destination: "/v2/index.html", permanent: false },
      { source: "/v2/es", destination: "/v2/es.html", permanent: false },
    ];
  },
};

export default nextConfig;
