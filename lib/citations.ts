import { Cite } from "@citation-js/core"
import "@citation-js/plugin-bibtex"

type Citation = {
  id: string
  arXiv?: string
  issued: { status?: string; "date-parts"?: unknown }
}

export function bibtex(papers: Citation[]) {
  const data = papers.map(({ id: _id, arXiv, ...paper }) => ({
    ...(arXiv ? { URL: "https://arxiv.org/abs/" + arXiv } : {}),
    ...paper,
    ...(paper.issued.status === "accepted" ? { note: "Accepted for publication" } : {}),
  }))
  return new Cite(data).format("bibtex", { format: "text", template: "bibtex" }) as string
}
