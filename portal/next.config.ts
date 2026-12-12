import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page here is per-user and signed-in, so nothing is prerendered
  // or cached between people.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
