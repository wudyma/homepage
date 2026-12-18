import { Research } from "@/components/academic/research"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/research",
  "研究",
  "计算数学、科学机器学习与量子科学计算。",
  true,
)
export default function Page() {
  return <Research zh={true} />
}
