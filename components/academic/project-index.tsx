import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { local, type LocaleProps } from "@/lib/profile"
import { projects } from "@/lib/projects"

import Diagram from "./diagram"

export default function ProjectIndex({ zh = false }: LocaleProps) {
  const l = zh ? 1 : 0
  return (
    <div className="project-index">
      {projects.map((p) => (
        <Link data-project={p.slug} key={p.slug} href={local(zh, "/research/" + p.slug)}>
          <Diagram kind={p.slug} />
          <h3>
            {p.name[l]}
            <ArrowUpRight />
          </h3>
          <p>{p.summary[l]}</p>
        </Link>
      ))}
    </div>
  )
}
