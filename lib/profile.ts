export const email = "zhengma@sjtu.edu.cn"
export const github = "https://github.com/mazhengcn"
export const university = "Shanghai Jiao Tong University"
export const unitary = "https://www.unitarylab.com/"
export const platformNews = "https://news.sjtu.edu.cn/mtjj/20260912/225825.html"
export const industryNews = "https://news.ustc.edu.cn/info/1056/97280.htm"
export const sections = [
  ["research", "Research", "研究"],
  ["publications", "Publications", "论文"],
  ["teachings", "Teaching", "教学"],
  ["software", "Software & impact", "软件与转化"],
  ["people", "People", "团队"],
  ["resources", "Resources", "资源"],
] as const

export type LocaleProps = { zh?: boolean }
export function local(zh = false, path = "") {
  return (zh ? "/zh" : "") + path || "/"
}
