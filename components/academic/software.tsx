import { email, local, type LocaleProps } from "@/lib/profile"
import { projects, projectLinks } from "@/lib/projects"

import Diagram from "./diagram"
import { Intro, Heading, Links } from "./ui"

export function Software({ zh = false }: LocaleProps) {
  return (
    <>
      <Intro title={zh ? "科研软件" : "Software"}>
        {zh
          ? "这里汇集了复现辐射输运数值实验所需的代码、预训练模型与数据集。"
          : "Code, pre-trained models and datasets for reproducing radiative transfer experiments."}
      </Intro>
      <section className="block-section">
        <Heading>{zh ? "开源科学软件" : "Open research software"}</Heading>
        <div className="split">
          <Diagram kind="deeprte" />
          <div>
            <h3>DeepRTE</h3>
            <p>
              {zh
                ? "DeepRTE 的 JAX 实现、预训练模型和数据集共同支持稳态辐射输运问题的推理与训练。使用指南给出了数据目录、模型参数和运行示例。"
                : "DeepRTE pairs a JAX implementation with pre-trained models and datasets for steady radiative transfer. The guide covers data preparation, inference and training."}
            </p>
            <Links
              items={[
                [zh ? "研究" : "Research", local(zh, "/research/deeprte")],
                ...projectLinks(projects[0], zh).slice(0, 4),
              ]}
            />
          </div>
        </div>
      </section>
      <section id="collaboration" className="block-section" tabIndex={-1}>
        <Heading>{zh ? "科研合作" : "Research collaborations"}</Heading>
        <p className="measure">
          {zh
            ? "欢迎就数值算法、模型验证与科研软件开展合作。来信时请介绍具体问题、现有方法与希望验证的目标。"
            : "I welcome collaborations on numerical algorithms, model validation and scientific software. Please describe the problem, your current approach and what you would like to test."}
        </p>
        <Links items={[[email, "mailto:" + email]]} />
      </section>
    </>
  )
}
