import { Bio } from "@/components/academic/bio"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/bio",
  "个人简介",
  "上海交通大学马征的学术经历与教育背景。",
  true,
)
export default function Page() {
  return <Bio zh={true} />
}
