import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  poweredByHeader: false,
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      { source: "/membre", destination: "/mes-seances", permanent: true },
      { source: "/bureau", destination: "/", permanent: true },
      { source: "/bureau/:chemin*", destination: "/", permanent: true },
      { source: "/offres", destination: "/formules", permanent: true },
    ];
  },
};

export default nextConfig;
