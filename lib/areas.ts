import type { projects } from "./projects"

// Scene order follows the shader fields and the corresponding seal paths.
export const areas = [
  {
    slug: "apnn",
    topic: ["Computational mathematics", "计算数学"],
    title: ["Multiscale kinetics", "多尺度动理学"],
    subtitle: ["Asymptotic-preserving methods", "动理学方程的渐近保持方法"],
  },
  {
    slug: "deeprte",
    topic: ["Scientific machine learning", "科学机器学习"],
    title: ["DeepRTE", "DeepRTE"],
    subtitle: ["Neural operators for radiative transfer", "辐射输运神经算子"],
  },
  {
    slug: "quantum",
    topic: ["Quantum computing", "量子计算"],
    title: ["Proton transport", "质子输运"],
    subtitle: ["Quantum algorithms for dose calculation", "剂量计算的量子算法"],
  },
] as const satisfies readonly {
  slug: (typeof projects)[number]["slug"]
  topic: readonly [string, string]
  title: readonly [string, string]
  subtitle: readonly [string, string]
}[]
