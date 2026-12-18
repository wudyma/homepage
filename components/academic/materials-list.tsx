"use client"
import { ArrowDown, ArrowUp, Search } from "lucide-react"
import { useState } from "react"

import type { Material } from "@/lib/materials"

import { Links } from "./ui"

function materialLanguage(code: string | undefined, zh: boolean) {
  if (code?.startsWith("zh")) return zh ? "中文课件" : "In Chinese"
  if (code?.startsWith("en")) return zh ? "英文课件" : "In English"
  return code
}
export function MaterialsList({
  items,
  zh,
  talks = false,
}: {
  items: Material[]
  zh: boolean
  talks?: boolean
}) {
  const [search, query] = useState("")
  const [year, setYear] = useState("")
  const [tag, setTag] = useState("")
  const [reverse, sort] = useState(false)
  const prompt = talks
    ? zh
      ? "搜索报告、会议或地点"
      : "Search talks, events or locations"
    : zh
      ? "搜索课程或主题"
      : "Search courses or topics"
  const visible = items.filter(
    (i) =>
      (!year || i.date.startsWith(year)) &&
      (!tag || i.tags?.includes(tag)) &&
      [i.title, i.description, i.conference, i.location, i.id, i.date, ...(i.tags ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  )
  if (reverse) visible.reverse()
  const tags = [...new Set(items.flatMap((i) => i.tags ?? []))]
  return (
    <>
      <div className="filters material-filters">
        <label>
          <Search />
          <input
            type="search"
            placeholder={prompt}
            aria-label={prompt}
            value={search}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        {talks && (
          <>
            <select
              aria-label={zh ? "年份" : "Year"}
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">{zh ? "全部年份" : "All years"}</option>
              {[...new Set(items.map((i) => i.date.slice(0, 4)))].map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
            {tags.length > 0 && (
              <select
                aria-label={zh ? "标签" : "Tags"}
                value={tag}
                onChange={(e) => setTag(e.target.value)}
              >
                <option value="">{zh ? "全部标签" : "All tags"}</option>
                {tags.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            )}
            <button
              type="button"
              aria-label={zh ? "切换时间排序" : "Reverse date order"}
              onClick={() => sort(!reverse)}
            >
              {reverse ? <ArrowUp /> : <ArrowDown />}
            </button>
          </>
        )}
      </div>
      {(search || year || tag) && (
        <div className="result-count">
          <span role="status" className="label">
            {visible.length} / {items.length} {zh ? "项资料" : "results"}
          </span>
          <button
            type="button"
            onClick={() => {
              query("")
              setYear("")
              setTag("")
            }}
          >
            {zh ? "清除筛选" : "Clear filters"}
          </button>
        </div>
      )}
      {!visible.length && <p role="status">{zh ? "未找到相关资料。" : "No matching materials."}</p>}
      {visible.map((i) => {
        const version = talks ? i.title.match(/\s+v\d+(?:\.\d+)+(?:-[a-z]+)?$/i)?.[0] : undefined
        const title = version ? i.title.slice(0, -version.length) : i.title
        const language = talks ? undefined : materialLanguage(i.language, zh)
        const links: [string, string][] = [[zh ? "幻灯片" : "Slides", i.slidesUrl]]
        if (i.pdfUrl) links.push(["PDF", i.pdfUrl])
        if (i.notesPdfUrl) links.push([zh ? "讲义 PDF" : "Lecture notes (PDF)", i.notesPdfUrl])
        if (i.sourceUrl) links.push([zh ? "源码" : "Source", i.sourceUrl])
        return (
          <article key={i.id} className="split material">
            <div>
              <div className="material-meta">
                <time dateTime={i.date}>
                  {!talks && (zh ? "更新于 " : "Updated ")}
                  {i.date}
                </time>
                {(language || version) && <span>{language || version}</span>}
              </div>
              <h2>
                <a href={i.slidesUrl}>{title}</a>
              </h2>
            </div>
            <div>
              {i.conference && <h3>{[i.conference, i.location].filter(Boolean).join(" · ")}</h3>}
              {i.description && <p>{i.description}</p>}
              <Links items={links} />
            </div>
          </article>
        )
      })}
    </>
  )
}
