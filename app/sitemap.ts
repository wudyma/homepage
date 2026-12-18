import type { MetadataRoute } from "next"

import { headers } from "next/headers"

import pubs from "@/lib/db/publications.json"
import { baseUrl } from "@/lib/metadata"
import { sections } from "@/lib/profile"
import { projects } from "@/lib/projects"
import { blog, source } from "@/lib/source"

async function siteOrigin() {
  if (baseUrl) return baseUrl
  const host = (await headers()).get("host")
  if (!host) throw new Error("Set SITE_URL for sitemap generation")
  const protocol = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ? "http" : "https"
  return new URL(protocol + "://" + host)
}
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await siteOrigin()
  const routes = [
    "",
    "/bio",
    "/talks",
    ...sections.map(([slug]) => "/" + slug),
    ...projects.map((p) => "/research/" + p.slug),
    ...pubs.map((p) => "/publications/" + p.id),
  ]
  const paths = [
    ...routes,
    ...routes.map((path) => "/zh" + path),
    "/blog",
    ...blog.getPages().map((p) => p.url),
    ...source.getPages().map((p) => p.url),
  ]
  return paths.map((path) => ({ url: new URL(path, origin).href }))
}
