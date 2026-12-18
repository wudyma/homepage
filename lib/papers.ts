import type pubs from "./db/publications.json"
export type Paper = (typeof pubs)[number]
export const paperYear = (p: Paper) => Number(p.issued["date-parts"][0][0])
export function paperType(p: Paper) {
  if (p["container-title"] === "arXiv") return "Preprint"
  if (p.type === "chapter") return "Chapter"
  if (p.type === "paper-conference") return "Conference"
  return "Journal"
}
export function paperLinks(p: Paper) {
  const links: [string, string][] = []
  if (p.DOI && !/^10\.48550\/arxiv\./i.test(p.DOI)) links.push(["DOI", "https://doi.org/" + p.DOI])
  if (p.arXiv) links.push(["arXiv", "https://arxiv.org/abs/" + p.arXiv])
  const pdf = p["pdf-link"] || (p.arXiv ? "https://arxiv.org/pdf/" + p.arXiv : null)
  if (pdf) links.push(["PDF", pdf])
  return links
}
