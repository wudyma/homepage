import { email, industryNews, local, unitary, platformNews, type LocaleProps } from "@/lib/profile"
import { projects, projectLinks } from "@/lib/projects"

import Diagram from "./diagram"
import { Intro, Heading, Links } from "./ui"

export function Software({ zh = false }: LocaleProps) {
  return (
    <>
      <Intro title={zh ? "软件与成果转化" : "Software & impact"}>
        {zh
          ? "我们把辐射输运模型、训练代码和数据集一同公开，也在开发用于验证量子算法的科学计算平台。"
          : "Use DeepRTE to reproduce radiative transfer experiments or explore quantum algorithms for differential equations with UnitaryLab."}
      </Intro>
      <section className="block-section">
        <Heading>{zh ? "量子科学计算" : "Quantum scientific computing"}</Heading>
        <div className="split">
          <Diagram kind="quantum" />
          <div>
            <h3>UnitaryLab</h3>
            <p>
              {zh
                ? "我与张镭共同带领团队开发 UnitaryLab 量子科学计算平台。平台将微分方程等科学问题、量子算法和计算后端连接起来，支持算法的构建与验证。"
                : "Lei Zhang and I co-lead the team behind UnitaryLab, a platform for developing and testing quantum algorithms. It brings together scientific problems such as differential equations, algorithm design and computing backends."}
            </p>
            <Links
              items={[
                [zh ? "平台" : "Platform", unitary],
                [zh ? "研究" : "Research", local(zh, "/research/quantum")],
                [zh ? "交大报道" : "SJTU news", platformNews],
              ]}
            />
          </div>
        </div>
      </section>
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
        <Heading>{zh ? "成果转化与合作" : "Technology transfer"}</Heading>
        <div className="split">
          <h3>{zh ? "上海酉术量子科技有限公司" : "Shanghai UnitaryLab Quantum Technology"}</h3>
          <div>
            <p>
              {zh
                ? "我在酉术量子担任 CEO，推动量子科学计算软件的工程应用。关于算法验证、科研软件或联合研究，欢迎邮件介绍具体问题、已有方法与验证目标。"
                : "As CEO of Shanghai UnitaryLab Quantum Technology, I work on bringing quantum scientific computing into engineering practice. For collaborations on algorithms or software, please describe your problem, the current solver and what you would like to validate."}
            </p>
            <Links
              items={[
                [zh ? "公开报告" : "Conference report", industryNews],
                [email, "mailto:" + email],
              ]}
            />
          </div>
        </div>
      </section>
    </>
  )
}
