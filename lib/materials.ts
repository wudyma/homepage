import { z } from "zod"

import { github } from "./profile"

const entry = z.object({
  id: z.string().regex(/^[a-zA-Z0-9_-]+$/),
  title: z.string().min(1),
  date: z.iso.date(),
  published: z.boolean().optional(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  location: z.string().optional(),
  conference: z.string().optional(),
  language: z.string().optional(),
  slidesUrl: z.string().optional(),
  sourceUrl: z.string().optional(),
  pdfUrl: z.string().optional(),
  notesPdfUrl: z.string().optional(),
})
type Item = z.infer<typeof entry>
export type Material = Item & { slidesUrl: string }
type Category = "talks" | "teachings"
const courses: Record<string, [string, string, string]> = {
  "deep-learning-ai": [
    "Hands-on Deep Learning",
    "Build and train neural networks in Python, connecting the mathematics to working implementations.",
    "从数学原理到 Python 实现，动手构建和训练神经网络。",
  ],
  "numerical-analysis": [
    "Numerical Analysis",
    "Error analysis, interpolation, integration, differential equations, Monte Carlo and optimization.",
    "误差分析、插值、数值积分、微分方程、蒙特卡洛与优化。",
  ],
  ai4pde: [
    "Deep Learning for Differential Equations",
    "Neural methods for solving differential equations and learning solution operators.",
    "用神经网络求解微分方程、学习解算子。",
  ],
  "computational-methods": [
    "Computational Methods",
    "Design numerical algorithms and analyze their accuracy and stability.",
    "科学问题的数值解法，从算法设计到误差与稳定性分析。",
  ],
}
export function describe(item: Material, zh: boolean) {
  const info = courses[item.id]
  return {
    title: info && !zh ? info[0] : item.title,
    tags: [...(item.tags ?? []), item.title, ...(info ? [info[0]] : [])],
    description: info ? info[zh ? 2 : 1] : item.description,
  }
}
// Last verified public resources. The feeds may be unavailable during static generation.
const fallback: Record<Category, Item[]> = {
  teachings: [
    { id: "deep-learning-ai", title: "动手学深度学习", date: "2026-12-10", language: "zh-CN" },
    { id: "numerical-analysis", title: "数值分析", date: "2026-11-27", language: "en" },
    { id: "ai4pde", title: "深度学习与微分方程", date: "2026-10-07", language: "zh-CN" },
    { id: "computational-methods", title: "计算方法", date: "2026-09-22", language: "zh-CN" },
  ],
  talks: [
    ["2026-07-19", "DeepRTE v1.2.1-zh", "CSIAM-BDAI 2026"],
    ["2026-03-18", "OpenClaw v1.0.0-zh", "技术分享"],
    ["2026-02-01", "DeepRTE v1.2.0-zh", "学术研讨会"],
    ["2025-12-28", "DeepRTE v1.1.0", "稀薄气体与湍流的多尺度非平衡流动学术研讨会"],
    ["2025-09-20", "DeepRTE v1.0.2", "SHSIAM 2025"],
    ["2025-08-18", "DeepRTE v1.0.0", "CMCMS 2025"],
    ["2025-07-20", "Kinetic Machine Learning v1.1.0", "CSIAM-BDAI 2025"],
    ["2025-07-10", "Kinetic Machine Learning v1.0.0", "HKSIAM 2025"],
  ].map(([date, title, conference]) => ({ id: date, date, title, conference })),
}
function publicSource(url?: string) {
  if (!url?.startsWith("https://github.com/")) return
  // Both feeds still use the previous account. The course repository is private.
  const source = url.replace("https://github.com/mazhengcn/", github + "/")
  if (source === github + "/teachings" || source.startsWith(github + "/teachings/")) return
  return source
}

function material(category: Category, item: Item): Material {
  const root = "https://zheng-" + category + ".netlify.app/"
  const allowed = (url?: string) => (url?.startsWith(root) ? url : undefined)
  const slidesUrl = allowed(item.slidesUrl)?.replace(/\/?$/, "/") ?? root + item.id + "/"
  // The upstream SPA returns HTML with status 200 for missing files.
  const pdf =
    category === "talks"
      ? fallback.talks.some((t) => t.id === item.id)
        ? "slides.pdf"
        : null
      : ["numerical-analysis", "ai4pde", "computational-methods"].includes(item.id)
        ? "assets/" + item.id + ".pdf"
        : null
  return {
    ...item,
    title: item.title.replace("Maching Learning", "Machine Learning"),
    slidesUrl,
    sourceUrl: publicSource(item.sourceUrl),
    pdfUrl: allowed(item.pdfUrl) ?? (pdf ? slidesUrl + pdf : undefined),
    notesPdfUrl:
      allowed(item.notesPdfUrl) ??
      (item.id === "numerical-analysis" ? slidesUrl + "assets/notes.pdf" : undefined),
  }
}
export async function materials(category: Category) {
  let rows: Item[]
  try {
    const response = await fetch(
      `https://zheng-${category}.netlify.app/${category}-metadata.json`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) },
    )
    if (!response.ok) throw new Error("HTTP " + response.status)
    const data = await response.json()
    rows = z
      .array(entry)
      .parse(data[category])
      .filter((item) => item.published !== false)
  } catch {
    console.warn("Using local " + category + " snapshot")
    rows = fallback[category]
  }
  return rows.map((item) => material(category, item)).sort((a, b) => b.date.localeCompare(a.date))
}
