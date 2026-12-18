import { Teaching } from "@/components/academic/teachings"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/teachings",
  "Teaching",
  "Numerical analysis, scientific computing and deep learning courses.",
  false,
)
export default function Page() {
  return <Teaching zh={false} />
}
