import { Software } from "@/components/academic/software"
import { pageMetadata } from "@/lib/metadata"
export const metadata = pageMetadata(
  "/software",
  "科研软件",
  "DeepRTE 辐射输运代码、预训练模型、数据集与科研合作。",
  true,
)
export default function Page() {
  return <Software zh={true} />
}
