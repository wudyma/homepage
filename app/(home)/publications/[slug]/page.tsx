import { PaperPage, paperMetadata } from "@/components/academic/publications"
import pubs from "@/lib/db/publications.json"
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return pubs.map((p) => ({ slug: p.id }))
}
export async function generateMetadata({ params }: Props) {
  return paperMetadata((await params).slug, false)
}
export default async function Page({ params }: Props) {
  return <PaperPage slug={(await params).slug} zh={false} />
}
