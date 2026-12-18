import { Cite } from "@citation-js/core"
import "@citation-js/plugin-bibtex"

export function bibtex<T extends { id: string; arXiv?: string }>(papers: T[]) {
  const data = papers.map(({ id: _id, arXiv, ...paper }) =>
    arXiv ? { ...paper, URL: "https://arxiv.org/abs/" + arXiv } : paper,
  )
  return new Cite(data).format("bibtex", { format: "text", template: "bibtex" }) as string
}
