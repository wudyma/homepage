import { Software } from "@/components/academic/software"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/software",
  "Software",
  "DeepRTE code, pre-trained models and datasets for radiative transfer, and research collaborations.",
  false,
)
export default function Page() {
  return <Software zh={false} />
}
