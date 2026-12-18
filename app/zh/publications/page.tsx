import { Publications } from "@/components/academic/publications"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/publications",
  "论文",
  "马征的期刊文章、会议论文、书章与预印本。",
  true,
)
export default function Page() {
  return <Publications zh={true} />
}
