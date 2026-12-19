import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { pageMetadata } from "@/lib/metadata"
import { local, type LocaleProps } from "@/lib/profile"
import { projects, projectLinks, researchTopics } from "@/lib/projects"

import Diagram from "./diagram"
import { SelectedPapers } from "./papers"
import ProjectIndex from "./project-index"
import Seal from "./seal"
import { Intro, Heading, Links } from "./ui"

export function Research({ zh = false }: LocaleProps) {
  return (
    <>
      <Intro field="research" title={zh ? "研究" : "Research"}>
        {zh
          ? "更换光源后，如何快速算出新的辐射场？只知道地震波的观测记录，怎样还原地下结构？这类正反问题推动我研究新的数值方法与学习算法。"
          : "How do we compute a radiation field for a new light source, or reconstruct underground layers from seismic waves? These problems guide my work on numerical methods and learning algorithms."}
      </Intro>
      <section className="block-section">
        <Heading>{zh ? "研究方向" : "Research directions"}</Heading>
        {Object.entries(researchTopics).map(([key, { mark, name, description }]) => (
          <div className="split" key={key}>
            <h3 className="research-topic">
              <Seal mode={mark} />
              {name[zh ? 1 : 0]}
            </h3>
            <div>
              <p>{description[zh ? 1 : 0]}</p>
              <Links
                items={projects
                  .filter((p) => p.topic === key)
                  .map((p) => [p.name[zh ? 1 : 0], local(zh, "/research/" + p.slug)])}
              />
            </div>
          </div>
        ))}
      </section>
      <section className="block-section">
        <Heading>{zh ? "研究项目" : "Projects"}</Heading>
        <ProjectIndex zh={zh} />
      </section>
      <section className="block-section">
        <Heading>{zh ? "早期代表工作" : "Earlier work"}</Heading>
        <SelectedPapers
          zh={zh}
          ids={[
            "91a21d1d-882f-4d15-a653-20d314cc144f",
            "740c784d-ddc5-4949-9644-85d3dfeb391c",
            "85348b78-36e5-4677-90f6-c30893603ee2",
          ]}
        />
      </section>
    </>
  )
}

function project(slug: string) {
  return projects.find((p) => p.slug === slug) ?? notFound()
}
export function projectMetadata(slug: string, zh = false) {
  const p = project(slug),
    l = zh ? 1 : 0
  return pageMetadata("/research/" + p.slug, p.name[l], p.summary[l], zh)
}
export function Project({ slug, zh = false }: LocaleProps & { slug: string }) {
  const p = project(slug),
    l = zh ? 1 : 0
  return (
    <>
      <Link className="more back" href={local(zh, "/research")}>
        <ArrowLeft />
        {zh ? "全部研究" : "Research"}
      </Link>
      <div className="project-head">
        <div>
          <span className="label">{researchTopics[p.topic].name[l]}</span>
          <Intro title={p.name[l]}>{p.summary[l]}</Intro>
        </div>
        <Diagram kind={p.slug} />
      </div>
      <section className="block-section">
        <div className="split">
          <h3>{p.question[l]}</h3>
          <div>
            <p>{p.approach[l]}</p>
            <Links items={projectLinks(p, zh)} />
          </div>
        </div>
      </section>
      <section className="block-section">
        <Heading href={local(zh, "/publications")} more={zh ? "全部论文" : "All papers"}>
          {zh ? "相关论文" : "Related papers"}
        </Heading>
        <SelectedPapers ids={p.papers} zh={zh} />
      </section>
    </>
  )
}
