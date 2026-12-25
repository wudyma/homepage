import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

import { cvFiles, email, local, university, github, type LocaleProps } from "@/lib/profile"
import portrait from "@/public/portrait.jpg"

import { Intro, Heading, Links } from "./ui"
const milestones = [
  ["2020 –", "Associate Professor", university, "副教授", "上海交通大学"],
  [
    "2017 – 2020",
    "Golomb Visiting Assistant Professor",
    "Purdue University",
    "Golomb 访问助理教授",
    "普渡大学",
  ],
  ["2012 – 2017", "PhD in Computational Mathematics", university, "计算数学博士", "上海交通大学"],
  [
    "2008 – 2012",
    "BSc in Mathematics, minor in Applied Physics",
    university,
    "数学学士，辅修应用物理",
    "上海交通大学",
  ],
]
export function Bio({ zh = false }: LocaleProps) {
  const cv = cvFiles(zh)
  return (
    <>
      <div className="bio-head">
        <div>
          <Intro title={zh ? "马征" : "Zheng Ma"}>
            {zh
              ? "上海交通大学数学科学学院副教授。研究方向包括多尺度动理学方程、科学机器学习与量子科学计算。"
              : "I am an associate professor in the School of Mathematical Sciences at Shanghai Jiao Tong University. I work on multiscale kinetic equations, scientific machine learning and quantum scientific computing."}
          </Intro>
          <Links
            items={[
              [email, "mailto:" + email],
              ["GitHub", github],
            ]}
          />
          <div className="inline-links cv-editions">
            <a href={cv.full} type="application/pdf">
              {zh ? "完整简历 · 6 页" : "Full CV · 6 pages"} <ArrowUpRight />
            </a>
            <a href={cv.short} type="application/pdf">
              {zh ? "简历精选 · 2 页" : "Short CV · 2 pages"} <ArrowUpRight />
            </a>
            <small>
              PDF · <time dateTime="2026-12">{zh ? "2026 年 12 月" : "Dec 2026"}</time>
            </small>
          </div>
        </div>
        <Image
          src={portrait}
          alt={zh ? "马征插画头像" : "Illustrated portrait of Zheng Ma"}
          width={195}
          height={195}
        />
      </div>
      <section className="block-section">
        <Heading>{zh ? "经历与教育" : "Appointments & education"}</Heading>
        {milestones.map(([time, en, school, cn, uni]) => (
          <div className="archive-line" key={time}>
            <time>{time}</time>
            <span>
              {zh ? cn : en}
              <small>{zh ? uni : school}</small>
            </span>
          </div>
        ))}
      </section>
      <section className="block-section">
        <Heading>{zh ? "博士论文" : "Dissertation"}</Heading>
        <p>
          {zh
            ? "带多尺度和不确定性的输运与波动问题的计算方法。导师为金石教授。"
            : "Numerical Methods for Transport Equations and Wave Propagations with Multiple Scales and Uncertainty. Supervised by Prof. Shi Jin."}
        </p>
        <Links
          items={[
            [zh ? "下载论文" : "Thesis PDF", "/thesis.pdf"],
            [zh ? "论文列表" : "Publications", local(zh, "/publications")],
          ]}
        />
      </section>
    </>
  )
}
