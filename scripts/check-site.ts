import assert from "node:assert/strict"
import { existsSync, globSync, readFileSync } from "node:fs"
import { join } from "node:path"

import { areas } from "../lib/areas"
import { bibtex } from "../lib/citations"
import pubs from "../lib/db/publications.json"
import { PublicationsArraySchema } from "../lib/db/publications.schema"
import { paperLinks } from "../lib/papers"
import { projects } from "../lib/projects"
import { selectedPapers } from "../lib/selection"

PublicationsArraySchema.parse(pubs)
const ids = new Set(pubs.map((p) => p.id))
assert.equal(ids.size, pubs.length, "Duplicate publication IDs")
assert.equal(new Set(selectedPapers).size, selectedPapers.length, "Duplicate featured paper")
for (const id of selectedPapers) assert(ids.has(id), "Unknown featured paper " + id)
for (const project of projects)
  for (const id of project.papers)
    assert(ids.has(id), project.slug + " references unknown paper " + id)
for (const { slug } of areas) {
  for (const theme of ["light", "dark"]) {
    const image = join("public", "orbit", slug + "-" + theme + ".webp")
    assert(existsSync(image), "Missing fallback " + image)
  }
}
for (const paper of pubs) {
  for (const [, href] of paperLinks(paper)) assert(!href.includes("undefined"), paper.title)
}
const stored = readFileSync("lib/db/publications.bib", "utf8")
assert(stored === bibtex(pubs), "Regenerate BibTeX with bun run convert-bibtex to-bibtex")
assert.equal(
  pubs.map((p) => bibtex([p]).trim()).join("\n"),
  stored.trim(),
  "Filtered BibTeX exports must match the full bibliography",
)
const keys = [...stored.matchAll(/^@\w+\{([^,]+),/gm)].map((m) => m[1])
assert.equal(new Set(keys).size, pubs.length, "Missing or duplicate citation keys")

// Check generated pages rather than source links so rewrites by the MDX loader are covered.
const root = ".next/server/app"
assert(existsSync(join(root, "index.html")), "Run bun run build first")
const origin = "https://example.test"
const files = new Set<string>()
for (const path of globSync("**/*.html", { cwd: root })) files.add(path)
for (const [home, bio, full, short] of [
  ["index.html", "bio.html", "/cv.pdf", "/cv-short.pdf"],
  ["zh.html", "zh/bio.html", "/cv-zh.pdf", "/cv-short-zh.pdf"],
]) {
  for (const [page, expected] of [
    [home, [full]],
    [bio, [full, short]],
  ] as const) {
    const html = readFileSync(join(root, page), "utf8")
    const links = [...html.matchAll(/<a\b[^>]*?\bhref="(\/cv[^"]*\.pdf)"/gi)].map((m) => m[1])
    assert.deepEqual(links, expected, "Wrong CV links on " + page)
  }
  for (const path of [full, short]) {
    assert.equal(readFileSync(join("public", path)).toString("ascii", 0, 5), "%PDF-", path)
  }
}
const broken = new Set<string>(),
  pdfs = new Set<string>()
let equations = 0
for (const file of files) {
  const doc = readFileSync(join(root, file), "utf8")
  if (file === "index.html" || file === "zh.html") {
    assert.equal(doc.match(/<h1\b/g)?.length, 1, file + " must have one page title")
    const prefix = file === "zh.html" ? "/zh" : ""
    for (const { slug } of projects)
      assert(doc.includes(`href="${prefix}/research/${slug}"`), file + " is missing " + slug)
  }
  if (file.startsWith("docs/") || file.startsWith("blog/")) {
    assert.equal(doc.match(/<h1\b/g)?.length, 1, file + " must have one page title")
    assert(!doc.includes('class="katex-error"'), "KaTeX failed in " + file)
    equations += doc.match(/class="katex"/g)?.length ?? 0
  }
  const current = new URL(file.slice(0, -5), origin)
  for (const [, href] of doc.matchAll(/<(?:a|use)\b[^>]*?\bhref="([^"]*)"/gi)) {
    if (href.includes("undefined")) broken.add(file + " → " + href)
    if (href.startsWith("#")) continue
    const url = new URL(href, current)
    if (
      ["zheng-talks.netlify.app", "zheng-teachings.netlify.app"].includes(url.hostname) &&
      url.pathname.endsWith(".pdf")
    )
      pdfs.add(url.href)
    if (url.origin !== origin) continue
    const path = decodeURIComponent(url.pathname.slice(1)) || "index"
    if (
      !files.has(path + ".html") &&
      !existsSync(join(root, path + ".body")) &&
      !existsSync(join("public", path))
    )
      broken.add(file + " → " + path)
  }
}
assert(equations > 0, "No rendered math found in the notes or blog")
for (const paper of pubs) {
  for (const prefix of ["", "zh/"])
    assert(files.has(prefix + "publications/" + paper.id + ".html"), "Missing paper " + paper.id)
}
if (process.argv.includes("--online")) {
  assert(pdfs.size > 0, "No remote teaching or talk PDFs found")
  await Promise.all(
    [...pdfs].map(async (url) => {
      const r = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(15000) })
      if (!r.ok || !r.headers.get("content-type")?.startsWith("application/pdf")) broken.add(url)
    }),
  )
}
if (process.argv.includes("--online")) console.log("Checked", pdfs.size, "linked PDFs.")
assert(!broken.size, Array.from(broken).join("\n"))
console.log(
  `Checked ${files.size} pages, ${equations} formulas, ${pubs.length} publication records and ${projects.length} research projects.`,
)
