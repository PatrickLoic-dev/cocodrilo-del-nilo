import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // AVIF puis WebP : les photos de fond sont le plus gros poste de chaque page
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 768, 1024, 1440, 1920],
    imageSizes: [140, 280, 480],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
};

export default nextConfig;
