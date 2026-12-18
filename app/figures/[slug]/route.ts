import { curves } from "@/lib/diagrams"
import { projects } from "@/lib/projects"
export const dynamicParams = false
export const dynamic = "force-static"
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const lines = curves(slug).map(
    (points, i) =>
      `<polyline ${i === 12 || i === 13 ? 'stroke="#5f79ff"' : ""} points="${points}"/>`,
  )
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 120"><g id="lines" fill="none" stroke-width=".76">${lines.join("")}</g></svg>`,
    { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } },
  )
}
