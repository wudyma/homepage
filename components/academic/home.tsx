import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { describe, materials } from "@/lib/materials"
import { pageMetadata } from "@/lib/metadata"
import {
  email,
  github,
  university,
  unitary,
  local,
  industryNews,
  platformNews,
  type LocaleProps,
} from "@/lib/profile"
import { projects, projectLinks } from "@/lib/projects"
import { selectedPapers } from "@/lib/selection"

import Diagram from "./diagram"
import Overview from "./orbit"
import { SelectedPapers } from "./papers"
import { Heading, Links } from "./ui"
import Wordmark from "./wordmark"

const intro = [
  "I develop algorithms to predict how particles and waves travel through matter and to infer its structure from measurements.",
  "我研究如何用算法预测粒子与波在介质中的传播，并从观测数据重建介质的内部结构。",
]
export function homeMetadata(zh: boolean) {
  return pageMetadata(
    "",
    zh ? "马征 · 上海交通大学 · 计算数学" : "Zheng Ma 马征 · Computational Mathematics",
    zh
      ? "上海交通大学数学科学学院副教授马征的研究、论文与课程。研究方向包括计算数学、科学机器学习与量子计算。"
      : "Research, publications and courses by Zheng Ma at Shanghai Jiao Tong University. Computational mathematics, scientific machine learning and quantum computing.",
    zh,
  )
}
export default async function Home({ zh = false }: LocaleProps) {
  const l = zh ? 1 : 0
  const courses = await materials("teachings")
  const news = [
    [
      "2026-12",
      "Preprint",
      "预印本",
      "A quantum approach to proton dose calculation from CT scans",
      "基于薛定谔化的质子剂量计算预印本",
      "https://arxiv.org/abs/2612.24278",
    ],
    [
      "2026-12",
      "Talk",
      "会议报告",
      "UnitaryLab at the Quantum Technology and Industry Conference",
      "量子科技和产业大会 · AI 原生量子科学计算",
      industryNews,
    ],
    [
      "2026-09",
      "Software",
      "开源软件",
      "Open-source tools for quantum scientific computing at SJTU",
      "量子科学计算团队开源「量子实践」",
      platformNews,
    ],
  ]
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Zheng Ma",
            alternateName: "马征",
            email,
            jobTitle: "Associate Professor",
            affiliation: { "@type": "CollegeOrUniversity", name: university },
            sameAs: [github],
          }),
        }}
      />

      <Overview
        zh={zh}
        profile={
          <div className="profile">
            <h1 lang="en">
              <span className="sr-only">Zheng Ma 马征</span>
              <Wordmark />
            </h1>
            <p>
              {zh ? "副教授" : "Associate Professor"}
              <br />
              <span>{zh ? "上海交通大学数学科学学院" : university}</span>
            </p>
            <div className="contacts">
              <a href={"mailto:" + email}>
                {zh ? "邮件" : "Email"} <ArrowUpRight />
              </a>
              <Link href={local(zh, "/bio")}>
                {zh ? "简介" : "Bio"} <ArrowUpRight />
              </Link>
              <Link href="/cv.pdf" prefetch={false}>
                {zh ? "简历" : "CV"} <ArrowUpRight />
              </Link>
              <a href={github}>
                GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
        }
        intro={
          <section className="home-intro">
            <h2>
              <Link href={local(zh, "/research")}>
                {zh ? "研究方向" : "Research"} <ArrowUpRight />
              </Link>
            </h2>
            <p>{intro[l]}</p>
          </section>
        }
        index={projects.map((project, i) => ({
          slug: project.slug,
          body: (
            <>
              <summary>
                <span className="serial">{String(i + 1).padStart(2, "0")}</span>
                <span>{project.name[l]}</span>
                <small>{project.topic[l]}</small>
                <i aria-hidden="true" />
              </summary>
              <div className="project-more">
                <div>
                  <p>{project.summary[l]}</p>
                  <Links
                    items={[
                      [zh ? "研究详情" : "Project", local(zh, "/research/" + project.slug)],
                      [zh ? "代表论文" : "Paper", local(zh, "/publications/" + project.papers[0])],
                      ...projectLinks(project, zh).slice(0, 2),
                    ]}
                  />
                </div>
                <Diagram kind={project.slug} />
              </div>
            </>
          ),
        }))}
      />
      <div className="frame home-sections">
        <section className="block-section">
          <Heading>{zh ? "近期动态" : "Recent highlights"}</Heading>
          {news.map(([date, type, kind, en, cn, url]) => (
            <a key={url} href={url} className="archive-line update">
              <time dateTime={date}>{date.replace("-", ".")}</time>
              <span className="label">{zh ? kind : type}</span>
              <span>{zh ? cn : en}</span>
              <ArrowUpRight />
            </a>
          ))}
        </section>
        <section className="block-section">
          <Heading href={local(zh, "/publications")} more={zh ? "全部论文" : "All publications"}>
            {zh ? "代表论文" : "Selected publications"}
          </Heading>
          <SelectedPapers zh={zh} ids={selectedPapers} />
        </section>

        <div className="home-pair">
          <section className="block-section">
            <Heading href={local(zh, "/teachings")} more={zh ? "全部课程" : "All courses"}>
              {zh ? "教学" : "Teaching"}
            </Heading>
            {courses.slice(0, 4).map((course) => (
              <a key={course.id} href={course.slidesUrl} className="archive-line course">
                <span>{describe(course, zh).title}</span>
                {course.language && (
                  <span className="course-lang">{course.language.split("-")[0]}</span>
                )}
                <ArrowUpRight />
              </a>
            ))}
          </section>
          <section className="block-section">
            <Heading href={local(zh, "/software")} more={zh ? "成果转化" : "Technology transfer"}>
              {zh ? "科学软件" : "Software"}
            </Heading>
            <a href={github + "/deeprte"} className="archive-line">
              <span>
                DeepRTE
                <small>
                  {zh
                    ? "稳态辐射输运的神经算子与训练代码"
                    : "Neural operators for steady radiative transfer"}
                </small>
              </span>
              <ArrowUpRight />
            </a>
            <a href={unitary} className="archive-line">
              <span>
                UnitaryLab
                <small>
                  {zh
                    ? "我与张镭共同带领团队开发的量子科学计算平台"
                    : "A quantum computing platform developed by the team I co-lead with Lei Zhang"}
                </small>
              </span>
              <ArrowUpRight />
            </a>
          </section>
        </div>
        <section className="block-section connect">
          <Heading href={local(zh, "/people")} more={zh ? "研究团队" : "Meet the group"}>
            {zh ? "联系与合作" : "Get in touch"}
          </Heading>
          <div className="inquiries">
            <Link href={local(zh, "/people#prospective")}>
              <span>
                {zh ? "申请加入研究组" : "Prospective students"} <ArrowUpRight />
              </span>
              <small>
                {zh
                  ? "介绍你的数学与编程背景，以及想探索的研究问题。"
                  : "Tell me about your background and a question you would like to explore."}
              </small>
            </Link>
            <Link href={local(zh, "/software#collaboration")}>
              <span>
                {zh ? "科研与产业合作" : "Research & industry partnerships"} <ArrowUpRight />
              </span>
              <small>
                {zh
                  ? "从具体的计算问题、现有方法与验证目标谈起。"
                  : "Describe your computational problem and how you would test a solution."}
              </small>
            </Link>
          </div>
          <Links
            items={[
              [zh ? "学术报告" : "Talks", local(zh, "/talks")],
              [zh ? "研究笔记" : "Research notes", "/docs"],
              [zh ? "写作" : "Writing", "/blog"],
              [zh ? "全部资源" : "All resources", local(zh, "/resources")],
            ]}
          />
        </section>
      </div>
    </>
  )
}
