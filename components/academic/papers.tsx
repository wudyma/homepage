import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import pubs from "@/lib/db/publications.json"
import { paperYear, paperType, paperLinks, paperStatus } from "@/lib/papers"
import { local, type LocaleProps } from "@/lib/profile"

import Authors from "./authors"

export function SelectedPapers({ ids, zh = false }: LocaleProps & { ids: readonly string[] }) {
  return (
    <>
      {ids.map((id) => {
        const paper = pubs.find((p) => p.id === id)!
        const links = paperLinks(paper)
        const source = links.find(([label]) => label === "PDF") ?? links[0]
        const detail = local(zh, "/publications/" + id)
        const year = paperYear(paper)
        const venue =
          paperType(paper) === "Preprint"
            ? zh
              ? "arXiv 预印本"
              : "arXiv preprint"
            : [paper["container-title"] || paper.publisher, year && paperStatus(paper, zh)]
                .filter(Boolean)
                .join(" · ")
        return (
          <article key={id} className="archive-line selected-paper">
            {year ? <time>{year}</time> : <b>{zh ? "待刊" : "Accepted"}</b>}
            <div>
              <h3 lang="en">
                <Link href={detail}>{paper.title}</Link>
              </h3>
              <small>
                <Authors paper={paper} />
              </small>
              <small className="venue">{venue}</small>
            </div>
            {source && (
              <a
                className="paper-source"
                href={source[1]}
                aria-label={source[0] + " · " + paper.title}
              >
                {source[0]} <ArrowUpRight />
              </a>
            )}
          </article>
        )
      })}
    </>
  )
}
