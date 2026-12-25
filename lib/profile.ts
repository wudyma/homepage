export const email = "zhengma@sjtu.edu.cn"
export const github = "https://github.com/wudyma"
export const university = "Shanghai Jiao Tong University"
export function cvFiles(zh: boolean) {
  return zh
    ? { full: "/cv-zh.pdf", short: "/cv-short-zh.pdf" }
    : { full: "/cv.pdf", short: "/cv-short.pdf" }
}

export const sections = [
  ["research", "Research", "研究"],
  ["publications", "Publications", "论文"],
  ["teachings", "Teaching", "教学"],
  ["software", "Software", "科研软件"],
  ["people", "People", "团队"],
  ["resources", "Resources", "资源"],
] as const

export type LocaleProps = { zh?: boolean }
export function local(zh = false, path = "") {
  return (zh ? "/zh" : "") + path || "/"
}
