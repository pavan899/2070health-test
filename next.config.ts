import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "cms.example.com",
      "res.cloudinary.com"
    ]
  }
};

export default nextConfig;
