import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { email, local, type LocaleProps } from "@/lib/profile"
import { deepRteResources } from "@/lib/projects"

import Diagram from "./diagram"
import { Intro, Heading, Links } from "./ui"

export function ResourceLinks({ zh = false }: LocaleProps) {
  return (
    <div className="software-links">
      {deepRteResources.map(({ name, href, format }) => (
        <Link href={href} key={href} className="archive-line">
          <span>{name[zh ? 1 : 0]}</span>
          <small>{format}</small>
          <ArrowUpRight />
        </Link>
      ))}
    </div>
  )
}

export function Software({ zh = false }: LocaleProps) {
  return (
    <>
      <div className="software-head">
        <Intro title={zh ? "科研软件" : "Software"}>
          {zh
            ? "复现辐射输运数值实验所需的开源代码、预训练模型与数据集。"
            : "Open-source code, pre-trained models and datasets for reproducing radiative transfer experiments."}
        </Intro>
        <Diagram kind="deeprte" />
      </div>
      <section className="block-section software-project">
        <div>
          <Heading>DeepRTE</Heading>
          <p>
            {zh
              ? "这是一个用 JAX 实现的辐射输运神经算子。使用指南介绍了如何配置环境、准备数据、加载模型并运行推理。"
              : "A neural operator for steady radiative transfer, implemented in JAX. The guide covers environment setup, data preparation and inference with trained models."}
          </p>
          <Links items={[[zh ? "研究项目" : "Research project", local(zh, "/research/deeprte")]]} />
        </div>
        <ResourceLinks zh={zh} />
      </section>
      <section id="collaboration" className="block-section software-contact" tabIndex={-1}>
        <Heading>{zh ? "科研合作" : "Research collaborations"}</Heading>
        <div>
          <p className="measure">
            {zh
              ? "欢迎就数值算法、模型验证与科研软件开展合作。来信时请介绍具体问题、现有方法与希望验证的目标。"
              : "I welcome collaborations on numerical algorithms, model validation and scientific software. Please describe the problem, your current approach and what you would like to test."}
          </p>
          <Links items={[[email, "mailto:" + email]]} />
        </div>
      </section>
    </>
  )
}
