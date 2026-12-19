"use client"
import { ArrowDown, ArrowUp, Download, Search } from "lucide-react"
import Link from "next/link"
import { useCallback, useState } from "react"

import {
  compareYears,
  paperYear,
  paperType,
  paperLinks,
  paperStatus,
  type Paper,
} from "@/lib/papers"
import { local, type LocaleProps } from "@/lib/profile"

import Authors from "./academic/authors"

function Citation({ text, zh }: LocaleProps & { text: string }) {
  const [state, change] = useState<"open" | "copied" | "manual" | "closed">("closed")
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      change("copied")
    } catch {
      change("manual")
    }
  }
  return (
    <>
      <button
        type="button"
        aria-expanded={state !== "closed"}
        onClick={() => change(state === "closed" ? "open" : "closed")}
      >
        BibTeX
      </button>
      {state !== "closed" && (
        <div className="citation">
          <button type="button" onClick={copy}>
            {state === "copied" ? (zh ? "已复制" : "Copied") : zh ? "复制引用" : "Copy BibTeX"}
          </button>
          {state === "manual" && (
            <span>{zh ? "请手动复制下方文本" : "Select the text below to copy manually"}</span>
          )}
          <pre>{text}</pre>
        </div>
      )}
    </>
  )
}

export function PaperEntry({
  paper: p,
  zh = false,
  citation,
  detail = false,
}: LocaleProps & { paper: Paper; citation?: string; detail?: boolean }) {
  const [open, toggle] = useState(detail)
  const year = paperYear(p)
  const status = paperStatus(p, zh)
  const title = detail ? (
    <h1 lang="en">{p.title}</h1>
  ) : (
    <h3 lang="en">
      <Link href={local(zh, "/publications/" + p.id)}>{p.title}</Link>
    </h3>
  )
  return (
    <article id={p.id} className="paper">
      {title}
      <p>
        <Authors paper={p} />
      </p>
      <p>
        <em>{p["container-title"] || p.publisher}</em>
        {paperType(p) === "Journal" && p.volume && p.page && (
          <>
            {" "}
            {p.volume}
            {p.issue && `(${p.issue})`}, {p.page.replace(/-+/, "–")}
          </>
        )}
        {year && " · " + year}
        {status && " · " + status}
      </p>
      <div className="paper-links">
        {paperLinks(p).map(([label, href]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
        {p.abstract && !detail && (
          <button type="button" aria-expanded={open} onClick={() => toggle(!open)}>
            {zh ? "摘要" : "Abstract"} {open ? "−" : "+"}
          </button>
        )}
        {citation && <Citation text={citation} zh={zh} />}
      </div>
      {open && p.abstract && (
        <>
          {detail && <h2 className="label">{zh ? "摘要" : "Abstract"}</h2>}
          <p className="abstract" lang="en">
            {p.abstract}
          </p>
        </>
      )}
    </article>
  )
}

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
}
export function PublicationList({
  publications,
  showSearch = true,
  zh = false,
  citations = {},
}: LocaleProps & {
  publications: Paper[]
  showSearch?: boolean
  citations?: Record<string, string>
}) {
  const [search, query] = useState("")
  const [year, setYear] = useState("")
  const [type, setType] = useState("")
  const [tag, setTag] = useState("")
  const [desc, sort] = useState(true)

  // A visitor can start filtering the server-rendered list before React attaches.
  const restoreFilters = useCallback((form: HTMLFormElement | null) => {
    if (!form) return
    const values = new FormData(form)
    query(String(values.get("query") ?? ""))
    setYear(String(values.get("year") ?? ""))
    setType(String(values.get("type") ?? ""))
    setTag(String(values.get("topic") ?? ""))
  }, [])
  const tags = [...new Set(publications.flatMap((p) => p.tags))].sort()
  const years = [...new Set(publications.map(paperYear))].sort(compareYears)
  const accepted = zh ? "待刊" : "Accepted"
  const terms = normalize(search.trim()).split(/\s+/)
  const filtered = publications.filter((p) => {
    if (
      (year && String(paperYear(p) ?? "accepted") !== year) ||
      (type && paperType(p) !== type) ||
      (tag && !p.tags.includes(tag))
    )
      return false
    if (!terms[0]) return true
    const text = normalize(
      [
        p.title,
        ...p.author.map((a) => a.given + " " + a.family),
        p["container-title"],
        p["container-title-short"],
        p.journalAbbreviation,
        p.DOI,
        p.arXiv,
        paperYear(p),
        paperType(p),
        p.issued.status,
        paperStatus(p, zh),
        ...p.tags,
      ].join(" "),
    )
    return terms.every((term) => text.includes(term))
  })
  filtered.sort((a, b) => compareYears(paperYear(a), paperYear(b)) * (desc ? 1 : -1))
  const active = search || year || type || tag
  function downloadCitations() {
    const entries = filtered.map((p) => citations[p.id].trim()).join("\n") + "\n"
    const url = URL.createObjectURL(
      new Blob([entries], { type: "application/x-bibtex;charset=utf-8" }),
    )
    const link = document.createElement("a")
    link.href = url
    link.download = "zheng-ma-publications.bib"
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <>
      {showSearch && (
        <>
          <form
            className="filters"
            role="search"
            ref={restoreFilters}
            onSubmit={(event) => event.preventDefault()}
          >
            <label>
              <Search />
              <input
                type="search"
                aria-label={zh ? "搜索论文" : "Search publications"}
                placeholder={zh ? "标题、作者、期刊或 DOI" : "Title, author, journal or DOI"}
                name="query"
                value={search}
                onChange={(e) => query(e.target.value)}
              />
            </label>
            <select
              aria-label={zh ? "年份" : "Year"}
              name="year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">{zh ? "全部年份" : "All years"}</option>
              {years.map((y) => (
                <option key={y ?? "accepted"} value={y ?? "accepted"}>
                  {y ?? accepted}
                </option>
              ))}
            </select>
            <select
              aria-label={zh ? "类型" : "Type"}
              name="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">{zh ? "全部类型" : "All types"}</option>
              {Object.entries({
                Preprint: "预印本",
                Journal: "期刊",
                Conference: "会议",
                Chapter: "书章",
              }).map(([key, name]) => (
                <option key={key} value={key}>
                  {zh ? name : key}
                </option>
              ))}
            </select>
            <select
              aria-label={zh ? "主题" : "Topic"}
              name="topic"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
            >
              <option value="">{zh ? "全部主题" : "All topics"}</option>
              {tags.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <button
              type="button"
              aria-label={zh ? "切换年份排序" : "Reverse year order"}
              onClick={() => sort(!desc)}
            >
              {desc ? <ArrowDown /> : <ArrowUp />}
            </button>
          </form>
          <div className="result-count">
            <span className="label" aria-live="polite">
              {filtered.length} / {publications.length} {zh ? "条记录" : "publications"}
            </span>
            {filtered.length > 0 && filtered.every((p) => citations[p.id]) && (
              <button type="button" className="download-bib" onClick={downloadCitations}>
                <Download />
                {zh ? "导出 BibTeX" : "Export BibTeX"}
              </button>
            )}
            {active && (
              <button
                onClick={() => {
                  query("")
                  setYear("")
                  setTag("")
                  setType("")
                }}
              >
                {zh ? "清除筛选" : "Clear filters"}
              </button>
            )}
          </div>
        </>
      )}
      {!filtered.length && (
        <p>
          {zh
            ? "未找到匹配的论文。请尝试其他关键词或清除筛选。"
            : "No matching publications. Try another keyword or clear the filters."}
        </p>
      )}
      {filtered.map((p, i) => (
        <div key={p.id} className="paper-line">
          <div>
            {(i === 0 || paperYear(filtered[i - 1]) !== paperYear(p)) && showSearch && (
              <h2>{paperYear(p) ?? accepted}</h2>
            )}
          </div>
          <PaperEntry paper={p} citation={citations[p.id]} zh={zh} />
        </div>
      ))}
    </>
  )
}
