import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { describe, materials } from "@/lib/materials"
import { pageMetadata } from "@/lib/metadata"
import { cvFiles, email, github, university, local, type LocaleProps } from "@/lib/profile"
import { projects, projectLinks, researchTopics } from "@/lib/projects"
import { selectedPapers } from "@/lib/selection"

import Diagram from "./diagram"
import Overview from "./orbit"
import { SelectedPapers } from "./papers"
import Seal from "./seal"
import { ResourceLinks } from "./software"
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
      "Accepted",
      "论文录用",
      "ICLR 2027 · Extracting preconditioners from Fourier neural operators",
      "ICLR 2027 · 从傅里叶神经算子中提取预条件子",
      local(zh, "/publications/257298f9-c10d-4b32-9716-097bcc89bfef"),
    ],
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
      "Preprint",
      "预印本",
      "PB-Flow preserves the background during local image edits",
      "PB-Flow 如何在局部图像编辑中保留背景",
      "https://arxiv.org/abs/2612.19169",
    ],
    [
      "2026-07",
      "Talk",
      "学术报告",
      "DeepRTE at CSIAM-BDAI 2026",
      "CSIAM-BDAI 2026 · 辐射输运预训练神经算子 DeepRTE",
      "https://zheng-talks.netlify.app/2026-07-19/",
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
              <a href={cvFiles(zh).full} type="application/pdf">
                {zh ? "简历" : "CV"} <ArrowUpRight />
              </a>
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
        index={projects.map((project) => ({
          slug: project.slug,
          body: (
            <>
              <summary>
                <Seal mode={researchTopics[project.topic].mark} />
                <span>{project.name[l]}</span>
                <small>{researchTopics[project.topic].name[l]}</small>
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
        <section className="block-section home-chapter">
          <Heading>{zh ? "近期动态" : "Highlights"}</Heading>
          <div className="home-entries">
            {news.map(([date, type, kind, en, cn, url]) => (
              <a key={url} href={url} className="archive-line update">
                <time dateTime={date}>{date.replace("-", ".")}</time>
                <span className="label">{zh ? kind : type}</span>
                <span>{zh ? cn : en}</span>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </section>
        <section className="block-section home-chapter">
          <Heading href={local(zh, "/publications")} more={zh ? "全部论文" : "All publications"}>
            {zh ? "代表论文" : "Selected publications"}
          </Heading>
          <div className="home-entries">
            <SelectedPapers zh={zh} ids={selectedPapers} />
          </div>
        </section>

        <div className="home-pair">
          <section className="block-section">
            <Heading href={local(zh, "/teachings")} more={zh ? "全部课程" : "All courses"}>
              {zh ? "教学" : "Teaching"}
            </Heading>
            {courses.slice(0, 4).map((course) => (
              <a key={course.id} href={course.slidesUrl} className="archive-line">
                <span>{describe(course, zh).title}</span>
                {course.language && (
                  <span className="course-lang">{course.language.split("-")[0]}</span>
                )}
                <ArrowUpRight />
              </a>
            ))}
          </section>
          <section className="block-section">
            <Heading href={local(zh, "/software")} more={zh ? "科研软件" : "Software"}>
              {zh ? "开放资源" : "Open resources"}
            </Heading>
            <ResourceLinks zh={zh} />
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
                {zh ? "科研合作" : "Research collaborations"} <ArrowUpRight />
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
