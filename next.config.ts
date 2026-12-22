import type { NextConfig } from "next";

// Server-rendered on Vercel: pages are prerendered and refreshed when the admin saves (revalidatePath).
const config: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
