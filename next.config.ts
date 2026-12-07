import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      { source: "/v2", destination: "/", permanent: false },
      { source: "/v2/es", destination: "/es", permanent: false },
      { source: "/v2/index.html", destination: "/", permanent: false },
      { source: "/v2/es.html", destination: "/es", permanent: false },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/v2/index.html" },
        { source: "/es", destination: "/v2/es.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
