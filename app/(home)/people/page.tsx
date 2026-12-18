import { People } from "@/components/academic/people"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/people",
  "People",
  "Research students and alumni at Shanghai Jiao Tong University.",
  false,
)
export default function Page() {
  return <People zh={false} />
}
