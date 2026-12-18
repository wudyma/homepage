export const email = "zhengma@sjtu.edu.cn"
export const github = "https://github.com/mazhengcn"
export const university = "Shanghai Jiao Tong University"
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
