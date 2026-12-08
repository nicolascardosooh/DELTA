import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      { source: "/Equipe", destination: "/", permanent: false },
      { source: "/equipe", destination: "/", permanent: false },
      { source: "/Clientes", destination: "/", permanent: false },
      { source: "/clientes", destination: "/", permanent: false },
      { source: "/Blog", destination: "/", permanent: false },
      { source: "/blog", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
