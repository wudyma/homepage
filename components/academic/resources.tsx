import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { local, type LocaleProps } from "@/lib/profile"

import { Intro, Heading } from "./ui"

export function Resources({ zh = false }: LocaleProps) {
  return (
    <>
      <Intro field="resources" title={zh ? "学术资源" : "Resources"} />
      <section className="block-section">
        <Heading href="/docs" more={zh ? "全部笔记" : "All notes"}>
          {zh ? "研究笔记" : "Research notes"}
        </Heading>
        {[
          ["/docs/inverse", "中文", "Inverse problems and diffusion models", "反问题与扩散模型"],
          ["/docs/kinetic", "English", "Kinetic equations", "动理学方程"],
          ["/docs/fusion", "English", "Radiative transfer and fusion", "辐射输运与聚变"],
        ].map(([href, lang, en, cn]) => (
          <Link key={href} className="archive-line" href={href}>
            <b>{lang}</b>
            <span>{zh ? cn : en}</span>
            <ArrowUpRight />
          </Link>
        ))}
      </section>
      <section className="block-section">
        <Heading>{zh ? "报告、写作与简历" : "Talks, writing & CV"}</Heading>
        {[
          [
            local(zh, "/talks"),
            "Talks",
            "报告",
            "Seminars, conference presentations and slides",
            "研讨会、会议报告与幻灯片",
          ],
          ["/blog", "Writing", "写作", "Technical guides and annual reviews", "技术指南与年度回顾"],
          [
            local(zh, "/bio"),
            "Biography",
            "简历",
            "Academic appointments, education and CV",
            "学术经历、教育背景与简历",
          ],
        ].map(([href, en, cn, desc, text]) => (
          <Link key={href} className="archive-line" href={href}>
            <b>{zh ? cn : en}</b>
            <span>{zh ? text : desc}</span>
            <ArrowUpRight />
          </Link>
        ))}
      </section>
    </>
  )
}
