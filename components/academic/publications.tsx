import { ArrowLeft, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { PublicationList, PaperEntry } from "@/components/publication-list"
import { bibtex } from "@/lib/citations"
import pubs from "@/lib/db/publications.json"
import { pageMetadata } from "@/lib/metadata"
import { compareYears, onlineDate, paperType, paperYear, type Paper } from "@/lib/papers"
import { local, type LocaleProps } from "@/lib/profile"
import { projects } from "@/lib/projects"

import Diagram from "./diagram"
import { SelectedPapers } from "./papers"
import { Intro } from "./ui"
const citations = Object.fromEntries(pubs.map((p) => [p.id, bibtex([p])]))
export function Publications({ zh = false }: LocaleProps) {
  return (
    <>
      <Intro field="publications" title={zh ? "论文" : "Publications"} />
      <PublicationList publications={pubs} citations={citations} zh={zh} />
    </>
  )
}
const aliases: Record<string, string> = {
  FWI: "Full-waveform inversion",
  "Full-waveform Inversion": "Full-waveform inversion",
  "F-Principle": "Frequency Principle",
  "F-principle": "Frequency Principle",
  "Deep Leraning Theory": "Deep Learning Theory",
  "Operator Leraning": "Operator Learning",
}
function find(slug: string) {
  const tag = Object.hasOwn(aliases, slug) ? aliases[slug] : slug.trim()
  const paper = pubs.find((p) => p.id === slug)
  const matching = pubs.filter((p) => p.tags.includes(tag))
  if (!paper && matching.length === 0) notFound()
  return { paper, matching, tag }
}
export function paperMetadata(slug: string, zh: boolean) {
  const { paper, tag } = find(slug)
  if (!paper) return { title: tag + " · Publications" }
  const year = paperYear(paper)
  const online = onlineDate(paper)
  const [first, last] = paper.page?.split(/-+/) ?? []
  return {
    ...pageMetadata("/publications/" + paper.id, paper.title, paper.abstract || paper.title, zh),
    other: {
      citation_title: paper.title,
      citation_author: paper.author.map((a) => a.given + " " + a.family),
      ...(year && { citation_publication_date: String(year) }),
      ...(online && { citation_online_date: online.replaceAll("-", "/") }),
      ...(paperType(paper) === "Journal" && { citation_journal_title: paper["container-title"] }),
      ...(paperType(paper) === "Conference" && {
        citation_conference_title: paper["container-title"],
      }),
      ...(paper.volume && { citation_volume: String(paper.volume) }),
      ...(paper.issue && { citation_issue: String(paper.issue) }),
      ...(first && { citation_firstpage: first }),
      ...(last && { citation_lastpage: last }),
      ...(paper.DOI ? { citation_doi: paper.DOI } : {}),
      ...(paper.arXiv ? { citation_arxiv_id: paper.arXiv } : {}),
    },
  }
}
function FurtherReading({ paper, zh = false }: LocaleProps & { paper: Paper }) {
  const l = zh ? 1 : 0
  const related = projects.filter((project) => project.papers.some((id) => id === paper.id))
  const ids = pubs
    .filter((other) => other.id !== paper.id)
    .map((other) => ({
      other,
      shared: other.tags.filter((tag) => paper.tags.includes(tag)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || compareYears(paperYear(a.other), paperYear(b.other)))
    .slice(0, 2)
    .map(({ other }) => other.id)
  return (
    <>
      {related.map((project) => (
        <section key={project.slug} className="reading">
          <h2 className="label">{zh ? "相关研究项目" : "Related project"}</h2>
          <Link className="related-project" href={local(zh, "/research/" + project.slug)}>
            <div>
              <h3>
                {project.name[l]} <ArrowUpRight />
              </h3>
              <p>{project.summary[l]}</p>
            </div>
            <Diagram kind={project.slug} />
          </Link>
        </section>
      ))}
      {ids.length > 0 && (
        <section className="reading">
          <h2 className="label">{zh ? "同主题论文" : "Papers on related topics"}</h2>
          <SelectedPapers zh={zh} ids={ids} />
        </section>
      )}
    </>
  )
}

export function PaperPage({ zh = false, slug }: LocaleProps & { slug: string }) {
  const { paper, matching, tag } = find(slug)
  return (
    <>
      <Link className="more back" href={local(zh, "/publications")}>
        <ArrowLeft />
        {zh ? "全部论文" : "All publications"}
      </Link>
      {paper ? (
        <div className="paper-detail">
          <PaperEntry detail paper={paper} citation={citations[slug]} zh={zh} />
          <FurtherReading paper={paper} zh={zh} />
        </div>
      ) : (
        <>
          <Intro title={tag} />
          <PublicationList publications={matching} citations={citations} zh={zh} />
        </>
      )}
    </>
  )
}
