import type pubs from "./db/publications.json"
export type Paper = (typeof pubs)[number]
export function paperYear(p: Paper) {
  const year = p.issued["date-parts"]?.[0][0]
  return year == null ? null : Number(year)
}

// Accepted manuscripts without an assigned issue have their own group.
export function compareYears(a: number | null, b: number | null) {
  if (a === b) return 0
  if (a === null) return -1
  if (b === null) return 1
  return b - a
}

export function onlineDate(p: Paper) {
  return p["available-date"]?.["date-parts"][0].map((v) => String(v).padStart(2, "0")).join("-")
}

export function paperStatus(p: Paper, zh: boolean) {
  if (p.issued.status === "accepted") {
    if (paperType(p) === "Conference") return zh ? "已录用" : "Accepted"
    return zh ? "已接收，待刊" : "Accepted for publication"
  }
  const online = onlineDate(p)
  if (online) return zh ? online + " 在线发表" : "Published online " + online
  if (paperType(p) === "Preprint") return zh ? "预印本" : "Preprint"
  return p.issued.status
}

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
