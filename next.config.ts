import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false, // Keep optimization enabled
    formats: ['image/avif', 'image/webp'],
  },
  // Ensure static files are properly served
  trailingSlash: false,
};

export default nextConfig;
