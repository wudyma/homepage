import { Software } from "@/components/academic/software"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/software",
  "软件与成果转化",
  "DeepRTE 与 UnitaryLab 的科研软件、技术转化与合作。",
  true,
)
export default function Page() {
  return <Software zh={true} />
}
