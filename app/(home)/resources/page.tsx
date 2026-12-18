import { Resources } from "@/components/academic/resources"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/resources",
  "Resources",
  "Research notes, talks, writing and biography.",
  false,
)
export default function Page() {
  return <Resources zh={false} />
}
