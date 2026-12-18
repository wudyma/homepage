import type { NextConfig } from "next"

import { createMDX } from "fumadocs-mdx/next"

const withMDX = createMDX({})
const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
  async redirects() {
    return ["/teaching", "/zh/teaching"].map((source) => ({
      source,
      destination: source + "s",
      permanent: true,
    }))
  },
}
export default withMDX(nextConfig)
