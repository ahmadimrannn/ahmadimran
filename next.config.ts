import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/projects/captur",
        destination: "/#projects",
        permanent: true,
      },
      {
        source: "/projects/ask-my-docs",
        destination: "/#projects",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
