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
      { source: "/contacto", destination: "/es#quote", permanent: true },
      { source: "/contact", destination: "/#quote", permanent: true },
      { source: "/nosotros", destination: "/es#founder", permanent: true },
      { source: "/servicios", destination: "/es#services", permanent: true },
      { source: "/servicios/:slug(legaltech|diseno-web-costa-rica)", destination: "/services/:slug", permanent: true },
      { source: "/blog/elementos-landing-page", destination: "/es/rediseno-de-paginas-web", permanent: true },
      { source: "/blog/:path*", destination: "/es", permanent: false },
    ];
  },
  async headers() {
    // Its prices do not match the home page, so keep it out of search until they do.
    return [{ source: "/services", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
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
