import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        hostname: "images.pexels.com",
        protocol: "https",
      },
    ],
  },

  turbopack: {
    root: "C:/Users/MTjavidi/Desktop/NextJSProjects/blog-app-course",
  },
};

export default nextConfig;
