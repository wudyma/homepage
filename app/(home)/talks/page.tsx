import { Talks } from "@/components/academic/talks"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/talks",
  "Talks",
  "Seminars, conference presentations and slides.",
  false,
)
export default function Page() {
  return <Talks zh={false} />
}
