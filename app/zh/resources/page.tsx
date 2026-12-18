import { Resources } from "@/components/academic/resources"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/resources",
  "学术资源",
  "研究笔记、学术报告、写作与简历。",
  true,
)
export default function Page() {
  return <Resources zh={true} />
}
