import type { Metadata } from "next"

const deployment =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.URL)
export const baseUrl = deployment ? new URL(deployment) : undefined

export const siteMetadata: Metadata = {
  metadataBase: baseUrl,
  title: { default: "Zheng Ma 马征 · Computational Mathematics", template: "%s | Zheng Ma" },
  authors: [{ name: "Zheng Ma" }],
  description:
    "Zheng Ma at Shanghai Jiao Tong University. Computational mathematics, scientific machine learning and quantum scientific computing.",
}

export function createMetadata(override: Metadata): Metadata {
  return {
    ...override,
    openGraph: {
      title: override.title ?? undefined,
      description: override.description ?? undefined,
      siteName: "Zheng Ma",
      images: baseUrl ? ["/share"] : undefined,
      ...override.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      images: baseUrl ? ["/share"] : undefined,
      title: override.title ?? undefined,
      description: override.description ?? undefined,
      ...override.twitter,
    },
  }
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  zh = false,
): Metadata {
  const en = path || "/"
  const cn = "/zh" + path
  return createMetadata({
    title: path ? title : { absolute: title },
    description,
    openGraph: { locale: zh ? "zh_CN" : "en_US" },
    alternates: baseUrl ? { canonical: zh ? cn : en, languages: { en, "zh-CN": cn } } : undefined,
  })
}
