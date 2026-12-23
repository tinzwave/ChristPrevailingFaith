import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images as-is from /public (pre-compressed), so the site never
  // depends on Vercel's metered Image Optimization quota.
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
