export type Student = {
  name: string
  nameZh: string
  avatar: string
  period: [start: number, end?: number]
  position?: [en: string, zh: string]
  type: "phd" | "postdoc" | "master"
  status: "current" | "former"
}

export const students: Student[] = [
  {
    name: "Nan Zhou",
    nameZh: "周楠",
    avatar: "/people/zhou-nan.png",
    period: [2022],
    type: "phd",
    status: "current",
  },
  {
    name: "Chen Min",
    nameZh: "闵辰",
    avatar: "/people/min-chen.jpg",
    period: [2022],
    type: "phd",
    status: "current",
  },
  {
    name: "Jishen Peng",
    nameZh: "彭及申",
    avatar: "/people/peng-jishen.jpg",
    period: [2024],
    type: "phd",
    status: "current",
  },
  {
    name: "Enze Jiang",
    nameZh: "蒋恩泽",
    avatar: "/people/jiang-enze.jpg",
    period: [2024],
    type: "phd",
    status: "current",
  },
  {
    name: "Tongrun Lin",
    nameZh: "林同润",
    avatar: "/people/lin-tongrun.jpg",
    period: [2025],
    type: "phd",
    status: "current",
  },
  {
    name: "Gengyuan Liu",
    nameZh: "刘耕源",
    avatar: "/people/liu-gengyuan.jpg",
    period: [2025],
    type: "phd",
    status: "current",
  },
  {
    name: "Yekun Zhu",
    nameZh: "竺烨锟",
    avatar: "/people/zhu-yekun.jpg",
    period: [2021, 2026],
    position: ["First position: TikTok, Hangzhou, China", "毕业去向 · TikTok（杭州）"],
    type: "phd",
    status: "former",
  },
  {
    name: "Keke Wu",
    nameZh: "吴科科",
    avatar: "/people/wu-keke.png",
    period: [2021, 2024],
    position: [
      "First position: Postdoc at Suzhou Institute for Advanced Research, University of Science and Technology of China",
      "毕业去向 · 中国科学技术大学苏州高等研究院博士后",
    ],
    type: "phd",
    status: "former",
  },
  {
    name: "Xiongbin Yan",
    nameZh: "燕雄斌",
    avatar: "/people/yan-xiongbin.jpg",
    period: [2022, 2024],
    position: [
      "First position: Associate Professor of Institute of Computational Mathematics, Lanzhou University",
      "出站去向 · 兰州大学计算数学研究所副教授",
    ],
    type: "postdoc",
    status: "former",
  },
]
