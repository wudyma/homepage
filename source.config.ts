import { remarkMdxFiles } from "fumadocs-core/mdx-plugins"
import { defineConfig } from "fumadocs-mdx/config"
import rehypeKatex from "rehype-katex"
import remarkMath from "remark-math"

import remarkReadingTime from "@/lib/remark-plugins/remark-reading-time.mjs"

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkMath, remarkMdxFiles, remarkReadingTime],
    rehypePlugins: (v) => [rehypeKatex, ...v],
    valueToExport: ["readingTime"],
  },
})
