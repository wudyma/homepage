import { Research } from "@/components/academic/research"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/research",
  "Research",
  "Computational mathematics, scientific machine learning and quantum scientific computing.",
  false,
)
export default function Page() {
  return <Research zh={false} />
}
