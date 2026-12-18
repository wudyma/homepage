import { Publications } from "@/components/academic/publications"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/publications",
  "Publications",
  "Journal articles, conference papers, chapters and preprints by Zheng Ma.",
  false,
)
export default function Page() {
  return <Publications zh={false} />
}
