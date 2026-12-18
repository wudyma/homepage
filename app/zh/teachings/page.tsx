import { Teaching } from "@/components/academic/teachings"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/teachings",
  "教学",
  "数值分析、科学计算和深度学习课程。",
  true,
)
export default function Page() {
  return <Teaching zh={true} />
}
