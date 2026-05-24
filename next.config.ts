import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/trang-chu-2", destination: "/home-2" },
      { source: "/san-pham", destination: "/products" },
      { source: "/san-pham/:slug", destination: "/products/:slug" },
      { source: "/gioi-thieu", destination: "/about" },
      { source: "/tin-tuc", destination: "/news" },
      { source: "/lien-he", destination: "/contact" },
    ];
  },
};

export default nextConfig;
