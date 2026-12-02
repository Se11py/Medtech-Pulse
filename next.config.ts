import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully client-side app: export static files for Netlify (publish dir: out/)
  output: "export",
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
