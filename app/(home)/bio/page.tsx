import { Bio } from "@/components/academic/bio"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/bio",
  "Biography & CV",
  "Appointments and education of Zheng Ma at Shanghai Jiao Tong University.",
  false,
)
export default function Page() {
  return <Bio zh={false} />
}
