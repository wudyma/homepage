import Image from "next/image"
import Link from "next/link"

import pubs from "@/lib/db/publications.json"
import { students } from "@/lib/db/students"
import { email, local, type LocaleProps } from "@/lib/profile"

import { Intro, Heading, Links } from "./ui"

export function People({ zh = false }: LocaleProps) {
  return (
    <>
      <Intro field="people" title={zh ? "团队" : "People"}>
        {zh
          ? "我在上海交通大学指导的学生和研究人员。"
          : "Students and researchers I have supervised at Shanghai Jiao Tong University."}
      </Intro>
      {(["current", "former"] as const).map((status) => (
        <section className="block-section" key={status}>
          <Heading>
            {status === "current"
              ? zh
                ? "在读博士生"
                : "Doctoral students"
              : zh
                ? "毕业生与往届博士后"
                : "Alumni"}
          </Heading>
          <div className="people">
            {students
              .filter((s) => s.status === status)
              .map((person) => {
                const [start, end] = person.period
                const period = zh
                  ? `${start} 年${end ? `至 ${end} 年` : "至今"}`
                  : `${start} - ${end ?? "present"}`
                const papers = pubs.filter((p) =>
                  p.author.some((author) => author.given + " " + author.family === person.name),
                )
                return (
                  <article key={person.name}>
                    <Image src={person.avatar} alt="" width={80} height={80} />
                    <div>
                      <h3>{zh ? person.nameZh : person.name}</h3>
                      <p>
                        {person.type === "phd"
                          ? zh
                            ? "博士生"
                            : "PhD"
                          : zh
                            ? "博士后"
                            : "Postdoc"}{" "}
                        · {period}
                      </p>
                      {person.position && <p>{person.position[zh ? 1 : 0]}</p>}
                      {papers.length > 0 && (
                        <details>
                          <summary>
                            {zh ? "相关论文" : "Papers"} ({papers.length})
                          </summary>
                          {papers.map((p) => (
                            <Link href={local(zh, "/publications/") + p.id} key={p.id}>
                              {p.title}
                            </Link>
                          ))}
                        </details>
                      )}
                    </div>
                  </article>
                )
              })}
          </div>
        </section>
      ))}
      <section id="prospective" className="block-section" tabIndex={-1}>
        <Heading>{zh ? "加入研究组" : "Prospective students"}</Heading>
        <p className="measure">
          {zh
            ? "如果你对数值分析、科学机器学习或量子科学计算感兴趣，欢迎来信介绍你的数学与编程背景，以及一个你想研究的问题。具体的指导与招生安排可在邮件中咨询。"
            : "If you are interested in numerical analysis, scientific machine learning or quantum scientific computing, write to me about your mathematics and programming background and a question you would like to explore. We can discuss supervision and availability by email."}
        </p>
        <Links
          items={[
            [email, "mailto:" + email],
            [zh ? "研究方向" : "Research directions", local(zh, "/research")],
          ]}
        />
      </section>
    </>
  )
}
