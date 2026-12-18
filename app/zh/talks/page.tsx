import { Talks } from "@/components/academic/talks"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata("/talks", "报告", "学术研讨会、会议报告与演示文稿。", true)
export default function Page() {
  return <Talks zh={true} />
}
