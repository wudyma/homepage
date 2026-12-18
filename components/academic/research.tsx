import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { pageMetadata } from "@/lib/metadata"
import { local, type LocaleProps } from "@/lib/profile"
import { projects, projectLinks } from "@/lib/projects"

import Diagram from "./diagram"
import { SelectedPapers } from "./papers"
import ProjectIndex from "./project-index"
import Seal from "./seal"
import { Intro, Heading, Links } from "./ui"

const topics = [
  [
    "Computational mathematics",
    "计算数学",
    "I study fast spectral algorithms for the Boltzmann equation, uncertainty quantification and numerical schemes that remain accurate as transport approaches diffusion.",
    "我研究玻尔兹曼方程的快速谱算法、不确定性量化，以及输运过程趋近扩散极限时仍能保持精度的数值格式。",
    ["apnn"],
  ],
  [
    "Scientific machine learning",
    "科学机器学习",
    "I study how neural networks learn different frequencies and how to incorporate physical structure into neural operators and generative models for forward and inverse problems.",
    "我研究神经网络学习不同频率的规律，以及如何将物理结构融入神经算子和生成模型，求解偏微分方程正反问题。",
    ["deeprte", "inverse"],
  ],
  [
    "Quantum scientific computing",
    "量子科学计算",
    "I explore how to represent differential equations as quantum dynamics and how to implement, test and interpret those algorithms in scientific software.",
    "我探索如何将微分方程表示为量子演化，以及如何在科学计算软件中实现、检验与解释量子算法。",
    ["quantum"],
  ],
] as const

export function Research({ zh = false }: LocaleProps) {
  return (
    <>
      <Intro title={zh ? "研究" : "Research"}>
        {zh
          ? "更换光源后，如何快速算出新的辐射场？只知道地震波的观测记录，怎样还原地下结构？这类正反问题推动我研究新的数值方法与学习算法。"
          : "How do we compute a radiation field for a new light source, or reconstruct underground layers from seismic waves? These problems guide my work on numerical methods and learning algorithms."}
      </Intro>
      <section className="block-section">
        <Heading>{zh ? "研究方向" : "Research directions"}</Heading>
        {topics.map(([en, cn, desc, descCn, slugs], i) => (
          <div className="split" key={en}>
            <h3 className="research-topic">
              <Seal mode={i} />
              {zh ? cn : en}
            </h3>
            <div>
              <p>{zh ? descCn : desc}</p>
              <Links
                items={slugs.map((slug) => [
                  projects.find((p) => p.slug === slug)!.name[zh ? 1 : 0],
                  local(zh, "/research/" + slug),
                ])}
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
          <span className="label">{p.topic[l]}</span>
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
