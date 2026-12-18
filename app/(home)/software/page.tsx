import { Software } from "@/components/academic/software"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/software",
  "Software & impact",
  "Scientific software, technology transfer and collaboration on DeepRTE and UnitaryLab.",
  false,
)
export default function Page() {
  return <Software zh={false} />
}
