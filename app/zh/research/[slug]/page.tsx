import { Project, projectMetadata } from "@/components/academic/research"
import { projects } from "@/lib/projects"
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}
export async function generateMetadata({ params }: Props) {
  return projectMetadata((await params).slug, true)
}
export default async function Page({ params }: Props) {
  return <Project slug={(await params).slug} zh={true} />
}
