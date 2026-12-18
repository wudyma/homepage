import { People } from "@/components/academic/people"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata("/people", "团队", "上海交通大学研究团队与毕业生。", true)
export default function Page() {
  return <People zh={true} />
}
