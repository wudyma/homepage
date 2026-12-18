import { DocsLayout } from "fumadocs-ui/layouts/docs"

import Document from "@/app/document"
import BackToTopButton from "@/components/back-to-top"
import { baseOptions } from "@/lib/layout.shared"
import { source } from "@/lib/source"

export { siteMetadata as metadata } from "@/lib/metadata"

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <Document>
      <DocsLayout {...baseOptions()} tree={source.pageTree}>
        {children}
        <BackToTopButton />
      </DocsLayout>
    </Document>
  )
}
