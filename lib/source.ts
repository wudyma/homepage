import { type InferMetaType, type InferPageType, loader } from "fumadocs-core/source"
import { lucideIconsPlugin } from "fumadocs-core/source/lucide-icons"
import { metaSchema, pageSchema } from "fumadocs-core/source/schema"
import { defineCollections, defineDocs } from "fumadocs-mdx/macro"
import { z } from "zod"

const docs = defineDocs({
  dir: "content/docs",
  docs: {
    lastModified: true,
    schema: pageSchema.extend({
      created: z.iso.date().or(z.date()).optional(),
      updated: z.iso.date().or(z.date()).optional(),
    }),
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: {
    schema: metaSchema,
  },
})

const blogPosts = defineCollections({
  type: "doc",
  dir: "content/blog",
  schema: pageSchema.extend({
    author: z.string().optional(),
    date: z.iso.date().or(z.date()).optional(),
  }),
})

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
})

export const blog = loader(blogPosts.toFumadocsSource(), {
  baseUrl: "/blog",
})

export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, "image.png"]

  return {
    segments,
    url: `/og/docs/${segments.join("/")}`,
  }
}

export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = await page.data.getText("processed")

  return `# ${page.data.title} (${page.url})

${processed}`
}

export type Page = InferPageType<typeof source>
export type Meta = InferMetaType<typeof source>
